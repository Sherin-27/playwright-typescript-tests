# Playwright TypeScript Test Automation

Automated UI and API tests written with Playwright and TypeScript. I built this project while learning test automation, coming from a manual testing background.

## Websites tested

- [Sauce Demo](https://www.saucedemo.com/) (login, sorting, product list, cart)
- [The Internet](https://the-internet.herokuapp.com/) (login, checkboxes, dynamic loading)
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) (API tests)

## Tech used

- Playwright
- TypeScript
- Node.js
- Git and GitHub

## What is covered

- Login tests: valid and invalid credentials
- Data-driven tests: one test run with several sets of data
- Page Object Model: login page class in the `pages` folder
- Sorting, product list checks and cart tests (add and remove products)
- Checkboxes and waiting for slow-loading content
- API tests: GET and POST requests with status and response checks
- Test tags (`@smoke`, `@negative`) to run selected tests
- Screenshots and traces saved when a test fails
- Runs in Chromium, Firefox and WebKit

## How to run

Install the packages and the browsers:

```
npm install
npx playwright install
```

Run all tests:

```
npx playwright test
```

Run only the smoke tests in one browser:

```
npx playwright test --grep "@smoke" --project=chromium
```

Open the HTML report:

```
npx playwright show-report
```

## Project structure

- `tests/` test files
- `pages/` page object classes
- `playwright.config.ts` Playwright settings