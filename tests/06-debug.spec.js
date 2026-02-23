// tests/06-debug.spec.js
// ============================================================
// DEMO: Debugging with Playwright CLI
//
// CLI Commands:
//   npx playwright test tests/06-debug.spec.js --debug
//   PWDEBUG=1 npx playwright test tests/06-debug.spec.js
//
// WHAT --debug DOES:
//   - Opens the Playwright Inspector.
//   - Pauses execution before each action.
//   - Allows stepping through the test line by line.
//   - Provides a "Pick Locator" tool to test locators live.
//   - Automatically highlights the element being acted upon.
//
// THE page.pause() METHOD:
//   You can insert `await page.pause()` anywhere in your code.
//   When running with --headed or --debug, the test will halt 
//   at that line, letting you manually inspect the state.
// ============================================================

const { test, expect } = require('@playwright/test');
const path = require('path');

const APP_URL = `file://${path.resolve(__dirname, '../demo-app/index.html')}`;

test.describe('06 - Debugging Demonstration', () => {

    test('debug: slow-step through form submission', async ({ page }) => {
        await page.goto(APP_URL);

        // If you run this with `npx playwright test tests/06-debug.spec.js --debug`,
        // it will pause here and let you step through each line.

        await page.fill('#name', 'Debug User');
        await page.fill('#email', 'debug@example.com');
        await page.fill('#message', 'Debugging Playwright is easy!');

        // You can also manually trigger a pause:
        // await page.pause();

        await page.click('#submit-btn');

        await expect(page.locator('#form-message')).toBeVisible();
        await expect(page.locator('#form-message')).toContainText('Thank you, Debug User!');
    });

    test('debug: troubleshoot todo list logic', async ({ page }) => {
        await page.goto(APP_URL);

        // Add multiple items
        await page.fill('#todo-input', 'Debug Task 1');
        await page.click('#add-todo');

        await page.fill('#todo-input', 'Debug Task 2');
        await page.click('#add-todo');

        // Use the Playwright Inspector to verify the count live
        const count = await page.locator('#todo-list li').count();
        expect(count).toBe(2);

        // Mark the first one as done
        await page.locator('#todo-list li').first().getByRole('button').click();

        await expect(page.locator('#todo-list li').first()).toHaveClass(/done/);
    });

});
