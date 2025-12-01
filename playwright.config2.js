// @ts-check
import { chromium, defineConfig, devices, expect } from '@playwright/test';
import { trace } from 'console';
import { report } from 'process';



/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  retries:1, //failed test case retired 1 times
  worker:1,
  timeout:40*1000,
  expect:{
  timeout:20*1000,
},

reporter:'html',

projects : [
  {
    name:'safari',
          use: {
      browserName:'webkit',
      screenshot:'off',
      headless:false,
      trace:'on',
      ...devices['iPhone 11'],
        } 
  },
  
  {
    name:'Chrome',
          use: {
      browserName:'chromium',
      screenshot:'on',
      video:'retain-on-failure',
      headless:'true',
    //  ignoreHttpsErrors:true,  //allow for SSL certificate
     // permission:['geolocation'], //allow for location
      trace:'on',
    //  viewport: {width:720, height:720},
        } 
  }
  
]

});

module.exports = config;