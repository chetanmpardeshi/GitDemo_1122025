// @ts-check
import { chromium, defineConfig, devices, expect } from '@playwright/test';
import { trace } from 'console';
import { report } from 'process';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout:40*1000,
  expect:{
  timeout:20*1000,
},

reporter:'html',

  use: {
  browserName:'chromium',
  screenshot:'on',
  headless:false,
  trace:'on',
  },

});

module.exports = config;