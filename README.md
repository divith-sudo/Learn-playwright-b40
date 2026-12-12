# Learn Playwright B40

This repository contains Playwright end-to-end tests for learning browser
automation. The tests cover OrangeHRM demo workflows and include Playwright's
starter examples.

## Test files

| Test file | Coverage |
| --- | --- |
| `tests/login.spec.js` | Valid login, invalid password, invalid username, and invalid username/password combinations |
| `tests/PIM.spec.js` | Add and delete employee workflows |
| `tests/Buzz.spec.js` | Login and publish a Buzz post |
| `tests/example.spec.js` | Playwright website title and navigation checks |
| `tests/Admin.spec.js` | Placeholder for future Admin tests |
| `tests/Leave.spec.js` | Placeholder for future Leave tests |

Test data is stored in `tests/login.json` and `tests/PIM.json`.

## Prerequisites

- Node.js 20 or newer
- npm

## Install

```bash
npm ci
npx playwright install
```

On Linux, install the required operating-system dependencies:

```bash
npx playwright install --with-deps
```

## Run tests

Run the complete suite:

```bash
npx playwright test
```

Run a test file:

```bash
npx playwright test tests/login.spec.js
npx playwright test tests/PIM.spec.js
npx playwright test tests/Buzz.spec.js
npx playwright test tests/example.spec.js
```

Run a browser project:

```bash
npx playwright test --project=chromium
npx playwright test --project=webkit
```

Run in headed mode:

```bash
npx playwright test --headed
```

Open the HTML report:

```bash
npx playwright show-report
```

## Configuration

`playwright.config.js` configures:

- Tests in the `tests` directory
- Fully parallel execution
- Chromium and WebKit projects
- HTML and list reporters
- One local retry and two CI retries
- Traces on the first retry
- One worker in CI

The OrangeHRM tests target
`https://opensource-demo.orangehrmlive.com`.

## CI

`.github/workflows/playwright.yml` runs the suite on pushes and pull requests to
`main` or `master`. It installs dependencies and browsers, runs the tests, and
uploads the HTML report.

## Generated output

The following directories are ignored by Git:

- `test-results/`
- `playwright-report/`
- `blob-report/`
