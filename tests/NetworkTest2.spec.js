const { test, expect, request } = require('@playwright/test');


test('Security test request intercept', async ({ page }) => {

    const uname = page.locator('#userEmail');
    const pword = page.locator("[type='password']");
    const cardTitles = page.locator(".card-body b");
    const products = page.locator(".card-body");
    const products_name = "ZARA COAT 3";
    const emailadd = "anshika@gmail.com";

    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await uname.fill(emailadd);
    await pword.fill("Iamking@000");
    await page.locator("#login").click();
    console.log(await cardTitles.first().textContent());
    console.log(await cardTitles.nth(1).textContent());
    await cardTitles.first().waitFor();
    await page.waitForLoadState('networkidle');
    await cardTitles.first().waitFor();
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody").waitFor();

    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: 'https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=68ff1bd6f669d6cb0a2e99cb' })
    );
    await page.locator("button:has-text('View')").first().click();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order")

})