# Playwright Framework Starter (TypeScript)

A robust, batteries‑included Playwright test framework with:
- TypeScript, fixtures, and Page Object Model
- Multi‑project (desktop + mobile) config
- HTML + Allure reporting
- API + UI test patterns
- CI via GitHub Actions & Docker support
- Linting (ESLint) + formatting (Prettier)
- Environment‑driven timeouts, retries, workers

## Quick Start

```bash
# 1) Extract and enter project
npm install
npm run prepare

# 2) Copy env and tweak as needed
cp .env.example .env

# 3) Run all tests
npm test

# 4) View the HTML report
npm run report

# 5) Generate & open Allure report (requires 'allure' CLI)
npm run allure:generate && npm run allure:open
```

> Tip: Set `BASE_URL` in `.env` to your app under test.

## Project Structure
```
.
├── playwright.config.ts
├── src
│   ├── config/env.ts
│   ├── fixtures/test-fixtures.ts
│   ├── pages/
│   ├── utils/
│   └── data/
├── tests
│   ├── e2e/
│   └── api/
└── reports/
```
### Fixtures
Centralized in `src/fixtures/test-fixtures.ts` to expose:
- `pages` (page objects container)
- `api` (APIRequestContext)

### Page Objects
Extend `BasePage`, keep locators private and actions public, avoid assertions in POs unless verifying navigation/state.

## CI: GitHub Actions
See `.github/workflows/playwright.yml`. Caches Node modules and Playwright browsers, publishes reports as artifacts.

## Docker
`Dockerfile` runs tests headlessly in a container. Pass env vars at runtime.

## Conventions
- `tests/**`: spec files
- `src/pages/**`: POMs
- `src/utils/**`: helpers (API, logging, data)
- `src/config/**`: environment typing & access

## Extending
- Add auth fixture handling (storageState) for logged‑in flows
- Add test tagging via `test.describe.configure({ mode: 'parallel' })` and `@tag`
- Split projects by app area or risk profile
```

# Practical Notes
- Keep tests independent and idempotent.
- Prefer user-visible flows; assert key outcomes, not implementation details.
- Use retries sparingly; fix flakiness at the source (awaitability, network idling, resilient locators).
