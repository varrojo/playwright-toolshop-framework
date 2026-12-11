# Playwright Enterprise E2E & API Automation Framework

[![Playwright Enterprise CI](https://github.com)](https://github.com)

Production-grade **Playwright + TypeScript** test automation framework targeting the **Toolshop** e-commerce platform (`v5.0`), engineered around seven core automation pillars.

---

## The 7 Architectural Pillars

1. **Environment & Configuration Management (`src/config/env.config.ts`)**
   - Supports multi-environment execution (`sprint1`–`sprint5`, `buggy`, `local`) via `TEST_ENV` and enforces fail-fast `.env` validation at startup with zero hardcoded secrets.
2. **Authentication & Role Isolation (`src/api/auth.helper.ts`, `tests/setup/global.setup.ts`)**
   - Authenticates Customer and Admin accounts via `POST /users/login` (~200ms) into `storageState` files, with self-healing customer registration fallback (`POST /users/register`) if shared sandbox accounts are locked (`423`).
3. **Test Data & State Hygiene (`src/api/cleanup.helper.ts`, `tests/setup/global.teardown.ts`)**
   - Uses Playwright Project Dependencies (`setup` → test projects → `cleanup`) to wipe stale customer carts pre-test, isolate parallel workers with `e2e-<uuid>` prefixes, and sweep orphaned records post-suite.
4. **Modular Abstraction & Dependency Injection (`src/pages/*`, `src/api/brands.api.ts`, `src/fixtures/*`)**
   - Pairs assertion-free, user-facing Page Objects (`getByRole`, `getByLabel`, `getByPlaceholder`) and typed API clients with composable `mergeTests()` fixtures so browserless API tests never launch Chromium.
5. **Risk-Based Test Pyramid & Accessibility (`tests/api/*`, `tests/e2e/*`)**
   - Pushes negative server validation (`422`, `409`, `404`) down to millisecond-fast API specs while focusing browser specs on critical shopping journeys, API-to-UI data seeding, and semantic ARIA snapshots (`toMatchAriaSnapshot`).
6. **Observability & Failure Diagnostics (`playwright.config.ts`)**
   - Captures Playwright Traces (`trace: 'retain-on-failure'`), failure screenshots, first-class setup/teardown reporting, and downloadable CI HTML reports.
7. **Static Governance & Enforced CI Quality Gates (`.github/workflows/playwright.yml`)**
   - Enforces Prettier, ESLint flat config (`eslint-plugin-playwright`, `no-floating-promises`, `no-focused-test`), `tsc --noEmit`, full regression runs, and a 5x zero-retry PR Burn-in Gate (`--repeat-each=5 --retries=0`).

---

## Project Structure

```text
├── .github/workflows/
│   └── playwright.yml            # Static governance, regression suite, & 5x PR burn-in gate
├── src/
│   ├── api/                      # Typed REST clients, self-healing auth, & state cleanup utilities
│   ├── config/                   # Multi-environment switcher & fail-fast .env validation
│   ├── fixtures/                 # Decoupled API & Web fixtures composed via mergeTests()
│   └── pages/                    # Lightweight, assertion-free Page Object Models
├── tests/
│   ├── api/                      # Browserless API contract & negative validation specs
│   ├── e2e/                      # Critical browser journeys & ARIA accessibility snapshots
│   └── setup/                    # Project Dependency auth setup & orphan sweep teardown
├── eslint.config.mjs             # Flat ESLint configuration with Playwright rules
├── playwright.config.ts          # Project Dependencies, trace retention, & multi-env config
└── tsconfig.json                 # TypeScript path aliases (@api/*, @pages/*, @fixtures/*)
```

---

## Quick Start

```bash
# 1. Install dependencies & Chromium
npm ci
npx playwright install chromium

# 2. Configure local credentials
cp .env.example .env

# 3. Run suites & governance checks
npm test                  # Full suite (setup -> api-checks & chromium-customer -> cleanup)
npm run test:smoke        # @smoke subset across API & E2E
npm run test:api          # Browserless API contract checks
npm run test:e2e          # Authenticated Chromium E2E & ARIA snapshots
npm run test:burn-in      # 5x zero-retry flake stability check
npm run lint              # ESLint governance rules
npm run format:check      # Prettier formatting verification
```
