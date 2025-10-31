import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

function envNum(name: string, fallback: number): number {
  const v = process.env[name];
  if (!v) return fallback;
  const n = parseInt(v as string, 10);
  return Number.isFinite(n) ? n : fallback;
}

const BASE_URL = process.env.BASE_URL || 'http://localhost:3000';

export default defineConfig({
  testDir: './tests',
  timeout: envNum('TEST_TIMEOUT', 30_000),
  expect: {
    timeout: envNum('EXPECT_TIMEOUT', 5_000),
  },
  forbidOnly: !!process.env.CI,
  retries: envNum('RETRIES', process.env.CI ? 2 : 0),
  workers: process.env.WORKERS || undefined,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['allure-playwright'],
  ],
  use: {
    baseURL: BASE_URL,
    actionTimeout: envNum('ACTION_TIMEOUT', 10_000),
    screenshot: (process.env.SCREENSHOT as any) || 'only-on-failure',
    video: (process.env.VIDEO as any) || 'retain-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'Firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'WebKit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 7'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 14'] },
    },
  ],
  outputDir: 'reports/artifacts'
});
