// tests/01-navigation.spec.js
// ============================================================
// DEMO: Basic Navigation & Assertions
//
// CLI Commands to run this file:
//   npx playwright test tests/01-navigation.spec.js
//   npx playwright test tests/01-navigation.spec.js --headed
//   npx playwright test tests/01-navigation.spec.js --project=chromium
//
// BENEFIT: Playwright CLI lets you target a single file, run
// in headed mode to see the browser, and pick a specific browser.
// ============================================================

const { test, expect } = require('@playwright/test');
const path = require('path');

// Helper: absolute file:// URL to the demo app
const APP_URL = `file://${path.resolve(__dirname, '../demo-app/index.html')}`;

test.describe('01 - Navigation & Assertions', () => {

    test('should load the demo app and verify page title', async ({ page }) => {
        await page.goto(APP_URL);

        // Assert the <title> tag
        await expect(page).toHaveTitle('Playwright CLI Demo App');

        // Assert the header heading is visible
        const heading = page.locator('header h1');
        await expect(heading).toBeVisible();
        await expect(heading).toContainText('Playwright CLI Demo App');
    });

    test('should display the CLI quick-reference table', async ({ page }) => {
        await page.goto(APP_URL);

        const table = page.locator('#cli-table');
        await expect(table).toBeVisible();

        // Verify specific row content
        const rows = page.locator('#cli-table tbody tr');
        await expect(rows).toHaveCount(9);

        const firstCell = rows.nth(0).locator('td').first();
        await expect(firstCell).toContainText('npx playwright test');
    });

    test('should fill the contact form and see success message', async ({ page }) => {
        await page.goto(APP_URL);

        await page.fill('#name', 'Alice Tester');
        await page.fill('#email', 'alice@example.com');
        await page.fill('#message', 'Hello from Playwright CLI!');
        await page.click('#submit-btn');

        const msg = page.locator('#form-message');
        await expect(msg).toBeVisible();
        await expect(msg).toContainText('Thank you, Alice Tester!');
        await expect(msg).toHaveClass(/success/);
    });

    test('should show error when form is submitted empty', async ({ page }) => {
        await page.goto(APP_URL);
        await page.click('#submit-btn');

        const msg = page.locator('#form-message');
        await expect(msg).toContainText('Please fill in all fields');
        await expect(msg).toHaveClass(/error/);
    });

    test('should add and complete a todo item', async ({ page }) => {
        await page.goto(APP_URL);

        // Add a task
        await page.fill('#todo-input', 'Learn Playwright CLI');
        await page.click('#add-todo');

        const todoItems = page.locator('#todo-list li');
        await expect(todoItems).toHaveCount(1);
        await expect(todoItems.first()).toContainText('Learn Playwright CLI');

        // Mark as done
        await todoItems.first().locator('button').click();
        await expect(todoItems.first()).toHaveClass(/done/);
        await expect(page.locator('#todo-count')).toContainText('1 completed');
    });

});
