import {test, expect, Locator, Page} from  '@playwright/test';
import {customTest} from '../utils_ts/test-base';

import { POManager } from '../pageObjects_ts/POManager';



const dataset = JSON.parse(JSON.stringify(require('../utils/placeorderTestData.json')));

for (const data of dataset) {

    test(`Browser Context fixture PlayWright Test for ${data.productName}`, async ({ browser }) => {
        const context = await browser.newContext();
        const page = await context.newPage();

        const poManager = new POManager(page);
        const loginPage = poManager.getLoginPage();

        await loginPage.goToURL();
        await loginPage.validLogin(data.username, data.password);
        const dashboardPage = poManager.getDashboardPage();

        await dashboardPage.searchProductAddCart(data.productName);
        await dashboardPage.navigateToCart();

        const cardTitles = page.locator(".card-body b");
        const products = page.locator(".card-body");

        await page.locator("div li").first().waitFor();
        const bool = page.locator("h3:has-text('ZARA COAT 3')").isVisible();
        expect(bool).toBeTruthy();

        await page.locator("text=Checkout").click();
        await page.locator("[placeholder*='Country']").pressSequentially("Ind");
        // await page.locator("[placeholder*='Country']").pressSequentially("ind", {delay:100});
        const searchOptions = page.locator(".ta-results");
        await searchOptions.waitFor();
        const searchOptCount = await searchOptions.locator("button").count();
        for (let i = 0; i < searchOptCount; i++) {
            let text:any;
            text = await searchOptions.locator("button").nth(i).textContent();
            if (text.trim() === "India") {
                await searchOptions.locator("button").nth(i).click();
                break;
            }
        }
        await expect(page.locator(".user__name [type='text']").first()).toHaveText(data.username);
        await page.locator(".action__submit").click();
        await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
        
        let orderId:any;
        orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();

        console.log(orderId);

        await page.locator("button[routerlink*='myorders']").click();
        await page.locator("tbody").waitFor();

        const rows = await page.locator("tbody tr");
        for (let i = 0; i < await rows.count(); ++i) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if (orderId.includes(rowOrderId)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }
        const orderIdDetails = await page.locator(".col-text").textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();
        /*
       console.log(await page.locator("[style*='block']").textContent());
       await expect(page.locator("[style*='block']")).toContainText("Incorrectjgj");
       */

    }
    );

}

customTest('Client App login 2', async ({page, testDataForOrder}) => {
        //const context = await browser.newContext();
       // const page = await context.newPage();

        const poManager = new POManager(page);
        const loginPage = poManager.getLoginPage();

        await loginPage.goToURL();
        await loginPage.validLogin(testDataForOrder.username, testDataForOrder.password);
        const dashboardPage = poManager.getDashboardPage();

        await dashboardPage.searchProductAddCart(testDataForOrder.productName);
        await dashboardPage.navigateToCart();

        const cardTitles = page.locator(".card-body b");
        const products = page.locator(".card-body");

        await page.locator("div li").first().waitFor();
        const bool = page.locator("h3:has-text('ZARA COAT 3')").isVisible();
        expect(bool).toBeTruthy();

        await page.locator("text=Checkout").click();
        await page.locator("[placeholder*='Country']").pressSequentially("Ind");
        // await page.locator("[placeholder*='Country']").pressSequentially("ind", {delay:100});
        const searchOptions = page.locator(".ta-results");
        await searchOptions.waitFor();
        const searchOptCount = await searchOptions.locator("button").count();
        for (let i = 0; i < searchOptCount; i++) {
            let text:any;
            text = await searchOptions.locator("button").nth(i).textContent();
            if (text.trim() === "India") {
                await searchOptions.locator("button").nth(i).click();
                break;
            }
        }
        await expect(page.locator(".user__name [type='text']").first()).toHaveText(testDataForOrder.username);
        await page.locator(".action__submit").click();
        await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");

        let orderId:any;
        orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();

        console.log(orderId);

        await page.locator("button[routerlink*='myorders']").click();
        await page.locator("tbody").waitFor();

        const rows = await page.locator("tbody tr");
        for (let i = 0; i < await rows.count(); ++i) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if (orderId.includes(rowOrderId)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }
        const orderIdDetails = await page.locator(".col-text").textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();
        /*
       console.log(await page.locator("[style*='block']").textContent());
       await expect(page.locator("[style*='block']")).toContainText("Incorrectjgj");
       */

    }
    );


