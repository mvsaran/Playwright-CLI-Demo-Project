// playwright.config.js
// ============================================================
// This config showcases OPTIONS that can be overridden via CLI:
//
//   --project=chromium        → run only chromium
//   --headed                  → run in headed (visible) mode
//   --reporter=dot            → change reporter on the fly
//   --trace=on                → enable tracing
//   --video=on                → record video
//   --screenshot=on           → capture screenshot on failure
//   --grep @api               → filter tests by tag
//   --timeout=60000           → override global timeout
// ============================================================

const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  // Directory where test files live
  testDir: './tests',

  // Max time one test can run (overridable via --timeout=<ms>)
  timeout: 30000,

  // How many times to retry failed tests (overridable via --retries=<n>)
  retries: 0,

  // Run tests in parallel (overridable via --workers=<n>)
  workers: 2,

  // Reporter: html creates a beautiful interactive report
  // Run: npx playwright show-report
  reporter: [['html', { open: 'never' }], ['list']],

  use: {
    // Base URL used by page.goto('/') calls
    baseURL: 'https://jsonplaceholder.typicode.com',

    // Collect trace on first retry — view with: npx playwright show-trace
    trace: 'on-first-retry',

    // Screenshot on failure — stored in test-results/
    screenshot: 'only-on-failure',

    // Video: off by default, enable with --video=on
    video: 'off',

    // Viewport dimensions
    viewport: { width: 1280, height: 720 },

    // Slow down actions for demo visibility (remove in real projects)
    // launchOptions: { slowMo: 500 },
  },

  // Multiple browser projects — launch one with: --project=firefox
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
