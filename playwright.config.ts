import { defineConfig } from '@playwright/test';

export default defineConfig({
  timeout: 30000, 
  expect: {
    timeout: 30000,
  },
  use: {
    baseURL: 'https://katalon-demo-cura.herokuapp.com/',
    actionTimeout: 30000, 
    navigationTimeout: 30000,
    headless: true, 
    viewport: { width: 1280, height: 720 }, 
    ignoreHTTPSErrors: true, 
    screenshot: 'only-on-failure', 
    video: 'retain-on-failure',
    trace: 'on-first-retry', 
  },
});
