import * as dotenv from "dotenv";
import { defineConfig, devices } from "@playwright/test";

dotenv.config({ path: ".env" });

export default defineConfig({
  timeout: 3 * (60 * 1000),
  testDir: "./tests",
  fullyParallel: false,
  retries: 1,
  workers: 5,
  expect: {
    timeout: 25 * 1000,
  },
  reporter: [["html", { outputFolder: "my-report", open: "never" }]],
  use: {
    baseURL: "https://weathershopper.pythonanywhere.com",
    trace: "on-first-retry",
    ignoreHTTPSErrors: true,
  },
  projects: [
    {
      name: "Chrome",
      use: {
        ...devices["Desktop Chrome"],
        browserName: "chromium",
        channel: "chrome",
        viewport: {
          width: 1920,
          height: 1200,
        },
        screenshot: "only-on-failure",
        headless: false,
        trace: "off",
      },
    },
  ],
});
