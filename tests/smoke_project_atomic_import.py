"""Cross-module atomic project import: malformed v1/v2 fixtures and injected apply
failures preserve workspace state and every accessible localStorage key/value."""
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def snapshot(page):
    data = page.evaluate("MathStudio.bridge.export()")
    data.pop("date", None)
    return data


def storage_snapshot(page):
    return page.evaluate("""() => {
      const entries = [];
      for (let index = 0; index < localStorage.length; index++) {
        const key = localStorage.key(index);
        if (key !== null) entries.push([key, localStorage.getItem(key)]);
      }
      return entries.sort((left, right) => left[0].localeCompare(right[0]));
    }""")


def upload(page, data, expect_failure):
    page.evaluate("document.querySelector('#hub-status').textContent=''")
    page.locator("#hub-project-file").set_input_files({
        "name": "project.json", "mimeType": "application/json",
        "buffer": json.dumps(data).encode("utf-8")})
    prefix = "Import failed:" if expect_failure else "Project imported."
    page.wait_for_function(
        "p => document.querySelector('#hub-status').textContent.startsWith(p)", arg=prefix)
    return page.locator("#hub-status").inner_text()


def main():
    with sync_playwright() as pw:
        browser = pw.chromium.launch(headless=True, executable_path=os.getenv("CHROMIUM_PATH") or None,
                                     args=["--no-sandbox"])
        page = browser.new_page(viewport={"width": 390, "height": 844})
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("dialog", lambda dialog: dialog.accept())
        html = (ROOT / "index.html").read_text(encoding="utf-8")
        page.route("http://promath.test/**", lambda route: route.fulfill(
            status=200, content_type="text/html", body=html))
        page.goto("http://promath.test/", wait_until="load")

        # Prior state: non-default Matrix draft, Data table and custom function.
        page.evaluate("""() => {
          const m = MathStudio.matrixTools.exportState();
          m.a = ['4', '1', '2', '3'];
          MathStudio.matrixTools.restoreState(m);
          const t = MathStudio.dataTables.exportState();
          t.tables[0].rows[0][0] = '42';
          MathStudio.dataTables.restoreState(t);
          MathStudio.customFunctions.restore([{name:'prior', params:['x'], expression:'x+1', source:'x+1', type:'formula'}]);
          document.querySelector('#equation-input').value = 'x^2+3';
          document.querySelector('#cas-operation').value = 'differentiate';
          document.querySelector('#cas-engine').value = 'offline';
          document.querySelector('#cas-variable').value = 't';
          document.querySelector('#cas-limit-point').value = '7';
          document.querySelector('#cas-limit-direction').value = '-';
          document.querySelector('#cas-ode-ic').value = 'y(0)=2';
          document.querySelector('#cas-assume-real').checked = true;
          document.querySelector('#cas-assume-integer').checked = true;
        }""")
        page.evaluate("localStorage.setItem('promath-project-rollback-probe', 'before')")
        prior = snapshot(page)
        prior_storage = storage_snapshot(page)
        assert ["promath-project-rollback-probe", "before"] in prior_storage
        assert prior["matrix"]["a"] == ["4", "1", "2", "3"], prior["matrix"]
        assert prior["customFunctions"][0]["name"] == "prior"

        good = json.loads(json.dumps(prior))
        good["matrix"]["a"] = ["9", "8", "7", "6"]
        good["tables"]["tables"][0]["rows"][0][0] = "-1"
        good["customFunctions"] = [{"name": "imported", "params": ["x", "y"], "expression": "x*y", "type": "formula"}]
        good["working"] = "x+2"

        malformed = []
        for version in (1, 2):
            base = json.loads(json.dumps(good)); base["version"] = version
            bad = json.loads(json.dumps(base)); bad["tables"]["tables"][0]["columns"] = ["x", "X ", "z"]
            malformed.append(("duplicate columns v%d" % version, bad))
            bad = json.loads(json.dumps(base)); bad["customFunctions"] = [{"name": "1bad", "params": ["x"], "expression": "x"}]
            malformed.append(("bad function name v%d" % version, bad))
            bad = json.loads(json.dumps(base)); bad["customFunctions"] = [{"name": "f", "params": ["x"], "expression": "x"},
                                                                         {"name": "F", "params": ["y"], "expression": "y"}]
            malformed.append(("duplicate function v%d" % version, bad))
            bad = json.loads(json.dumps(base)); bad["customFunctions"] = [{"name": "f", "params": [], "expression": "1"}]
            malformed.append(("no arguments v%d" % version, bad))
            bad = json.loads(json.dumps(base)); bad["customFunctions"] = [{"name": "f%d" % i, "params": ["x"], "expression": "x"} for i in range(61)]
            malformed.append(("61 functions v%d" % version, bad))
            bad = json.loads(json.dumps(base)); bad["customFunctions"] = {"name": "f"}
            malformed.append(("function object v%d" % version, bad))
            bad = json.loads(json.dumps(base)); bad["matrix"]["weights"] = ["1"]
            malformed.append(("short weights v%d" % version, bad))
        for label, fixture in malformed:
            text = upload(page, fixture, True)
            assert "Invalid project" in text, (label, text)
            assert snapshot(page) == prior, label

        # Schema-valid fixture whose later module apply fails must roll back every
        # module already applied (engineering, notebook, calculator, Matrix, functions, graph).
        for target in ("dataTables", "curveFit"):
            page.evaluate("""target => {
              const api = MathStudio[target], original = api.restoreState;
              api.restoreState = function(state) {
                api.restoreState = original;
                localStorage.setItem('promath-project-rollback-probe', 'mutated:' + target);
                localStorage.setItem('promath-project-rollback-transient', target);
                throw Error('injected ' + target + ' failure');
              };
            }""", target)
            text = upload(page, good, True)
            assert "injected " + target + " failure" in text, text
            assert snapshot(page) == prior, target
            assert storage_snapshot(page) == prior_storage, (target, storage_snapshot(page), prior_storage)

        # If localStorage cannot be enumerated before import, a later restore failure
        # must be reported as incomplete rather than silently claiming full rollback.
        page.evaluate("""() => {
          const originalKey = Storage.prototype.key;
          let blocked = false;
          Storage.prototype.key = function(index) {
            if (!blocked && String(new Error().stack || '').includes('snapshotProjectStorage')) {
              blocked = true;
              throw new DOMException('blocked by regression', 'SecurityError');
            }
            return originalKey.call(this, index);
          };
          window.__projectRollbackOriginalStorageKey = originalKey;
          window.__projectRollbackStorageKeyWasBlocked = () => blocked;
          const api = MathStudio.dataTables, originalRestore = api.restoreState;
          api.restoreState = function(state) {
            api.restoreState = originalRestore;
            localStorage.setItem('promath-project-rollback-probe', 'mutated:unavailable-snapshot');
            localStorage.setItem('promath-project-rollback-transient', 'unavailable-snapshot');
            throw Error('injected dataTables failure after unavailable snapshot');
          };
        }""")
        text = upload(page, good, True)
        assert "injected dataTables failure after unavailable snapshot" in text, text
        assert "rollback was incomplete" in text, text
        assert "localStorage: pre-import snapshot unavailable" in text, text
        assert "blocked by regression" in text, text
        assert page.evaluate("window.__projectRollbackStorageKeyWasBlocked()")
        assert snapshot(page) == prior
        page.evaluate("""() => {
          Storage.prototype.key = window.__projectRollbackOriginalStorageKey;
          delete window.__projectRollbackOriginalStorageKey;
          delete window.__projectRollbackStorageKeyWasBlocked;
        }""")
        failed_storage = storage_snapshot(page)
        assert ["promath-project-rollback-probe", "mutated:unavailable-snapshot"] in failed_storage
        assert ["promath-project-rollback-transient", "unavailable-snapshot"] in failed_storage
        page.evaluate("""entries => {
          localStorage.clear();
          for (const [key, value] of entries) localStorage.setItem(key, value);
        }""", prior_storage)
        assert storage_snapshot(page) == prior_storage

        # v1 legacy project without matrix and customFunctions keys imports cleanly:
        # Matrix drafts are left as-is and functions are cleared, as before.
        legacy = json.loads(json.dumps(good)); legacy["version"] = 1
        legacy.pop("matrix"); legacy.pop("customFunctions"); legacy.pop("engineering")
        legacy.pop("solver", None)
        default_solver = {
            "expression": "", "variable": "x", "operation": "auto", "engine": "auto",
            "limitPoint": "0", "limitDirection": "+-", "odeInitialCondition": "",
            "assumptions": {"real": False, "positive": False, "negative": False, "integer": False}
        }
        upload(page, legacy, False)
        after_legacy = snapshot(page)
        assert after_legacy["matrix"] == prior["matrix"], after_legacy["matrix"]
        assert after_legacy["tables"]["tables"][0]["rows"][0][0] == "-1"
        assert after_legacy["customFunctions"] == []
        assert after_legacy["solver"] == default_solver, after_legacy["solver"]

        # Version 2 and an explicitly empty solver object must use the same defaults.
        legacy_v2 = json.loads(json.dumps(legacy)); legacy_v2["version"] = 2
        upload(page, legacy_v2, False)
        assert snapshot(page)["solver"] == default_solver
        empty_solver = json.loads(json.dumps(legacy_v2)); empty_solver["solver"] = {}
        upload(page, empty_solver, False)
        assert snapshot(page)["solver"] == default_solver

        # Valid v2 project imports every module and round-trips exactly.
        upload(page, good, False)
        imported = snapshot(page)
        assert imported["matrix"] == good["matrix"], imported["matrix"]
        assert imported["tables"] == good["tables"]
        assert imported["customFunctions"] == good["customFunctions"]
        assert imported["working"] == "x+2"
        assert imported["solver"] == good["solver"]
        upload(page, imported, False)
        assert snapshot(page) == imported
        assert not errors, errors
        browser.close()
    print("PASS atomic v1/v2 project import: workspace and localStorage rollback, malformed fixtures and round trip")


if __name__ == "__main__":
    main()
