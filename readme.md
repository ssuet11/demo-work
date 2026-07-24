# Project Name

playwright-health-service

## Overview

This project uses Playwright and Cucumber for end-to-end testing. It includes tests for various features such as login, logout, booking appointments, and viewing appointment history. And Api tests for employees and users apis

## Project Structure

```
.gitignore
cucumber.js
global.d.ts
package.json
playwright.config.ts
readme.md
tsconfig.json
.github/
    workflows/
        playwright.yml
reports/
    cucumber-report.html
    cucumber-report.json
src/
    tests/
        hooks.ts
        world.ts
        features/
            apiTests.feature
            appointmentHistory.feature
            bookAppointment.feature
            login.feature
            logout.feature
        fixtures/
            testData.json
        locators/
            appointmentHistoryLocators.ts
            bookAppointmentLocators.ts
            loginLocators.ts
        step-definitions/
```

## Getting Started

### Prerequisites

- Node.js
- npm or yarn

### Installation

1. Clone the repository:
    ```sh
    git clone https://github.com/samrasaeed15/sora-union-assessment.git
    ```
2. Navigate to the project directory:
    ```sh
    cd sora-union-assessment
    ```
3. Install the dependencies:
    ```sh
    npm ci
    ```
    or
    ```sh
    yarn install
    ```

### Running Tests

To run the tests, use the following command:
```sh
npm run cucumber
```

### Configuration

- `playwright.config.ts`: Configuration file for Playwright.
- `cucumber.js`: Configuration file for Cucumber.

### Reports

Test reports are generated in the `reports` directory:
- `cucumber-report.html`: HTML report for Cucumber tests.
- `cucumber-report.json`: JSON report for Cucumber tests.

### CI/CD

The project includes a GitHub Actions workflow for running tests on push and pull request events. The workflow file is located at `.github/workflows/playwright.yml`.

## Project Details

### Tests

- `src/tests/features/`: Contains feature files for different test scenarios.
- `src/tests/step-definitions/`: Contains step definitions for the feature files.
- `src/tests/hooks.ts`: Contains hooks for setting up and tearing down tests.
- `src/tests/world.ts`: Contains custom world parameters for Cucumber.

### Locators

- `src/tests/locators/`: Contains locator files for different pages and components.

### Fixtures

- `src/tests/fixtures/testData.json`: Contains test data used in the tests.
