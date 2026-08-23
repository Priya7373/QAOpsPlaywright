// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries:1,
  workers: 5,
  reporter: 'html',
  expect:{
    timeout : 5000
    },
  projects: [
    {
      name: 'chromium',
      use: {
          ...devices['Desktop Chrome'],
          screenshot : 'on',
          trace: 'retain-on-failure', //retain-on-failure
          headless : false,
          //ignoreHTTPSErrors:true,
          //permissions:['geolocation'],
          //viewport : {width:720, height:720},
          //video : 'on'
        },
    },

    {
      name: 'webkit',
      use: {
          ...devices['iPhone 17 Pro Max'],
          screenshot : 'off',
          trace: 'retain-on-failure', //retain-on-failure
          headless : false
        },
    },
  ],

});
