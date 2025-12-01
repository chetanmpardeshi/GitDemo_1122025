const { Before, After, BeforeStep, AfterStep} = require('@cucumber/cucumber')
const { POManager } = require('../../pageObjects/POManager.js');
const playwright = require('@playwright/test');


Before(async function(){
const browser = await playwright.chromium.launch({headless:false});
    const context = await browser.newContext();
    this.page = await context.newPage();

    this.poManager = new POManager(this.page);
});
After(async function(){
console.log("last execution..");

});

BeforeStep(function(){

});

AfterStep(async function({result}){
if(result.status===Status.FAILED)
{
    await this.page.sceenshot({path:'screenshot11.png'})
}
});

