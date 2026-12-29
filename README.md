# SauceDemo Authentication QA Automation

A QA portfolio project focused on **Authentication & Login** testing for the SauceDemo demonstration e-commerce application. The project combines manual test design and execution with UI test automation using Playwright and TypeScript.

> **Project scope:** Authentication & Login only. The Inventory page is checked only where required to verify successful authentication or protected-page access. Product browsing, sorting, cart, checkout, payment, and order placement are outside this assignment.

## Project Overview

The goal of this project is to analyze the assignment requirements, design traceable test scenarios and test cases, execute tests, document observations and evidence, and automate selected regression checks.

**Application under test:** https://www.saucedemo.com/

## Technology Stack

- **Language:** TypeScript
- **UI automation:** Playwright Test
- **Design pattern:** Page Object Model (POM)
- **Test setup:** Custom Playwright fixtures
- **Automation reporting:** Allure Report and Playwright HTML Report
- **CI/CD:** GitHub Actions
- **Version control:** Git and GitHub
- **Test documentation:** Microsoft Excel and PDF

## Scope and Requirements

The assignment covers these eight functional requirements:

| Requirement | Coverage |
|---|---|
| REQ-001 | Login with valid credentials |
| REQ-002 | Validation when the username is empty |
| REQ-003 | Validation when the password is empty |
| REQ-004 | Rejection of invalid credentials |
| REQ-005 | Locked-user access prevention |
| REQ-006 | Redirect to the Inventory page after successful login |
| REQ-007 | Availability and use of the logout option |
| REQ-008 | Prevention of protected-page access after logout |

### Out of Scope

- Product browsing, product details, and sorting
- Shopping cart operations
- Checkout, payment, and order placement
- Performance and load testing
- Security penetration testing

## Automated Test Coverage

The current automation suite contains **11 selected test cases**. The latest local Chromium execution completed with **11 passed and 0 failed**.

| Test Case | Automated check | Suite |
|---|---|---|
| TC-001 | Successful Login | Smoke + Regression |
| TC-002 | Empty Username | Regression |
| TC-003 | Empty Password | Regression |
| TC-004 | Both Fields Empty | Regression |
| TC-005 | Invalid Username | Regression |
| TC-006 | Invalid Password | Regression |
| TC-007 | Invalid Credentials | Regression |
| TC-011 | Locked User Login | Regression |
| TC-012 | Locked User Direct Inventory Access | Regression |
| TC-013 | Logout from Menu | Regression |
| TC-015 | Direct Inventory Access After Logout | Regression |

The following cases are intentionally not automated in the current phase:

- **TC-008 and TC-009:** supplementary case-sensitivity checks; expected behavior is not specified by the assignment.
- **TC-010:** supplementary username-whitespace check; expected behavior is not specified by the assignment.
- **TC-014:** browser Back behavior after logout; retained as a manual check because browser cache/history behavior needs careful interpretation.

A result of **Inconclusive** is retained where the requirement does not define the expected behavior. These checks are not treated as defects without an agreed expected result.

## Manual Testing Snapshot

The current manual execution log contains 15 execution records:

- **12 Passed**
- **0 Failed**
- **3 Inconclusive** (TC-008, TC-009, and TC-010)

The manual execution log and automated execution results are maintained separately. Automation results do not overwrite manual test records.

## Project Structure

```text
sucestest/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── docs/
│   ├── SauceDemo_QA.xlsx
│   └── assignment-brief/
│       └── QA_Assignment_001_Authentication.pdf
├── fixtures/
│   └── test-fixtures.ts
├── pages/
│   ├── InventoryPage.ts
│   └── LoginPage.ts
├── test-data/
│   ├── error-messages.ts
│   └── users.ts
├── tests/
│   ├── regression/
│   │   ├── login-regression.spec.ts
│   │   └── session-regression.spec.ts
│   └── smoke/
│       └── login-smoke.spec.ts
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.ts
```

## Getting Started

### Prerequisites

- Node.js 22
- npm
- Git

### Install dependencies

```bash
npm ci
```

### Install Chromium for Playwright

```bash
npx playwright install chromium
```

### Run tests

Run the complete automation suite on Chromium:

```bash
npm run test:all
```

Run smoke tests:

```bash
npm run test:smoke
```

Run regression tests:

```bash
npm run test:regression
```

### View reports

Open the Playwright HTML report:

```bash
npm run report
```

Generate and open the Allure report:

```bash
npx allure generate allure-results --output allure-report
npx allure open allure-report
```

## CI/CD

The repository includes a GitHub Actions workflow at `.github/workflows/playwright.yml`.

The workflow is configured to run the Chromium automation suite on pushes and pull requests targeting `main`, and can also be started manually using `workflow_dispatch`. It uploads test reports and execution evidence as workflow artifacts.

The workflow also includes a conditional GitHub Pages deployment for the Allure report after a successful run on `main`. GitHub Pages must be configured to use **GitHub Actions** as its deployment source. The first remote workflow run and report deployment should be verified after the repository is pushed to GitHub.

## Test Data

The project uses the public demo accounts supplied by SauceDemo, including `standard_user` and `locked_out_user`. The shared demo password is `secret_sauce`.

These are public training credentials only. Do not use personal or production credentials in this project.

## Notes

- The assignment requirements are the source of truth for expected behavior.
- Tests do not assume behavior that is not defined by the requirements.
- The latest local automation result is not a claim that the GitHub Actions workflow has already passed; the first remote CI run is pending verification.
- No defects are currently recorded in the manual Defect Log.
