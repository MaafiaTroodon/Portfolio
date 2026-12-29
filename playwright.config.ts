import { defineConfig, devices } from "@playwright/test";

const PORT = 3311;

/** Runs against a production build in its own folder, so a running dev server is left alone. */
export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : 3,
  reporter: "list",
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] }, testMatch: /(pages|mobile)\.spec\.ts/ },
  ],
  webServer: {
    command: `NEXT_DIST_DIR=.next-playwright npm run build && NEXT_DIST_DIR=.next-playwright npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 240_000,
  },
});
