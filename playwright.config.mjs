import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4180';
export default defineConfig({
  testDir: './e2e',
  workers: 1,
  use: {
    baseURL,
    viewport: { width: 1366, height: 850 },
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command:
      'npx --no-install esbuild --log-level=warning --servedir=dist --serve=127.0.0.1:4180',
    url: baseURL,
  },
});
