# Playwright Automation Framework

## 1. Project Overview

This project is an end-to-end test automation framework developed using **Playwright with JavaScript**. It automates the testing of an e-commerce web application, [Automation Exercise](https://automationexercise.com/).

The framework follows the **Page Object Model (POM)** design pattern to maintain reusable, readable, and structured automation code.

It covers functional UI testing and API testing, including login, registration, product search, cart management, checkout, payment, contact forms, and subscription functionality.

The project also integrates GitHub Actions for Continuous Integration (CI), allowing automated test execution whenever code is pushed to the repository.

## 2. Technologies Used

- Playwright
- JavaScript
- Node.js
- Page Object Model (POM)
- Playwright Fixtures
- API Testing
- Git and GitHub
- GitHub Actions
- HTML Test Reporting

## 3. Project Features

- UI automation for major e-commerce functionalities.
- API testing for product, brand, and login endpoints.
- Reusable Page Object Model classes.
- Custom fixtures for reusable test setup.
- Assertions to validate expected application behaviour.
- Positive and negative test scenarios.
- Environment variables for handling login credentials.
- Chromium, Firefox, and WebKit browser configurations for local execution.
- HTML reports for test execution results.
- GitHub Actions integration for CI execution.

## 4. Project Structure

```text
Playwright_Automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── fixtures/
│   └── testFixtures.js
│
├── pages/
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   └── Other Page Object Classes
│
├── tests/
│   ├── api/
│   └── project/
│
├── test-data/
│
├── playwright.config.js
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

## 5. Prerequisites

Before running the project, install:

- Node.js (LTS version recommended)
- Visual Studio Code
- Git
- Playwright dependencies and browsers

Verify Node.js and npm installation:

```powershell
node -v
npm -v
```

## 6. Project Setup

Clone the repository:

```powershell
git clone https://github.com/SomnathSawant/Playwright_Automation_Framework.git
```

Navigate to the project directory:

```powershell
cd Playwright_Automation_Framework
```

Install project dependencies:

```powershell
npm install
```

Install Playwright browsers:

```powershell
npx playwright install
```

## 7. Environment Variable Configuration

The framework uses environment variables to securely manage login credentials instead of hardcoding them in test files.

Open the VS Code terminal using PowerShell.

Set the registered Automation Exercise email and password:

```powershell
$env:TEST_EMAIL="your_registered_email@example.com"
$env:TEST_PASSWORD="your_password"
```

Replace the example values with your valid test account credentials.

### Verify Environment Variables

Run:

```powershell
Write-Output "Email loaded: $([bool]$env:TEST_EMAIL)"
Write-Output "Password loaded: $([bool]$env:TEST_PASSWORD)"
```

Expected output:

```text
Email loaded: True
Password loaded: True
```

**Important:** Environment variables set using `$env:` are available only in the current PowerShell session. If you open a new terminal, configure them again.

Never commit actual credentials or passwords to GitHub.

## 8. Test Execution Commands

Run the following commands from the project root directory.

### Run all tests

```powershell
npx playwright test
```

### Run UI tests

```powershell
npm run test:ui
```

### Run API tests

```powershell
npm run test:api
```

### Run all tests on Chromium

```powershell
npx playwright test --project chromium
```

### Run all tests in headed mode

```powershell
npx playwright test --project chromium --headed
```

### Run tests with a single worker

```powershell
npx playwright test --project chromium --workers=1
```

### Run a specific test file

```powershell
npx playwright test tests/project/login.spec.js --project chromium
```

### Run tests with list reporter

```powershell
npx playwright test --project chromium --reporter=list
```

## 9. HTML Test Reporting

Playwright generates an HTML report after test execution.

To open the latest report:

```powershell
npx playwright show-report
```

The report provides information about:

- Total tests executed.
- Passed and failed test cases.
- Execution duration.
- Error details.
- Test execution status.

## 10. Cross-Browser Testing

The framework is configured to support:

- Chromium
- Firefox
- WebKit

Run tests on individual browsers:

```powershell
npx playwright test --project chromium
npx playwright test --project firefox
npx playwright test --project webkit
```

## 11. Continuous Integration – GitHub Actions

GitHub Actions is integrated into this project to automate test execution.

The workflow is configured in:

```text
.github/workflows/playwright.yml
```

The CI workflow performs the following steps:

1. Checks out the GitHub repository.
2. Sets up Node.js.
3. Installs project dependencies.
4. Installs the Chromium browser.
5. Executes UI and API tests on Chromium.
6. Uploads the Playwright HTML report as a GitHub Actions artifact.

### GitHub Secrets Configuration

The workflow uses GitHub repository secrets to access test credentials.

Configure the following secrets:

- `TEST_EMAIL`
- `TEST_PASSWORD`

Navigate to:

**GitHub Repository → Settings → Secrets and variables → Actions → New repository secret**

Add the corresponding credential values.

The workflow runs automatically when code is pushed to the configured branches or when a pull request is created.

## 12. Test Coverage

The project includes 44 test cases:

| Testing Area | Coverage |
|---|---|
| Login and Registration | UI |
| Products and Search | UI |
| Product Details | UI |
| Shopping Cart | UI |
| Checkout and Payment | UI |
| Contact Us | UI |
| Subscription | UI |
| Product APIs | API |
| Brand APIs | API |
| Login APIs | API |

**Execution result:** All 44 test cases passed in the local Chromium execution.

## 13. Key Learning Outcomes

Through this project, I gained practical experience in:

- Developing an automation framework using Playwright and JavaScript.
- Implementing Page Object Model architecture.
- Creating reusable fixtures and test methods.
- Working with Playwright locators and assertions.
- Automating UI and API test scenarios.
- Managing test credentials through environment variables.
- Executing tests across different browsers.
- Debugging test failures.
- Generating and analysing HTML reports.
- Integrating automation tests with GitHub Actions.

## 14. GitHub Repository

Project Source Code:

https://github.com/SomnathSawant/Playwright_Automation_Framework

---

**Project:** E-commerce End-to-End Automation Framework

**Automation Tool:** Playwright

**Programming Language:** JavaScript

**Testing Types:** UI Automation and API Testing

**CI Tool:** GitHub Actions

## 15. Author

**Somnath Sawant**

Playwright Automation Tester | JavaScript | UI & API Testing

GitHub: https://github.com/SomnathSawant

