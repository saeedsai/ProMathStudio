# Numerical mathematics, calculator calculus, Data Tables filters and Python

This release extends the existing symbolic solver; **numerical algorithms approximate solutions under explicitly supplied conditions**. They do not prove that all solutions have been found and are not universal PDE solvers.

## Scientific-notation literals in mathematical expressions

The shared offline expression parser accepts decimal literals in scientific notation, including `1e-12`, `1.25E+3` and `.5e2`. The exponent marker is consumed only when at least one exponent digit follows, so a bare `2e` continues to mean twice Euler's constant through implicit multiplication. Exponents that overflow binary64 are rejected by the existing finite-result guard. This matters for small ODE derivatives: without exponent-aware tokenization, `1e-12` was read as `1*e-12`, not as a small positive derivative.

The parser regression is covered by `tests/test_ode_rk45_workload.py`; the real-browser evaluation and wide-interval RK45 integration are covered by `tests/smoke_ode_rk45_workload.py`.

## Nonlinear real roots

Open **Symbolic Solver → Numerical methods / PDE**. Select **Real nonlinear roots** and enter an equation such as `sin(x)-x/2=0`, variable `x`, and an interval such as `-4` to `4`. The solver combines bracketed bisection with local Newton searches to catch some even-multiplicity roots. It returns real solutions found in the interval, not arbitrary complex roots or certified enumeration. The method can miss roots near poles, oscillatory behavior or beyond its sampling resolution.

## Nonlinear systems (2–3 unknowns)

Set **2–3 nonlinear equations**, enter one equation per line or semicolon, variables separated by commas, and initial guesses in the same order. Example:

```text
Equations: x^2+y^2=5; x-y=1
Variables: x,y
Guesses:   1,1
```

A damped Newton method with a numerical Jacobian seeks a local solution. It reports iterations, the residual norm and convergence status. If the Jacobian is singular, choose a different initial guess. **Convergence does not guarantee that the solution is unique.**

## Symbolic ODE initial conditions (SymPy)

Choose **Symbolic Solver → Solve ODE (dsolve)**. Enter `diff(y(t),t)=y(t)` in the editor and optional **Initial condition(s)** `y(0)=1`. The result is `y(t)=exp(t)`. A second condition separated by a semicolon is allowed: `y(0)=1; y(1)=e` is consistent, while `y(0)=1; y(1)=2` is rejected. Leave the field blank for arbitrary integration constants. Project JSON saves and restores the field.

**Scope:** One scalar first-order ODE, one or two dependent-function values at finite real constant times with finite real constant values. Higher-order equations, derivative boundary conditions, PDE boundary conditions and free symbolic parameters are not supported by this initial-condition feature. SymPy requires an initial Pyodide/SymPy download and then runs locally in a worker. Offline numerical RK4/RK45 remains independent.

## First-order initial-value ODE (offline RK4)

Open **Symbolic Solver → Numerical methods / PDE → First-order ODE initial-value problem · RK4**. Enter a real-valued derivative **dy/dt = f(t,y)** using the same safe Calculator expression syntax. Specify initial time t₀, final time t₁, initial value y(t₀), and a fixed number of time steps (4–1000). Example:

- Derivative: y
- Initial time: 0; end time: 1; initial value: 1; steps: 40
- Reference: y(1) = exp(1) ≈ 2.718281828; reduce step size and compare results to check convergence.

The native classical fourth-order Runge–Kutta method computes a table of **t, y** values. **Save output to Data Tables** preserves a new table, while **Plot y(t) in Graphs** imports it and opens a 2D line chart. The derivative may depend on both t and y, e.g. t+y. All calculations run locally without Pyodide or a network connection.

**Scope and limitations (scalar RK4 mode):** This is a scalar first-order *forward* IVP solver only (t₁ > t₀), with real finite values and a magnitude safety bound of 1e12. It uses fixed steps; this scalar mode has no adaptive error estimator, stiffness handling, event detection, BVP, DAE or discontinuity detection. A separate bounded two-state RK4 mode is described below. Large or rapidly varying derivatives may require more steps, and numerical results are approximations rather than proofs. Errors reject non-finite derivatives/states and invalid inputs instead of silently exporting invalid tables. See the dedicated Playwright RK4 reference and integration regression in tests/smoke_ode.py.

## Coupled two-state initial-value ODE (offline RK4)

Choose **Coupled two-state RK4** in the ODE panel. Enter `dy/dt=f(t,y,z)` and `dz/dt=g(t,y,z)`, both initial values, forward interval and 4–1000 fixed steps. Example: `dy/dt=z`, `dz/dt=-y`, with `y(0)=0`, `z(0)=1`; at `t=pi/2`, the result approximates `y=1`, `z=0`. Both derivatives use the safe offline numerical evaluator, without executing arbitrary JavaScript. Output columns are `t,y,z` for Data Tables; Graphs plots y(t), while z remains available in the imported table. This method is real-valued, fixed-step, forward-only and nonstiff; it is not an adaptive or general N-state solver. The new `tests/smoke_ode_system.py` covers reference convergence, both-state coupling, invalid inputs and UI export.

### RK45 stage-time precision warning (2026-10-30)

At very large absolute times, RK45 can advance the endpoint by one representable floating-point increment while fractional Dormand–Prince stage times still round back to the current time. The solver now counts **attempts with collapsed intermediate stage times** and **accepted steps affected by those collisions**. A visible warning recommends rescaling time when any affected step is accepted; attempt-limit errors include the collision count. This is a diagnostic, not a change to the integration algorithm or a guarantee of accuracy. A successful result with this warning may be unreliable even when its embedded local-error ratio is small.

Example: dy/dt=1 over [1e12 − 1/8192, 1e12] (or the reverse interval) has a known signed endpoint increment and produces the warning. Ordinary forward/backward dy/dt=y examples have no stage collisions. Numerical reference, failure recovery and 390px UI are covered by `tests/test_ode_rk45_stage_resolution.py` and `tests/smoke_ode_rk45_stage_resolution.py`.

### RK45 subnormal initial-step underflow (2026-11-27)

A nonzero interval can be representable even when dividing it into the usual 20 initial RK45 steps rounds the initial step to zero. For example, the smallest positive binary64 subnormal interval from 0 to `Number.MIN_VALUE` previously failed before the solver made an attempt. The solver now falls back to one full-span step only when that initial division is zero, preserving the exact requested endpoint in both directions.

The fractional Dormand–Prince stage times necessarily collapse on such a tiny interval. The existing stage-collision counters and visible warning therefore remain active; this fallback is **not** an accuracy guarantee for a time-varying derivative. Rescale time when reliable intermediate-stage resolution matters. For `dy/dt=1`, the signed endpoint increment is exactly representable. The smallest- and two-subnormal forward/backward cases are covered by `tests/test_ode_rk45_near_resolution.py` and the registered Chromium `tests/smoke_ode_rk45_endpoint.py`.

### RK45 repeated fractional-stage time diagnostics (2026-11-27)

The collapsed-stage diagnostic now detects any repeated timestamp among the four fractional Dormand–Prince stages, as well as a fractional stage rounded onto the current or next accepted endpoint. Previously it detected only stages rounded back to the current time, so two distinct stage coefficients could silently evaluate at the same representable timestamp without being reported.

For example, near absolute time 1e12, a five-ULP trial can round the c=4/5 and c=8/9 stage times to the same binary64 value even though neither equals the trial endpoint. This is counted in the stageTimeCollisionAttempts and, when accepted, stageTimeCollisionAcceptedSteps fields. The result panel calls these “repeated or endpoint-collapsed RK45 stage times”; it does not incorrectly imply that every collision rounded back to the current time. The diagnostic does not alter the step or claim additional accuracy; rescale time when distinct intermediate-stage resolution is required. Forward and backward 20-ULP reference cases are covered by tests/test_ode_rk45_near_resolution.py and the registered Chromium tests/smoke_ode_rk45_endpoint.py.

### RK45 rejected-step and time-resolution diagnostics (2026-10-30)

Adaptive scalar RK45 reports accepted-step magnitude range and maximum accepted embedded local-error/tolerance ratio. It now also reports **maximum rejected local-error ratio** and **smallest rejected |Δt|** when any trial is rejected, plus the count of trials promoted to the next representable time when floating-point rounding would otherwise leave time unchanged. Attempt-budget failures include rejection diagnostics and the time-resolution-limited count, helping distinguish a too-strict tolerance from a time-resolution bottleneck. The reported error ratio is an embedded **local** estimate, not a bound on global error, stiffness certification or proof that the ODE is smooth.

Example: `dy/dt=-30*y`, `t0=0`, `t1=1`, `y0=1`, tolerance `1e-9` has reference `y(1)=exp(-30)` and requires rejected trials before accepting sufficiently small steps. A one-ULP interval near `1e12` reports representable-time adjustment without claiming sub-ULP precision. No new external dependencies, arbitrary expression execution or data-export changes are introduced. Focused regressions: `tests/test_ode_rk45_rejected_quality.py` and `tests/smoke_ode_rk45_rejected_quality.py`.

### RK45 maximum-span step growth (2026-11-29)

The time inputs are individually bounded to ±1e12, so a valid forward or backward interval can span 2e12. Adaptive step growth is capped to the remaining interval before the next trial. This prevents a grown step from being rejected solely because its uncapped magnitude exceeds 1e12 when the requested endpoints are still valid. The input, time, derivative and state magnitude checks remain unchanged.

Reference regression: dy/dt=1e-12, y(-1e12)=0 over [-1e12, 1e12] reaches y(1e12)=2; the backward case y(1e12)=2 reaches y(-1e12)=0. Both output grids remain strictly monotone and report attempts=accepted+rejected. Covered by `tests/test_ode_rk45_monotonic_grid.py` and the registered desktop/390px `tests/smoke_ode_rk45_workload.py`.

## Adaptive first-order IVP (offline RK45)

In the same **First-order ODE initial-value problem** panel, choose **Adaptive RK45**. Enter the derivative, initial/final time (forward or backward), initial value, tolerance (1e-12 to 1e-2), and maximum integration attempts (4–10,000). The Dormand–Prince embedded Runge–Kutta 5(4) method accepts or rejects candidate steps based on a scaled local error estimate. It reports accepted/rejected counts, the **minimum and maximum accepted absolute time-step sizes** and the **maximum accepted local-error ratio** (embedded error divided by the solver's scaled tolerance). This ratio is bounded by 1 for accepted steps and is **not** a certified global error bound.

Example: dy/dt=y, t0=0, t1=1, y0=1, tolerance 1e-10 approximates e. For backward integration, use t0=1, t1=0, y0=e to approximate 1. The accepted-step range helps show adaptation; it is not a convergence proof. Both Data Tables and Graphs handoffs work with the nonuniform, signed-direction output. Invalid derivatives, invalid tolerances, non-finite values, attempt exhaustion and intervals that cannot advance at the current time resolution produce explicit errors and disable stale exports. A representable subnormal interval whose initial 20-way split underflows to zero is attempted as one full-span step with a stage-collision warning, not an accuracy guarantee.

**Scope:** real scalar forward/backward nonstiff IVPs only; no stiff ODE guarantee, event handling, coupled adaptive systems or globally certified accuracy. RK4 remains the default. See `tests/test_ode_rk45_step_quality.py` and `tests/smoke_ode_rk45_step_quality.py`.

## Adaptive Simpson quadrature (offline, bounded)

In **Symbolic Solver → Numerical methods / PDE**, choose **Adaptive Simpson integral** and enter a real-valued integrand in `x`, finite start/end bounds (end greater than start), tolerance from 1e-12 to 1e-2, and maximum function evaluations from 16 to 20,000. For example, `sin(x)` on `[0, pi]` approximates 2; `x^2` on `[0,1]` approximates 1/3. The method recursively compares one Simpson panel with two half panels and reports an error estimate, evaluation count and refinement count. It uses the same safe native mathematical evaluator as the Calculator, and runs offline.

**Limitations:** Smooth real finite-interval functions only; the error estimate is heuristic, not a certified global bound. Discontinuities, singularities, and rapidly oscillatory integrands can be missed or fail. Exceeding evaluation/depth budgets, invalid bounds, non-real values, or non-finite results fails without exporting partial data. The integral is a scalar result, so table/graph export is disabled for this method. Fixed-step Calculator `int(...)` is unchanged. See `tests/smoke_quadrature_adaptive.py`.

## One-dimensional piecewise-linear interpolation (offline)

Open **Symbolic Solver → Numerical methods → 1D linear interpolation**. Enter 2–200 sorted, strictly increasing x/y sample pairs, one pair per line, and 1–1,000 query x values. You can load the first two columns of the active Data Table using **Load active table x/y**. The solver returns linearly interpolated real y values, sorted by query x, and can save them to Data Tables or plot them as a 2D line in Graphs.

Example: samples `0,1`, `1,3`, `2,5` and queries `0,0.5,1,1.5,2` yield y values `1,2,3,4,5`. Duplicate/unsorted x values, malformed pairs, non-finite or overly large numbers and out-of-domain queries fail without exporting stale results. **No extrapolation**, cubic spline, multidimensional interpolation or uncertainty estimates are provided. See `tests/smoke_interpolation_linear.py`.

## Shape-preserving cubic PCHIP interpolation (offline)

In Symbolic Solver → Numerical methods → 1D interpolation, select Shape-preserving cubic (PCHIP). Enter 2–200 strictly increasing sample pairs and 1–1,000 in-domain query x values. The piecewise cubic Hermite interpolant uses weighted harmonic-mean interior slopes and limited endpoint slopes; flat intervals remain flat. It is continuous with a continuous first derivative at interior knots and preserves monotonicity within each sample interval, subject to floating-point rounding. Exact knot values are returned without cancellation. Two samples reduce to a straight line.

Example: samples (0,0), (1,1), (2,1), (3,2), queries 0.5, 1.5, 2.5 stay within each local y interval without overshoot. Save to Data Tables and Plot in Graphs export the selected method. Switching methods or editing inputs invalidates stale export results. Duplicate/unsorted samples, non-finite slopes, out-of-domain queries and unsupported methods are rejected.

PCHIP is not a natural cubic spline, globally twice differentiable, a multidimensional interpolator or a statistical uncertainty estimate. No extrapolation is performed. See tests/smoke_interpolation_pchip.py.

## Barycentric polynomial interpolation (offline, bounded)

In **Symbolic Solver → Numerical methods → 1D interpolation**, choose **Polynomial (barycentric)**. Provide 2–16 strictly increasing real x/y sample points and up to 1,000 in-domain query values. This is a *single global interpolating polynomial*, distinct from piecewise-linear and shape-preserving PCHIP. The method uses scaled barycentric weights and a near-knot y anchor to reduce avoidable floating-point cancellation, returns exact sample values at knots, and supports Data Tables and Graphs exports. It rejects duplicate/unsorted or extremely close x values, non-finite intermediate results, out-of-domain queries and excessive node counts.

Example: samples (0,1), (1,2), (2,5), (3,10) interpolate the quadratic y=x²+1; query 1.5 yields 3.25. **Warning:** High-degree or equally spaced polynomial interpolation may oscillate severely between nodes (Runge phenomenon). This mode does not guarantee monotonicity, no overshoot, reliable conditioning, extrapolation, or an uncertainty estimate. Prefer PCHIP for shape-preserving data. See tests/smoke_interpolation_barycentric.py.

## One-dimensional Poisson equation

Select **1D Poisson**, where the implemented convention is:

\[-u''(x)=f(x),\qquad x\in[a,b],\qquad u(a)=L,\ u(b)=R.\]

Specify the source `f(x)`, domain, fixed endpoint values and number of **spatial intervals**. The implementation uses second-order centered finite differences and a tridiagonal Thomas solver. The generated table contains `x, u` and can be graphed as a 2D line. Example: `pi^2*sin(pi*x)`, domain `0`–`1`, and both endpoint values 0 approximates `sin(pi*x)`.

## One-dimensional heat equation

Select **1D heat** to solve:

\[u_t=\alpha u_{xx}\]

with a given initial profile `u(x,0)`, positive diffusivity `α`, domain, final time, and fixed Dirichlet endpoint values. The solver uses explicit **forward-time, centered-space (FTCS)** differences. It enforces the stability condition:

\[\alpha\,\frac{\Delta t}{(\Delta x)^2}\leq 0.5.\]

Choose more time steps if you see an instability warning. The generated table has `x, t, u` and can be plotted as a 3D grid using the existing Data Tables → Graphs mapping. Example: domain 0–1, `alpha=0.1`, initial expression `sin(pi*x)`, boundary values 0, 40 spatial intervals, 200 time steps, final time 0.1. The reported table may sample output time frames to limit its size.

**PDE limitations:** These numerical methods cover only the **one-dimensional** heat and Poisson models specified above. They do not infer equations, initial conditions, arbitrary geometries, mixed/Neumann boundaries, nonlinear PDEs or spatially varying diffusivity. The **SymPy analytical ODE/PDE** tools remain available separately for supported closed-form classes.

## Shared mathematics in Calculator

Calculator, Graphs and Numerical Solver use the same native mathematical AST parser and numeric evaluator. In **Calculator → Variable assignments & advanced numeric math**, add scalar values such as `x=2` and `y=3` (one per line), then evaluate expressions using the variables. Supported numerical calculus includes:

| Expression | Approximate value | Meaning |
|---|---:|---|
| `diff(sin(x),x,0)` | 1 | Central-difference derivative |
| `int(x^2,x,0,3)` | 9 | Composite Simpson definite integral |
| `sum(k^2,k,1,10)` | 385 | Discrete finite sum |
| `prod(k,k,1,5)` | 120 | Finite product |

For symbolic forms such as an **indefinite integral**, use Symbolic Solver. These numerical operations evaluate at specified values/bounds; they do not return a symbolic antiderivative or derivative.

## Data Tables menus and filters

The sheet remains the main workspace; functions are grouped in the **Table**, **Filter**, **Combine**, **Files** and **Python** submenus. Use the Filter submenu to select a column and condition: contains, starts with, equals/does not equal, numeric greater/less than (including inclusive variants), or empty. Click **Apply filter** to hide nonmatching rows. The filtered view does not alter the underlying workbook data or row numbers; use **Remove column filter** to restore all visible rows. Existing quick text search remains available inside the Filter submenu.

## Python data analysis with pandas

Select **Data Tables → Python** to open the code editor. On first use, Pyodide/pandas downloads from a CDN; Python is then executed **in a dedicated Web Worker** only when **Run Python** is pressed. This is **user-authored code**, not an unrestricted remote API. Workers do not get the parent page DOM, but Python scripts may still initiate network requests. **Run only scripts you trust.** Execution has a time limit and results are capped to the workbook's table limits.

The Python environment exposes:

- `tables`: a dictionary from table names to pandas `DataFrame` objects, with fully evaluated workbook cell values. Numeric columns are converted when all entries are numeric.
- `pd`: the pandas package.
- `result`: set this variable to a pandas `DataFrame`, or a dictionary mapping new table names to DataFrames, to import the returned data as **new tables**.
- `print(...)`: captured as text in the output area.

Example:

```python
import pandas as pd
name, df = next(iter(tables.items()))
print(name, len(df))
# Work on a copy; the source workbook remains unchanged.
result = df.select_dtypes(include='number').describe().reset_index()
```

A second example is available from **Example: groupby**. Python execution does **not** overwrite existing tables automatically; results are imported as new tables. Export a **Save project** JSON backup to retain them. Graph the new table using the existing 2D/3D/bar/pie chart controls.

## Security and verification

The native JS evaluator and numerical solvers do not use arbitrary JavaScript `eval()` or dynamic Function execution. The explicitly requested Python editor runs code in a worker on the user's own computer; code from unknown sources can be dangerous even in a worker. Imported CSV/JSON is interpreted as data, not Python code. The on-device browser workspaces do not have a server database.

Browser regressions cover nonlinear roots, local equation systems, heat/Poisson reference cases, CFL rejection, numerical calculus, menu/filter behavior, and Python worker script construction. **Live CDN loading and full pandas execution require online browser validation.**

### Native Equation Editor syntax in the calculator

Both calculator-style and Equation Editor-style forms are accepted. For example, `int(x^2,x,0,3)` and `int(0,3,x^2,x)` both evaluate to 9. `sum(k^2,k,1,10)` and `sum(k=1,10,k^2)` both evaluate to 385. The same applies to `prod`. The Python workspace also exposes `sp` for SymPy, loaded alongside pandas; `result` must still be a pandas DataFrame or a dictionary of DataFrames.

## Composing Python custom functions in Calculator (bounded)

Save a Python function under **Custom functions · Formula / Python**, e.g. `def myfun(x): return x*x`. Calculator accepts `2*myfun(3)+1` (19), `myfun(myfun(2)+1)` (25), and `if(1,myfun(3),myfun(100))` (9, without running the unused branch). Nested Python calls execute sequentially in an isolated Pyodide Web Worker; numeric AST operators remain in the native safe evaluator, never JavaScript eval. Arguments/results must be finite real numbers, calls are capped at 16 per expression, each worker call times out after 60 seconds, and a newer Calculator execution cancels any pending worker result. This is **not** Python support in Graphs, Data Tables, or formula-defined custom-function bodies; first-use CDN execution requires online QA. The focused Playwright regression mocks the worker transport and does not prove actual Pyodide downloads.


### Linear interpolation numerical precision

The bounded 1D piecewise-linear interpolator preserves exact supplied sample values when a query matches a sample x coordinate, even if neighboring y values differ greatly in magnitude. Between knots it uses ordinary binary64 linear interpolation; it does not extrapolate or guarantee exact decimal arithmetic.

## Bounded 1D minimization (offline golden-section)

In **Symbolic Solver → Numerical methods → 1D minimization**, enter a finite real objective `f(x)`, lower/upper bounds, tolerance (1e-10 to 1e-2) and maximum iterations (8–2000). The objective uses the safe Calculator numerical parser; no JavaScript `eval` or network service. Example: `(x-2)^2+1` on `[0,4]` returns approximately `x=2`, `f(x)=1`. A one-row result can be saved to Data Tables. Changing inputs invalidates the prior export.

This method assumes the function is continuous and **unimodal** on the chosen interval. It considers both endpoints, preserves a centered solution for constant objectives, rejects non-finite objectives and fails explicitly if the iteration budget is exhausted. It does **not** certify a global minimum for multimodal or discontinuous functions, support constraints/multivariate objectives, or provide derivatives. See `tests/smoke_minimize_golden.py`.

## Bracketed root refinement (offline Brent-Dekker)

Choose **Symbolic Solver → Numerical methods → Bracketed root**. Enter a real residual `f(x)`, two finite bounds with opposite signs, tolerance (1e-12–1e-2) and iteration limit (8–2000). `x^3-x-2` on `[1,2]` returns approximately `1.5213797068`. The method combines safeguarded bisection, secant and inverse-quadratic interpolation, reports residual/iterations, and exports one Data Table row. Changing input disables stale export. It requires continuity, does not enumerate all roots or certify uniqueness, and rejects non-finite evaluations, same-sign brackets and budget exhaustion. See `tests/smoke_root_brent.py`.


## High-precision decimal arithmetic (bounded first increment)

In **Calculator → High precision**, enter two plain decimal operands and select addition, subtraction, multiplication or division. This offline BigInt implementation computes +, − and × exactly for up to 300 decimal digits per operand, while division rounds to a selectable **16–80 significant digits** using round-half-to-even. For example, 0.1 + 0.2 gives exactly 0.3; 1 ÷ 3 at 40 digits gives 0. followed by 40 threes. The standard Calculator still uses its existing binary64 numeric parser and is not silently changed.

**Scope:** Only two-operand plain decimal arithmetic is implemented; scientific notation, compound expressions, powers, complex numbers, transcendental functions, significant-digit rounding for +/−/× and arbitrary precision across other workspaces are **not yet supported**. Invalid operands, overlong input, invalid precision and division by zero fail explicitly. See tests/smoke_precision.py.

## Control Theory two-state transient response (development build)

In **Graphs → Control Theory → State equilibrium → Two-state transient response**, enter a real 2×2 matrix A, a constant forcing vector b, and an initial state x(t₀). Choose start/end times and 4–1000 fixed RK4 steps. **Simulate trajectory** integrates ẋ = −A·x + b using the existing safe coupled two-state ODE engine (no separate Control solver). The full time/x₁/x₂ trajectory can be saved to Data Tables. This works with singular A because transient integration does not require a unique equilibrium. Example: A = `2,0;0,3`, b = `4,9`, x(0) = `0,0`, t₁ = 1 yields x₁ ≈ 1.72932943, x₂ ≈ 2.85063879. Backward time is supported. Inputs are dimensionless; this is fixed-step, nonstiff RK4 without global error certification. Compare step counts to check convergence. Invalid inputs clear the previous trajectory and disable export. **Release status:** implemented on dev, full CI/PR/Pages pending.


**Control RK4 convergence (dev QA pending):** Two-state transient output compares the fixed-step RK4 endpoint with a 2N-step endpoint for N<=500. Shows the maximum absolute difference as a diagnostic, not as a certified global accuracy bound. If refinement cannot run, original simulation and Data Tables export remain available. The method is not stiff-capable.

**RK45 bounded intermediate overflow recovery (dev QA pending):** When a later Dormand–Prince stage exceeds the solver's finite state/derivative bound, RK45 may halve the attempted step and retry within its existing maximum-attempt limit. Initial k1 failures and unrelated invalid expressions still fail immediately. The output reports bounded stage-overflow retries and includes these in rejected attempts. Repeated retries are not proof of stiffness, and recovery does not certify global error or make the method stiff-capable.

**Control two-state trajectory plots (dev QA pending):** After simulating a two-state xdot=-Ax+b trajectory, choose Plot both states in Graphs. The existing Data Tables and Graph Data services render x1(t) and x2(t) as two line series against time, without duplicating numerical or plotting kernels. Editing inputs invalidates both export actions. The original fixed-step RK4 accuracy and stiffness limitations still apply.

**RK45 overflow classification (dev QA pending):** Adaptive RK45 retries bounded intermediate state/finite-derivative overflow by reducing the step, but does not retry nonfinite derivatives, untagged parser/domain errors, or failures at the initial k1 stage. Diagnostics identify the last bounded stage and include it in attempt-limit failures. This is not a stiff solver and does not guarantee global accuracy.

**RK45 near-machine-resolution grid (dev QA pending):** The adaptive scalar RK45 solver checks each accepted timestamp advances in the requested direction. It counts accepted steps progressing by only one representable floating-point time increment and warns users to rescale the time variable and check convergence. This complements stage-time collision reporting; neither diagnostic is a certified global error bound. The result panel separately counts accepted steps with repeated or endpoint-collapsed fractional stages and uses singular/plural wording that matches the count; this remains a resolution warning, not an accuracy certificate.


## Fixed-step RK4 floating-point time resolution (development QA pending)

Scalar and coupled RK4 use a requested fixed step count. At large absolute times or extremely short intervals, IEEE-754 rounding can make adjacent output timestamps identical or collapse an RK4 midpoint stage onto an endpoint. These inputs are now rejected with guidance to reduce the step count or rescale the time variable, rather than returning misleading sampled trajectories. Example: from `t0=999999999999.9999` to `t1=1000000000000` with four fixed steps cannot resolve the intermediate stages. A wider interval such as `t0=999999999999.999` with four steps is representable. This is a time-grid safety check, not an error bound, stiff-system detector or guarantee of global RK4 accuracy.
