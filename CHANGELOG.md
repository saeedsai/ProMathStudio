## 2026-11-29 — Scientific-notation literals and RK45 workload recovery

- Fixed the shared standalone expression tokenizer so `1e-12`, `1.25E+3` and `.5e2` are parsed as numeric literals rather than being split around Euler's constant. Bare `2e` retains implicit multiplication; overflowing exponent literals remain rejected.
- Added a Node tokenizer regression and expanded the Chromium RK45 workload smoke with numeric-value, overflow, forward/backward 2e12 interval, export and responsive assertions.
- Diagnosed exact-head Push/PR failure #46219152868/#46219156788: step 126 was exercising the parser gap, not exposing a new RK45 solver defect. Fresh exact-head certification is pending; no main merge or Pages deployment.

## 2026-11-29 — RK45 exact-head follow-up status

- Recorded the first candidate's test-message mismatch and the test-only correction in `114fb7c3`; numerical and browser assertions were preserved.
- Exact-head Push #46218881249 and PR #46218886702 are running on `114fb7c3`; structural/unit step 7 passed in both, with full 217-step certification and RK45 browser step 126 pending.
- No main merge or Pages deployment. Latest verified main Quality/Pages runs remain #45360386408/#45360367251 on 24-Nov-2026.

## 2026-11-29 — Align RK45 maximum-span regression success-message assertion

- Repaired a test-only mismatch: the Node regression emitted `PASS RK45 forward/backward maximum-span step-growth clamp`, while the unittest expected a shorter substring that was not present.
- Preserved both numerical directions, endpoint/state references, monotonic-grid checks, attempt accounting and the registered browser smoke. No production code or test behavior was weakened.
- Fresh exact-head Push/PR Quality required; not live on main.

