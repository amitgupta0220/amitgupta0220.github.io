// Tests for itsamitgupta.com. See tests/README.md.
// Author: Amit Gupta. Co-author: Claude.
import { defineConfig } from "@playwright/test";
import { BASE_URL, PORT } from "./tests/settings.mjs";

// Set CHROME_PATH to use an installed Chrome instead of Playwright's own browser.
const executablePath = process.env.CHROME_PATH || undefined;

export default defineConfig({
  testDir: "tests",
  testMatch: "*.spec.mjs",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["line"], ["github"]] : "line",
  timeout: 60_000,
  expect: { timeout: 15_000 },
  use: { baseURL: BASE_URL, launchOptions: { executablePath }, trace: "retain-on-failure" },
  webServer: {
    command: "node tests/pages-server.mjs",
    url: BASE_URL,
    env: { PORT: String(PORT) },
    reuseExistingServer: false,
  },
});
