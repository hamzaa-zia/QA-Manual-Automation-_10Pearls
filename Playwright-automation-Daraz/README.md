# Daraz Playwright Automation

## Project Overview

This project automates key user interactions on Daraz.pk using Playwright and JavaScript. It focuses on UI automation, product search, filtering, product navigation, and delivery information verification.

The project follows the Page Object Model (POM) design pattern to improve code reusability, maintainability, and test organization.

## Technologies Used

- JavaScript
- Node.js
- Playwright
- Firefox Browser
- Page Object Model (POM)

## Implemented Test Scenarios

### 1. Homepage Validation
- Navigate to Daraz.pk.
- Verify that the homepage loads successfully.

### 2. Product Search
- Search for Electronics.
- Verify that the search results page loads.

### 3. Product Filtering
- Apply the Toynix brand filter.
- Apply the price range of PKR 500–5000.
- Verify that the selected filters are applied.

### 4. Product Count Validation
- Identify product cards on the search results page.
- Verify that at least one product is displayed.

### 5. Product Details Validation
- Open the first product from the filtered results.
- Verify that the product details page loads.
- Check whether Free Shipping is available.

Note: Free Shipping availability depends on the selected product and delivery location.

## Installation and Setup

Clone the repository:

```bash
git clone https://github.com/hamzaa-zia/daraz-playwright-automation.git
```

Navigate to the project directory:

```bash
cd daraz-playwright-automation
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests using Firefox:

```bash
npx playwright test --project=firefox
```

Run a specific test:

```bash
npx playwright test tests/filters.spec.js --project=firefox --headed
```

## Test Reports

The project uses Playwright's HTML reporter.

Generate and view the report:

```bash
npx playwright show-report
```

## Architecture

The project follows the Page Object Model:

- **HomePage.js:** Handles homepage navigation and product searches.
- **SearchResultsPage.js:** Handles brand filtering, price filtering, and product validation.
- **ProductPage.js:** Handles product details and delivery information verification.
- **Tests:** Define and execute the automation workflows.

## Learning Outcomes

- Understanding Playwright browser automation.
- Implementing Page Object Model.
- Working with locators and assertions.
- Automating search and filtering workflows.
- Validating dynamic product listings.
- Generating and reviewing HTML test reports.
