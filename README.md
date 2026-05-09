# Demo Test — Playwright UI Automation Suite

A TypeScript-based end-to-end UI test automation framework built with [Playwright](https://playwright.dev/). This project demonstrates core Playwright concepts including locator strategies, auto-waiting mechanisms, and reusable test patterns across multiple browsers.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running Tests](#running-tests)
- [Test Suites](#test-suites)
- [Configuration](#configuration)
- [Branching Strategy](#branching-strategy)
- [Contributing](#contributing)

---

## Tech Stack

| Tool | Version | Purpose |
|------|---------|---------|
| [Playwright](https://playwright.dev/) | ^1.59.1 | Browser automation & test runner |
| [TypeScript](https://www.typescriptlang.org/) | ^6.0.3 | Type-safe test authoring |
| Node.js | >=18.x | Runtime |

---

## Project Structure

```
Demo-test/
├── tests/
│   ├── firstTest.spec.ts       # Locator strategies & element interaction
│   └── autoWaiting.spec.ts     # Auto-waiting & async handling
├── playwright.config.ts        # Playwright configuration (browsers, reporters, retries)
├── tsconfig.json               # TypeScript compiler options
├── package.json                # Dependencies & scripts
└── .gitignore                  # Excludes node_modules, reports, cache
```

---

## Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- For `firstTest.spec.ts`: the [Playwright Practice App](https://github.com/bondar-artem/pw-practice-app) running locally on `http://localhost:4200`

---

## Installation

```bash
# Clone the repository
git clone git@github.com:pragatig25/demo-test.git
cd demo-test

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

---

## Running Tests

```bash
# Run all tests
npx playwright test

# Run with browser UI visible
npx playwright test --headed

# Run a specific file
npx playwright test tests/autoWaiting.spec.ts

# Run in a specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit

# Step-through debug mode
npx playwright test --debug

# Open HTML report after a run
npx playwright show-report
```

---

## Test Suites

### `firstTest.spec.ts` — Locator Strategies
Targets: `http://localhost:4200` (local Playwright Practice App)

| Test | What it covers |
|------|----------------|
| Locator Syntax Rules | Tag, ID, class, attribute, XPath, partial & exact text selectors |
| Locating Child Elements | Chained locators, `getByRole`, `.nth()` |
| Locating Parent Elements | `filter()`, `hasText`, `has`, parent traversal with `..` |
| Reusing Locators | DRY locator references, form fill & assertion |
| Extracting Values | `textContent()`, `allTextContents()`, `inputValue()`, `getAttribute()` |

### `autoWaiting.spec.ts` — Auto-Waiting & Async Handling
Targets: `http://uitestingplayground.com/ajax`

| Test | What it covers |
|------|----------------|
| Auto Waiting | `toHaveText()` with custom timeout — Playwright's built-in retry |
| Alternative Waits | `waitForSelector`, `waitForResponse`, `waitForLoadState` |
| Timeout | Direct click on a dynamically loaded element |

---

## Configuration

Key settings in `playwright.config.ts`:

| Setting | Value | Description |
|---------|-------|-------------|
| `testDir` | `./tests` | Directory scanned for test files |
| `fullyParallel` | `true` | All tests run in parallel |
| `retries` | `2` on CI / `0` locally | Auto-retry flaky tests in CI |
| `reporter` | `html` | Generates `playwright-report/index.html` |
| `headless` | `false` | Browser window visible locally |
| `trace` | `on-first-retry` | Captures trace on retry for debugging |
| Browsers | Chromium, Firefox, WebKit | Cross-browser coverage |

---

## Branching Strategy

```
main        ← protected: requires PR + 1 approval to merge
  └── develop ← integration branch for features
        └── feature/* ← individual feature/test branches
```

- **Never push directly to `main`** — branch protection is enforced
- All changes go via Pull Request from `develop` → `main`
- `develop` is the base branch for all new work

---

## Contributing

1. Checkout `develop`:
   ```bash
   git checkout develop && git pull origin develop
   ```
2. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. Commit your changes:
   ```bash
   git add . && git commit -m "feat: describe your change"
   ```
4. Push and open a PR against `develop`:
   ```bash
   git push origin feature/your-feature-name
   ```
5. Once merged to `develop`, raise a PR from `develop` → `main`

---

## License

ISC
