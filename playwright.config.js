/* eslint-env node */
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  expect: {
    timeout: 5_000,
  },

  fullyParallel: true,
  reporter: [["list"], ["html", { open: "never" }]],

  use: {
    // без baseURL, ходим по полным урлам
    trace: "on-first-retry",
    headless: true,
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
