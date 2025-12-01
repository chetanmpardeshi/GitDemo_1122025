const {test, expect, request} = require('@playwright/test');
const {apiUtils, APiUtils} = require('../utils/APiUtils');

let response;
const loginPayload = {userEmail: "chetanmpardeshi@gmail.com", userPassword: "Register@123"};
const orderPayload = {orders:[{country: "India", productOrderedId: "68a961719320a140fe1ca57c"}]};
const fakePayloadOrders = {data:[], message:"No Orders"};

test.beforeAll( async ()=> {
const apiContext = await request.newContext();
const apiUtils = new APiUtils(apiContext,loginPayload);
response = await apiUtils.CreateOrder(orderPayload);
});


test('Client App Login', async ({page})=>
    {
        await page.addInitScript(value => {
            window.localStorage.setItem('token', value);
        }, response.token);

        await page.goto("https://rahulshettyacademy.com/client");

        await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/68d3f33cf669d6cb0ae5adac",
            async route=>{
                const response = await page.request.fetch(route.request())
                let body = JSON.stringify(fakePayloadOrders);
                route.fulfill({
                    response,
                    body,

                })
            }
        )

        await page.locator("button[routerlink*='myorders']").click();
        await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
        
        console.log(await page.locator(".mt-4").textContent());

      


    }
);

    
