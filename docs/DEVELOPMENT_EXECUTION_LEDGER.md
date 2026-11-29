## 29 November 2026, 03:59 CET — CAP RK45 ADAPTIVE GROWTH TO THE REMAINING TIME INTERVAL

- Starting dev `b9be72e53daa2cd318f5b661161d5026f9d0f388`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 158 ahead / 0 behind; exactly dev/main. PR #191 open and synchronized at 158 commits; zero independent reviews. Branch-protection read returns HTTP 403; no merge.
- Starting exact-head Push #46215068504 and PR #46215071724 both passed 218/218, zero failures/skips. Project rollback step 105, XLSX 120–122 and Truss 212/214/215 passed.
- Reproduced the production defect on a permitted full-width interval [-1e12, +1e12]: RK45 step growth was checked against MAX=1e12 before the next iteration could clamp it to the remaining interval, causing a false step-size failure for a valid IVP.
- Capped signed adaptive growth to the remaining interval. Kept all input, time, derivative, state, tolerance, rejection and attempt limits unchanged.
- Updated `src/ode-tools.js` and the exact standalone `index.html` embedded module together. Added Node unit and registered Chromium regressions for forward/backward 2e12 spans using dy/dt=1e-12, exact y endpoints, strictly monotone time grids, attempt accounting and UI exports. Updated numerical guide, living plan, ledger and changelog atomically.
- Isolated V8: unmodified solver reproduced the failure; modified production solver passed both directions with 3 accepted / 0 rejected and exact y endpoints. Full local Python/Chromium/build unavailable because no checkout. Fresh exact-head Push/PR Quality required.
- Main Quality #45360386408 and Pages #45360367251 remain the latest verified successful production runs on unchanged main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5` (24-Nov-2026). The fix is not live. Historical inventory remains 166 gaps / 95 partial, unchanged.

