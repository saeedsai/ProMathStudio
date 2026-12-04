"""Chromium RK45 difficult-workload warning, recovery and 390px regression."""
import math
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[1]


def main():
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            headless=True, executable_path=os.getenv("CHROMIUM_PATH") or None,
            args=["--no-sandbox"],
        )
        page = browser.new_page(viewport={"width": 1280, "height": 860})
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.set_content((ROOT / "index.html").read_text(encoding="utf-8"),
                         wait_until="load")
        page.locator('[data-workspace="editor"]').click()
        page.locator("#ode-details").evaluate("(el) => el.open = true")
        page.locator("#ode-method").select_option("rk45")
        page.locator("#ode-expression").fill("-100*y")
        page.locator("#ode-tolerance").fill("1e-9")
        page.locator("#ode-run").click()
        output = page.locator("#ode-output").inner_text()
        assert "Repeated RK45 step rejections" in output, output
        assert "not diagnose stiffness" in output, output
        result = page.evaluate("""() => MathStudio.odeTools.solveAdaptive({
            expression:'-100*y',t0:0,t1:1,y0:1,tolerance:1e-9,maxSteps:5000
        })""")
        assert result["rejected"] >= 5, result
        assert result["maxConsecutiveRejected"] >= 1, result
        assert abs(result["rows"][-1][1] - math.exp(-100)) < 1e-7, result
        assert page.locator("#ode-to-table").is_enabled()
        assert page.locator("#ode-to-graph").is_enabled()

        # Scientific notation is a numeric literal, while a bare e remains Euler's constant.
        scientific = page.evaluate("""() => ({
            tiny: MathStudio.advanced.numeric('1e-12').re,
            positive: MathStudio.advanced.numeric('1.25E+3').re,
            leading: MathStudio.advanced.numeric('.5e2').re,
            eulerProduct: MathStudio.advanced.numeric('2e').re
        })""")
        assert scientific["tiny"] == 1e-12, scientific
        assert scientific["positive"] == 1250, scientific
        assert scientific["leading"] == 50, scientific
        assert abs(scientific["eulerProduct"] - 2 * math.e) < 1e-12, scientific
        overflow_rejected = page.evaluate("""() => {
            try { MathStudio.advanced.numeric('1e9999'); return false; }
            catch (error) { return /numeric limits/i.test(error.message); }
        }""")
        assert overflow_rejected

        # The individually bounded endpoints permit a 2e12-wide interval.
        # Adaptive growth must clamp to the remaining span, not reject a valid
        # trial step merely because the un-clamped grown step exceeds 1e12.
        wide_forward = page.evaluate("""() => MathStudio.odeTools.solveAdaptive({
            expression:'1e-12',t0:-1e12,t1:1e12,y0:0,tolerance:1e-7
        })""")
        assert wide_forward["rows"][-1] == [1e12, 2], wide_forward
        assert wide_forward["attempts"] == wide_forward["steps"] + wide_forward["rejected"]
        assert all(wide_forward["rows"][i][0] > wide_forward["rows"][i-1][0]
                   for i in range(1, len(wide_forward["rows"]))), wide_forward
        wide_backward = page.evaluate("""() => MathStudio.odeTools.solveAdaptive({
            expression:'1e-12',t0:1e12,t1:-1e12,y0:2,tolerance:1e-7
        })""")
        assert wide_backward["rows"][-1] == [-1e12, 0], wide_backward
        assert wide_backward["attempts"] == wide_backward["steps"] + wide_backward["rejected"]
        assert all(wide_backward["rows"][i][0] < wide_backward["rows"][i-1][0]
                   for i in range(1, len(wide_backward["rows"]))), wide_backward
        page.locator("#ode-start").fill("-1000000000000")
        page.locator("#ode-end").fill("1000000000000")
        page.locator("#ode-initial").fill("0")
        page.locator("#ode-expression").fill("1e-12")
        page.locator("#ode-run").click()
        assert "Adaptive Dormand–Prince" in page.locator("#ode-output").inner_text()
        assert page.locator("#ode-to-table").is_enabled()
        assert page.locator("#ode-to-graph").is_enabled()

        page.locator("#ode-expression").fill("1/0")
        page.locator("#ode-run").click()
        assert "derivative failed" in page.locator("#ode-output").inner_text()
        assert page.locator("#ode-to-table").is_disabled()
        assert page.locator("#ode-to-graph").is_disabled()

        # Recover on a bounded interval. The preceding wide-span case intentionally
        # leaves t0/t1 at ±1e12; dy/dt=1 cannot complete within the 1e12 state bound.
        page.locator("#ode-expression").fill("1")
        page.locator("#ode-start").fill("0")
        page.locator("#ode-end").fill("1")
        page.locator("#ode-initial").fill("0")
        page.locator("#ode-run").click()
        recovery_output = page.locator("#ode-output").inner_text()
        assert "Adaptive Dormand–Prince" in recovery_output, recovery_output
        assert "Repeated RK45" not in recovery_output, recovery_output
        assert page.locator("#ode-to-table").is_enabled()
        assert page.locator("#ode-to-graph").is_enabled()
        page.set_viewport_size({"width": 390, "height": 844})
        assert page.locator("#ode-output").is_visible()
        assert not errors, errors
        browser.close()
    print("PASS RK45 difficult workload advisory, recovery and mobile")


if __name__ == "__main__":
    main()
