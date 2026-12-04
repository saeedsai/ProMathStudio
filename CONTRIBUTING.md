# Contributing

Thanks for improving ProMathStudio.

## Before changing code

Read [Development](docs/DEVELOPMENT.md), [Architecture](docs/ARCHITECTURE.md), [Testing](docs/TESTING.md), and [Security](SECURITY.md). File a clear issue describing the feature/bug and mathematical input/output.

## Proposed workflow

1. Work on the existing `dev` branch; do not create feature branches or push directly to `main`. Development is paused; only owner-authorized behavior-preserving maintenance is currently in scope.
2. Keep current user-visible behavior and version-1 project backups compatible.
3. Add reproducible tests for algebra, calculator, graph or editor changes.
4. Update documentation and `CHANGELOG.md`.
5. Run structural and Chromium smoke tests; run advanced SymPy tests manually online when affected.
6. Use the existing dev-to-main pull request, with a summary, tests and limitations. Merge only after required exact-head checks, independent review and protection requirements are satisfied.

Do not push secrets, private math notebooks, generated binary exports or screenshots containing sensitive data.

## Licensing note

The repository includes the [MIT License](LICENSE). Preserve its copyright and permission notice.
