// tests/03-screenshot-video.spec.js
// ============================================================
// DEMO: Screenshots & Video Recording
//
// CLI Commands to run this file:
//   npx playwright test tests/03-screenshot-video.spec.js
//   npx playwright test tests/03-screenshot-video.spec.js --video=on
//   npx playwright test tests/03-screenshot-video.spec.js --screenshot=on
//   npx playwright test tests/03-screenshot-video.spec.js --video=on --screenshot=on
//
// BENEFIT: The CLI allows enabling screenshots and video
// recording per-run without changing any code. Captured files
// are saved to test-results/ automatically.
// ============================================================

const { test, expect } = require('@playwright/test');
const path = require('path');
const fs = require('fs');

const APP_URL = `file://${path.resolve(__dirname, '../demo-app/index.html')}`;

// Ensure screenshots output directory exists
const SCREENSHOTS_DIR = path.resolve(__dirname, '../screenshots');
if (!fs.existsSync(SCREENSHOTS_DIR)) fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });

test.describe('03 - Screenshots & Video Recording', () => {

    test('take a full-page screenshot of the demo app', async ({ page }) => {
        await page.goto(APP_URL);
        await page.waitForLoadState('domcontentloaded');

        // Full-page screenshot saved to screenshots/
        const screenshotPath = path.join(SCREENSHOTS_DIR, 'demo-app-full.png');
        await page.screenshot({ path: screenshotPath, fullPage: true });

        // Verify file was created
        expect(fs.existsSync(screenshotPath)).toBeTruthy();
        console.log(`✅ Screenshot saved: ${screenshotPath}`);
    });

    test('take element-specific screenshot of the CLI table', async ({ page }) => {
        await page.goto(APP_URL);

        const table = page.locator('#cli-table');
        await expect(table).toBeVisible();

        const elemPath = path.join(SCREENSHOTS_DIR, 'cli-table-element.png');
        await table.screenshot({ path: elemPath });

        expect(fs.existsSync(elemPath)).toBeTruthy();
        console.log(`✅ Element screenshot saved: ${elemPath}`);
    });

    test('demonstrate viewport screenshot at mobile size', async ({ page }) => {
        // Resize viewport to simulate mobile
        await page.setViewportSize({ width: 375, height: 812 });
        await page.goto(APP_URL);
        await page.waitForLoadState('domcontentloaded');

        const mobilePath = path.join(SCREENSHOTS_DIR, 'demo-app-mobile.png');
        await page.screenshot({ path: mobilePath });

        expect(fs.existsSync(mobilePath)).toBeTruthy();
        console.log(`✅ Mobile screenshot saved: ${mobilePath}`);
    });

    test('screenshot before and after state change', async ({ page }) => {
        await page.goto(APP_URL);

        // Before: empty todo list
        const beforePath = path.join(SCREENSHOTS_DIR, 'todo-before.png');
        await page.locator('.card').nth(1).screenshot({ path: beforePath });

        // Add a todo item
        await page.fill('#todo-input', 'Write automated tests');
        await page.click('#add-todo');
        await page.fill('#todo-input', 'Run with npx playwright test');
        await page.click('#add-todo');

        // After: list has items
        const afterPath = path.join(SCREENSHOTS_DIR, 'todo-after.png');
        await page.locator('.card').nth(1).screenshot({ path: afterPath });

        expect(fs.existsSync(beforePath)).toBeTruthy();
        expect(fs.existsSync(afterPath)).toBeTruthy();
        console.log('✅ Before/After screenshots saved to screenshots/');
    });

    // This test is intentionally set up with --video config
    // Run with: npx playwright test tests/03-screenshot-video.spec.js --video=on
    test('video-friendly: interact with form (enable with --video=on)', async ({ page }) => {
        await page.goto(APP_URL);

        // Gradual interactions so the video captures meaningful steps
        await page.fill('#name', 'Video Demo User');
        await page.fill('#email', 'video@demo.com');
        await page.fill('#message', 'This test is recorded as a video!');
        await page.click('#submit-btn');

        const msg = page.locator('#form-message');
        await expect(msg).toContainText('Thank you, Video Demo User!');

        // Add some todos for visual richness in the video
        for (const task of ['Learn Playwright', 'Run CLI commands', 'View HTML Report']) {
            await page.fill('#todo-input', task);
            await page.click('#add-todo');
        }

        await expect(page.locator('#todo-list li')).toHaveCount(3);
        console.log('✅ Form and todo interactions captured. Run with --video=on to record!');
    });

});
