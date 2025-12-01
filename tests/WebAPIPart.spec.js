const {test, expect, request} = require('@playwright/test');
const {apiUtils, APiUtils} = require('../utils/APiUtils');

let response;
const loginPayload = {userEmail: "chetanmpardeshi@gmail.com", userPassword: "Register@123"};
const orderPayload = {orders:[{country: "India", productOrderedId: "68a961719320a140fe1ca57c"}]};

test.beforeAll( async ()=> {
const apiContext = await request.newContext();
const apiUtils = new APiUtils(apiContext,loginPayload);
response = await apiUtils.CreateOrder(orderPayload);
});


test('Client App Login', async ({page})=>
    {
       //const apiUtils = new APiUtils(apiContext, loginPayload);
       // const orderId = CreateOrder(orderPayload);

        await page.addInitScript(value => {
            window.localStorage.setItem('token', value);
        }, response.token);

        await page.goto("https://rahulshettyacademy.com/client");

         
       //console.log(orderId);
 
       await page.locator("button[routerlink*='myorders']").click();

       await page.locator("tbody").waitFor();

       const rows = await page.locator("tbody tr");
       for(let i = 0; i<await rows.count(); ++i)
       {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if(response.orderId.includes(rowOrderId))
            {
               await rows.nth(i).locator("button").first().click();
                break;
            }
       }
       const orderIdDetails = await page.locator(".col-text").textContent();
       //await page.pause();
        expect(response.orderId.includes(orderIdDetails)).toBeTruthy();
    }
);

    
