import { defineConfig, devices } from '@playwright/test';

// Local fallback only (blocked download): PW_CHROMIUM=/path/to/chrome. Never set in CI.
const executablePath = process.env.PW_CHROMIUM;

export default defineConfig({
  testDir: 'tests/e2e',
  reporter: 'list',
  webServer: {
    command: 'pnpm preview --port 4321 --ignore-lock',
    url: 'http://localhost:4321/uniesp-ciencia-da-computacao/',
    reuseExistingServer: !process.env.CI,
  },
  use: { baseURL: 'http://localhost:4321' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'], launchOptions: { executablePath } } },
  ],
});
