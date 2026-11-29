## 29 November 2026 — REPAIR RK45 MAXIMUM-SPAN TEST MESSAGE ASSERTION

- Candidate `4e2db715cb8e5db364f5d5425f52dc99e53225be` failed exact-head Push Quality #46218777308 and PR Quality #46218782221 at the structural/unit gate. Both logs showed one failure among 619 tests: the new test expected `PASS RK45 maximum-span`, while the actual Node script printed `PASS RK45 forward/backward maximum-span step-growth clamp`.
- The numerical regression had already passed its forward/backward state, endpoint, monotonic-grid and attempts accounting assertions; only the final success-message substring differed. Browser smoke steps were not reached after the structural gate failed.
- Corrected the test expectation to match the actual emitted line. Kept all production and numerical/browser assertions unchanged; no CI gate weakened or skipped intentionally.
- The production RK45 change in `src/ode-tools.js` and synchronized standalone `index.html` remains in parent `4e2db715`; this follow-up changes the test plus living plan, ledger and changelog atomically. New exact-head Push/PR Quality required.
- PR #191 remains open with zero independent reviews; branch protection remains unreadable to the integration (HTTP 403). No merge. Main Quality #45360386408 and Pages #45360367251 remain the latest verified successful production runs on main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; dev changes are not live. Historical inventory remains 166 gaps / 95 partial.

