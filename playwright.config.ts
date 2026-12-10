import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import { ENV } from '@config/env.config';

dotenv.config();

export const CUSTOMER_STORAGE = 'playwright/.auth/customer.json';
export const ADMIN_STORAGE = 'playwright/.auth/admin.json';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [['blob'], ['github']] : [['html', { open: 'never' }]],

  use: {
    baseURL: ENV.baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'setup',
      testMatch: /global\.setup\.ts/,
      teardown: 'cleanup',
    },
    {
      name: 'cleanup',
      testMatch: /global\.teardown\.ts/,
    },
    {
      name: 'chromium-customer',
      testDir: './tests/e2e',
      use: {
        ...devices['Desktop Chrome'],
        storageState: CUSTOMER_STORAGE,
      },
      dependencies: ['setup'],
    },
    {
      name: 'api-checks',
      testDir: './tests/api',
      dependencies: ['setup'],
    },
  ],
});
