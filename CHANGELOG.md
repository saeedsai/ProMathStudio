## 2026-11-29 — Clamp adaptive RK45 growth to the remaining interval

- Fixed a valid full-width interval failure: endpoints individually bounded to ±1e12 can span 2e12, but the previous step-growth guard rejected a grown step above 1e12 before the next iteration could clamp it to the remaining interval.
- RK45 now caps each next signed step to the remaining time interval; input, time, derivative, state, tolerance and attempt limits are unchanged.
- Added forward/backward 2e12 numerical regressions (dy/dt=1e-12) and extended the registered Chromium workload smoke with exact endpoint/state, monotonic-grid, attempt-accounting and UI-export checks. Updated the standalone bundle byte-for-byte with `src/ode-tools.js`.
- Implemented on dev; exact-head Push/PR Quality pending. Not live on main.

