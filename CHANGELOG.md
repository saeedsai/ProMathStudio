## 2026-12-04 — Maintenance-only repository organization

- Owner paused hourly development. Feature work and historical implementation queue are inactive until explicitly resumed.
- Documented source/assembly ownership, independently served Truss Studio, test discovery and cleanup boundaries. Corrected stale branch and licensing guidance without changing the existing license.
- Ignore interrupted atomic build/registry writes and local editor/coverage artifacts. No tracked disposable file was verified safe to delete; preserve existing regression tests, archive records and standalone entry points.
- No runtime functionality, test coverage, CI workflow or standalone bundle changes. No merge or deployment.

## 2026-11-30 — Preserve exact product residuals in the Truss compatibility fallback

- The BigInt/DataView-free finite product accumulator now retains Dekker-split high and low mantissa products before exponent-bucket cancellation, fixing a reproducible 33% error in a very thin hollow-rectangle net area.
- Added Node and Chromium regressions with BigInt absent, DataView absent and both absent; desktop and 390px cases preserve the exact 3.030731243072462e-28 mm² binary64 result.
- The exact BigInt/DataView path, normal thin-wall inertia formulas and standalone Truss page architecture remain unchanged. Exact-head Push/PR Quality is required; no merge or deployment.

## 2026-11-30 — Correct hollow-rectangle net-area rounding

- Evaluate the concentric hollow-rectangle net area as the signed product difference B H - bi hi before rounding, rather than multiplying a rounded outer area by a rounded cavity-ratio factor.
- Added Node and registered Chromium regressions for one- and two-ulp area errors, input immutability, and the no-BigInt/no-DataView integer fallback at desktop and 390px widths.
- Inertia and radius wall-gap formulas are unchanged. Fresh exact-head Push/PR Quality is required; no merge or deployment.

## 2026-11-30 — Preserve L-angle principal direction when eigenvalues round to a tie

- Replaced the L-angle major eigenvector's rounded-eigenvalue differences with a stable half-angle ratio from the normalized inertia tensor. A diagonal-symmetric near-full-square angle can have Ixx=Iyy and rounded I1=I2 while Ixy is nonzero; its physical principal direction remains ±45°, not +x.
- Added Node and Chromium regressions for the tied-eigenvalue/sub-ulp-Ixy case, both orthonormal vectors, visible metadata/summary and 390px rendering. Existing subnormal-tilt coverage remains.
- Exact-head Push and PR Quality are required; this is a dev-only correction and is not deployed.

## 2026-11-30 — Expose both orthonormal Truss principal-axis directions

- The canonical section-properties API now returns an immutable minor principal-axis unit vector, derived as the exact +90° CCW rotation of the normalized major vector. Axis-aligned signed zeros are canonicalized; equal-moment/circular sections use the deterministic +x/+y reference pair.
- Truss Studio publishes the I2 vector in machine-readable attributes, the applied-section summary and section-properties CSV for all seven shapes.
- Added Node and Chromium regressions for all seven shape directions, orthogonality, immutability and the subnormal L-angle case where the rounded major angle is 90° but the true major x/minor y components remain about 3e-28. Exact-head Push/PR Quality is required; no merge or deployment.

## 2026-11-30 — Clarify Truss principal radii of gyration

- Clarified the section-helper terminology to “principal radii of gyration”, the engineering meaning of the radii derived from the principal second moments of area.
- Split the Chromium help-text regression into independent required clauses for principal radii and the major-axis angle/unit direction, avoiding punctuation-sensitive coupling while retaining both semantic checks.
- Exact-head Push and PR Quality previously failed at Truss step 215 on a combined phrase whose comma placement differed. Fresh exact-head checks are required; no merge or deployment.

## 2026-11-30 — Repair Truss section-helper exact-head browser regression

- Clarified that all seven section shapes report Ixy and principal moments I1/I2, and that equal principal moments make every direction principal; +x is only a deterministic reference.
- Made the registered Chromium help-text contract case-insensitive and added an explicit equal-moment non-uniqueness assertion. Retained the 390px visibility and overflow checks.
- Corrects the exact-head Truss step-215 mismatch without weakening content coverage; fresh Push/PR Quality is required. No merge or deployment.

## 2026-11-30 — Expose principal-axis decomposition for all seven Truss section shapes

- The canonical section-properties API now reports centroidal Ixy, major/minor principal moments, major-axis angle/unit direction and principal radii for all seven supported shapes. The six symmetric shapes report exact Ixy=0; equal-moment sections use +x as a deterministic reference. L-angle keeps its full normalized-tensor path and signed principal-face properties.
- Truss Studio now displays and exports the common principal decomposition for every shape; L-angle-only signed principal face distances/moduli remain conditional.
- Added direct Node references for the six symmetric shapes and registered Chromium checks for all seven result summaries, metadata attributes and CSV exports. Exact-head Push/PR Quality is required; this dev-only change is not released.


## 2026-11-30 — Preserve principal-axis direction precision in Truss Studio

- Fixed the Truss browser regression that inspected an applied-member summary after changing the geometry; the summary is intentionally cleared on shape selection. The summary assertion now runs immediately after applying the L-angle, while geometry-only CSV and member non-mutation checks remain.
- The visible principal-axis vector now uses shortest-round-trip x/y formatting, so a true subnormal tilt near 3e-28 is not displayed as 0.00000000. Added normal and subnormal Chromium assertions matching summary text to result attributes and CSV, including member-state restoration.
- Exact-head Push/PR Quality previously failed at Truss step 215; fresh runs on this commit are required. No merge or deployment.

## 2026-11-30 — Expose the true L-angle principal-axis direction

- Exposed the normalized major principal eigenvector as an immutable `principalAxisDirection: {x,y}` property instead of requiring callers to reconstruct it from a rounded degree angle.
- Truss Studio now publishes machine-readable x/y result attributes, shows the unit vector beside the principal-axis angle, and exports both dimensionless components to the section-properties CSV.
- Added normal and subnormal mixed-scale Node/Chromium regressions. The subnormal fixture reports 90° while retaining a true x component near 3e-28; the BigInt and DataView compatibility paths are covered.
- Fresh exact-head Push/PR Quality is required; this dev-only change is not released.

## 2026-11-30 — Clarify Truss L-angle inertia-axis selector

- The section helper now labels the member selector “Inertia axis to apply” for L-angle, where both centroidal and principal I1/I2 options are available. Other shapes retain “Centroidal I to apply”; switching back restores that label.
- Added a registered Chromium regression across all seven shapes and the L-angle-to-rectangle transition. No section calculations or applied inertia values changed. Exact-head Push/PR Quality is required; no merge or deployment.

## 2026-11-30 — Fix Truss section-helper browser selector

- Exact-head Push Quality #46376979684 and PR Quality #46376987686 exposed a Playwright strict-mode failure: the generic `p.hint` locator matched both the section-help paragraph and the live `#section-result` status paragraph.
- Narrowed the browser regression to `#section-helper > p.hint:not(#section-result)` and added an exact-one-match assertion. The required scope text, mobile visibility and no-overflow assertions are retained; production behavior is unchanged.
- Isolated CSS selector fixture passed. Local Playwright browser launch is unavailable because Chromium is not installed in this runtime. Fresh exact-head Push/PR Quality is required; no merge or deployment.

## 2026-11-30 — Clarify seven-shape Truss section-helper scope

- The standalone Truss section-helper guidance now lists centroidal Ixx/Iyy, Jp as a polar area moment (not a torsional constant), rx/ry/rp, signed positive/negative centroidal face distances and moduli, and the additional L-angle Ixy/principal-axis outputs.
- Added a registered Chromium regression for the guidance content, visibility at 390px and absence of horizontal overflow. Existing seven-shape numerical metadata and CSV tests remain unchanged. Documentation updated; exact-head Push/PR Quality is required. No merge or deployment.

## 2026-11-30 — Retain mixed-scale L-angle principal eigenvectors

- Geometry-normalized L-angle tensor recovery now activates when any of Ixx, Iyy or Ixy is subnormal, even if the largest inertia is normal. Principal signed face moduli retain the normalized eigenvalues instead of dividing quantized subnormal I2.
- Principal extreme-fibre projections use a stable eigenvector from the normalized tensor near 0°/90°. This avoids the false component from `Math.cos(90°)` when the true eigenvector tilt is much smaller than the reported angle's binary64 resolution.
- Added a 160-digit Decimal boundary regression for all four signed principal distances/moduli, BigInt/no-BigInt/no-DataView Node paths and registered 1280px/390px Chromium coverage. Isolated production-module checks passed; exact-head Push/PR Quality is required. No merge or deployment.

## 2026-11-30 — Retain subnormal L-angle principal face moduli

- L-angle principal positive/negative elastic section moduli now use retained geometry-normalized principal eigenvalues when dimensional moments are subnormal, avoiding percent-level errors from dividing quantized subnormal moments by signed face distances. Ordinary section calculations retain their direct path.
- Added four exact-binary64 Decimal references and a regression reproducing the former >0.5% errors. Direct Node and registered desktop/390px Chromium coverage verify all four principal face moduli.
- Isolated V8 production-module validation passed. Full exact-head Push/PR Quality is required; no merge or deployment.

## 2026-11-30 — Correct small-cavity hollow-rectangle moment rounding

- The BigInt/DataView path now exact-accumulates outer/inner area × squared-dimension/12 products before rounding small-cavity Ixx/Iyy differences, avoiding a reproducible one-ulp Iyy and Sy error from subtracting separately rounded full moments. Existing range-safe and no-BigInt/no-DataView compatibility paths remain.
- Added a 200-digit Decimal boundary regression for area, Ixx, Iyy, Sx and Sy; direct Node coverage verifies the fallback and immutability, and registered 1280px/390px Chromium coverage verifies the same Iyy/Sy reference.
- Isolated V8 execution of the actual production module passed BigInt and no-BigInt/no-DataView paths; the existing small-cavity reference remains unchanged. Fresh exact-head Push/PR Quality is required. No merge or deployment.

## 2026-11-30 — Preserve subnormal Truss work and elastic energy

- The Truss solver now accumulates nodal external-work products and half-scaled member elastic-energy products before rounding away individually underflowing terms. Ordinary finite products retain the existing binary64 path; range-lost products use the shared exact/scaled compatibility accumulator.
- Added a 40-parallel-member regression where every direct force–displacement product is zero but the aggregate external work and elastic energy are representable. Node and registered desktop/390px Chromium coverage exercises BigInt, no-BigInt and no-DataView paths and requires a zero energy residual.
- Isolated V8 execution of the actual production module passed all three arithmetic paths; existing triangle/bar energy outputs remained bit-identical. Fresh exact-head Push/PR Quality is required. No merge or deployment.

## 2026-11-30 — Preserve Truss moments across adjacent exponent buckets

- The no-BigInt/no-DataView applied-moment fallback now merges each exponent bucket's compensated sum and correction directly, avoiding a temporary two-element array per occupied bucket while preserving the existing high-to-low cancellation order.
- Added a regression where one overflowing moment product is cancelled by two opposite half-sized products in the adjacent lower exponent bucket, leaving a finite residual. Positive/negative cases cover BigInt, no-BigInt and no-DataView paths; genuine final overflow remains rejected.
- Isolated Node V8 harness passed cross-bucket and same-bucket cancellation plus true-overflow rejection. Fresh exact-head Push/PR Quality is required; no merge or deployment.

## 2026-11-30 — Preserve finite Truss moments in the no-BigInt compatibility fallback

- Replaced global factor normalization in the no-BigInt/no-DataView product-sum fallback with exponent-bucketed compensated accumulation. This prevents a small representable moment product from underflowing to zero before much larger opposite products cancel.
- Added positive/negative residual regressions after overflowing opposite cross-products, covering BigInt, no-BigInt and no-DataView execution. The BigInt path and genuine final-resultant overflow rejection are unchanged.
- Isolated V8 execution of the modified production module passed; fresh exact-head Push/PR Quality is required. No merge or deployment.

## 2026-11-30 — Preserve finite Truss moments when individual cross-products overflow

- The Truss JSON preview now exactly accumulates range-lost signed moment products before validating the final resultant. Opposite products that individually overflow may cancel to a representable finite moment; ordinary finite products keep their prior rounding.
- Added a direct regression for overflowing cross-product cancellation with a finite remainder, covering both BigInt and the scaled no-BigInt fallback. Genuine final-resultant overflow remains rejected.
- Updated the Structural Truss FEM contract. Fresh exact-head Push/PR Quality is required; no merge or deployment.

## 2026-11-30 — Verify Truss section CSV BOM in raw Blob bytes

- Corrected the registered browser regression to inspect the downloaded Blob's raw `EF BB BF` prefix before decoding CSV text. The browser's `Blob.text()` API consumes the leading UTF-8 BOM, so expecting U+FEFF in its decoded string was incorrect; the production exporter already emits the BOM.
- Retained assertions for CRLF records, CSV content, all seven shapes, L-angle principal properties, mobile visibility, overflow handling and non-mutation. This repairs the observed step-215 failures in Push #46321516229 and PR #46321521814 without weakening product checks.
- Isolated Node Blob-byte/decoder check passed. Fresh exact-head Push/PR Quality is required; no merge or deployment.

## 2026-11-29 — Correct section-property CSV BOM/CRLF browser assertions

- Corrected the new Truss section CSV regression to compare the actual UTF-8 BOM and CRLF record separators rather than literal backslash sequences. Production serialization was already emitting real CRLF; no assertions were removed.
- Fresh exact-head Push/PR Quality is required.

## 2026-11-29 — Export seven-shape Truss section properties as CSV

- Added a geometry-only section report export for all seven supported shapes, including area, centroid, centroidal/polar properties, signed face moduli and distances, radii, and L-angle principal properties.
- Preserved shortest-round-trip numeric text, explicit unavailable values, one UTF-8 BOM and CRLF records. The report labels Jp as a polar area moment rather than a torsional constant and does not modify member inputs or applied loads.
- Added a registered Chromium regression for all seven shapes, L-angle principal output, mobile visibility, Jp overflow with finite rp and member non-mutation. Isolated V8 execution passed the actual kernel and extracted production export path for all seven shapes, BOM/CRLF and overflow behavior; full browser QA remains pending exact-head Push/PR Quality. No merge or deployment.

## 2026-11-29 — Reject toolbox catalog symlink-swap races on platforms without O_NOFOLLOW

- The shared regular-file reader now re-checks every path component after opening and compares a no-follow final-path `lstat` with the opened descriptor before reading. This closes final-file and ancestor-directory symlink replacement races when `O_NOFOLLOW` is unavailable.
- Added direct-file and ancestor-directory race regressions that simulate the missing flag and verify external content is not read. Existing FIFO, path-containment, symlink, atomic-write and mode-preservation checks remain.
- Isolated Python harness passed the race, regular-CRLF and FIFO cases. Fresh exact-head Push/PR Quality is required; no merge or deployment.

## 2026-11-29 — Reject non-regular toolbox catalog and registry files

- Added a shared nonblocking, no-follow regular-file reader for catalog parsing, atomic registry comparisons and `--check`; FIFO, directory and other non-regular inputs are refused rather than blocking the build.
- Added automated FIFO regressions for catalog parsing, registry generation and CLI verification. Existing symlink/path-containment and atomic-write checks remain.
- Exact-head Push/PR Quality for the preceding candidate passed 218/218; fresh exact-head Quality is required for this change. No merge or deployment.

## 2026-11-29 — Confine toolbox catalog reads to the docs root

- The planning-only toolbox registry now rejects parent-traversal and absolute catalog paths that resolve outside `docs/`, in addition to the existing symlink checks.
- Added an automated regression for both escape forms; ordinary in-root catalog parsing and direct/ancestor symlink rejection remain covered.
- Full exact-head Push/PR Quality is required for this candidate; no merge or deployment.

## 2026-11-29 — Reject symlinked toolbox catalog inputs

- The planning-only toolbox registry builder now refuses catalog files reached through a symlinked file or any symlinked ancestor before reading Markdown.
- Added direct catalog-file and symlinked-directory regressions; ordinary catalog parsing remains covered.
- Isolated filesystem harness passed direct-symlink refusal, ancestor-symlink refusal and normal-file acceptance. Exact-head Push/PR Quality is required for full certification; no merge or deployment.

## 2026-11-29 — Stabilize XLSX ZIP adversarial fixture structural check

- Kept the browser regression's exact central-directory signature bytes and disk-start mutation, while making the structural assertion check the signature-search call without brittle multi-layer escaping.
- The production ZIP parser and standalone bundle are unchanged; new exact-head Quality must certify the structural and browser suites.

## 2026-11-29 — Correct XLSX multi-disk regression fixture

- Corrected the adversarial ZIP fixture to search for the actual central-directory signature bytes rather than a literal backslash sequence.
- Added structural coverage for the exact signature search; the production disk-start guard and standalone/source parity are unchanged.
- New exact-head Push/PR Quality is required to certify the corrected browser fixture.

## 2026-11-29 — Reject nonzero ZIP central-directory disk starts

- The offline XLSX importer now rejects a central-directory entry whose disk-number-start field is nonzero, consistently enforcing the single-disk archive policy already applied to the end record.
- Added a malicious-archive browser regression that mutates the central-directory disk-start field and verifies rejection without changing the existing workbook; added structural coverage and kept standalone/source importer parity.
- The prior exact-head Push and PR Quality workflows passed 218/218. Full validation of this new candidate is pending fresh exact-head Actions.

## 2026-11-29 — Surface self-weight density completeness while collapsed

- Added a live density-status label to the visible Truss self-weight disclosure summary: complete, explicit missing-member count, or unavailable.
- The detailed known-subtotal explanation remains inside the disclosure body; missing density is never interpreted as zero and the preview remains separate from applied loads.
- Corrected the browser regression to inspect collapsed body text with DOM text content rather than rendered inner_text(), and added desktop/mobile checks for initial partial, complete and edited partial states.

## 2026-11-29 — Emit actual CRLF records in Truss self-weight CSV

- Corrected the exporter’s row separator escaping so the generated CSV contains real CRLF records rather than literal backslash-r/backslash-n text.
- Strengthened the registered browser regression to verify the actual CRLF terminator and reject stray CR/LF characters, while retaining BOM, row order, numeric parity, partial-density and signed-zero checks.

## 2026-11-29 — Align Truss self-weight test with binary64 operation order

- Exact-head PR Quality found a strict equality mismatch between the hand-calculated member weight and the exponent-scaled production mass path (153.96440499999997 versus 153.964405).
- Updated the direct regression to use the existing 1e-14 relative comparison already used for total and endpoint loads. Member count, total weight, nodal equilibrium, partial-density and non-mutation assertions remain intact; no production math or CI gate was weakened.

## Unreleased — Truss self-weight equivalent-load CSV export

- Added an accessible pre-solve export for equivalent joint Fy loads, in kN to match editable inputs.
- Each joint row carries complete/partial-known-subtotal status and the number of members missing density; invalid models refuse the download and explicit zero density remains complete known data.
- Reuses finite shortest-round-trip CSV numbers, preserves signed zero and the existing single UTF-8 BOM/CRLF serialization; export recomputes from current inputs and never applies loads or mutates the model.
- Added registered Chromium regressions for complete, partial, zero and invalid density cases, exact preview-value parity, joint ordering and CSV serialization at desktop/mobile widths.

## Unreleased — Truss FEM lumped self-weight preview

- Added a pre-solve member self-weight estimate using density, axial volume and standard gravity (9.80665 m/s²), with per-member weights and equivalent downward endpoint loads.
- Missing density is reported as unknown with a known subtotal; the preview never silently treats missing density as zero and never changes the applied loads or FEM solve.
- Added Node and registered desktop/mobile Chromium regressions for complete and partial density, load distribution and non-mutation.

## 2026-11-29 — Remove duplicated XLSX import module tail

- Removed a stale duplicate suffix after the complete XLSX importer IIFE. The duplicate made inline script 31 syntactically invalid even though modular/standalone parity passed.
- Rebuilt the standalone `promath-xlsx-import` block from the corrected modular source and added a regression requiring one terminal module closure.
- Preserved the case-insensitive and absolute Excel-column formula translation, all XLSX integrity/transaction assertions, and the existing Quality workflow gates. Fresh exact-head Push/PR Quality is required.

## 2026-11-29 — Correct XLSX import candidate after structural CI

- Fixed the candidate's unterminated absolute-column return expression using a character-code check and explicit marker restoration.
- Restored the Data Tables guide to one canonical copy and updated structural regressions.
- Rebuilt the embedded standalone XLSX-import module from the corrected modular source. Full exact-head Quality and browser checks remain required.

## 2026-11-29 — Normalize case-insensitive XLSX formula references

- XLSX formula import now accepts lowercase/mixed-case Excel column letters and canonicalizes them to uppercase.
- Absolute column and row anchors are retained; absolute column references are checked against the same A1:AF grid limit, closing a bounds-check bypass such as `$AG2`.
- Added browser regressions for lowercase, absolute, qualified and quoted-sheet references, mixed-case ranges, string-literal preservation and absolute out-of-grid rejection.
- Extended structural XLSX import integrity checks and synchronized the embedded standalone `index.html` module with `src/xlsx-import.js`. Full exact-head Quality is required before release.

## 2026-11-29 — Preserve negative zero in Truss preview force resultants

- Fixed the standalone Truss FEM compensated sum so a nonempty list consisting entirely of IEEE-754 negative zeros retains `-0` in the JSON preview’s applied-force resultants.
- Mixed +0/-0 and empty sums remain +0; ordinary nonzero sums and cancellation behavior are unchanged.
- Added Node and Chromium regressions for both axes and mixed zero signs at desktop and 390px mobile widths.
- Updated the standalone Truss source, tests and documentation together. Fresh exact-head Push and PR Quality are required; no release was attempted.

## 2026-11-29 — Preserve low PRODUCT residual at subnormal half-way rounding

- Fixed a compatibility-fallback rounding defect where adding a tiny low product residual to a 0.5 fractional high part erased the residual and promoted a value just below a subnormal tie.
- The fallback now compares the half-way delta before adding the retained low residual, preserving round-to-nearest ties-to-even and signed-zero behavior.
- Expanded the Data Tables browser regression across positive/negative half-min-subnormal, 1.5/2.5/3.5 ties, and values just below/above a tie; verifies both exact BigInt/DataView and compatibility fallback.
- Updated the modular Data Tables source and standalone index.html in exact parity. Full exact-head Quality is pending.

## 2026-11-29 — Correct registry CLI test argv patch

- Exact-head CI showed the new test tried to access sys on the dynamically imported builder module, which does not import it.
- Updated the test to patch the test module's already-imported sys.argv. Production path validation and all symlink assertions remain unchanged; fresh exact-head Quality is required.
## 2026-11-29 — Repair registry check-mode regression syntax

- Exact-head Push and PR Quality exposed a SyntaxError in the new check-mode symlink regression: a doubled backslash was emitted at a Python line continuation.
- Replaced the line continuation with parenthesized context managers. All direct-target/ancestor symlink and external-file preservation assertions remain unchanged; no CI gate was weakened.
- Fresh exact-head Quality is required to certify this correction.

## 2026-11-29 — Refuse symlinked registry reads in check mode

- Hardened `scripts/build_toolbox_registry.py --check` to reject symlinked target and ancestor paths before reading the generated registry.
- Added direct-target and ancestor-symlink regressions whose external files contain the exact expected registry bytes, ensuring check mode cannot silently validate an unrelated file.
- Existing atomic writer tests and all CI gates remain intact; this standalone build-tool change does not modify the application bundle.

## 2026-11-29 — Reject symlinked ancestor paths in atomic registry writes

- Hardened the planning-only toolbox registry writer to detect symlinks in every existing component of the destination path, not only the final target and immediate parent.
- Added a regression where a real immediate parent is reached through a symlinked ancestor; publication must refuse without creating an external registry or temporary file.
- Existing direct-symlink, atomic replacement, concurrent-edit, permissions and no-op behavior remain covered. This standalone build-tool slice does not modify the application bundle.

## 2026-11-29 — Correct atomic registry writer newline mode

- Fixed an over-escaped newline mode in the registry's staged file writer and normalized the new regression fixtures to actual line feeds.
- Retained all atomic-write, failure cleanup, concurrent-edit and symlink assertions. The previous exact-head Quality attempts failed at registry generation; fresh exact-head checks are required.

## 2026-11-29 — Atomically publish the planning-only toolbox registry

- Replaced direct registry truncation/write with same-directory staging, flush/fsync, preserved file mode, concurrent-edit detection and atomic replacement.
- Refuse symlinked target/parent paths; identical generated content leaves the existing file and timestamp untouched.
- Added automated coverage for successful replacement, mode/no-op behavior, failed replacement cleanup, concurrent edits and symlink refusal.
- This is a standalone build-tool change; the oversized standalone HTML bundle and all application modules were left unchanged. Starting exact-head Push/PR Quality passed 218/218; new candidate CI is required.

## 2026-11-29 — Signed-zero kernel fix and exact-head QA checkpoint

- Corrected the shared complex arithmetic kernel's real-real multiplication path so signed-zero imaginary cross-terms cannot turn a real -0 into +0.
- Added a direct custom-function evaluator browser assertion alongside direct/nested Data Tables PRODUCT sign-parity coverage on native and BigInt/DataView-free paths.
- Follow-up commit corrected a static unittest source-fragment spelling only; browser behavior assertions remain intact.
- Isolated Node checks passed for signed zero, ordinary real products and non-real complex multiplication. Exact-head Push #46241487187 and PR #46241491107 are running on the current dev SHA; structural step 7 passed in both, full Quality remains pending. No merge or release.

## 2026-11-29 — Align signed-zero structural regression

- Corrected the new static test to match the browser smoke's actual const customFunction = Object.is(...) declaration. The previous structural assertion used an incorrect object-property spelling.
- No production code, browser behavior assertions, native/fallback PRODUCT checks or CI gates were changed. Fresh exact-head Push/PR Quality is required.

## 2026-11-29 — Preserve signed zero in real complex multiplication

- Fixed the shared calculator kernel so multiplying two real-valued complex numbers uses the direct real product and does not subtract signed-zero imaginary cross-terms. This prevents a real `-0` from becoming `+0`.
- Added a direct custom-function evaluator regression plus existing Data Tables nested PRODUCT/sign-parity browser coverage for native and BigInt/DataView-free paths; added a structural guard.
- Exact-head Push Quality #46239131686 and PR Quality #46239135282 exposed the defect at browser step 85; the corrected candidate requires fresh full exact-head certification. No merge or release.

## 2026-11-29 — Report unavailable project-storage snapshots

## 29 November 2026 — Preserve negative zero through custom Data Tables functions

- Custom formula results now retain IEEE-754 `-0` when composed into nested aggregates, preserving PRODUCT sign parity.
- Added browser regressions for direct, nested and odd/even negative-factor cases on both native and BigInt/DataView-free PRODUCT paths; synchronized standalone and modular Data Tables source.


- Preserve localStorage enumeration/access errors when the pre-import snapshot cannot be captured; if a later workspace restore fails, report that persistent rollback is incomplete instead of silently treating the missing snapshot as success.
- Added a real-origin browser regression for a one-shot storage enumeration SecurityError followed by an injected Data Tables restore failure, including in-memory rollback and visible incomplete-persistence diagnostics.
- Updated the project-format contract. Exact-head Push/PR Quality for this candidate is pending; this dev-only change is not released.

## 2026-11-29 — Align RK45 recovery export assertions

- Exact-head structural checks exposed a mismatch between the new recovery unittest and browser smoke: the unittest required both Data Tables and Graphs exports, but the browser smoke only asserted Data Tables.
- Added the missing Graphs export assertion after the bounded recovery solve. Kept the explicit successful RK45 output check and both export expectations; no production behavior or CI gate changed.
- Fresh exact-head Push/PR Quality required before verification; no merge or Pages deployment.
## 2026-11-29 — Correct RK45 browser recovery fixture

- Fixed the failing recovery sequence in the registered RK45 workload smoke: after the intentional invalid-derivative case, reset the previously wide ±2e12 interval to 0→1 with initial state 0 before testing dy/dt=1. The old sequence correctly exhausted bounded RK45 stage retries because the exact final state exceeded the 1e12 state bound.
- Strengthened the browser assertion to require a successful Adaptive Dormand–Prince result and enabled Data Tables/Graphs exports; added a focused unittest guarding the recovery input reset and success assertions.
- This is a test-fixture correction, not a production solver change. Exact-head Push/PR Quality and the full Chromium step 126 must pass before this checkpoint is verified; no merge or Pages deployment.
undefined