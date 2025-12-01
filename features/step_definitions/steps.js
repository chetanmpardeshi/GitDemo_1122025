const { When, Then, Given } = require('@cucumber/cucumber')
const { POManager } = require('../../pageObjects/POManager.js');
const {expect} = require('@playwright/test');
const playwright = require('@playwright/test');

Given('a login to Ecommerce application with {string} and {string}', {timeout:100*1000}, async function (username, password) {

  
    const loginPage = this.poManager.getLoginPage();

    await loginPage.goToURL();
    await loginPage.validLogin(username, password);
});

When('Add {string} to Cart', async function (productName) {
 this.dashboardPage = this.poManager.getDashboardPage();

        await this.dashboardPage.searchProductAddCart(productName);
        await this.dashboardPage.navigateToCart();
});

Then('Verify {string} is displayed in the Cart', async function (string) {
   const cardTitles = this.page.locator(".card-body b");
        const products = this.page.locator(".card-body");

        await this.page.locator("div li").first().waitFor();
        const bool = this.page.locator("h3:has-text('ZARA COAT 3')").isVisible();
        expect(bool).toBeTruthy();

        await this.page.locator("text=Checkout").click();
        await this.page.locator("[placeholder*='Country']").pressSequentially("Ind");
        // await page.locator("[placeholder*='Country']").pressSequentially("ind", {delay:100});
        const searchOptions = this.page.locator(".ta-results");
        await searchOptions.waitFor();
        const searchOptCount = await searchOptions.locator("button").count();
        for (let i = 0; i < searchOptCount; i++) {
            const text = await searchOptions.locator("button").nth(i).textContent();
            if (text.trim() === "India") {
                await searchOptions.locator("button").nth(i).click();
                break;
            }
        }
        await expect(this.page.locator(".user__name [type='text']").first()).toHaveText(data.username);
        await page.locator(".action__submit").click();
        await expect(this.page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
        const orderId = await this.page.locator(".em-spacer-1 .ng-star-inserted").textContent();

        console.log(orderId);

});

When('Enter valid details and Place the Order', async function () {
   await this.page.locator("button[routerlink*='myorders']").click();
        await this.page.locator("tbody").waitFor();

        const rows = await this.page.locator("tbody tr");
        for (let i = 0; i < await rows.count(); ++i) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if (orderId.includes(rowOrderId)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }
        const orderIdDetails = await this.page.locator(".col-text").textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();
});

Then('Verify order in present in the OrderHistory', async function () {
   const orderIdDetails = await this.page.locator(".col-text").textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();
});         


Given('a login to Ecommerce2 application with {string} and {string}', async function (username, password) {

     const uname = this.page.locator('#username');
        const pword = this.page.locator("[type='password']");
        const cardTitles = this.page.locator(".card-body a");

         await this.page.goto("http://www.rahulshettyacademy.com/loginpagePractise/");
        await uname.fill(username);
        await pword.fill(password);
        
        await this.page.locator(".radiotextsty").last().click();
        await this.page.locator("#okayBtn").click();

        const dropdown = this.page.locator("select.form-control");
        await dropdown.selectOption("Consultant");

        console.log(await this.page.locator(".radiotextsty").last().isChecked());
        await expect (this.page.locator(".radiotextsty").last()).toBeChecked();

        await this.page.locator("#terms").click();
        await expect (this.page.locator("#terms")).toBeChecked();
        await this.page.locator("#terms").uncheck();
        expect(await this.page.locator("#terms").isChecked()).toBeFalsy();

        await expect(documentLink).toHaveAttribute("class", "blinkingText")



        await this.page.locator("#signInBtn").click();
         });



    
         Then('Verify Error message is displayed', async function () {
      console.log(await this.page.locator("[style*='block']").textContent());
        await expect(this.page.locator("[style*='block']")).toContainText("Incorrectjgj");
         });