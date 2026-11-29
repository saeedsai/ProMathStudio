## 2026-11-29 — Correct RK45 browser recovery fixture

- Fixed the failing recovery sequence in the registered RK45 workload smoke: after the intentional invalid-derivative case, reset the previously wide ±2e12 interval to 0→1 with initial state 0 before testing dy/dt=1. The old sequence correctly exhausted bounded RK45 stage retries because the exact final state exceeded the 1e12 state bound.
- Strengthened the browser assertion to require a successful Adaptive Dormand–Prince result and enabled Data Tables/Graphs exports; added a focused unittest guarding the recovery input reset and success assertions.
- This is a test-fixture correction, not a production solver change. Exact-head Push/PR Quality and the full Chromium step 126 must pass before this checkpoint is verified; no merge or Pages deployment.
undefined