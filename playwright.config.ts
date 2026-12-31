import { defineConfig } from '@playwright/test';

const port = process.env.TRIVIA_TEST_PORT || '4173';
const baseURL = `http://127.0.0.1:${port}`;
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.e2e.ts',
  use: {
    baseURL,
    viewport: { width: 1280, height: 720 },
    reducedMotion: 'reduce',
    channel: process.env.TRIVIA_BROWSER_CHANNEL || undefined,
    launchOptions: process.env.TRIVIA_BROWSER_EXECUTABLE ? { executablePath: process.env.TRIVIA_BROWSER_EXECUTABLE } : {},
  },
  webServer: {
    command: `npm run preview -- --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
  },
});
