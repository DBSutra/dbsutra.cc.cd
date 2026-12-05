# Contributing to DBSutra Website

Pull requests fixing accessibility, typos, SEO improvements, release manifest updates, or visual refinements are welcome.

## Workflow

1. Fork `DBSutra/dbsutra.cc.cd` and create a branch from `main`.
2. Run typechecks, unit tests, and production pre-render build:
   ```bash
   npm ci
   npm run lint
   npm test
   npm run build
   ```
3. Open a Pull Request targeting `main`.
