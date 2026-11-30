## 30 November 2026, 22:03 CET — Preserve product residual in compatibility fallback

- Starting dev b7b2cecca6ebd5dfe28334dde652764f6f86bcfb; main 0d8ac89f7c9177806a266e56b27980c83d2c3ff5; verified compare main...dev 214 ahead / 0 behind; exactly dev/main. PR #191 open, mergeable and synchronized at starting head, 214 commits / 56 changed files; zero independent reviews. Rulesets empty; branch-protection GET 403.
- Starting exact-head Push Quality #46502468139 and PR Quality #46502484084 both completed 218/218, zero failures/skips; Truss steps 212, 214 and 215 passed.
- Reproduced a BigInt/DataView-free hollow-rectangle area error: exact binary64 product difference 3.030731243072462e-28 mm²; prior exponent-bucket fallback 4.0389678347315804e-28 mm².
- Added Dekker two-product high/low residuals for normalized mantissas before exponent-bucket accumulation. Exact BigInt/DataView path and bucket merge behavior remain unchanged.
- Added Node coverage with BigInt absent, DataView absent, and both absent; registered Chromium checks at 1280px/390px retain integer and near-boundary fixtures and add the thin-wall reference.
- Isolated Node fallback reproduction: three known area fixtures passed; 100,000 randomized near-equal positive product-difference cases matched an exact BigInt oracle with zero mismatches. Python Decimal.from_float confirms the thin-wall expected binary64 result.
- Full repository Node/Chromium suite unavailable because local checkout/browser runtime is absent; exact-head Push and PR Quality are pending after this commit.
- Source, Node/browser tests, Structural Truss contract, plan/NEXT FIVE, ledger and changelog form one atomic seven-file commit. No root bundle change is required.
- No merge/deployment: PR #191 still has zero independent reviews; branch protection is unverifiable (403), rulesets empty. Main Quality #45360386408 and Pages #45360367251 last passed on unchanged main 24-Nov-2026.
- Frozen historical inventory unchanged: 166 gaps / 95 partial.

## 30 November 2026, 20:55 CET — Exact hollow-rectangle net area

- Starting dev aabf7823d275394357d7d4e89adea5382b519b53; main 0d8ac89f7c9177806a266e56b27980c83d2c3ff5; 213 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, 213 commits and 56 changed files; zero independent reviews. Both branch objects report unprotected, rulesets empty, branch-protection GET 403.
- Starting exact-head Push Quality #46491324372 and PR Quality #46491337173 both passed 218/218, zero failures/skips. No active failing check on the starting head.
- Reproduced one- and two-ulp hollow-rectangle net-area errors: (10,10,5,9) returned 55.00000000000001 instead of 55; (10,10,7.0710678118654755,9.999999999999998) returned 29.289321881345252 instead of 29.28932188134526.
- Changed the hollow-rectangle net area to the existing signed exact finite product sum B·H − bi·hi. Retained the ratio/gap factors for thin-wall inertia and radius calculations.
- Added Node coverage for both binary64 references, dimension immutability and no-BigInt/no-DataView integer fallback. Added registered Chromium coverage at 1280px and 390px for exact and fallback API paths.
- Python Decimal reference confirms exact binary64 product differences and correctly rounded outputs. Full local Node/Chromium commands unavailable because the checkout/browser runtime is absent; fresh exact-head CI is pending.
- Source, Node/browser regressions, Structural Truss contract, plan/NEXT FIVE, ledger and changelog are one atomic dev commit. No root bundle change: Truss Studio loads adjacent scripts.
- PR #191 remains blocked by zero independent reviews and unverifiable protection. No merge/direct main update. Main Quality #45360386408 and Pages #45360367251 last succeeded on unchanged main on 24-Nov-2026; no new deployment.
- Historical inventory unchanged: 166 gaps / 95 partial.

## 30 November 2026, 19:54 CET — Preserve near-degenerate L-angle principal direction

- Starting dev `e8248a462ea7dc0540a4e96c9f43f6b3284284d0`; main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 212 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, 212 commits and 56 changed files; zero independent reviews and zero review threads. Both branches report unprotected; repository rulesets empty.
- Starting exact-head Push Quality #46480940908 and PR Quality #46480959742 both passed 218/218 with zero failures/skips, including all three Truss steps. No existing CI failure on the starting head.
- Reproduced an eigenvector defect for a diagonal-symmetric near-full-square L-angle (B=H=1e6 mm, t=999999.9999 mm): binary64 Ixx=Iyy and I1=I2 while Ixy remains -2499.9973266049265 mm⁴, but the prior eigenvalue-based vector returned +x despite a 45° principal angle.
- Replaced the normalized eigenvector calculation with a stable half-angle ratio directly from the normalized tensor diagonal difference and product of inertia. This preserves a 45° direction when rounded eigenvalues tie and retains sub-ulp components without rounded-angle trigonometry.
- Added direct Node and registered Chromium regressions for the symmetry reference, tied rounded eigenvalues, nonzero sub-ulp Ixy, ±45° major/minor directions, vector orthogonality, UI metadata/summary and 390px rendering/member-state restoration. Existing ordinary, near-limit and extreme-subnormal tests remain.
- Isolated V8 execution of the actual modified module passed the new near-degenerate case plus ordinary, near-limit and subnormal L-angle fixtures. Full local Node/Chromium commands unavailable because checkout/browser runtime is absent; fresh exact-head CI required.
- Source, Node/browser regressions, Structural Truss contract, living plan/NEXT FIVE, ledger and changelog are one atomic dev commit. No root bundle change: Truss Studio is a standalone page loading adjacent scripts.
- PR #191 still has zero independent reviews; branch protection/rulesets are not satisfied. No merge/direct main update. Main Quality #45360386408 and Pages #45360367251 last succeeded on unchanged main on 24-Nov-2026; no new deployment.
- Historical inventory unchanged: **166 gaps / 95 partial**.

## Latest checkpoint — 30 November 2026, 17:59 CET — FIX TRUSS PRINCIPAL-RADIUS HELP-TEXT REGRESSION

- Starting refs verified from GitHub: dev `277217c0a2fa14eb9d549d3bc1a461935b0a483a`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 210 commits ahead / 0 behind. Exactly two branches (dev/main). PR #191 is open, mergeable and synchronized at the starting head (210 commits, 56 changed files); independent submitted reviews: 0; review threads: 0.
- Re-read root `AGENTS.md`, the living plan, frozen 26-Oct inventory, execution ledger, changelog, Structural Truss contract, refs, PR/reviews and exact-head Actions. The local checkout is absent; the GitHub integration fallback is used. Truss Studio is a separate standalone page, so no root `index.html` bundle change is required.
- Exact-head Push Quality [#46457336765](https://github.com/saeedsai/ProMathStudio/actions/runs/46457336765) and PR Quality [#46457349955](https://github.com/saeedsai/ProMathStudio/actions/runs/46457349955) both failed only at Truss browser step 215. The decoded logs identify the exact mismatch: the test required `principal radii and the major-axis angle and unit direction`, while the rendered help text says `principal radii, and the major-axis angle and unit direction`. Truss Node tests passed 129/129; browser/analytical steps 212 and 214 passed. No other failed steps were observed.
- Improved the help text to call these `principal radii of gyration`, the technically precise engineering term. Updated the Chromium contract to assert `principal radii of gyration` and `the major-axis angle and unit direction` as separate required clauses. This preserves both semantic requirements while avoiding a punctuation-dependent combined phrase. Existing case-insensitive comparison, equal-moment non-uniqueness check, 390px visibility and overflow assertions remain.
- Updated the standalone Truss page, browser regression, Structural Truss contract, living plan/NEXT FIVE, execution ledger and changelog in one atomic commit. Frozen historical inventory remains **166 gaps / 95 partial**.
- Isolated replacement-anchor and semantic-contract assertions passed. Full local Chromium/Node execution is unavailable because the checkout and browser runtime are absent; fresh exact-head Push and PR Quality must certify all 218 checks, especially step 215.
- PR #191 remains blocked by zero independent reviews; branch protection/rulesets are not verifiable to the connected integration (previously observed unprotected refs, empty rulesets and HTTP 403 on protection reads). No merge, direct main update, force push or CI/review bypass.
- Latest production evidence remains Main Quality [#45360386408](https://github.com/saeedsai/ProMathStudio/actions/runs/45360386408) and Pages [#45360367251](https://github.com/saeedsai/ProMathStudio/actions/runs/45360367251), successful on unchanged main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5` on 24-Nov-2026. No new deployment is claimed.

### NEXT FIVE — 30 November 2026, 17:59 CET

1. **P0 — Certify the principal-radius help-text CI repair.** Acceptance: fresh Push and PR Quality target the same new dev SHA; all 218 checks green with zero skips; Truss steps 212, 214 and 215 pass; desktop/390px help text remains visible without horizontal overflow.
2. **P0 — Release PR #191 only after every governance gate is verifiable.** Acceptance: eligible independent approval; verifiable main protection requiring exact-head Quality and forbidding direct push/force/deletion; complete 56-file diff review; identical exact PR-head Push/PR Quality green; ordinary dev-to-main PR merge; successful main Quality, Pages deployment and hosted project save/import smoke.
3. **P1 — Finish seven-shape Truss FEM reference/UI validation.** Acceptance: independent Decimal area/centroid/Ixx/Iyy/Jp/rp/rx/ry and signed-face Sx/Sy references for all seven shapes; Ixy/I1/I2/principal direction/radii for all seven; L-angle signed principal-face references at normal/subnormal/mixed scales; thin-wall/cavity and sub-ULP arithmetic; reactions/energy; mechanism rejection; Euler readiness/CSV; desktop and 390px browser regressions.
4. **P1 — Complete Data Tables XLSX ZIP integrity (bundle-dependent; defer until standalone `index.html` is retrievable).** Acceptance: stored/DEFLATE and signed/unsigned data-descriptor round-trips; end-record/per-entry disk-start checks; CRC/local-header/data-descriptor matching; overlapping ranges, traversal, duplicates and expansion attacks rejected before workbook mutation; invalid workbook relationships rejected; source/standalone parity.
5. **P1 — Complete saved-project compatibility and rollback (bundle-dependent).** Acceptance: v1/v2 and legacy/partial round-trips; injected failures at each restore stage; exact in-memory and accessible-localStorage rollback; explicit incomplete-snapshot reporting; desktop/390px tests and standalone/module parity.

## 30 November 2026, 16:58 CET — Repair exact-head Truss help-text browser regression

- Starting dev `1e7e43c23cd5b45c944d3acde1ef9238c524550a`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 209 ahead / 0 behind; exactly dev/main, both unprotected; rulesets empty. PR #191 open/mergeable/synchronized, 209 commits and 56 changed files; independent reviews: 0; review threads: 0.
- Exact-head Push Quality #46448874775 and PR Quality #46448886487 both failed only at Truss browser step 215. Decoded logs identify a help-text assertion mismatch: expected “all seven shapes also report Ixy and principal moments I1/I2”, actual source used uppercase “All” and comma punctuation after Ixy. Truss Node tests passed 129/129; steps 212 and 214 passed.
- Updated standalone Truss help text to use the tested “Ixy and principal moments” wording and to clarify that all directions are principal when Ixx=Iyy, with +x only a deterministic display reference. Updated the Chromium regression to compare case-insensitively and explicitly assert the equal-moment non-uniqueness statement.
- Updated `docs/STRUCTURAL_TRUSS_FEM.md`, this hourly plan/NEXT FIVE, ledger and changelog in the same atomic commit. Frozen historical inventory remains 166 gaps / 95 partial. No root bundle change is required because Truss Studio is a separate standalone page.
- Python AST parse and isolated help-text contract assertions passed. Local checkout/Chromium unavailable; fresh exact-head Push and PR Quality are required to certify all 218 checks, especially Truss step 215.
- PR #191 remains blocked by zero independent reviews, unprotected branches, empty rulesets and branch-protection read HTTP 403. No merge or deployment. Latest accessible Main Quality #45360386408 and Pages #45360367251 are successful on unchanged main from 24-Nov-2026.

## 30 November 2026, 15:58 CET — Expose principal-axis decomposition for all seven Truss section shapes

- Starting dev `93a80ef8667b73185df8c4d32333ab1827285de1`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 208 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, 208 commits and 56 changed files; independent reviews: 0.
- Starting exact-head Push Quality #46435664006 and PR Quality #46435676905 both passed all 218 steps, zero failures and zero skipped steps. All three Truss-specific steps passed in both runs.
- Extended `sectionProperties()` to return Ixy, I1/I2, major-axis angle/direction and principal radii for all seven shapes. The six symmetric shapes report Ixy=0, sort Ixx/Iyy, and choose +x for equal moments; L-angle keeps the existing full tensor/eigenvector and signed principal-face calculations.
- Updated the Truss UI summary, result metadata and geometry-only CSV so the common principal decomposition is visible and exportable for every shape. L-angle-only signed principal-face rows remain shape-specific.
- Added direct Node reference cases for rectangle, hollow rectangle, both circles, channel and I-section; existing L-angle tests remain. Extended registered Chromium checks for all seven summaries/attributes/CSV fields and help-text scope.
- Updated Structural Truss contract, hourly plan/NEXT FIVE, ledger and changelog in this atomic commit. Frozen inventory remains 166 gaps / 95 partial. No root bundle change is required because Truss Studio is a separate standalone page.
- Local checkout and Chromium are unavailable. Static source/test/document replacement checks are run before commit; fresh exact-head Push and PR Quality must certify all 218 checks.
- PR #191 remains blocked by zero independent reviews, unprotected branches, empty rulesets and branch-protection read HTTP 403. No merge/deployment. Main Quality #45360386408 and Pages #45360367251 remain the latest successful production evidence on unchanged main from 24-Nov-2026.


## 30 November 2026, 15:03 CET — Repair Truss exact-head step 215 and preserve principal-vector display precision

- Starting dev `95e9178a127d048eb3dd0182edd0879166877b8a`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 207 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, 207 commits and 56 changed files; independent reviews: 0.
- Exact-head Push Quality #46416859685 and PR Quality #46416871632 both failed only at Truss browser step 215. The Truss Node suite passed 128/128 and browser/analytical steps 212/214 passed. Failure line 1518 inspected in both run logs.
- Root cause: the test asserted the applied-member summary during a geometry-only CSV loop after selecting a shape. Shape selection intentionally clears the summary to prevent stale geometry results. Moved the summary assertion to the L-angle metadata workflow immediately after Apply; removed the invalid stale-state assertion while retaining CSV, exact component and no-member-mutation assertions.
- Source improvement: the visible L-angle principal-axis vector previously rounded x/y to eight decimal places, displaying a subnormal x tilt as zero. The summary now uses shortest-round-trip formatting consistent with result attributes and CSV. Added normal and subnormal browser checks; the subnormal test compares x to 2.99999999999988e-28, y to 1, and restores the original member state.
- Updated Truss contract, living plan/NEXT FIVE, ledger and changelog atomically with the UI source and Chromium regression. No root bundle change is required because Truss Studio is a separate standalone page.
- Static anchor and uniqueness checks passed. Local checkout and Chromium are unavailable; fresh exact-head Push/PR Quality must certify the browser test. No merge/deployment.
- PR #191 remains blocked by zero independent reviews, unprotected branches, empty rulesets and branch-protection read HTTP 403. Main Quality #45360386408 and Pages #45360367251 remain the latest successful production evidence on unchanged main on 24-Nov-2026. Frozen inventory remains 166 gaps / 95 partial.

## 30 November 2026, 12:30 CET — Clarify L-angle inertia-axis selector label

- Starting dev `c504d0d63430320ba2c6b8c58b3fe6356d8dee7d`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 205 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, 205 commits and 56 changed files; independent reviews: 0.
- Exact-head Push Quality #46381543133 and PR Quality #46381550327 both passed all 218 steps on c504d0d; Truss steps 212, 214 and 215 are green.
- Found a UI terminology mismatch: the L-angle selector includes centroidal Ixx/Iyy and principal I1/I2, but its label always said “Centroidal I to apply”.
- Updated the Truss UI to use “Inertia axis to apply” for L-angle and restore “Centroidal I to apply” for other shapes. Added registered Chromium coverage for all seven shape selections and the L-angle-to-rectangle transition. No numerical behavior changed.
- Updated Structural Truss documentation, living plan/NEXT FIVE, ledger and changelog in the same atomic commit. Static anchor/content checks passed; local checkout and Chromium are unavailable, so exact-head CI must certify browser behavior.
- PR #191 remains blocked by zero independent reviews and unavailable branch-protection read (HTTP 403); both branches report unprotected. No merge/deployment. Main Quality #45360386408 and Pages #45360367251 remain the latest successful production evidence on main from 24-Nov-2026. Historical inventory remains 166 gaps / 95 partial.

## 30 November 2026, 09:21 CET — Repair exact-head Truss browser smoke failure

- Starting dev `5aa91deae5ab27bdc987e3440d7af7cad1a8d832`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 204 ahead / 0 behind; exactly dev/main. PR #191 open, mergeable and synchronized; 204 commits, 56 changed files; independent reviews: 0.
- Exact-head Push Quality #46376979684 and PR Quality #46376987686 both failed only at Truss browser step 215. Their job logs show the full 128-test Truss Node suite passed and steps 212 and 214 passed. Failure: Playwright strict-mode violation because `#section-helper > p.hint` matched both the descriptive help paragraph and live status `#section-result`.
- Fixed the test selector to `#section-helper > p.hint:not(#section-result)`; added an exact-one-match assertion. Kept the content, 390px visibility and overflow assertions. This is a test locator correction; no production behavior changed.
- Isolated CSS-selector fixture passed. Local Playwright could not launch because this runtime lacks the Chromium executable. Fresh exact-head Push/PR Quality runs are pending and must pass step 215 before this CI blocker is closed.
- Test, living plan/NEXT FIVE, ledger and changelog are committed together atomically on dev. No root standalone bundle edit is required. No merge/deployment.
- PR #191 remains blocked by zero independent reviews, both branches unprotected, empty rulesets and branch-protection read HTTP 403. Main Quality #45360386408 and Pages #45360367251 last succeeded on unchanged main on 24-Nov-2026. Historical baseline remains 166 gaps / 95 partial.

## Latest checkpoint — 30 November 2026, 07:24 CET — RETAIN MIXED-SCALE L-ANGLE PRINCIPAL EIGENVECTORS

- Starting refs verified: dev `2ee6aa10f805f1d20bf93f59f513cc9eadf1b33b`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; main...dev = 202 ahead / 0 behind. Exactly two branches (dev/main). PR #191 is open, mergeable and synchronized at the starting head (202 commits, 56 changed files); independent submitted reviews: 0.
- Read root `AGENTS.md`, the current hourly plan, frozen 26-Oct inventory, unified master plan, engineering architecture/toolbox catalog, Structural Truss contract, current refs, PR/reviews and current main deployment evidence. Root `index.html` still returns an empty content payload, so bundle-dependent XLSX, saved-project and Matrix changes remain deferred; Truss FEM is a separate standalone page/script.
- Starting exact-head Push Quality [#46358727459](https://github.com/saeedsai/ProMathStudio/actions/runs/46358727459) and PR Quality [#46358733174](https://github.com/saeedsai/ProMathStudio/actions/runs/46358733174) both passed 218/218 on `2ee6aa10f805f1d20bf93f59f513cc9eadf1b33b`, zero failures and zero skipped steps. Truss steps 212, 214 and 215 passed in both. No exact-head CI blocker remained.
- Found a mixed-scale L-angle principal-axis defect: Ixx and Ixy were subnormal but Iyy remained normal, so the prior normalization trigger looked only at the largest tensor component and bypassed geometry normalization. The minor principal moment was quantized; direct I2/c produced a >3% modulus error. In addition, the principal angle rounded to exactly 90°, so `Math.cos(90°)` fabricated a component near 6.1e-17 when the true eigenvector component was about 3e-28. This inflated the major negative extreme-fibre distance by roughly 11 orders of magnitude.
- The L-angle kernel now re-evaluates normalized geometry whenever any of Ixx, Iyy or Ixy is subnormal, retains the normalized principal eigenvalues/length scale, derives a stable major eigenvector directly from the normalized tensor, and uses its components for near-axis extreme-fibre projections. Ordinary 100×80×10 mm L-angle distances and moduli were bit-identical before/after.
- Added a direct Node regression with B=1e-60 mm, H=1e-74 mm, t=1e-100 mm and independent 160-digit Decimal references for four signed principal extreme-fibre distances and four principal moduli. It reproduces both old defects and checks BigInt, no-BigInt and no-DataView paths. Registered Chromium coverage exercises the same fixture at 1280px and 390px.
- Isolated V8 loaded and executed the actual modified production module. All eight Decimal references passed with maximum relative error below 1.4e-15; no-BigInt and no-DataView paths matched; ordinary L-angle outputs remained bit-identical. Full local repository Node/Playwright suites are unavailable because the checkout is not mounted; fresh exact-head GitHub Actions are required.
- The change is limited to the separate Truss FEM source, tests and contract; no root standalone bundle change is required. The living plan/NEXT FIVE, execution ledger and changelog are updated in the same atomic commit.
- PR #191 remains blocked: zero independent submitted reviews; repository rulesets are empty; branch-protection reads return HTTP 403 to the connected integration. No merge, direct main update or safeguard bypass.
- Latest main Quality [#45360386408](https://github.com/saeedsai/ProMathStudio/actions/runs/45360386408) passed 218/218 and GitHub Pages [#45360367251](https://github.com/saeedsai/ProMathStudio/actions/runs/45360367251) completed build/status/deploy successfully on unchanged main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5` (24-Nov-2026). Current dev changes are not live.
- Frozen historical MATLAB inventory remains **166 gaps / 95 partial**; no baseline counts changed.

### NEXT FIVE — 30 November 2026

1. **P0 — Release PR #191 only after every governance gate is verifiable.** Acceptance: eligible independent approval; verifiable main protection requiring Quality and forbidding direct push/force/deletion; complete diff review; identical exact PR-head Push/PR Quality green; ordinary dev-to-main PR merge; successful main Quality, Pages deployment and hosted project save/import smoke.
2. **P1 — Finish seven-shape Truss FEM reference/UI validation.** Acceptance: independent Decimal area/centroid/Ixx/Iyy/Jp/rp/Sx/Sy/rx/ry and signed-face references for all seven shapes; L-angle principal axes/radii/moduli at normal, subnormal and mixed normal/subnormal tensor scales; thin-wall/cavity and sub-ULP arithmetic; mixed-scale reactions/energy; mechanism rejection; Euler readiness/CSV; desktop/390px browser regressions.
3. **P1 — Complete Data Tables XLSX ZIP integrity (bundle-dependent; defer until standalone `index.html` is retrievable).** Acceptance: stored/DEFLATE and signed/unsigned data-descriptor round-trips; end-record/per-entry disk-start checks; CRC/local-header/data-descriptor matching; overlap, traversal, duplicate-entry and expansion attacks rejected before workbook mutation; invalid workbook relationships rejected; source/standalone parity.
4. **P1 — Complete saved-project compatibility and rollback (bundle-dependent).** Acceptance: v1/v2 and legacy/partial round-trips; injected failures at each restore stage; exact in-memory and accessible-localStorage rollback; explicit incomplete-snapshot reporting; desktop/390px tests and standalone/module parity.
5. **P1 — Advance Matrix Workbench foundation (bundle-dependent).** Acceptance: editable rectangular grids; add/subtract/multiply/transpose; determinant/inverse/rank/RREF and Ax=b; dimension mismatch, singularity, empty and ill-conditioned cases; independent numerical references; accessible desktop/mobile browser regressions.

---

## Latest checkpoint — 30 November 2026, 06:03 CET — RETAIN SUBNORMAL L-ANGLE PRINCIPAL FACE MODULI

- Starting refs verified: dev `aa93b197fa48f1d2f73cb6185de4ef5a9791557e`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; main...dev = 201 ahead / 0 behind. Exactly two branches (dev/main). PR #191 is open, mergeable and synchronized at the starting head (201 commits, 56 changed files); independent submitted reviews: 0.
- Starting exact-head Push Quality [#46352144768](https://github.com/saeedsai/ProMathStudio/actions/runs/46352144768) and PR Quality [#46352151607](https://github.com/saeedsai/ProMathStudio/actions/runs/46352151607) both completed successfully on `aa93b197fa48f1d2f73cb6185de4ef5a9791557e`: 218/218 steps, zero failures and zero skipped steps. No exact-head CI blocker remained.
- Read root AGENTS, current hourly plan, frozen 26-Oct inventory, latest ledger/changelog, current refs, PR/reviews and exact-head workflow evidence. The inventory baseline remains 166 gaps / 95 partial. The root standalone `index.html` fetch still returns an empty content payload; bundle-dependent changes remain deferred. Truss FEM is an adjacent standalone page/script.
- Found a verified subnormal-scale L-angle principal-modulus defect in the existing normalized-tensor path. For B=1e-80 mm, H=8e-81 mm, t=1e-81 mm, dimensional principal moments round to 2.1e-322 and 5e-323 mm⁴. Dividing those quantized values by signed principal extreme-fibre distances produced errors of about 0.58% and 1.03%, despite representable, geometry-determined moduli.
- Retained the normalized principal eigenvalues and their length scale when the L-angle tensor is recomputed from normalized geometry. Principal positive/negative face moduli now restore L⁴ and divide by the physical face distance through the existing exponent-safe positive product/quotient accumulator. Ordinary sections keep their original direct binary64 moment/distance path.
- Added four 120-digit exact-binary64 Decimal references for major/minor positive/negative principal moduli to the direct Node regression and registered Chromium regression at 1280px and 390px. The test also reproduces the former >0.5% direct-division error. Updated the Structural Truss FEM contract.
- Isolated V8 loaded the production module from the starting exact head with the patch applied in memory; all four principal moduli matched the Decimal references within 5e-13 relative tolerance, while the ordinary L-angle path remained bit-identical. Node regression source syntax compiled. Full repository Node/Playwright tests remain unavailable because no local checkout is mounted; fresh exact-head GitHub Actions are required.
- Seven files are updated in one atomic dev commit: FEM source, direct Node test, registered browser test, Structural Truss contract, living plan/NEXT FIVE, execution ledger and changelog. No root bundle change is required.
- PR #191 remains blocked: zero independent submitted reviews; branch-protection GET returns HTTP 403 to the connected integration; repository rulesets are empty. No merge, direct main update or safeguard bypass.
- Main Quality and Pages last known successful evidence remains #45360386408 and #45360367251 on unchanged main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5` (24-Nov-2026); no current dev changes are deployed.

### NEXT FIVE — 30 November 2026

1. **P0 — Release PR #191 only after every governance gate is verifiable.** Acceptance: eligible independent approval; verifiable main protection requiring Quality and forbidding direct push/force/deletion; complete diff review; identical exact PR-head Push/PR Quality green; ordinary PR merge; successful main Quality, Pages deployment and hosted project save/import smoke.
2. **P1 — Finish seven-shape Truss FEM reference/UI validation.** Acceptance: independent Decimal area/centroid/Ixx/Iyy/Jp/rp/Sx/Sy/rx/ry and signed-face references for all seven shapes; L-angle principal axes/radii and all four principal face moduli at normal and subnormal scales; thin-wall/cavity and sub-ULP arithmetic; mixed-scale reactions/energy; mechanism rejection; Euler readiness/CSV; desktop/390px browser regressions.
3. **P1 — Complete Data Tables XLSX ZIP integrity (bundle-dependent; defer until standalone `index.html` is retrievable).** Acceptance: stored/DEFLATE and signed/unsigned data-descriptor round-trips; end-record/per-entry disk-start checks; CRC/local-header/data-descriptor matching; overlap, traversal, duplicate-entry and expansion attacks rejected before workbook mutation; invalid workbook relationships rejected; source/standalone parity.
4. **P1 — Complete saved-project compatibility and rollback (bundle-dependent).** Acceptance: v1/v2 and legacy/partial round-trips; injected failures at each restore stage; exact in-memory and accessible-localStorage rollback; explicit incomplete-snapshot reporting; desktop/390px tests and standalone/module parity.
5. **P1 — Advance Matrix Workbench foundation (bundle-dependent).** Acceptance: editable rectangular grids; add/subtract/multiply/transpose; determinant/inverse/rank/RREF and Ax=b; dimension mismatch, singularity, empty and ill-conditioned cases; independent numerical references; accessible desktop/mobile browser regressions.

---

## Latest checkpoint — 30 November 2026, 05:01 CET — CORRECT SMALL-CAVITY HOLLOW-RECTANGLE MOMENT ROUNDING

- Starting refs verified: dev `46c3bd647ae263497e9b97374e959e1866be9483`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; compare main...dev = 200 ahead / 0 behind. Exactly two branches (dev/main). PR #191 is open, mergeable and synchronized at the starting head (200 commits, 56 changed files); independent submitted reviews: 0.
- Starting exact-head Push Quality [#46344991946](https://github.com/saeedsai/ProMathStudio/actions/runs/46344991946) and PR Quality [#46344997924](https://github.com/saeedsai/ProMathStudio/actions/runs/46344997924) both passed 218/218 on `46c3bd647ae263497e9b97374e959e1866be9483`, zero failures and zero skipped steps. Truss browser, analytical-reference and responsive steps all passed. No exact-head CI blocker remained.
- Read root AGENTS, the living plan, frozen 26-Oct inventory, unified master plan, engineering architecture/toolbox catalog, Structural Truss contract, Quality workflow, PR/reviews and current main deployment evidence. The root standalone `index.html` fetch returned an empty content payload, so XLSX, saved-project and Matrix bundle-dependent edits remain deferred; Truss FEM is an adjacent standalone page/script and can be changed without bundle edits.
- Found a reproducible one-ulp small-cavity hollow-rectangle error. The BigInt path previously rounded the complete outer and inner fourth-power moments separately, then exactly summed those rounded values. For a high-aspect binary64 fixture, this gave Iyy=`6.150437836319074e-172` instead of the 200-digit Decimal reference `6.150437836319073e-172`; the derived Sy was also one ulp high.
- The small-cavity BigInt/DataView path now exact-accumulates the products of the rounded outer/inner areas and their squared-dimension/12 factors before rounding the full moment difference. If a pair factor is not representable, the existing direct-contribution/split-factor path remains. Browsers without BigInt or DataView retain the existing compensated compatibility path.
- Added a direct Node regression for B=`4.634206445995948e-84` mm, H=`7.549791027378606e79` mm, bi=`1.9021121989915716e-84` mm and hi=`1.9369554880863008e79` mm. It asserts the 200-digit Decimal references for area, Ixx, Iyy, Sx and Sy, verifies no-BigInt/no-DataView parity, immutability and the existing small-cavity reference. Registered Chromium coverage verifies the same Iyy/Sy values at 1280px and 390px.
- Isolated V8 compiled the modified production module and Node test source; actual production-module execution passed the BigInt and no-BigInt/no-DataView paths. The existing B=H=1 mm small-cavity fixture remained unchanged. Full repository Node/Playwright execution is not available locally because the checkout is absent; fresh exact-head GitHub Actions are required.
- One atomic seven-file dev commit updates FEM source, Node test, registered browser test, Structural Truss contract, living plan/NEXT FIVE, execution ledger and changelog. Root `index.html` is not part of this standalone Truss change.
- PR #191 remains blocked: zero independent submitted reviews; both branches report `protected=false`; repository rulesets are empty; branch-protection GET returns HTTP 403 to the connected integration. No merge, direct main update or safeguard bypass.
- Main Quality [#45360386408](https://github.com/saeedsai/ProMathStudio/actions/runs/45360386408) and Pages deployment [#45360367251](https://github.com/saeedsai/ProMathStudio/actions/runs/45360367251) remain successful on unchanged main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`, last run 24-Nov-2026. Current dev changes are not live.
- Frozen historical MATLAB inventory remains **166 gaps / 95 partial**; no baseline counts changed.

### NEXT FIVE — 30 November 2026

1. **P0 — Release PR #191 only after every governance gate is verifiable.** Acceptance: eligible independent approval; verifiable main protection requiring Quality and forbidding direct push/force/deletion; complete diff review; identical exact PR-head Push/PR Quality green; ordinary dev-to-main PR merge; successful main Quality, Pages deployment and hosted project save/import smoke.
2. **P1 — Finish seven-shape Truss FEM reference/UI validation (feasible on adjacent standalone assets).** Acceptance: independent Decimal area/centroid/Ixx/Iyy/Jp/rp/Sx/Sy/rx/ry and signed-face references for all seven shapes; L-angle principal axes/radii/moduli; thin-wall/cavity and sub-ULP arithmetic; mixed-scale reactions/energy; mechanism rejection; Euler readiness/CSV; 1280px/390px browser regressions.
3. **P1 — Complete Data Tables XLSX ZIP integrity (blocked until standalone root `index.html` can be retrieved).** Acceptance: stored/DEFLATE and signed/unsigned data-descriptor round-trips; end-record/per-entry disk-start checks; CRC/local-header/data-descriptor matching; overlap, traversal, duplicate-entry and expansion attacks rejected before workbook mutation; invalid workbook relationships rejected; source/standalone parity.
4. **P1 — Complete saved-project compatibility and rollback (blocked until standalone bundle access).** Acceptance: v1/v2 and legacy/partial round-trips; injected failures at each restore stage; exact in-memory and accessible-localStorage rollback; explicit incomplete reporting when snapshots are unavailable; desktop/390px tests and standalone/module parity.
5. **P1 — Advance Matrix Workbench foundation (blocked until standalone bundle parity is accessible).** Acceptance: editable rectangular grids; add/subtract/multiply/transpose; determinant/inverse/rank/RREF and Ax=b; dimension mismatch, singularity, empty and ill-conditioned cases; independent numerical references; accessible desktop/mobile browser regressions.

---

## Latest checkpoint — 30 November 2026, 03:56 CET — PRESERVE SUBNORMAL TRUSS WORK AND ENERGY

- Starting refs verified: dev `3176f553f6ca5813c7cb46970a289a9e9d19da46`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; main...dev = 199 ahead / 0 behind. Exactly two branches (dev/main). PR #191 is open, mergeable and synchronized at the starting dev head (199 commits, 56 changed files); independent submitted reviews: 0.
- Exact starting-head Push Quality [#46341916932](https://github.com/saeedsai/ProMathStudio/actions/runs/46341916932) and PR Quality [#46341923707](https://github.com/saeedsai/ProMathStudio/actions/runs/46341923707) both completed successfully on `3176f553f6ca5813c7cb46970a289a9e9d19da46`: 218/218 steps, zero failures and zero skipped steps. Truss FEM steps 212, 214 and 215 passed in both. No exact-head CI blocker remained at the start of this iteration.
- Continued the P1 Truss numerical-validation queue. The solver previously formed every external-work term as `F[i] * u[i]` and every elastic-energy term as `force * extension / 2` before summing. Forty individually underflowing products can have a representable aggregate; the previous code silently reported zero external work and zero elastic energy for the synthetic fixture.
- Extended `finiteSignedProductSum` with an optional binary power-of-two scale. It detects underflow/overflow both before and after that scale, preserves the established direct binary64 path for ordinary products, and passes range-lost factors to the exact product accumulator. The BigInt integer base offset and exponent-bucketed compatibility fallback both apply the scale before final rounding. Solver external work now uses exact signed force–displacement products; elastic energy uses the same path with an internal factor of 1/2.
- Added a Node regression and registered Chromium regression for 40 stable parallel bars. Each load and displacement is 1e-162 in SI, so each direct product rounds to zero; the aggregate external work is 8 minimum-subnormal units and elastic energy is 4 units. Both must produce zero energy residual/error. Positive exact, no-BigInt and no-DataView paths are covered at Node and desktop/390px browser widths.
- Isolated V8 loaded the actual starting production FEM module, reproduced the old zero-work/zero-energy result, then executed the patched production module. Normal, no-BigInt and no-DataView paths all returned elastic energy `4 × Number.MIN_VALUE`, zero energy residual/error and zero equilibrium residual. Existing triangle/bar example elastic energy, energy residual and energy error remained bit-identical. Full local repository Node/Chromium execution is unavailable because the checkout is not mounted; exact-head Actions are required.
- The change is limited to the separate Truss FEM source/script and tests; no root standalone `index.html` bundle change is required. Structural Truss contract, living plan/NEXT FIVE, execution ledger and changelog are updated in the same atomic dev commit.
- PR #191 remains blocked: zero independent submitted reviews; both branches report unprotected; repository rulesets are empty; branch-protection read returns HTTP 403 to the connected integration. No merge, direct main update or safeguard bypass.
- Main Quality [#45360386408](https://github.com/saeedsai/ProMathStudio/actions/runs/45360386408) and Pages deployment [#45360367251](https://github.com/saeedsai/ProMathStudio/actions/runs/45360367251) remain successful on unchanged main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`, last deployed 24-Nov-2026. Current dev changes are not live.
- Frozen historical MATLAB inventory remains **166 gaps / 95 partial**; no baseline counts changed.

### NEXT FIVE — 30 November 2026

1. **P0 — Release PR #191 only after every governance gate is verifiable.** Acceptance: eligible independent approval; verifiable main protection requiring Quality and forbidding direct push/force/deletion; complete diff review; identical exact PR-head Push/PR Quality green; ordinary dev-to-main PR merge; successful main Quality, Pages deployment and hosted project save/import smoke.
2. **P1 — Complete Data Tables XLSX ZIP integrity (bundle-dependent; defer modular edits until standalone `index.html` is retrievable).** Acceptance: stored/DEFLATE and signed/unsigned data-descriptor round-trips; end-record and per-entry disk-start checks; CRC/local-header/data-descriptor matching; overlap, traversal, duplicate-entry and expansion attacks rejected before workbook mutation; invalid workbook relationships rejected; source/standalone parity.
3. **P1 — Complete saved-project compatibility and rollback (bundle-dependent; defer until standalone `index.html` is retrievable).** Acceptance: v1/v2 and legacy/partial round-trips; injected failures at each restore stage; exact in-memory and accessible-localStorage rollback; explicit incomplete reporting when snapshots are unavailable; desktop/390px tests and standalone/module parity.
4. **P1 — Finish seven-shape Truss FEM reference/UI validation.** Acceptance: independent Decimal section references for all seven shapes; L-angle principal axes; thin-wall/cavity and sub-ULP arithmetic; mixed-scale reactions plus exact subnormal external-work/elastic-energy aggregation in BigInt/no-BigInt/no-DataView paths; mechanism rejection; Euler readiness/CSV labels; 1280px/390px browser regressions.
5. **P1 — Advance the interactive Matrix Workbench foundation (bundle-dependent; defer modular edits until standalone parity is verifiable).** Acceptance: editable rectangular grids; add/subtract/multiply/transpose; determinant/inverse/rank/RREF and Ax=b; dimension mismatch, singularity, empty and ill-conditioned cases; independent numerical references; accessible desktop/mobile browser regressions.

---

## 30 November 2026, 03:21 CET — Verify adjacent-exponent Truss moment cancellation

- Starting dev `6dc96c09327996d11a8d6f75c47bd6af935cb8ce`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 198 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, 198 commits and 56 changed files; independent reviews: 0.
- Exact starting-head Push Quality #46339651326 and PR Quality #46339658186 both passed 218/218, zero failures/skips; Truss steps 212, 214 and 215 passed.
- Extended the Truss applied-moment fallback regression from same-bucket cancellation to cross-exponent cancellation: one overflowing product is cancelled by two opposite half-sized products in the adjacent lower exponent bucket, leaving a finite `9.999999999999999e215 N·m` residual. Added positive/negative cases for BigInt, no-BigInt and no-DataView paths; genuine final overflow remains rejected.
- Optimized the compatibility accumulator to merge bucket sum/correction directly rather than allocate a temporary two-element array for each occupied exponent bucket; high-to-low ordering and cancellation reset are unchanged.
- Isolated Node V8 harness passed cross-bucket positive/negative residuals, same-bucket cancellation and genuine overflow rejection; `node --check` passed. No local repository checkout, so full Node/Chromium suite is not claimed; new exact-head Actions are pending.
- One atomic six-file dev commit updates FEM source, direct regression, Structural Truss contract, plan, ledger and changelog. No root bundle edit; Truss remains an adjacent standalone page/script.
- PR #191 remains blocked by zero independent reviews, both branches unprotected, empty rulesets and branch-protection read HTTP 403. No merge/direct main update.
- Main Quality #45360386408 and Pages #45360367251 last succeeded on unchanged main on 24-Nov-2026; this dev change is not deployed. Historical inventory remains 166 gaps / 95 partial.

### NEXT FIVE

1. P0 PR #191 governance/release: independent approval, verifiable main protection, full diff review, exact-head green Quality, ordinary PR merge, main Quality, Pages and hosted save/import smoke.
2. P1 XLSX ZIP integrity: descriptors/CRC/local-header matching, overlap, traversal, duplicates, expansion limits and transactional no-mutation; synchronized standalone parity.
3. P1 Saved-project rollback: v1/v2/legacy round-trips, injected failures, exact memory/storage rollback, incomplete snapshot reporting and desktop/mobile parity; synchronized standalone parity.
4. P1 Truss FEM: Decimal references for all seven shapes, L-angle principal axes, thin-wall/sub-ULP cases, mixed-scale reactions/energy, same/cross-exponent applied-moment cancellation in BigInt/no-BigInt/no-DataView paths, mechanism rejection, Euler readiness/CSV and 1280/390px browser.
5. P1 Matrix Workbench: rectangular editable matrices, arithmetic, determinant/inverse/rank/RREF/Ax=b, dimension/singularity/conditioning tests and responsive UI; defer modular edits until bundle access.

---

## 30 November 2026, 02:54 CET — Preserve small finite applied moments in compatibility fallback

- Starting dev `3be970987a76b38a7ca421d5332f662584e4dbc7`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; exactly 197 commits ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, 197 commits and 56 changed files; independent reviews: 0.
- Exact starting-head Push Quality #46332520586 and PR Quality #46332525389 both passed 218/218, zero failures/skips.
- Found that the no-BigInt/no-DataView product-sum fallback globally normalized both factors. A low product could underflow to zero before large equal/opposite products cancelled, losing a representable final applied moment.
- Replaced that fallback with exponent-bucketed compensated accumulation; preserved bucket corrections and restarts the scale after exact cancellation. BigInt path and genuine overflow validation remain unchanged.
- Added a direct Node regression for a low positive/negative residual after two overflowing opposite products, exercising BigInt, no-BigInt and no-DataView paths.
- Isolated V8 executed the modified production module and passed the positive/negative compatibility cases. A minimal ASCII TextEncoder/TextDecoder polyfill was used only because the host isolate lacks those globals. Full local Node/Chromium suites are unavailable without a checkout; new exact-head Push/PR Quality is pending.
- One atomic six-file dev commit: FEM source, Node regression, Structural Truss contract, hourly plan, execution ledger and changelog. No root bundle edit; Truss FEM is an adjacent standalone page/script.
- PR #191 remains blocked by zero independent reviews, both branches unprotected, empty rulesets and branch-protection read HTTP 403. No merge/direct main update.
- Main Quality #45360386408 and Pages #45360367251 last succeeded on unchanged main on 24-Nov-2026; this dev change is not deployed. Historical inventory remains 166 gaps / 95 partial.

### NEXT FIVE

1. P0 PR #191 governance/release: independent approval, verifiable main protection, exact-head green Quality, ordinary PR merge, main Quality, Pages and hosted save/import smoke.
2. P1 XLSX ZIP integrity: descriptors/CRC/local-header matching, overlap, traversal, duplicates, expansion limits and transactional no-mutation; synchronized standalone parity.
3. P1 saved-project rollback: v1/v2/legacy round-trips, injected failures, exact memory/storage rollback, incomplete snapshot reporting and desktop/mobile parity.
4. P1 Truss FEM validation: Decimal references for all seven shapes, L-angle principal axes, thin-wall/sub-ULP cases, mixed-scale reactions/energy, compatibility fallback cancellation, mechanism rejection, Euler readiness/CSV and 1280/390px browser.
5. P1 Matrix Workbench: rectangular editable matrices, arithmetic, determinant/inverse/rank/RREF/Ax=b, dimension/singularity/conditioning tests and responsive UI; defer modular edits until bundle access.

---

## 30 November 2026, 01:54 CET — Preserve finite applied moments when individual cross-products overflow

- Starting dev `52fe9d6271f418738f3e14d68cb2d748092a4abf`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 196 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, 196 commits / 56 changed files; zero independent reviews.
- Exact-head Push Quality #46326219803 and PR Quality #46326223114 both passed 218/218 with zero failures/skips on the starting SHA; Truss steps 212, 214 and 215 passed.
- Found that `finiteSignedProductSum` rejected an individually overflowing (xF_y) or (-yF_x) term before considering cancellation. This rejected valid finite global moments.
- Changed only range-lost terms (overflow/underflow) to use the exact binary-product accumulator; ordinary finite products retain their established rounded values. The no-BigInt scaled fallback remains, and genuine non-finite final moments still fail.
- Added a Node regression where two (sim10^{403}) opposite products cancel and a separate term leaves a finite (10^{203},mathrm{N,m}) result. The test exercises BigInt and compatibility fallback; the existing genuine-overflow rejection remains.
- Updated the Structural Truss contract, living plan and changelog. Six files are committed atomically on existing dev; no root bundle edit is required.
- Local checkout/Node/Chromium are unavailable. Fresh exact-head Push and PR Quality must certify the new commit. No merge/deployment. Main Quality #45360386408 and Pages #45360367251 last succeeded on unchanged main on 24-Nov-2026. Historical inventory remains 166 gaps / 95 partial.

## 30 November 2026, 00:54 CET — Fix Truss section CSV BOM assertion using raw Blob bytes

- Starting dev `8be02ef7790372ff4cfdcb750e825f102d9fd63b`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; compare main...dev = 195 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, 195 commits / 56 changed files; zero independent reviews.
- Exact-head Push Quality [#46321516229](https://github.com/saeedsai/ProMathStudio/actions/runs/46321516229) and PR Quality [#46321521814](https://github.com/saeedsai/ProMathStudio/actions/runs/46321521814) both failed at Truss browser step 215. The Node Truss suite passed 122/122. The PR job log pinpoints the false BOM expectation at `tests/smoke_truss_fem.py:1402`.
- Diagnosis: `Blob.text()` consumes a leading UTF-8 BOM during decoding, so the test was asserting on the wrong representation. The production `downloadCsv()` already prepends U+FEFF to the Blob content; the raw file was not missing its BOM.
- Fixed the browser regression to inspect `Blob.arrayBuffer()`, assert leading bytes `EF BB BF`, decode the remaining CSV body, verify no additional U+FEFF appears, and preserve the existing header/CRLF/content/all-shape/mobile/non-mutation assertions. No production behavior was changed and no assertion was weakened.
- Isolated Node check passed: Blob raw prefix `[239,187,191]`; Blob.text() strips the leading U+FEFF; decoding after the verified prefix preserves CRLF and CSV content.
- Four-file atomic commit updates the browser regression, hourly plan, execution ledger and changelog together. Full local Python/Chromium suite is unavailable because the execution workspace has no repository checkout; fresh exact-head Push/PR Quality is pending.
- PR #191 remains blocked by zero independent reviews, empty rulesets and branch-protection read HTTP 403. No merge/direct main update. Latest main Quality #45360386408 and Pages #45360367251 succeeded on unchanged main on 24-Nov-2026. Historical inventory remains 166 gaps / 95 partial.

## 29 November 2026, 23:56 CET — Correct section CSV BOM/CRLF regression literals

- Follow-up review found the Python smoke assertions used two literal backslashes, so they would compare `\\r\\n` text rather than real CRLF. Corrected the regression to assert the actual UTF-8 BOM and CRLF output; production serialization was already correct.
- Fresh exact-head Push/PR Quality is required for this regression correction.

## 29 November 2026, 23:56 CET — Export seven-shape Truss section properties as CSV

- Starting dev `ea2717758bfeabc2085f5a1d0c43ca8a6d801346`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 192 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, 192 commits and 56 changed files; zero independent reviews.
- Verified exact-head Push #46315856134 and PR #46315862736 both passed 218/218 with zero failures/skips on the starting SHA.
- Added a geometry-only section-property CSV export to the standalone Truss Studio helper. It uses the same canonical section input path as the apply action, reports all seven shapes and all common properties, adds L-angle principal values, explicitly marks unavailable metrics, and documents that Jp is not a torsional constant.
- Added registered Chromium coverage for all seven shapes, L-angle principal rows, mobile visibility, one-BOM/CRLF/shortest-round-trip output, the overflowing-Jp/finite-rp boundary, and non-mutation of member inputs.
- Updated the Structural Truss contract, living plan and changelog. No root bundle edit is required because Truss Studio is an adjacent standalone page.
- Post-commit isolated validation passed: the complete Truss UI source syntax-compiled in V8; the actual FEM kernel executed; the extracted production `readSectionProperties` and `exportSectionPropertiesCsv` functions ran for all seven shapes. The harness verified filenames, one UTF-8 BOM, CRLF records, Jp caveat, L-angle principal rows, and the large-circle case where Jp is unavailable while rp remains finite. Full Playwright remains pending exact-head Actions because no local checkout is mounted.
- Exact-head Push #46321370320 and PR #46321376216 were both at 7/217 successful steps, zero failures/skips, on `2e4a697825d17bce537b5d770c87cbd012041f1a`; new final-head Actions are required after this documentation checkpoint.
- PR #191 remains blocked by zero independent reviews, unprotected branches, empty rulesets and branch-protection read HTTP 403. No merge/direct main update. Main Quality and Pages last succeeded on unchanged main on 24-Nov-2026. Historical inventory remains 166 gaps / 95 partial.

## 29 November 2026, 21:59 CET — Reject non-regular toolbox file inputs

- Starting dev `11861c15069fafa4345b53b86897694af0bc17f7`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 190 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, 190 commits and 56 changed files; zero independent reviews.
- Verified exact-head Push #46304118615 and PR #46304122672 both passed 218/218 with zero failures/skips on the starting SHA.
- Found that catalog and registry-output reads could block indefinitely when a path was replaced with a FIFO. Added shared `read_regular_text` using nonblocking/no-follow flags where supported and descriptor-level regular-file validation. Applied it to catalog parsing, atomic writer's original/concurrent reads and `--check`.
- Added FIFO regressions for catalog parsing, atomic output writes and CLI check. Existing symlink, path traversal, deterministic output, concurrent-edit and mode-preservation tests remain.
- Isolated filesystem harness passed regular/newline behavior, FIFO rejection, directory rejection and final symlink no-follow. Full repository suite pending exact-head Actions because no local checkout is mounted.
- Six-file atomic dev commit includes source, both tests, living plan, ledger and changelog. No root bundle edit required.
- PR #191 remains blocked by zero independent reviews and unverifiable branch protection (GET 403); rulesets empty. No merge/direct main update.
- Main Quality #45360386408 and Pages #45360367251 remain the latest successful evidence on unchanged main from 24-Nov-2026. Historical inventory remains 166 gaps / 95 partial, unchanged.

## 29 November 2026, 20:00 CET — Reject symlinked toolbox catalog inputs

- Starting dev `a4b89858de52daf1d030eb2fb1966c7a83d4981f`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 188 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, 188 commits and 55 files; zero independent reviews.
- Verified exact-head Push #46293889829 and PR #46293895183 both passed 218/218 with zero failures/skips on the starting SHA.
- Found `parse_catalog` followed symlinked Markdown inputs even though registry output writes/checks already reject symlink components. Added the same full-path `has_symlink_component` guard before catalog reads.
- Added direct-file and ancestor-directory symlink regressions; ordinary catalog reads remain supported. Isolated Python harness passed all three path cases.
- Committed source, tests, living plan, ledger and changelog atomically on existing dev. Full repo unittest/Chromium checks await exact-head Actions because no local checkout is mounted.
- PR #191 remains blocked by zero independent reviews and unprotected branches; rulesets empty, branch-protection GET 403. No merge/direct main update.
- Main Quality #45360386408 and Pages #45360367251 remain the latest successful evidence on unchanged main from 24-Nov-2026. Historical inventory remains 166 gaps / 95 partial, unchanged.

## 29 November 2026, 19:01 CET — Stabilize XLSX adversarial fixture structural assertion

- Starting dev `c3d42a9279b2dd32c436daeb498753f599a9c8c3`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 187 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, zero independent reviews.
- Confirmed the browser fixture searches for the actual four-byte ZIP central-directory signature. A Python AST/bytes-literal check yielded bytes [80, 75, 1, 2].
- Replaced an over-escaped structural assertion with a stable check for the signature-search call; the browser fixture retains the actual byte signature, disk-start mutation and workbook-preservation assertion. Production parser and standalone/source parity are unchanged.
- Prior exact-head Push #46293675580 and PR #46293680765 were still installing browser dependencies; fresh exact-head runs required.
- No local checkout/Playwright suite. Main Quality #45360386408 and Pages #45360367251 remain the latest successful evidence on main from 24-Nov-2026. PR #191 still lacks independent review and verifiable branch protection; no merge.
- Frozen historical inventory remains 166 gaps / 95 partial.

## 29 November 2026, 18:59 CET — Correct the XLSX multi-disk adversarial fixture

- Starting dev `c630e76b8eb860ad5068dabc1bb10e141b8850eb`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 186 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, zero independent reviews.
- Post-commit review caught an over-escaped Python byte literal: the fixture searched for literal backslash characters instead of ZIP central-directory signature bytes. Corrected it to `b'PK\\x01\\x02'` and added structural coverage for the exact signature search.
- Production source still rejects nonzero central-directory disk-start metadata; the previous commit keeps source and standalone bundle synchronized. The follow-up is a regression-fixture correction and does not change production behavior.
- First candidate Push #46293325052 and PR #46293329729 were at browser dependency installation with no failures/skips observed; fresh exact-head runs are required after this correction.
- A local zipfile fixture check confirmed the disk-start mutation. No local repository checkout/Playwright suite is available.
- Main Quality #45360386408 and Pages #45360367251 remain the latest successful evidence on main from 24-Nov-2026. PR #191 still has no independent reviews and branch protection is not verifiable; no merge.
- Frozen historical inventory remains 166 gaps / 95 partial.

## 29 November 2026, 18:57 CET — Reject nonzero disk-start metadata in XLSX central-directory entries

- Starting dev `459f2935da3e5aeb90a2234464a28dc646688e33`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 185 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, 185 commits / 55 files, zero independent reviews.
- Both exact-head Push Quality #46288591776 and PR Quality #46288596537 passed 218/218 with zero failures/skips. The latest Truss self-weight browser regressions are therefore certified on the starting head.
- Found that XLSX ZIP end-of-central-directory multi-disk fields were checked but each central-directory entry's disk-number-start field (+34) was ignored. Added explicit rejection of nonzero values before decompression.
- Added a malicious ZIP fixture mutating a valid entry's disk-start field to 1, asserting import rejection and exact preservation of the prior workbook. Added a structural regression, synchronized the embedded standalone importer with the modular source, and documented the single-disk rule.
- Isolated Python fixture check confirmed a normal ZIP entry starts on disk 0 and the mutation changes only the central entry's disk-start field to 1. No local checkout is mounted; full unittest/Chromium execution remains pending on new exact-head Actions.
- Main Quality #45360386408 and Pages #45360367251 remain successful on unchanged main from 24-Nov-2026. PR #191 remains open; zero independent reviews, both branches unprotected, rulesets empty, branch-protection GET 403. The integration exposes no branch-protection write action; no merge/direct main update.
- Frozen historical inventory remains 166 gaps / 95 partial.

## 29 November 2026, 18:02 CET — Surface collapsed Truss self-weight density status

- Starting dev 2ad26ec9002c3cb89174f5a32024efa1fc828151, main 0d8ac89f7c9177806a266e56b27980c83d2c3ff5; 184 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, 184 commits / 55 files, zero independent reviews.
- Exact-head Push #46285211432 and PR #46285216567 both failed at browser step 215. The 122-test Node Truss suite passed. Both failures were at tests/smoke_truss_fem.py:45.
- Diagnosed test visibility misuse: #self-weight-summary lives inside a collapsed details element; Playwright inner_text() returns empty rendered text. The production partial subtotal was not defective. No assertions were weakened.
- Added visible live summary status for complete density, missing-density count, and unavailable model. Updated browser regression to use text_content() for collapsed body, assert it stays closed, and verify initial 3-missing, complete and edited 1-missing states at 1280px/390px.
- Updated Truss Studio HTML/UI, registered browser smoke, Structural Truss contract, plan, ledger and changelog in one atomic dev commit. Root index.html is not the bundle for this separate Truss Studio page.
- No local checkout; no local Playwright claim. Fresh exact-head Push/PR Quality pending.
- Main Quality #45360386408 and Pages #45360367251 remain the latest verified success on unchanged main from 24-Nov-2026. No merge/deployment.
- Release remains blocked by zero independent reviews, unprotected branches, empty rulesets and branch-protection GET HTTP 403. Frozen inventory remains 166 gaps / 95 partial.

## 29 November 2026, 16:26 CET — Remove duplicated XLSX import tail after exact-head CI failure

- Starting dev `2396b3c67f65f137c1dabc66af6cba0d3cb27e3d`; main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; exactly dev/main. PR #191 open/mergeable/synchronized, zero independent reviews.
- Exact-head Push #46278091248 and PR #46278096417 both failed at structural step 7: 630 tests, one failure, one optional skip. The sole failure was Node parsing of inline script 31 (`promath-xlsx-import`), where a stale duplicate suffix began `)?'` after a complete IIFE closure. Browser suites were skipped.
- Confirmed the source and bundle parity test passed only because both copies contained the same malformed duplicate tail. The corrected first module prefix matched the last passing `d1b88387` source plus only the intended XLSX case-insensitive/absolute-column canonicalization.
- Truncated `src/xlsx-import.js` at its first complete module closure; regenerated the embedded standalone module from that source. Added a direct structural test requiring one terminal closure. Existing XLSX formula, ZIP integrity and transaction tests were retained.
- Inspected `docs/DATA_TABLES.md`: one canonical title; no rewrite needed. Updated this ledger, the living plan and changelog atomically with source/test/bundle.
- Local checkout is absent; no full local unittest/Chromium/build command claimed. New exact-head Push/PR Quality required.
- No merge. Branch-protection read remains HTTP 403, rulesets empty, independent reviews 0. Main SHA remains `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; frozen inventory remains 166 gaps / 95 partial.


## 29 November 2026, 16:00 CET — Correct first XLSX candidate structural failures

- Exact-head Push Quality #46277531228 and PR Quality #46277536965 both failed at step 7. The push run reported two failures and one skipped test out of 630: malformed inline XLSX-import JavaScript and a duplicated Data Tables guide title. Browser suites did not run.
- Replaced the malformed absolute-column return expression with a character-code check and String.fromCharCode(36), preserving the marker while canonicalizing the column and enforcing A1:AF.
- Restored docs/DATA_TABLES.md from the verified parent and reapplied one documentation sentence; the guide has one title. Updated structural assertions accordingly.
- Rebuilt the embedded XLSX import module from the corrected modular source. Existing browser regression cases remain; exact-head Chromium checks are pending.
- One bounded local clone failed with DNS resolution for github.com; no repeated network attempt. Continue through the connected GitHub integration.
- No merge. PR #191 remains open, no independent reviews, branch protection unverifiable; main and Pages remain on their last verified 24-Nov success. Frozen inventory remains 166 gaps / 95 partial.

## 29 November 2026, 15:59 CET — Normalize case-insensitive XLSX formula columns

- Starting dev `d1b88387e7dd7e58fca4df5e783879fb1b9143cc`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; PR #191 open/mergeable/synchronized (177 commits, 54 files), zero independent reviews; exactly dev/main.
- Starting exact-head Push Quality #46266785541 and PR Quality #46266790748 both passed 218/218, zero failures/skips.
- Fixed XLSX import translation: strip optional absolute-column `$` for bounds checks, uppercase case-insensitive Excel column letters, enforce A1:AF, and preserve absolute column/row markers in canonical output.
- Added browser coverage for lowercase, absolute, qualified, quoted-sheet, mixed-range and string-literal references; added rejection of absolute out-of-grid `$ag2` and `$XFD2`. Extended the structural integrity test.
- Retrieved the 1.33 MB `index.html` blob and synchronized only the embedded XLSX-import module with `src/xlsx-import.js`; source/bundle parity checked before commit.
- Updated Data Tables documentation, this plan, execution ledger and changelog. Frozen 26-Oct inventory remains 166 gaps / 95 partial.
- Isolated V8 tests of the production translation logic passed. No local checkout, so no local Playwright/unittest command claimed; exact-head Push/PR Quality must certify the commit.
- No release: PR #191 still has zero independent reviews; both branches unprotected and rulesets empty; branch-protection read unavailable (403). Main Quality #45360386408 and Pages #45360367251 remain the latest verified success on main from 24-Nov-2026.

## 29 November 2026, 13:55 CET — Preserve negative zero in Truss preview force resultants

- Starting dev `72d3052011f88691f1bda8c1a28b8d9a309f62e8`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 176 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, zero independent reviews.
- Starting exact-head Push Quality #46261481145 and PR Quality #46261486635 both passed 218/218 with zero failures/skips.
- Reproduced `finiteSignedSum([-0, -0])` returning +0 because the compensated same-sign path initializes its accumulator at +0. This caused `inspectJSON().appliedForce` to lose the negative-zero sign when every nodal force term on an axis was -0.
- Added an early return only for a nonempty list whose every term is `Object.is(value, -0)`. Empty and mixed-sign-zero sums still return +0; ordinary nonzero accumulation is unchanged.
- Added Node and registered Chromium tests for both all-negative-zero force axes and mixed +0/-0 axes. Browser test runs at 1280px and 390px.
- Updated standalone `tools/truss-fem.js`, `tests/test_truss_fem.js`, `tests/smoke_truss_fem.py`, Structural Truss documentation, plan, ledger and changelog in one atomic commit. The adjacent Truss script does not require root index.html bundle synchronization.
- Isolated Node harness reproduced old +0 and new -0 behavior; mixed signs, empty terms and ordinary negative sums passed. Full local repo/Playwright checks unavailable because no checkout is mounted. New exact-head Push/PR Quality required.
- Lowercase Excel formula references are a separate identified XLSX issue, but `index.html` fetch returned empty content at 1.3 MB; no modular-only edit was made. Carry to a future bundle-accessible run.
- No merge/deployment: PR #191 has zero independent reviews; branch protection read returns 403, rulesets empty, both branches unprotected. Main Quality #45360386408 and Pages #45360367251 remain the latest verified success on unchanged main from 24-Nov-2026. Historical inventory remains 166 gaps / 95 partial.

## 29 November 2026, 13:03 CET — Preserve the PRODUCT low residual at subnormal half-way points

- Starting dev 918524d623aa4fb8657b2441b4c54d07744bc6e2; main 0d8ac89f7c9177806a266e56b27980c83d2c3ff5; 175 ahead / 0 behind. Exactly dev/main. PR #191 open/mergeable/synchronized, zero independent reviews.
- Starting exact-head Push Quality #46256032857 and PR Quality #46256037438 both passed 218/218 with zero failures/skips.
- Reproduced a compatibility-fallback rounding defect: the exact product Number.MIN_VALUE × 1.5 × (1 + 2^-52) × (1 - 2^-52) is just below 1.5 minimum-subnormal units. BigInt returns one minimum subnormal; the fallback rounded its tiny low residual away when adding it to 0.5 and returned two.
- Changed the fallback to compare the half-way delta before adding the low residual. Exact ties remain ties-to-even; just-below/above cases now select the correct neighboring subnormal.
- Added browser coverage for positive/negative half-min-subnormal signed zero, 1.5/2.5/3.5 exact ties, and just-below/above 1.5 ties. Assertions run through both BigInt/DataView and the no-BigInt/no-DataView compatibility path.
- Updated src/data-tables.js and the standalone index.html embedded module from the same snapshot; source/bundle parity verified. Updated Data Tables documentation, living plan, ledger and changelog.
- Isolated V8 validation: seven explicit cases passed; 50,000 deterministic subnormal products matched the exact BigInt result. Local full Playwright is unavailable because no repository checkout exists in the execution workspace. Fresh exact-head Push/PR Quality pending.
- Main Quality #45360386408 and Pages deployment #45360367251 remain the latest successful production evidence on unchanged main from 24-Nov-2026. Branch protection read is HTTP 403; rulesets empty; both branches unprotected. No merge/deployment. Frozen inventory remains 166 gaps / 95 partial.

## 29 November 2026, 12:10 CET — USE TEST MODULE ARGV FOR REGISTRY CLI FIXTURE

- Exact-head Push Quality #46255856382 failed at structural step 7 after the context-manager syntax fix. The new test raised two subtest errors because it referenced BUILDER_MODULE.sys; the dynamically imported builder does not import sys. The test module already imports sys.
- Changed the fixture to patch sys.argv from the test module. No production code or assertions changed. The PR workflow #46255861303 was still running at the time of inspection; fresh exact-head runs are required after this correction.
- The previous isolated harness passed behavior but incorrectly gave its fake builder a sys attribute. The next local validation will use the actual import boundary.
- Dev parent f20deb5c347fdfe9958b8c9e3294d8b854cf6f0c, main 0d8ac89f7c9177806a266e56b27980c83d2c3ff5; 174 ahead / 0 behind; PR #191 open/mergeable, zero independent reviews; only dev/main, both unprotected; rulesets empty and protection read 403.
- Main Quality #45360390636 and Pages #45360367251 remain successful on unchanged main from 24-Nov-2026. No merge/deployment. Historical inventory remains 166 gaps / 95 partial.
## 29 November 2026, 12:08 CET — REPAIR REGISTRY CHECK-MODE TEST SYNTAX

- Exact-head Push #46255693859 and PR #46255697462 on `f9ab730d0a789dbcf1526cb9cc03796df5b96ad6` both failed at structural/unit step 7. The unittest loader reported a SyntaxError in the newly added test at line 133: a doubled backslash was emitted as a line-continuation marker. The suite discovered 624 tests, with one import error and one optional skip; browser checks were skipped after the structural gate.
- Corrected the test's multi-context-manager syntax using parentheses. No production code, symlink checks, external-file fixtures or assertions were changed or weakened.
- The prior isolated path harness passed normal, direct-link and ancestor-link behavior but did not compile the committed unittest; the CI failure is the authoritative diagnosis. New exact-head Push/PR Quality required.
- Current parent dev `f9ab730d0a789dbcf1526cb9cc03796df5b96ad6`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 173 ahead / 0 behind; PR #191 open/mergeable, zero independent reviews; only dev/main, both unprotected; rulesets empty, protection read 403.
- Main Quality #45360390636 and Pages #45360367251 remain successful on unchanged main from 24-Nov-2026. No merge/deployment. Historical inventory remains **166 gaps / 95 partial**.

## 29 November 2026, 12:02 CET — REFUSE SYMLINKED REGISTRY READS IN CHECK MODE

- Starting dev `36004e8392f4efe21decceaf5abaed282147f011`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; compare 172 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized (172 commits, 54 files), zero independent reviews.
- Starting exact-head Push Quality #46251105151 and PR Quality #46251109285 both passed all 218 steps, zero failures and zero skips. Fresh exact-head checks are required for this change.
- Found that registry `--check` followed a symlinked output path because it performed `exists()` and `read_text()` without applying the existing symlink-component guard.
- Added the guard before check-mode reads and a unittest covering both direct target and ancestor symlinks. External fixtures contain exactly the expected registry bytes, so the test proves the old code would have accepted them; the corrected code must reject without changing external files.
- This build-tool-only fix does not require the application bundle. No local repository checkout is mounted; isolated validation and fresh exact-head GitHub Actions are required.
- Main Quality #45360390636 and Pages #45360367251 remain successful on unchanged main from 24-Nov-2026. No merge/deployment. Release remains blocked by zero independent reviews, unprotected branches, empty rulesets and branch-protection read HTTP 403. Historical inventory remains **166 gaps / 95 partial**.

## 29 November 2026 — CORRECT ATOMIC REGISTRY NEWLINE MODE

- Candidate dev `d2abd46f95f4e861cd9c3bcb1da87dd8a91494a1`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; PR #191 open/mergeable (170 commits, 54 files), zero reviews; exactly dev/main, both unprotected; rulesets empty and protection read unavailable (403).
- Exact-head Push #46245846453 and PR #46245850784 failed at step 5 (registry generation). Code inspection found an over-escaped `newline` argument in the new atomic writer; the new test fixture literals had the same escaping mistake.
- Corrected both source and test newline escapes. Kept atomic replace, fsync, mode preservation, no-op, symlink and concurrent-edit checks intact; no CI gate or assertion was weakened.
- Standalone index.html remains inaccessible at 1,325,406 bytes, so no modular app source/bundle was edited. New exact-head Push/PR Quality must verify the corrected commit.
- Main Quality #45360386408 and Pages #45360367251 remain successful on `0d8ac89f7c9177806a266e56b27980c83d2c3ff5` from 24-Nov-2026. Historical inventory remains **166 gaps / 95 partial**.

## 29 November 2026, 09:57 CET — ATOMIC TOOLBOX REGISTRY PUBLICATION

- Starting dev `5c730ede3db1d2aabb8f9720a98e5190f44a3652`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; PR #191 open/mergeable/synchronized (169 commits, 52 files), zero reviews; exactly dev/main, both unprotected; rulesets empty and branch-protection read unavailable (403).
- Starting exact-head Push #46241706999 and PR #46241711638 both succeeded on `5c730ede3db1d2aabb8f9720a98e5190f44a3652`, 218/218 steps, zero failures/skips.
- Because the 1,325,406-byte standalone `index.html` could not be retrieved, followed the repository fallback and left all application modules/bundle untouched.
- Changed `scripts/build_toolbox_registry.py` to atomically stage/fsync/preserve-mode/compare-and-replace the generated planning registry, refusing symlink targets and concurrent edits; identical output is a no-op.
- Added `tests/test_build_toolbox_registry_atomic_write.py` with replacement, no-op, failed-replace cleanup, concurrent-edit, symlink and generator-wiring assertions. Isolated Python behavioral harness: 4/4 passed. Full repository commands are not locally available because no checkout is mounted.
- New exact-head Push/PR Quality must certify the committed unittest; no merge or Pages deployment. Latest main Quality #45360386408 and Pages #45360367251 remain successful on `0d8ac89f7c9177806a266e56b27980c83d2c3ff5` from 24-Nov-2026.
- Historical inventory remains **166 gaps / 95 partial**. NEXT FIVE refreshed in the living plan.

## 29 November 2026 — SIGNED-ZERO KERNEL FIX; EXACT-HEAD QA PENDING

- Current dev `c4f1c63f00cbe8af10a6ec4c8eee4bf56c40aaa2`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 168 ahead / 0 behind; exactly dev/main. PR #191 sole open PR, open/mergeable/synchronized (168 commits, 52 files), zero submitted reviews. Rulesets empty; main protection read HTTP 403.
- Exact prior Push #46239131686 and PR #46239135282 failed at browser step 85 because shared complex multiplication lost real negative zero when subtracting signed-zero imaginary cross-products.
- Commit 2ad357b fixes real-real multiplication in inline `index.html`; browser smoke adds a direct custom evaluator check plus the existing Data Tables nested PRODUCT/sign-parity cases for native and fallback paths.
- Candidate 2ad357b then failed structural step 7 only because the new static unittest expected `customFunction:Object.is` rather than the browser smoke's `const customFunction = Object.is`. Commit c4f1c63 corrects that source-fragment expectation; no production or browser behavior assertion changed.
- Isolated Node signed-zero, ordinary real-product and non-real complex-product checks passed. No local checkout, so no local full Python/Chromium/build claim.
- Current exact-head Push #46241487187 and PR #46241491107 both target `c4f1c63f00cbe8af10a6ec4c8eee4bf56c40aaa2`; step 7 passed in both. Latest progress: 18/217 Push steps and 17/217 PR steps completed; zero failures/skips observed; full certification pending.
- Main Quality #45360386408 and Pages #45360367251 remain successful on unchanged main from 24-Nov-2026. No merge/deployment. Frozen inventory remains **166 gaps / 95 partial**.

## 29 November 2026 — ALIGN SIGNED-ZERO STRUCTURAL ASSERTION

- Candidate dev `2ad357b42c47b32b0f712c411f516ae1d04e6710`; main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 167 ahead / 0 behind. Exact-head Push #46241208982 and PR #46241212796 failed at structural step 7 (623 tests, one failure, one optional skip).
- Root of the sole failure: the new static unittest expected `customFunction:Object.is(...)`, but the registered browser smoke declares `const customFunction = Object.is(...)`. Browser step 85 was not reached. The production signed-zero kernel fix was not disproved.
- Corrected the structural assertion to match the actual direct evaluator call in the smoke. Kept the browser assertion, expected signed-zero results, native/fallback PRODUCT checks and production code unchanged.
- Fresh exact-head Push/PR Quality required. No merge; PR #191 still has zero reviews and main protection remains unreadable (403). Latest verified main Quality/Pages are from 24-Nov-2026. Historical inventory remains **166 gaps / 95 partial**.

## 29 November 2026, 08:53 CET — FIX SIGNED ZERO IN REAL COMPLEX MULTIPLICATION

- Starting dev `9b9cef77031e7541be1fabbdf8391cf8b8845580`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; compare 166 ahead / 0 behind; exactly dev/main. Root operating contract, plan, frozen inventory, unified roadmap, engineering architecture/catalog, Quality workflow, PR #191, reviews, current Actions and latest main/Pages evidence inspected.
- Exact-head Push Quality #46239131686 and PR Quality #46239135282 both failed at browser step 85 after structural/unit step 7 and browser steps 1–84 passed. Both logs show all four negative-zero checks false; subsequent steps skipped.
- Root cause: the shared complex multiply used `a.re*b.re-a.im*b.im` even for real operands. Unary negation produces imaginary `-0`; subtracting the `-0` imaginary cross-product from the real `-0` turns the result into `+0`. This was upstream of the custom-function result serializer.
- Fixed the shared inline kernel in `index.html` with a real-real fast path that returns `C(a.re*b.re)` when both imaginary parts are zero. General complex multiplication remains unchanged.
- Added a direct `customFunctions.evaluate('NEGZERO',[1])` signed-zero assertion to the registered browser smoke and a structural unittest for the kernel fast path. Existing direct formula, nested PRODUCT, odd/even parity and native/fallback checks remain unchanged.
- Updated `docs/DATA_TABLES.md`, plan, ledger and changelog in the same atomic commit. The top-level shared math engine is inline-only; no modular mirror. Data Tables source/bundle parity is unaffected.
- Isolated Node reproduction: old implementation returns +0; corrected real-real multiplication returns -0. Full local Python/Chromium/build unavailable because no checkout is mounted; fresh exact-head Push/PR Quality must certify the browser and structural tests.
- No merge: PR #191 has zero independent reviews; rulesets empty; main protection read HTTP 403. Main Quality #45360386408 and Pages #45360367251 remain successful on unchanged main from 24-Nov-2026. Frozen inventory remains **166 gaps / 95 partial**.

## 29 November 2026, 08:24 CET — PRESERVE NEGATIVE ZERO THROUGH CUSTOM DATA TABLES FUNCTIONS

- Starting dev `5e4f1094c6cc368e2d2e5f64085e42900ee54340`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 165 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized (165 commits, 52 files), zero independent reviews; both branches unprotected, rulesets empty, main protection read HTTP 403.
- Starting-head Push Quality #46234619146 and PR Quality #46234623277 both passed 218/218 with zero failures/skips. These do not certify the new candidate.
- Found that Data Tables custom-function composition used `String(result)`, which converts a valid `-0` return to `0` before an outer aggregate can preserve PRODUCT sign parity.
- Updated `src/data-tables.js` to serialize negative zero explicitly and synchronized the exact embedded module in `index.html`. Added `NEGZERO(x)=-x*0` browser coverage for direct, nested and even/odd sign parity with both native BigInt/DataView and fallback PRODUCT paths; added the corresponding structural unittest.
- Updated `docs/DATA_TABLES.md`, plan, ledger and changelog atomically with source/tests. Quality workflow already registers unittest discovery and `smoke_sheet_numeric_hardening.py`.
- Isolated V8 serialization/sign-parity checks passed; pre-edit and post-edit source/standalone parity verified. Local checkout absent (`git rev-parse --show-toplevel`); full local Python/Chromium/build not claimed. New exact-head Actions pending.
- Main Quality #45360386408 and Pages #45360367251 remain successful on unchanged main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5` (24-Nov-2026). No merge/deployment. Frozen inventory remains **166 gaps / 95 partial**.

## 29 November 2026 — SCIENTIFIC-NOTATION PARSER FIX FOR RK45 EXACT-HEAD FAILURE

- Starting dev `48940ba5f3758f39c0347d561443a7420d8477a4`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 161 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized (161 commits, 51 files); zero independent reviews; branches unprotected; main protection read HTTP 403.
- Exact-head Push #46219152868 and PR #46219156788 both failed on `48940ba5f3758f39c0347d561443a7420d8477a4` at browser step 126. Step 7, project rollback 105 and XLSX 120–122 passed; subsequent checks were skipped.
- Inspected both job logs and reproduced the root cause from the actual tokenizer: `1e-12` was split into number 1, Euler symbol e, minus and number 12, evaluating as (e-12), not (10^{-12}). The RK45 solver then encountered its legitimate state bound. The remaining-span step-growth clamp is retained; isolated constant-derivative solver tests pass.
- Updated standalone `index.html` tokenizer for signed/unsigned scientific exponents; added Node tokenizer tests and browser numeric/overflow + forward/backward RK45 wide-span assertions. Bare `2e` remains implicit multiplication; non-finite exponent overflow is rejected.
- Updated numerical guide, plan, ledger and changelog atomically with source/tests. Isolated V8 checks are recorded in the run report; no local repository checkout, so no full Python/Chromium/build claim. Fresh exact-head Actions pending.
- Latest main Quality #45360386408 and Pages #45360367251 succeeded on `0d8ac89f7c9177806a266e56b27980c83d2c3ff5` (24-Nov-2026); no newer main deployment. Live Pages fetch unavailable; dev work not live. Historical inventory remains 166 gaps / 95 partial.

## 29 November 2026 — CURRENT RK45 EXACT-HEAD CHECKPOINT

- Starting dev `114fb7c3a1d96fe0e18aa50fd6698dd7b7c7a5b5`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 160 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized (160 commits, 51 files); zero independent reviews; branch-protection read HTTP 403.
- Exact-head Push Quality #46218881249 and PR Quality #46218886702 are running on `114fb7c3a1d96fe0e18aa50fd6698dd7b7c7a5b5`. Latest inspection: 25/217 and 17/217 steps respectively; structural/unit step 7 passed in both; zero failures/skips observed; RK45 browser workload step 126 pending.
- Candidate `4e2db715` fixed a valid 2e12 RK45 interval by clamping adaptive growth to remaining time. Its first exact-head workflows failed only because the unittest expected a success-message substring that did not match the actual printed line. Follow-up `114fb7c3` corrects that message expectation only; all numerical assertions and browser tests remain.
- Isolated V8 on the actual remote source passed forward/backward full-span references (dy/dt=1e-12, 0→2 and 2→0; 3 accepted, 0 rejected). Standalone source/bundle parity passed. Local checkout absent, so no local Python/Playwright/build claim.
- Main Quality #45360386408 and Pages #45360367251 remain the latest successful production runs on `0d8ac89f7c9177806a266e56b27980c83d2c3ff5` (24-Nov-2026). No live deployment of this dev work. Historical inventory remains 166 gaps / 95 partial.

## 29 November 2026 — REPAIR RK45 MAXIMUM-SPAN TEST MESSAGE ASSERTION

- Candidate `4e2db715cb8e5db364f5d5425f52dc99e53225be` failed exact-head Push Quality #46218777308 and PR Quality #46218782221 at the structural/unit gate. Both logs showed one failure among 619 tests: the new test expected `PASS RK45 maximum-span`, while the actual Node script printed `PASS RK45 forward/backward maximum-span step-growth clamp`.
- The numerical regression had already passed its forward/backward state, endpoint, monotonic-grid and attempts accounting assertions; only the final success-message substring differed. Browser smoke steps were not reached after the structural gate failed.
- Corrected the test expectation to match the actual emitted line. Kept all production and numerical/browser assertions unchanged; no CI gate weakened or skipped intentionally.
- The production RK45 change in `src/ode-tools.js` and synchronized standalone `index.html` remains in parent `4e2db715`; this follow-up changes the test plus living plan, ledger and changelog atomically. New exact-head Push/PR Quality required.
- PR #191 remains open with zero independent reviews; branch protection remains unreadable to the integration (HTTP 403). No merge. Main Quality #45360386408 and Pages #45360367251 remain the latest verified successful production runs on main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; dev changes are not live. Historical inventory remains 166 gaps / 95 partial.



## 29 November 2026 — REPAIR RK45 RECOVERY BROWSER FIXTURE

- Starting dev `fed5a08345c3fe35550fe8dd1e1222819d6f3a6e`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; exactly dev/main branches; PR #191 open/mergeable/synchronized, 162 commits and 52 changed files; zero submitted reviews. Both branches report unprotected, rulesets empty, and branch-protection read returns HTTP 403 to the connected integration.
- Exact-head Push Quality #46223531178 and PR Quality #46223535605 both failed at browser step 126 after all earlier checks passed. Both logs point to `tests/smoke_ode_rk45_workload.py:91`, where the recovery export button remained disabled.
- Root cause: the smoke intentionally tested `1/0` after a valid wide-span run, then changed only the derivative to `1`. It retained the wide interval `[-1e12,+1e12]` and initial state 0, whose exact final state is 2e12, outside the solver's 1e12 state bound. The production solver correctly refused to complete the case after bounded stage-overflow retries exhausted its attempt budget; the old “not Repeated RK45” check did not establish success.
- Reset recovery inputs to `t0=0`, `t1=1`, `y0=0`, assert the successful RK45 method and both export buttons enabled, and add a focused unittest to prevent the browser fixture from reusing the wide interval. No production solver behavior or CI gate changed.
- Current checkpoint commits the smoke, direct unittest, living plan, ledger and changelog together in one Git tree/commit on existing dev. Full local Python/Chromium/build tests are unavailable because the checkout is absent; fresh exact-head Actions must certify the browser run.
- Main Quality #45360386408 and Pages #45360367251 remain the latest successful production evidence on unchanged main from 24-Nov-2026. No main merge or deployment. Historical inventory remains 166 gaps / 95 partial, unchanged.


## 29 November 2026 — ALIGN RK45 RECOVERY BROWSER ASSERTIONS

- Exact-head Push #46227583741 and PR #46227588814 both failed at structural/unit step 7. The focused unittest expected both table and graph exports to be asserted by the registered smoke; the smoke only asserted table export. Both logs show this was the sole test failure (621 tests, one optional skip).
- Added the missing Graphs export assertion to the successful bounded recovery path. The earlier fix resets the wide interval to [0,1], y0=0 before solving dy/dt=1, and explicitly checks the successful RK45 method. No production solver behavior or CI gates changed.
- This assertion-alignment follow-up is committed atomically with the updated plan, ledger and changelog on dev. Fresh exact-head Push/PR Quality required; no main merge/deployment. Historical inventory remains 166 gaps / 95 partial.

## 29 November 2026 — REPORT UNAVAILABLE PRE-IMPORT STORAGE SNAPSHOTS

- Starting dev `ce0b2cdbfe921180f5107601d82889b3d7f2bc94`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; compare 164 ahead / 0 behind; exactly dev/main branches.
- Starting exact-head Push Quality #46227775534 and PR Quality #46227780607 both passed all 218 steps on the same starting dev SHA, zero failures/skips. PR #191 remains open/mergeable with zero independent reviews; both branches report unprotected, rulesets empty, branch-protection read 403.
- Corrected a real rollback-reporting defect: inaccessible localStorage snapshot enumeration previously returned null and was silently treated as a successful storage rollback if a later workspace restore failed. The snapshot now retains its original error and rollback explicitly reports incomplete persistent restoration.
- Added a real-origin browser regression: inject one Storage.prototype.key SecurityError during snapshot enumeration, then inject a Data Tables restore failure after mutating an auxiliary key and creating a transient key. Assert prior in-memory project restoration, explicit incomplete-rollback diagnostics, visible persistent mutations when no snapshot exists, and deterministic fixture cleanup.
- Updated PROJECT_FORMAT, the living plan, this ledger and changelog with the source/test change. The standalone inline bridge is updated directly in root index.html; no separate module mirror.
- Isolated JavaScript storage harness passes the normal snapshot/restore and unavailable-snapshot error paths. Full local Python/Chromium/build execution is unavailable because no repository checkout is mounted. New exact-head Push/PR Quality are pending; no merge/deployment.
- Main Quality #45360386408 and Pages #45360367251 remain the latest verified successful production evidence on unchanged main from 24-Nov-2026. Frozen historical inventory remains 166 gaps / 95 partial, unchanged.

## 29 November 2026, 10:59 CET — REJECT SYMLINKED ANCESTORS IN ATOMIC REGISTRY WRITES

- Starting dev 4200ab3d8174e7af12c5958b20cb90f6dbe55ffd, main 0d8ac89f7c9177806a266e56b27980c83d2c3ff5; 171 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized (171 commits, 54 files), zero independent reviews.
- Root contract, living plan, frozen inventory, Unified Master Implementation Plan, Quality workflow, current refs, PR/reviews and latest main/Pages evidence inspected.
- Starting exact-head Push Quality #46246015702 and PR Quality #46246019274 both passed 218/218 with zero failures/skips on dev 4200ab3d8174e7af12c5958b20cb90f6dbe55ffd; the push checkout log confirms the exact SHA and the PR merge ref includes it.
- Found that registry publication rejected symlinks only at the destination and immediate parent. A symlink in an earlier ancestor could redirect the write outside the intended directory.
- Added component-wise absolute-path lstat() checking before staging and before publication. Added a unittest proving that a symlinked ancestor is refused even when the immediate parent is a real directory; no external file or staged temp is created. Existing atomic writer assertions remain.
- Isolated Python checks passed for normal nested output, direct target symlink refusal and nested ancestor symlink refusal. Full repository unittest/build cannot run locally because the checkout is absent.
- No application module or standalone index.html edit; the standalone bundle was unavailable and not required for this build-tool slice. Fresh exact-head Actions pending.
- Branch protection read remains HTTP 403, rulesets empty, PR reviews zero; no merge. Main Quality and Pages remain successful on unchanged main 0d8ac89f7c9177806a266e56b27980c83d2c3ff5 from 24-Nov-2026. Frozen inventory remains 166 gaps / 95 partial.



## 2026-11-29 17:02 CET — Truss FEM lumped self-weight preview

- Starting dev c39badc4814ff334e1ec8ddd6e72add880315e25; main 0d8ac89f7c9177806a266e56b27980c83d2c3ff5; PR #191 open/mergeable, 180 commits ahead, zero independent reviews. Branch protection remains unverifiable (403); no merge attempted.
- Confirmed both starting-head Quality workflows passed all 218 steps with zero failures/skips.
- Added selfWeight to Truss FEM inspection output: standard gravity 9.80665 m/s², per-member m g, exact-remainder half-endpoint vertical nodal loads, known subtotal, complete total only when every density is known, and frozen member/node rows.
- Added the standalone Truss Studio self-weight disclosure with member weights and equivalent nodal Fy. The UI explicitly says preview-only and not applied to the solve. Missing density remains unknown; no silent zero-mass assumption.
- Added Node regression for complete and partial density models, two-member endpoint distribution, applied-force/solver non-mutation and frozen output. Extended registered Playwright smoke for missing/complete density, member and nodal load tables and unchanged applied force at 1280px/390px.
- Updated Structural Truss contract, living plan, ledger and changelog in the same source/test commit. Root index.html was not changed because this is the separate Truss Studio page.
- Local checkout unavailable. Focused V8 checks and exact-head GitHub Actions results are reported in the run checkpoint; full local repository suite is not claimed.
- Historical frozen baseline remains 166 gaps / 95 partial.


## 29 November 2026, 17:29 CET — EXPORT TRUSS SELF-WEIGHT EQUIVALENT JOINT LOADS

- Starting dev `023a580582e477d93f5443a06f6d37fc6c634198`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 181 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized (181 commits, 55 changed files), zero independent reviews.
- Inspected AGENTS.md, living plan, frozen inventory, current Truss source/UI/tests/docs, exact refs, PR/reviews, Quality workflow and main/Pages evidence.
- Starting-head Push Quality #46283883898 and PR Quality #46283890675 were still running at inspection (steps 108/217 and 132/217 respectively), with no failures or skips observed in completed steps. New source/test commit requires fresh exact-head runs.
- Added an accessible Truss Studio action to export equivalent self-weight joint Fy loads as CSV in kN. It recomputes from current editable model inputs, exports one row per joint, includes complete/partial-known-subtotal status and missing-density count, preserves shortest-round-trip numbers and negative zero, and uses the existing single-BOM/CRLF serializer. Invalid density rejects the download; no model load or solver state is mutated.
- Added registered Chromium regression coverage for complete density, missing density, explicit zero density, negative-density refusal, joint order, exact preview/API value parity, BOM/CRLF and signed-zero rows at both existing desktop/mobile viewports.
- Updated Structural Truss documentation, living plan/NEXT FIVE, execution ledger and changelog in the same atomic commit. Truss Studio is a separate standalone page, so root index.html synchronization is not applicable.
- Local checkout probe: `git -C /workspace/ProMathStudio rev-parse --show-toplevel` failed because the path does not exist. No local browser/unit test is claimed; fresh exact-head GitHub Actions are authoritative.
- Main Quality #45360386408 and Pages #45360367251 remain successful on unchanged main from 24-Nov-2026. PR #191 remains blocked by no independent reviews, unprotected branches, empty rulesets and inaccessible branch-protection read. No merge or deployment.
- Historical inventory remains 166 gaps / 95 partial, unchanged.


## 29 November 2026, 17:36 CET — FIX EXACT-HEAD TRUSS SELF-WEIGHT FLOAT ASSERTION

- Starting dev `72a81ecca0b6a08116d1bf6e6aaf28ada8647553`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 182 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized, 182 commits and 55 files; zero independent reviews.
- Exact-head PR Quality #46283890675 failed at step 214. The Node Truss suite ran 122 tests: 121 passed, 1 failed, zero skipped. The sole failure was strict deep equality between a hand-calculated member weight and the exponent-scaled production mass path (expected 153.96440499999997; actual 153.964405).
- Corrected the regression to compare each member's self-weight with the independent hand estimate using the existing 1e-14 relative-tolerance helper, consistent with adjacent total and nodal-load checks. Retained the two-member count, complete/partial data, equilibrium, solver non-mutation and immutable-output assertions. No production algorithm or CI gate was changed.
- The preceding commit `72a81ecca0b6a08116d1bf6e6aaf28ada8647553` adds the self-weight equivalent Fy CSV action and registered desktop/mobile complete/partial/zero/invalid-density browser coverage. Fresh exact-head Push/PR workflows are required for both changes.
- Updated the plan/NEXT FIVE, execution ledger and changelog with the observed failure and correction in the same atomic commit.
- Local checkout remains absent (`/workspace/ProMathStudio`); no local Node/Playwright execution is claimed.
- Main Quality #45360386408 and Pages #45360367251 remain the latest successful evidence on unchanged main from 24-Nov-2026. PR #191 still has zero independent reviews; branches unprotected, rulesets empty, branch-protection read inaccessible. No merge/deployment.
- Historical inventory remains 166 gaps / 95 partial, unchanged.


## 29 November 2026, 17:40 CET — PRESERVE REAL CRLF IN SELF-WEIGHT CSV EXPORT

- Starting dev `5d74c3aebcac298ffec532c5b79231c5a9f1982c`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 183 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized (183 commits, 55 files), zero independent reviews.
- Reviewed the just-added self-weight CSV source and browser test after correcting the exact-head Truss test's binary64 operation-order assertion.
- Found that the exporter used a double-escaped JavaScript newline literal, yielding literal backslash-r/backslash-n text instead of CSV record separators; the first smoke assertion mirrored that mistake.
- Changed row joining and termination to actual CRLF characters, then strengthened the browser regression to assert the actual CRLF terminator and reject stray carriage-return/line-feed characters. Existing BOM count, joint order, exact preview numeric parity, complete/partial/zero density, invalid-density refusal and signed-zero assertions remain.
- Committed the UI source, registered browser test, plan/NEXT FIVE, ledger and changelog in one atomic commit. No root index.html synchronization is needed for the separate Truss Studio page.
- Exact-head runs #46285020905 and #46285026285 for the parent candidate were in progress at step 8 and are superseded; fresh exact-head Push/PR Quality required.
- Local checkout unavailable; no local Chromium/Playwright execution claimed.
- Main Quality #45360386408 and Pages #45360367251 remain the latest successful main evidence from 24-Nov-2026. PR #191 still has zero independent reviews and no verifiable protection; no merge/deployment.
- Historical inventory remains 166 gaps / 95 partial, unchanged.


## 29 November 2026, 20:55 CET — CONFINE TOOLBOX CATALOG PATHS TO DOCS

- Starting dev `1558b63c055d68197ccf44d6ca9fbf6cd84b2571`; main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 189 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized (189 commits, 56 changed files), zero independent reviews.
- Both exact-head Quality workflows for the starting dev SHA passed 218/218 with zero failures and zero skipped steps: Push #46299148338 and PR #46299153684.
- Hardened `scripts/build_toolbox_registry.py::parse_catalog`: after rejecting symlink components, resolve the candidate and require it to remain within the resolved `docs/` root before reading Markdown.
- Added `test_catalog_path_traversal_and_absolute_paths_are_rejected`, covering both `../outside.md` and an absolute external catalog path. Existing normal catalog, direct symlink and ancestor symlink cases remain.
- No application module or standalone `index.html` change; this is a build-tool-only slice. Frozen historical inventory remains 166 gaps / 95 partial.
- Isolated path-containment harness: 4/4 cases passed. Full local repository tests/browser suite unavailable because no checkout is mounted. Fresh exact-head Push/PR Quality is required for this candidate.
- PR #191 remains open; independent reviews 0, rulesets empty, branch-protection read HTTP 403. No merge/direct main update. Main Quality and Pages last succeeded on unchanged main 0d8ac89f on 24-Nov-2026.



## 29 November 2026, 23:00 CET — CLOSE TOOLBOX FILE SYMLINK-SWAP RACE

- Starting dev `268c58c4b91d712624e61fc05c9b31afe091fe0e`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 191 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized (191 commits, 56 changed files), zero independent reviews.
- Inspected root AGENTS, current plan, frozen 26-Oct inventory, unified roadmap, current branch refs, PR/reviews, exact-head Actions and latest main/Pages evidence. Bounded local checkout probe confirmed `/workspace/ProMathStudio` is absent; switched to GitHub integration without repeated DNS retries.
- Current exact-head Push Quality #46309957089 and PR Quality #46309960810 both passed all 218 steps on `268c58c4b91d712624e61fc05c9b31afe091fe0e`, with zero failures and zero skipped steps.
- Hardened `scripts/build_toolbox_registry.py::read_regular_text` for platforms without `O_NOFOLLOW`: after opening, re-check all path components for symlinks and compare final-path `lstat` device/inode to the opened descriptor before reading. This closes final-file and ancestor-directory symlink swap races that descriptor regular-file validation alone does not close.
- Added two tests in `tests/test_build_toolbox_registry_atomic_write.py`, simulating `O_NOFOLLOW=0` and swapping the final file or ancestor directory to an external symlink during `os.open`. Both require rejection and preserve external content.
- Isolated Python harness passed regular CRLF preservation, FIFO rejection, direct-file swap and ancestor-directory swap. Full repository suite is pending fresh exact-head Actions; no local unittest/browser pass is claimed.
- Five-file atomic dev commit includes source, tests, living plan, ledger and changelog. No app bundle edit is required.
- PR #191 remains blocked by zero independent reviews, unprotected branches, empty rulesets and branch-protection read HTTP 403. No merge/direct main update.
- Main Quality #45360386408 and Pages #45360367251 remain the latest successful production evidence on unchanged main from 24-Nov-2026. Historical inventory remains 166 gaps / 95 partial, unchanged.

## 30 November 2026, 08:39 CET — CLARIFY SEVEN-SHAPE SECTION-PROPERTY SCOPE

- Starting refs: dev 664367d15272f620815998e1599e5bcb1ad16da0, main 0d8ac89f7c9177806a266e56b27980c83d2c3ff5; 203 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized (203 commits, 56 files), zero independent reviews. Both branch objects report unprotected; rulesets empty; branch-protection GET 403.
- Exact-head Push Quality #46368406316 and PR Quality #46368412250 both passed 218/218 on 664367d15272f620815998e1599e5bcb1ad16da0, with zero failures/skips. Truss steps 212, 214 and 215 passed in both.
- Bounded local check: /workspace/ProMathStudio absent and git ls-remote failed with Could not resolve host: github.com; stopped local retries and used GitHub integration.
- Updated the standalone Truss section-helper guidance to state the complete seven-shape output scope, explicitly distinguish Jp from a torsional constant, explain signed face moduli/distances, and identify the additional L-angle principal-axis outputs.
- Added a focused Chromium regression to tests/smoke_truss_fem.py: checks all four user-facing scope statements, helper visibility at 390px and no horizontal overflow. Existing all-seven-shape numeric metadata/CSV coverage remains intact.
- Updated docs/STRUCTURAL_TRUSS_FEM.md, this plan/NEXT FIVE and CHANGELOG.md in the same six-file atomic commit. No root index.html change is required because Truss Studio is a separate standalone page.
- Static source/anchor/phrase assertions passed before commit. Full local Python/Playwright is unavailable; new exact-head Push/PR Quality remains pending.
- No merge or deployment. Main Quality #45360386408 and Pages #45360367251 remain successful on unchanged main from 24-Nov-2026. Frozen inventory remains 166 gaps / 95 partial.


## 30 November 2026, 13:03 CET — EXPOSE THE TRUE L-ANGLE PRINCIPAL-AXIS VECTOR

- Starting dev `3e7c99deed25ae29479083a3d95cda0776ffeb26`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; compare 206 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized (206 commits, 56 changed files), zero independent reviews.
- Verified current exact-head Push Quality #46410672875 and PR Quality #46410682368 both completed 218/218, zero failures/skips; Truss steps 212/214/215 passed.
- Exposed the normalized L-angle major principal eigenvector as frozen `principalAxisDirection: {x,y}`. Previously the kernel used the true vector internally for signed face projections but external callers only received the rounded degree angle.
- Added machine-readable DOM x/y attributes, visible vector summary and CSV component rows. The vector remains available when the reported angle rounds to 90° but the true x component is about 3e-28.
- Added Node reference checks for standard and mixed-scale subnormal L-angle geometry, including BigInt/no-BigInt/no-DataView execution paths. Extended Chromium checks for normal metadata/summary/CSV and the subnormal vector CSV. Updated Structural Truss contract, living plan/NEXT FIVE, ledger and changelog in the same atomic commit.
- Local checkout is absent; full local Node/Playwright execution is not claimed. Fresh exact-head Push/PR Quality must certify the new commit.
- PR #191 still has zero independent reviews; both branches unprotected, rulesets empty, branch-protection read HTTP 403. No merge/deployment. Main Quality #45360386408 and Pages #45360367251 last succeeded on unchanged main 0d8ac89f on 24-Nov-2026.
- Historical inventory remains 166 gaps / 95 partial, unchanged.


## 30 November 2026, 18:55 CET — EXPOSE THE ORTHONORMAL MINOR PRINCIPAL-AXIS DIRECTION

- Starting dev `0cb5d5e4e459d494a79f4b96f0882bbd6f5f3ae8`, main `0d8ac89f7c9177806a266e56b27980c83d2c3ff5`; 211 ahead / 0 behind; exactly dev/main. PR #191 open/mergeable/synchronized (211 commits, 56 files), zero independent submitted reviews and zero review threads.
- Exact starting-head Push Quality #46469156634 and PR Quality #46469168370 both passed 218/218 with zero failures/skips. Truss steps 212, 214 and 215 passed in both. The earlier help-text failure is resolved; release remains blocked by independent review/protection governance.
- Added frozen `principalMinorAxisDirection` for all seven section shapes as the exact +90° CCW rotation of the major unit vector, canonicalizing signed zeros. Added machine-readable DOM attributes, visible I2 vector summary and CSV x/y rows.
- Added Node checks for six symmetric-shape references, L-angle orthogonality/immutability and the subnormal case where major x≈3e-28 and minor y≈3e-28. Added Chromium coverage for all seven shapes, summary/attributes/CSV and the subnormal export. Updated Structural Truss contract, plan/NEXT FIVE and changelog in this atomic commit.
- Isolated V8 execution of the actual modified production FEM module passed all seven-shape orthonormality/determinism checks and the subnormal vector reference. UI/test JavaScript syntax parsing and static Python test anchors passed. Full local Node/Chromium commands unavailable because checkout/browser runtime is absent; exact-head Push/PR Quality is pending.
- No root `index.html` change is required: Truss Studio is a separate standalone page loading adjacent scripts. No merge or deployment. Main Quality #45360386408 and Pages #45360367251 last succeeded on unchanged main on 24-Nov-2026.
- Historical inventory remains frozen at 166 gaps / 95 partial.

