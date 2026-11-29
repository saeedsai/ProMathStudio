## 2026-11-29 — Align RK45 maximum-span regression success-message assertion

- Repaired a test-only mismatch: the Node regression emitted `PASS RK45 forward/backward maximum-span step-growth clamp`, while the unittest expected a shorter substring that was not present.
- Preserved both numerical directions, endpoint/state references, monotonic-grid checks, attempt accounting and the registered browser smoke. No production code or test behavior was weakened.
- Fresh exact-head Push/PR Quality required; not live on main.

