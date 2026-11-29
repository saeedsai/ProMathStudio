# Data Tables workspace

## Accessible action-menu disclosures

The Table, Filter, Combine, Files and Python native `details/summary` menus expose an accessible summary name and an `aria-controls` reference to a unique content-region ID. Browser regressions verify that the referenced region exists and that the native summary opens before accessing its controls.


ProMathStudio provides an in-browser spreadsheet-style workbook. Open **Data tables** in the top workspace menu. Existing calculator, equation editor, solver, graphs, notebook and connected workspace remain available.

## Workbooks

Each project can hold up to **20 tables**, with up to **6,000 rows** and **32 columns** per table. Switch between tables using their tabs; add, duplicate, rename or delete a sheet. Edit any header or cell. The top filter searches computed values, and sorting can sort by a selected column. The editor renders the first 150 matching rows for performance (all rows are stored, processed and exported).

## Numeric, blank and text sorting

Sorting uses the same finite decimal/scientific-number parser as spreadsheet calculations. Blank cells sort before other values in ascending order; finite numeric cells sort by their numeric value (so `2e2` precedes `1e3`); remaining text and formula-error labels use natural locale collation. Equal numeric values such as `2e2`, `200` and `2.0e2` retain their original row order, as do equal text values. Descending order reverses the value/category order while preserving tie stability. Sorting still moves complete rows and rewrites supported cell/range references transactionally; a noncontiguous formula range aborts without mutating the workbook.

A plain cell is text or a number. A formula begins with `=`. Referenced cell values accept decimal/scientific numeric text (including surrounding whitespace) only: radix-prefixed strings such as `0x10`, `0b10` and `0o10` remain text instead of being silently coerced by JavaScript `Number()`. Direct arithmetic references to such text are nonnumeric; aggregate ranges ignore it like other text cells. Blank cells still evaluate as zero in a direct scalar reference and are ignored by range aggregates. The column headers appear above the numbered data rows. **Row 1 is the first data row**, so `A1` is the first data cell. Formula examples:

```
=A1*B1
=SUM(A1:A4)
=PRODUCT(A1:A5)
=AVERAGE(B1:B5)
=COUNT(A1:A99)
=MIN(A1:A9)+MAX(B1:B9)
=IF(A1>2,B1,0)
=IF(A1>0,IF(B1>3,B1,0),0)
=SUM(IF(A1>0,2,0),IF(A1<0,9,3))
=IF(A1>0,2,3)+IF(B1>0,4,5)
=Revenue!B1*1.2
='O''Brien'!A1
=SUM('O''Brien'!A1:A3)
```

Data Tables built-ins `IF`, `SUM`, `AVERAGE`/`AVG`, `MIN`/`MAX`, `COUNT`, `MEDIAN` and `PRODUCT` are reserved custom-function names. The editor, direct custom-function restore API and saved-project preflight reject these names case-insensitively, so a custom function cannot be accepted and then silently bypassed by the spreadsheet evaluator.

Scalar references are limited to the supported `A1:AF6000` grid: row 0, rows above 6,000, and columns beyond `AF` return `#REF!`. Empty cells inside that grid remain valid blank cells.

The expression evaluator implements arithmetic `+ - * / ^`, parentheses, cell references (including `SheetName!A2`), aggregate functions SUM, AVERAGE/AVG, PRODUCT, MEDIAN, MIN, MAX, COUNT and IF conditions. PRODUCT uses exact integer significands and powers of two to accumulate finite binary64 inputs before one final round-to-nearest-even conversion when BigInt is available; this avoids intermediate overflow/underflow and per-factor rounding drift. If BigInt or DataView is unavailable, an exponent-scaled compensated-mantissa fallback preserves range safety. Both paths use round-to-nearest, ties-to-even for subnormal results, including signed zero. The fallback compares its retained low product residual with the half-way point before rounding; a value just below a tie therefore cannot be promoted to the even upper subnormal. Zero factors produce signed zero according to factor-sign parity even when other factors are very large, and an empty numeric range returns the multiplicative identity 1. A final product outside the finite binary64 range returns #NUM!, while a product below the representable range rounds to signed zero. The evaluator serializes negative zero explicitly as `-0`, so the sign also survives nested aggregate composition. Custom formula calls also serialize a negative-zero result as the `-0` token before composition, preserving sign parity through nested PRODUCT calls. The shared calculator complex-number kernel also preserves the sign for real-real multiplication instead of allowing signed-zero imaginary cross-terms to turn a real `-0` into `+0`. SUM first uses original-unit Neumaier compensation when every partial sum and correction remain finite, avoiding unnecessary normalization rounding for ordinary and cancellation-heavy inputs. If an intermediate or corrected total overflows, it falls back to scaled compensated accumulation, preserving finite final results after large terms cancel and residual terms whose normalized quotient underflows; a genuinely non-finite final sum returns #NUM!. AVERAGE/AVG first divide the compensated SUM result once when that total is finite. If the total overflows while the mean can remain finite, they use normalized compensated accumulation and preserve underflowed residual terms. Even-count MEDIAN uses a scaled midpoint to preserve subnormal results and avoid overflow. MIN/MAX scan aggregate values iteratively rather than spreading large ranges into a JavaScript function call, so multiple individually valid 6,000-cell ranges do not exceed the engine argument-count limit. Results remain IEEE-754 binary64, not arbitrary precision. Nested `IF` calls also work inside arithmetic and aggregates. `IF` evaluates only the chosen branch, so an unselected branch with `#REF!`, a cycle or a division by zero does not invalidate the result. Comparisons in nested conditions are scoped to their own parentheses. Malformed `IF` argument counts return `#IF`. Cyclic references display `#CYCLE`. Formula calculation is **not JavaScript eval**, and pasted source code cannot execute. Insert/delete row and column actions (toolbar or cell context menu) rewrite references in every workbook sheet, including `Sheet!A1`, `'Sheet Name'!A1`, and `$A$1` anchors, to keep pointing to the original cell. Row insertion preconverts supplied values before rewriting references, and structural formula rewrites are staged across the workbook before any are committed, so a conversion error cannot leave earlier formulas or rows partially shifted. A deleted referenced cell yields `#REF!` rather than silently reading a different cell. An address already outside the supported grid also stays invalid during structural edits: deleting row 1 must not turn `A6001` into `A6000`, and deleting column A must not turn `AG1` into `AF1`. `$` markers are accepted and retained in cell/range formulas; they do not prevent structural shifts. Double-quoted formula string literals (including doubled-quote escapes) are preserved as text during row/column insertion, deletion and sorting; references elsewhere in the same formula still follow their original cells. Deleting a row or column shrinks surviving aggregate ranges, preserving `$` anchors; deleting the entire referenced interval yields `#REF!`. Sheet names containing apostrophes use single-quoted qualifiers with doubled apostrophes, e.g. `='O''Brien'!A1` and `=SUM('O''Brien'!A1:A3)`. Renaming a sheet stages every qualified-reference rewrite across all workbook cells before committing any formula or changing the sheet name, so a conversion failure leaves the previous workbook unchanged; sorting and row/column edits preserve these references. Double-quoted formula string literals remain unchanged during rename. Aggregate ranges may refer to another sheet using one qualifier before the first endpoint, e.g. `=SUM('My Data'!A1:B3)`. Two independently qualified endpoints are not supported. Stable row sorting preserves cell identities for single-cell references across sheets, including quoted sheet names and `$` anchors. A same-sheet aggregate range is remapped only when its referenced rows remain contiguous; otherwise the sort is rejected atomically without changing any workbook cells. During sorting, references already outside `A1:AF6000` remain unchanged and invalid. Valid blank cells inside the supported grid keep their fixed coordinates and participate in the range-contiguity check. Qualified cross-sheet aggregate ranges are remapped on sort when their rows stay contiguous; otherwise the sort is rejected atomically. Equal-key rows retain their original order. The current engine does not implement Excel's full formula language, date functions or array-spill functions. Use distinct table names for cross-sheet references.

## Relational operations

Choose **Left table**, **Right table** and **Operation**:

- INNER, LEFT, RIGHT or FULL OUTER JOIN match key columns (select each table's join key). Duplicate column names from the right side are prefixed with its table name. JOIN uses equality of the displayed cell values, so distinguish numeric strings carefully.
- UNION ALL appends all rows, including duplicates. UNION DISTINCT removes duplicates. INTERSECT returns rows present in both, and EXCEPT returns rows from the left not present in the right. These set operations require the **same number of columns**, comparing values by column position.

JOIN uses an indexed right-hand key lookup to avoid quadratic comparisons for large tables. Duplicate keys still produce every matching pair in original left-then-right order, and empty keys match empty keys. Invalid join-key selections, outputs wider than 32 columns, or results exceeding 6,000 rows are rejected before creating a result sheet.

Every operation produces a **new table**, leaving the originals intact. The 6,000-row/32-column result limits still apply. There is no remote SQL database or user-authored SQL query execution.

## Import and export

Use Data Tables → **Import CSV / TSV / JSON**. The importer accepts headed CSV/TSV files and several JSON tabular layouts. JSON record arrays must use a consistent set of keys in every row (key order may vary); extra or missing keys are rejected instead of silently losing cells, and the current workbook remains unchanged. Maximum source file size **1 MB**. Export the active sheet as CSV or JSON. JSON export requires **unique, case-sensitive column headers** because repeated JSON object keys would silently discard values; rename duplicate headers or use CSV/project JSON instead. CSV retains duplicate headers. Both exports use **calculated values**; for formulas and sheet links, save the **MathStudio project JSON** using the Connected Workspaces panel at the bottom. An advanced import preview and X/Y/Z mapping control also lives inside Data Tables, not Graphs.


### XLSX import and export (bounded offline scope)

**Export XLSX** downloads one or two selected sheets. **Import XLSX** accepts a workbook with one or two sheets, up to 1,000 data rows and 32 columns each. Import replaces the current Data Tables workbook **only after confirmation**. Save your existing project JSON first if you want to retain it. The importer validates ZIP central/local records, CRC-32, expanded sizes (12 MB aggregate, 5 MB per part), duplicate/path-traversal entries, workbook relationships, sheet names, and XML before modifying any table. When ZIP data-descriptor flag bit 3 is clear, each local-header CRC-32 and compressed/uncompressed size must match its central-directory entry. When bit 3 is set, local-header values must be zero or match the central directory, and the optional-signature data descriptor immediately after the compressed bytes must contain the exact CRC-32 and compressed/uncompressed sizes. Descriptor bytes are included in ZIP overlap checks; mismatches or truncated descriptors are rejected. It accepts stored and DEFLATE-compressed ZIP entries in browsers supporting the native \`DecompressionStream('deflate-raw')\` API; no network service is used. Errors leave the current tables unchanged.

The first Excel row contains column headers, so an XLSX formula reference \`A2\` maps to ProMathStudio's data cell \`A1\`; references to the Excel header row are rejected. Excel column letters are case-insensitive and normalized to uppercase on import; absolute `# Data Tables workspace

## Accessible action-menu disclosures

The Table, Filter, Combine, Files and Python native `details/summary` menus expose an accessible summary name and an `aria-controls` reference to a unique content-region ID. Browser regressions verify that the referenced region exists and that the native summary opens before accessing its controls.


ProMathStudio provides an in-browser spreadsheet-style workbook. Open **Data tables** in the top workspace menu. Existing calculator, equation editor, solver, graphs, notebook and connected workspace remain available.

## Workbooks

Each project can hold up to **20 tables**, with up to **6,000 rows** and **32 columns** per table. Switch between tables using their tabs; add, duplicate, rename or delete a sheet. Edit any header or cell. The top filter searches computed values, and sorting can sort by a selected column. The editor renders the first 150 matching rows for performance (all rows are stored, processed and exported).

## Numeric, blank and text sorting

Sorting uses the same finite decimal/scientific-number parser as spreadsheet calculations. Blank cells sort before other values in ascending order; finite numeric cells sort by their numeric value (so `2e2` precedes `1e3`); remaining text and formula-error labels use natural locale collation. Equal numeric values such as `2e2`, `200` and `2.0e2` retain their original row order, as do equal text values. Descending order reverses the value/category order while preserving tie stability. Sorting still moves complete rows and rewrites supported cell/range references transactionally; a noncontiguous formula range aborts without mutating the workbook.

A plain cell is text or a number. A formula begins with `=`. Referenced cell values accept decimal/scientific numeric text (including surrounding whitespace) only: radix-prefixed strings such as `0x10`, `0b10` and `0o10` remain text instead of being silently coerced by JavaScript `Number()`. Direct arithmetic references to such text are nonnumeric; aggregate ranges ignore it like other text cells. Blank cells still evaluate as zero in a direct scalar reference and are ignored by range aggregates. The column headers appear above the numbered data rows. **Row 1 is the first data row**, so `A1` is the first data cell. Formula examples:

```
=A1*B1
=SUM(A1:A4)
=PRODUCT(A1:A5)
=AVERAGE(B1:B5)
=COUNT(A1:A99)
=MIN(A1:A9)+MAX(B1:B9)
=IF(A1>2,B1,0)
=IF(A1>0,IF(B1>3,B1,0),0)
=SUM(IF(A1>0,2,0),IF(A1<0,9,3))
=IF(A1>0,2,3)+IF(B1>0,4,5)
=Revenue!B1*1.2
='O''Brien'!A1
=SUM('O''Brien'!A1:A3)
```

Data Tables built-ins `IF`, `SUM`, `AVERAGE`/`AVG`, `MIN`/`MAX`, `COUNT`, `MEDIAN` and `PRODUCT` are reserved custom-function names. The editor, direct custom-function restore API and saved-project preflight reject these names case-insensitively, so a custom function cannot be accepted and then silently bypassed by the spreadsheet evaluator.

Scalar references are limited to the supported `A1:AF6000` grid: row 0, rows above 6,000, and columns beyond `AF` return `#REF!`. Empty cells inside that grid remain valid blank cells.

The expression evaluator implements arithmetic `+ - * / ^`, parentheses, cell references (including `SheetName!A2`), aggregate functions SUM, AVERAGE/AVG, PRODUCT, MEDIAN, MIN, MAX, COUNT and IF conditions. PRODUCT uses exact integer significands and powers of two to accumulate finite binary64 inputs before one final round-to-nearest-even conversion when BigInt is available; this avoids intermediate overflow/underflow and per-factor rounding drift. If BigInt or DataView is unavailable, an exponent-scaled compensated-mantissa fallback preserves range safety. Both paths use round-to-nearest, ties-to-even for subnormal results, including signed zero. The fallback compares its retained low product residual with the half-way point before rounding; a value just below a tie therefore cannot be promoted to the even upper subnormal. Zero factors produce signed zero according to factor-sign parity even when other factors are very large, and an empty numeric range returns the multiplicative identity 1. A final product outside the finite binary64 range returns #NUM!, while a product below the representable range rounds to signed zero. The evaluator serializes negative zero explicitly as `-0`, so the sign also survives nested aggregate composition. Custom formula calls also serialize a negative-zero result as the `-0` token before composition, preserving sign parity through nested PRODUCT calls. The shared calculator complex-number kernel also preserves the sign for real-real multiplication instead of allowing signed-zero imaginary cross-terms to turn a real `-0` into `+0`. SUM first uses original-unit Neumaier compensation when every partial sum and correction remain finite, avoiding unnecessary normalization rounding for ordinary and cancellation-heavy inputs. If an intermediate or corrected total overflows, it falls back to scaled compensated accumulation, preserving finite final results after large terms cancel and residual terms whose normalized quotient underflows; a genuinely non-finite final sum returns #NUM!. AVERAGE/AVG first divide the compensated SUM result once when that total is finite. If the total overflows while the mean can remain finite, they use normalized compensated accumulation and preserve underflowed residual terms. Even-count MEDIAN uses a scaled midpoint to preserve subnormal results and avoid overflow. MIN/MAX scan aggregate values iteratively rather than spreading large ranges into a JavaScript function call, so multiple individually valid 6,000-cell ranges do not exceed the engine argument-count limit. Results remain IEEE-754 binary64, not arbitrary precision. Nested `IF` calls also work inside arithmetic and aggregates. `IF` evaluates only the chosen branch, so an unselected branch with `#REF!`, a cycle or a division by zero does not invalidate the result. Comparisons in nested conditions are scoped to their own parentheses. Malformed `IF` argument counts return `#IF`. Cyclic references display `#CYCLE`. Formula calculation is **not JavaScript eval**, and pasted source code cannot execute. Insert/delete row and column actions (toolbar or cell context menu) rewrite references in every workbook sheet, including `Sheet!A1`, `'Sheet Name'!A1`, and `$A$1` anchors, to keep pointing to the original cell. Row insertion preconverts supplied values before rewriting references, and structural formula rewrites are staged across the workbook before any are committed, so a conversion error cannot leave earlier formulas or rows partially shifted. A deleted referenced cell yields `#REF!` rather than silently reading a different cell. An address already outside the supported grid also stays invalid during structural edits: deleting row 1 must not turn `A6001` into `A6000`, and deleting column A must not turn `AG1` into `AF1`. `$` markers are accepted and retained in cell/range formulas; they do not prevent structural shifts. Double-quoted formula string literals (including doubled-quote escapes) are preserved as text during row/column insertion, deletion and sorting; references elsewhere in the same formula still follow their original cells. Deleting a row or column shrinks surviving aggregate ranges, preserving `$` anchors; deleting the entire referenced interval yields `#REF!`. Sheet names containing apostrophes use single-quoted qualifiers with doubled apostrophes, e.g. `='O''Brien'!A1` and `=SUM('O''Brien'!A1:A3)`. Renaming a sheet stages every qualified-reference rewrite across all workbook cells before committing any formula or changing the sheet name, so a conversion failure leaves the previous workbook unchanged; sorting and row/column edits preserve these references. Double-quoted formula string literals remain unchanged during rename. Aggregate ranges may refer to another sheet using one qualifier before the first endpoint, e.g. `=SUM('My Data'!A1:B3)`. Two independently qualified endpoints are not supported. Stable row sorting preserves cell identities for single-cell references across sheets, including quoted sheet names and `$` anchors. A same-sheet aggregate range is remapped only when its referenced rows remain contiguous; otherwise the sort is rejected atomically without changing any workbook cells. During sorting, references already outside `A1:AF6000` remain unchanged and invalid. Valid blank cells inside the supported grid keep their fixed coordinates and participate in the range-contiguity check. Qualified cross-sheet aggregate ranges are remapped on sort when their rows stay contiguous; otherwise the sort is rejected atomically. Equal-key rows retain their original order. The current engine does not implement Excel's full formula language, date functions or array-spill functions. Use distinct table names for cross-sheet references.

## Relational operations

Choose **Left table**, **Right table** and **Operation**:

- INNER, LEFT, RIGHT or FULL OUTER JOIN match key columns (select each table's join key). Duplicate column names from the right side are prefixed with its table name. JOIN uses equality of the displayed cell values, so distinguish numeric strings carefully.
- UNION ALL appends all rows, including duplicates. UNION DISTINCT removes duplicates. INTERSECT returns rows present in both, and EXCEPT returns rows from the left not present in the right. These set operations require the **same number of columns**, comparing values by column position.

JOIN uses an indexed right-hand key lookup to avoid quadratic comparisons for large tables. Duplicate keys still produce every matching pair in original left-then-right order, and empty keys match empty keys. Invalid join-key selections, outputs wider than 32 columns, or results exceeding 6,000 rows are rejected before creating a result sheet.

Every operation produces a **new table**, leaving the originals intact. The 6,000-row/32-column result limits still apply. There is no remote SQL database or user-authored SQL query execution.

## Import and export

Use Data Tables → **Import CSV / TSV / JSON**. The importer accepts headed CSV/TSV files and several JSON tabular layouts. JSON record arrays must use a consistent set of keys in every row (key order may vary); extra or missing keys are rejected instead of silently losing cells, and the current workbook remains unchanged. Maximum source file size **1 MB**. Export the active sheet as CSV or JSON. JSON export requires **unique, case-sensitive column headers** because repeated JSON object keys would silently discard values; rename duplicate headers or use CSV/project JSON instead. CSV retains duplicate headers. Both exports use **calculated values**; for formulas and sheet links, save the **MathStudio project JSON** using the Connected Workspaces panel at the bottom. An advanced import preview and X/Y/Z mapping control also lives inside Data Tables, not Graphs.


### XLSX import and export (bounded offline scope)

**Export XLSX** downloads one or two selected sheets. **Import XLSX** accepts a workbook with one or two sheets, up to 1,000 data rows and 32 columns each. Import replaces the current Data Tables workbook **only after confirmation**. Save your existing project JSON first if you want to retain it. The importer validates ZIP central/local records, CRC-32, expanded sizes (12 MB aggregate, 5 MB per part), duplicate/path-traversal entries, workbook relationships, sheet names, and XML before modifying any table. When ZIP data-descriptor flag bit 3 is clear, each local-header CRC-32 and compressed/uncompressed size must match its central-directory entry. When bit 3 is set, local-header values must be zero or match the central directory, and the optional-signature data descriptor immediately after the compressed bytes must contain the exact CRC-32 and compressed/uncompressed sizes. Descriptor bytes are included in ZIP overlap checks; mismatches or truncated descriptors are rejected. It accepts stored and DEFLATE-compressed ZIP entries in browsers supporting the native \`DecompressionStream('deflate-raw')\` API; no network service is used. Errors leave the current tables unchanged.

The first Excel row contains column headers, so an XLSX formula reference \`A2\` maps to ProMathStudio's data cell \`A1\`;  column and row anchors are retained, and absolute column markers do not bypass the supported `A1:AF6000` boundary. Formula references outside the supported \`A1:AF6000\` grid, including columns beyond \`AF\`, are rejected during parsing before workbook replacement rather than imported as formulas that later evaluate to \`#REF!\`. Numeric/text cells, inline/shared strings, sparse rows, ordinary formulas and quoted sheet references are supported. Import **does not execute** formulas or macros. External workbook links, drawings, pivot tables, complex worksheet relationships, advanced formula types, unsupported XML/ZIP features and workbooks with more than two sheets are rejected rather than silently discarded. Importing a formula does not guarantee that the Data Tables expression evaluator can calculate every Excel function. Excel formatting is not imported.

## Graphs and charts

Use **Show in graphs** or open Graphs and choose a table, X/category column, Y/value column, optional Z column, and a chart type:

- 2D scatter or connected line; 3D scatter or regular grid mesh (requires numeric X, Y, Z).
- Bar chart: sums repeated category labels; supports positive/negative values.
- Pie chart: percentages of positive values; zero/negative values are excluded.

Repeated-category totals use scale-safe compensated accumulation; finite results survive large partial sums and cancellation, while a genuinely unrepresentable category total is reported instead of drawing invalid geometry. Pie percentages are normalized before summation, and bar axes are scaled before coordinate mapping so finite values near the binary64 limits do not overflow chart calculations. Charts with more than 24 categories group the remainder under **Other** using the same safe accumulation. Bar/Pie export to PNG. Equation curves/surfaces can still be plotted with imported data in the original graph engine. Ranges/graph controls remain available there.

## Persistence and privacy

Tabs, raw cell entries, formulas, and source tables are saved to browser localStorage under `mathstudio-tables-v1`, when permitted by the browser. **Save project** includes optional `tables` state in project format version 1; older backups without `tables` continue to open and initialize a default data table. The app runs locally and does not transmit imported data to a server. Be mindful of browser quota and project JSON file-size limits: export smaller datasets if a project backup exceeds the 2 MB importer limit.
## XLSX export details

Open **Data Tables → Excel XLSX export · offline** and choose one or two sheets. **Download XLSX** creates a standard uncompressed OpenXML ZIP entirely in the browser; no remote service or external dependency is required. The export preserves headers, numeric cells, text (including leading-zero identifiers), blanks and formulas. Data Tables treats the first data row as row 1; XLSX adds a header row, so cell and range references in formulas are shifted by one row while quoted string literals are left unchanged. Excel recalculates formulas on opening the workbook. The exported file is capped at 5 MB, 1,000 data rows and 32 columns per sheet, with Excel-compatible sheet names. Formula syntax supported by Excel can differ from the Data Tables evaluator; verify formulas in Excel before relying on results.

The bounded offline importer and its accepted ZIP/OpenXML subset are documented in **XLSX import and export (bounded offline scope)** above. Neither import nor export claims full Excel compatibility. See `tests/smoke_xlsx_export.py` and `tests/smoke_xlsx_import.py` for archive, XML, formula, rollback and browser UI regressions.

### Insertion at the fixed grid edge

The supported cell grid is A1:AF6000. When a structural insertion moves a previously valid scalar reference or either endpoint of a range beyond that grid, the rewrite now records an explicit `#REF!` rather than leaving an out-of-grid coordinate such as `A6001` or `AG1`. References that were already outside the supported grid remain unchanged and are never revived by later edits. The browser regression covers row 6000 and column AF, scalar and range references, and the resulting calculation errors.


## Action menus and accessibility

The Data Tables toolbar groups related controls into native disclosure menus: **Table**, **Filter**, **Combine**, **Files** and **Python**. Their summaries expose explicit accessible names (“Table actions”, “Filter actions”, etc.) while retaining the visible labels. Open **Table** to add, duplicate, rename or delete a sheet; the controls are intentionally hidden while that menu is collapsed.

## PRODUCT compatibility precision

PRODUCT uses exact binary64 integer-significand and power-of-two accumulation with one nearest-even rounding when both BigInt and DataView are available. If either API is unavailable, the compatibility path multiplies normalized mantissas as a compensated double-double: Dekker splitting recovers the high-product rounding residual, the low component is carried across factors, and the final exponent is restored only once. The subnormal path rounds explicitly to integer multiples of the minimum subnormal using ties-to-even. This is a substantial precision improvement over rounding the mantissa after every factor, but the fallback remains finite-precision binary64 arithmetic rather than arbitrary precision or a formal correctly-rounded guarantee for every possible factor sequence. The registered browser regression disables both BigInt and DataView and checks normal-range recovery, overflow, signed underflow zero, and subnormal rounding.
