const {test, expect, request} = require('@playwright/test');
const { exitCode } = require('process');
let token;
let orderId;

const loginPayload = {userEmail: "chetanmpardeshi@gmail.com", userPassword: "Register@123"};
const orderPayload = {orders:[{country: "India", productOrderedId: "68a961719320a140fe1ca57c"}]};

test.beforeAll( async ()=> {
const apiContext = await request.newContext();
const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
    {
        data:loginPayload
    }
    )
    expect(loginResponse.ok()).toBeTruthy();
    const loginResponseJson = await loginResponse.json();
    token = loginResponseJson.token;
    console.log(token);

    const orderResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/order/create-order", 
        {
        data : orderPayload,
          headers:{
            'Authorization' : token,
            'Content-Type' : 'application/json'
                    },
     
        })

    const orderResponseJson = await orderResponse.json();
    console.log(orderResponseJson);
    orderId = orderResponseJson.orders[0];
});

test.beforeEach( ()=> {

});

test('Client App Login', async ({page})=>
    {
       // const orderId = CreateOrder();

        await page.addInitScript(value => {
            window.localStorage.setItem('token', value);
        }, token);

        await page.goto("https://rahulshettyacademy.com/client");

         
       console.log(orderId);
 
       await page.locator("button[routerlink*='myorders']").click();

       await page.locator("tbody").waitFor();

       const rows = await page.locator("tbody tr");
       for(let i = 0; i<await rows.count(); ++i)
       {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if(orderId.includes(rowOrderId))
            {
               await rows.nth(i).locator("button").first().click();
                break;
            }
       }
       const orderIdDetails = await page.locator(".col-text").textContent();
       await page.pause();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();
    }
);

    
