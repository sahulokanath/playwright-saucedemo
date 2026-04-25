# Playwright E2E Automation — Sauce Demo

![Playwright](https://img.shields.io/badge/Playwright-1.44-green?logo=playwright)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![CI](https://github.com/sahulokanath/playwright-saucedemo/actions/workflows/playwright.yml/badge.svg)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

End-to-end test automation framework for [Sauce Demo](https://www.saucedemo.com) built with **Playwright + TypeScript**. Demonstrates production-grade QA patterns including Page Object Model, custom fixtures, API route mocking, multi-browser execution, and GitHub Actions CI integration.

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| Playwright 1.44 | Browser automation |
| TypeScript 5 | Type-safe test code |
| GitHub Actions | CI/CD pipeline |
| HTML Reporter | Test reports |
| dotenv | Environment config |

---

## Project Structure

```
playwright-saucedemo/
├── tests/
│   ├── login.spec.ts          # Auth scenarios (valid, locked, empty fields)
│   ├── inventory.spec.ts      # Product listing, sorting, cart badge
│   ├── cart.spec.ts           # Cart add/remove/persist
│   ├── checkout.spec.ts       # Full E2E checkout flow
│   └── api/
│       └── products.spec.ts   # Route interception & network mocking
├── pages/                     # Page Object Model classes
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── fixtures/
│   ├── auth.setup.ts          # Global auth — saves storageState once
│   └── base.fixture.ts        # Custom fixtures for all page objects
├── utils/
│   └── helpers.ts             # Shared utilities (sort checks, mock helpers)
├── test-data/
│   └── users.ts               # Centralised test data
├── .github/
│   └── workflows/
│       └── playwright.yml     # CI: matrix across chromium/firefox/mobile
├── playwright.config.ts
├── tsconfig.json
└── .env.example
```

---

## Setup

```bash
# 1. Clone the repo
git clone https://github.com/sahulokanath/playwright-saucedemo.git
cd playwright-saucedemo

# 2. Install dependencies
npm install

# 3. Install browsers
npx playwright install

# 4. Configure environment
cp .env.example .env
# Edit .env if needed (defaults work for Sauce Demo)

# 5. Create auth directory
mkdir -p playwright/.auth
```

---

## Running Tests

```bash
# Run all tests (all browsers)
npm test

# Run on specific browser
npm run test:chrome
npm run test:firefox
npm run test:mobile

# Run API/network tests only
npm run test:api

# Run in headed mode (watch the browser)
npm run test:headed

# Debug a single test
npm run test:debug

# Open interactive HTML report
npm run report
```

---

## Key Framework Features

### 1. Page Object Model
Each page is encapsulated in its own class under `pages/`. Selectors and actions are co-located, making tests readable and maintainable.

```typescript
// tests/login.spec.ts
await loginPage.login(Users.standard.username, Users.standard.password);
await inventoryPage.expectInventoryLoaded();
```

### 2. Custom Fixtures
All page objects are injected via Playwright fixtures — no manual `new` instantiation in tests.

```typescript
// fixtures/base.fixture.ts
export const test = base.extend<PageFixtures>({
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
});
```

### 3. Global Auth Setup
Authentication runs once via `auth.setup.ts` and saves `storageState`. All subsequent tests reuse the session — no repeated logins.

### 4. API Route Interception
Demonstrates `page.route()` for mocking, aborting, and delaying network requests — critical for testing error states and offline scenarios.

```typescript
await page.route('**/api/products', (route) => {
  route.fulfill({ status: 200, body: JSON.stringify(mockData) });
});
```

### 5. Multi-Browser + Mobile CI
GitHub Actions runs a matrix across `chromium`, `firefox`, and `mobile-chrome` in parallel on every push.

---

## CI Pipeline

The `.github/workflows/playwright.yml` runs:
- On every push to `main` / `develop`
- On every pull request to `main`
- Daily at 6 AM UTC (scheduled regression)

Artifacts (HTML reports + JUnit XML) are uploaded and retained for 14 days.

---

## Author

**Lokanath Sahu** — QA Automation Engineer  
GitHub: [github.com/sahulokanath](https://github.com/sahulokanath)  
Blog: [lokanathsahu.hashnode.dev](https://lokanathsahu.hashnode.dev)
