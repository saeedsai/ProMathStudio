# Developer guide

## Repository organization

The owner paused feature development and the hourly task on 4 December 2026. Maintenance only: preserve behavior, assembly order, public paths, historical records and regression coverage.

```text
index.html             # Published standalone app, assembled and checked into Git
src/                   # Canonical JavaScript modules embedded in index.html
tools/                 # Independently served Truss Studio HTML and adjacent JS
scripts/               # Standalone assembly, registry generation and audits
tests/                 # Python unit/structural tests, Chromium smoke, Node FEM
examples/              # Small supported import examples
docs/                  # Active documentation, contracts, frozen inventory
  archive/             # Historical development logs and changelog
  toolboxes/           # Engineering toolbox catalogs and backlog
.github/workflows/     # Quality, Pages and guarded branch hygiene
requirements-dev.txt   # Browser/test dependencies
.nojekyll              # GitHub Pages static publishing
AGENTS.md              # Current maintenance and delivery policy
README.md              # Project overview
CONTRIBUTING.md        # Contribution workflow
SECURITY.md            # Security disclosure instructions
CHANGELOG.md           # Changes and release notes
LICENSE                # MIT License
```

### Source and assembly map

All 42 modules in `src/` are declared in `scripts/build.py` at the audited starting revision. Grouped here for navigation; **the existing manifest order is authoritative and must not be changed merely to alphabetize files**.

| Area | Canonical module filenames in src/ |
|---|---|
| Data and persistence | data-tables, xlsx-tools, xlsx-import, project-schema, tool-prefs |
| Numerical analysis | numerical-data, function-analysis, interpolation-tools, integration-tools, brent-tools, minimize-tools, optimization-tools, precision-tools, nonlinear-fit |
| Linear algebra and equations | matrix-tools, matrix-extras, polynomial-tools, ode-tools, stiff-ode, bvp-tools |
| Statistics and signals | statistics-tools, uncertainty-tools, random-tools, fft-tools, signal-filters |
| Graphs and calculus | complex-graph, graph-curves, vector-fields, vector-calculus, multivariate-tools, visual-controls |
| Engineering | control-equilibrium, control-theory, engineering-catalog, engineering-simulations, engineering-visuals, gnss-tools, units-tools |
| Shared workspace/UI | advanced-features, context-actions, workspace-tasks, tool-search |

Names in this table omit the .js suffix. Truss Studio has its own entry point `tools/truss-studio.html`, numerical kernel `tools/truss-fem.js` and UI `tools/truss-fem-ui.js`; it is not embedded by the root builder.

No JavaScript package installation is required at runtime. The root HTML contains inline modules and embedded Python for Pyodide.

### Cleanup boundaries

- The committed standalone HTML, generated-on-demand registry inputs, numerical fixtures, historical logs and frozen audit ledger are not disposable outputs.
- Interrupted atomic build writes, Python caches, local environments, editor swap files, browser reports and local user exports are ignored by Git.
- Remove tracked files only after tracing imports, assembly markers, tests, CI registration, links and published URLs. Keep public paths stable; do not mass-move files or delete unique historical evidence.
- Audit commands and test discovery must continue to cover the same tests. The 205 smoke scripts in the audited starting tree are all registered exactly once; there were no identical tracked file blobs.

## Local development

```sh
git clone https://github.com/saeedsai/ProMathStudio.git
cd ProMathStudio
python -m http.server 8000
# visit http://localhost:8000
```

Opening `index.html` directly is also possible. A local server makes clipboard/security-origin behavior and refresh tests more predictable.

## Validation before pushing

```sh
python -m unittest discover -s tests -p 'test_*.py' -v
python -m pip install -r requirements-dev.txt
python -m playwright install chromium
python tests/smoke_browser.py
```

Smoke tests use Playwright's DOM content initialization and avoid network-dependent SymPy loading. The first SymPy CDN load must additionally be tested manually with network access; test mathematical outputs independently.

## Working on the standalone assembly

- Keep routing and notebook compatibility, including supported `mathstudio-project` formats.
- Edit extracted modules in `src/` and rebuild with `python scripts/build.py`; verify with `python scripts/build.py --check`. Edit remaining unextracted markup, CSS or scripts in `index.html` directly; preserve script IDs and order.
- Validate `python scripts/audit_quality_tests.py`, run `python -m unittest discover -s tests -p 'test_*.py' -v`, and run affected browser/Node tests. Do not remove the checked-in standalone HTML or substitute a CDN-dependent entry point.
- Add at least one regression check for changes to parsing, root calculations, graphing, Word export or transfer behavior.
- Test unambiguous operator precedence, complex principal roots, domain exclusions and different browser viewport sizes.
- Preserve error reporting when clipboard, localStorage or CDN access is unavailable.

## Pull requests

Use the existing `dev` branch for owner-authorized maintenance; preserve `main` until ordinary reviewed PR promotion is allowed. Run checks, update relevant docs and `CHANGELOG.md`, and never force-push shared branches. See [Contributing](../CONTRIBUTING.md) and the [MIT License](../LICENSE).

[Architecture](ARCHITECTURE.md) · [Testing](TESTING.md)
