import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './Test',
  reporter: [['html', { open: 'never' }], ['list']],
  use: {
    headless: true,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});