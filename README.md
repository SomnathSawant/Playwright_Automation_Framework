
# Playwright Automation Framework

## Project Overview

A web application automation testing framework developed using Playwright with JavaScript. This project automates end-to-end UI and API test scenarios for an e-commerce application.

**Application Under Test:** https://automationexercise.com/

## Tech Stack

- Playwright Test
- JavaScript
- Node.js
- Visual Studio Code
- Page Object Model (POM)
- Custom Fixtures
- JSON Test Data
- API Testing
- Git and GitHub
- GitHub Actions

## Framework Features

- End-to-end UI automation
- REST API testing
- Page Object Model architecture
- Reusable page classes
- Custom Playwright fixtures
- Data-driven testing using JSON
- Environment variables for credentials
- Cross-browser testing
- HTML test reporting
- Trace collection on test retry
- GitHub Actions CI workflow

## Test Coverage

### UI Testing

- Login and Registration
- Products and Product Search
- Product Details
- Shopping Cart
- Checkout and Payment
- Contact Us
- Subscription
- Custom Fixture Validation

### API Testing

- GET Products API
- Product Response Validation
- Product Data Structure
- Search Products API
- GET Brands API
- Invalid and Missing Parameters
- Unsupported HTTP Methods
- Login API Validation

## Cross-Browser Testing

The framework is configured to execute tests on:

- Chromium
- Firefox
- WebKit

## Project Structure

```text
Playwright_Automation/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── fixtures/
│   └── testFixtures.js
├── pages/
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── ContactUsPage.js
│   ├── HomePage.js
│   ├── LoginPage.js
│   ├── ProductDetailsPage.js
│   ├── ProductsPage.js
│   └── SubscriptionPage.js
├── test-data/
│   ├── contactData.json
│   ├── loginData.json
│   └── paymentData.json
├── tests/
│   ├── api/
│   │   └── products_api.spec.js
│   └── project/
│       ├── cart.spec.js
│       ├── checkout.spec.js
│       ├── contact_us.spec.js
│       ├── fixture.spec.js
│       ├── login.spec.js
│       ├── product.spec.js
│       ├── product_details_cart.spec.js
│       └── subscription.spec.js
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.js
```

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project:

```bash
cd Playwright_Automation
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Environment Variables

The framework uses environment variables for valid login and checkout credentials.

Configure:

- TEST_EMAIL
- TEST_PASSWORD

Do not hardcode credentials in source files or commit them to GitHub.

## Execute Tests

Run UI tests:

```bash
npm run test:ui
```

Run API tests:

```bash
npm run test:api
```

Run all portfolio tests:

```bash
npm run test:all
```

Run Chromium:

```bash
npm run test:chromium
```

Run Firefox:

```bash
npm run test:firefox
```

Run WebKit:

```bash
npm run test:webkit
```

View HTML report:

```bash
npm run report
```

## Reporting

Playwright HTML reports provide test execution results, including passed, failed and skipped tests.

Traces are configured to be collected on the first retry for debugging.

## Continuous Integration

GitHub Actions is configured to:

- Install dependencies
- Install Playwright browsers
- Execute UI and API test suites
- Upload Playwright HTML reports as workflow artifacts

## Author

Somnath Sawant
