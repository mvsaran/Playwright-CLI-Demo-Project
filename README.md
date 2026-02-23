# 🎭 Playwright CLI Demo Project

Welcome to the **Playwright CLI Demo Project**! This project is designed to deep-dive into the power of the Playwright Command Line Interface (CLI).

---

## 🧐 What is Playwright CLI?

The **Playwright CLI** is a robust, all-in-one command-line tool that comes bundled with the `@playwright/test` package. It is the primary interface for developers to interact with the Playwright ecosystem without writing a single line of boilerplate code for common tasks.

Rather than relying on separate packages for debugging, recording, or reporting, Playwright integrates these directly into the shell. It provides a unified way to:
- **Run tests** across any browser or device.
- **Generate code** by simply performing actions in a browser.
- **Debug** tests interactively with a built-in inspector.
- **Analyze** test execution through deep-dive traces.

---

## 🚀 The Core Benefits of Using the CLI

Leveraging Playwright via the CLI offers several game-changing benefits for automation engineers:

1.  **Speed & Efficiency:** Launch tests in parallel across all major browsers (Chromium, Firefox, WebKit) with one command. The CLI handles worker management and orchestration automatically.
2.  **Zero-Configuration Debugging:** The `--debug` flag opens the Playwright Inspector, eliminating the need for `console.log` or complex IDE debugger setups. You can see your locators being "picked" in real-time.
3.  **Low Barrier to Entry (Codegen):** The `codegen` tool allows non-developers or developers new to a page to generate high-quality, resilient locators and test scripts just by clicking through the UI.
4.  **Flaky Test Diagnosis (Trace Viewer):** When a test fails in a headless CI environment, the CLI's `show-trace` tool provides a "flight recorder" view, including DOM snapshots before and after every action, network logs, and console output.
5.  **Environment Flexibility:** Easily switch environments, browser versions, or configurations (e.g., headed vs. headless, mobile emulation) using simple flags, without modifying your source code.

---

## 🛠️ How We Leverage Playwright CLI in This Project

This project is specifically structured to demonstrate these benefits through practical examples:

-   **Modular Proof-of-Concepts:** Instead of one giant test suite, we use **6 distinct spec files** that each highlight a specific CLI capability (e.g., `@api` tagging in `02-api-testing.spec.js`).
-   **CLI-Driven Configuration:** Our `playwright.config.js` is designed as a "base template" that you are encouraged to override via the command line. We showcase how flags like `--video=on` or `--trace=on` interact with these defaults.
-   **Local Target App:** We provide a custom `demo-app/index.html` so you can run tools like `npx playwright codegen` against a stable, local target without needing internet access or worrying about site changes.
-   **Interactive Documentation:** Every test file contains commented CLI commands at the top, allowing you to copy-paste and see the immediate benefit of a specific flag.

---

## 📂 Project Structure

Below is the layout of the demo project, showing how we organize our tests and target assets:

```text
Playwright-CLI-Demo/
├── 📂 demo-app/
│   └── 📄 index.html        # 🎯 Local test target (Contact Form & Todos)
├── 📂 screenshots/          # 🖼️ Generated visual evidence (on-run)
├── 📂 tests/                # 🧪 Demonstration Test Specs
│   ├── 📄 01-navigation.spec.js   # 🛰️ UI basics & Assertions
│   ├── 📄 02-api-testing.spec.js  # 🔌 REST API validation (@api)
│   ├── 📄 03-screenshot-video.spec.js # 📹 Multimedia capture demo
│   ├── 📄 04-codegen-sample.spec.js # ✍️ Recorded via Codegen
│   ├── 📄 05-tracing.spec.js      # 🕵️ Trace Viewer forensics
│   └── 📄 06-debug.spec.js        # 🐞 Interactive Inspector demo
├── 📂 test-results/         # 📁 Auto-generated (Traces, Screenshots, Videos)
├── 📜 playwright.config.js  # ⚙️ CLI-overridable configuration
├── 📜 package.json          # 📦 Dependencies & scripts
└── 📜 README.md             # 📖 This documentation
```

---

## ⚡ Essential Commands Cheat Sheet

| Command | Why it's useful |
|---------|-----------------|
| `npx playwright test` | **Standard Run:** Executes the full suite in the background. |
| `npx playwright test --headed` | **Visual Feedback:** Shows the browser UI during execution. |
| `npx playwright test --debug` | **Interactive Debugging:** Steps through code with the Inspector. |
| `npx playwright codegen <url>` | **Code Generation:** Records browser actions as runnable scripts. |
| `npx playwright show-report` | **Analysis:** Opens a rich, interactive HTML results page. |
| `npx playwright show-trace` | **Forensics:** Deep-dives into a recorded test trace. |
| `npx playwright test --grep @api` | **Selective Testing:** Filters tests by tags for speed. |

---

## 🧪 Running the Demos

1.  **🚀 Setup Project**:
    ```bash
    npm install
    npx playwright install
    ```

2.  **🛰️ UI Navigation Demo**:
    ```bash
    npx playwright test tests/01-navigation.spec.js --headed
    ```

3.  **🔌 API Validation Demo**:
    ```bash
    npx playwright test --grep @api
    ```

4.  **🕵️ Trace Viewer Demo**:
    ```bash
    npx playwright test tests/05-tracing.spec.js --trace=on
    # Open the generated trace file
    npx playwright show-trace
    ```

---

## 🌟 Summary

By mastering the Playwright CLI, you move beyond simple "script running" and into professional **test engineering**. This project provides the sandbox to practice those essential commands.

---

### 👤 Author
**Saran Kumar**  
🚀 [GitHub Profile](https://github.com/mvsaran)
