# Quiz 1: Knowledge Check

## Question 1

Which command is used to set up Playwright framework from scratch as an independent project?

- `npx init playwright`
- `npm init playwright@latest` ✅
- `npm install playwright@latest`
- `npx install playwright`

**Correct answer:** `npm init playwright@latest`

## Question 2

Which command is correct to run test with a title `"first test"` in a headed mode for `"chromium"` project?

- `npm playwright test --project=first test --headed -g chromium`
- `npm playwright test --project=chromium "first test" -g --headed`
- `npx playwright test --project=chromium -headed -g first test`
- `npx playwright test --project=chromium -g "first test" --headed` ✅

**Correct answer:** `npx playwright test --project=chromium -g "first test" --headed`

## Question 3

What is a test trace?

- Screenshot of the test result
- Text log of the test execution
- The sequence of the page snapshots with logs ✅

**Correct answer:** The sequence of the page snapshots with logs

## Question 4

What is the correct command to mark the test to be ignored during test run?

- `test.ignore()`
- `test.skip()` ✅
- `test.false()`
- `test.exclude()`

**Correct answer:** `test.skip()`

## Question 5

What command is used to group tests by suites within a single spec file?

- `describe()`
- `test.describe()` ✅
- `context()`
- `test.context()`

**Correct answer:** `test.describe()`

## Question 6

What is the correct hook name to repeat code at the beginning of each test?

- `before()`
- `test.before()`
- `beforeEach()`
- `test.beforeEach()` ✅

**Correct answer:** `test.beforeEach()`

