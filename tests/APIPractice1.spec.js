const {test, expect, request}= require('@playwright/test');
const {apiUtilsPrac, APiUtilsPractice1} = require('../utils/APiUtilsPractice1');

const loginPayload = {userEmail: "chetanmpardeshi@gmail.com", userPassword: "Register@123"};
const orderPayload = {orders:[{country: "India", productOrderedId: "68a961459320a140fe1ca57a"}]};
let ordResponse;

test.beforeAll('Login to site and get Token', async ()=> 
{
   const apiContext = await request.newContext();
   
   const apiUtilsPrac = new APiUtilsPractice1(apiContext, loginPayload);
   
   ordResponse = await apiUtilsPrac.CreateOrder(orderPayload);

  

})

test('Verify Order Id on order page', async ({page})=>
    {
       // const orderId = CreateOrder();

        await page.addInitScript(value => {
            window.localStorage.setItem('token', value);
        }, ordResponse.token);

        await page.goto("https://rahulshettyacademy.com/client");

         
       console.log(ordResponse.orderId);
 
       await page.locator("button[routerlink*='myorders']").click();

       await page.locator("tbody").waitFor();

       const rows = await page.locator("tbody tr");
       // await page.pause();
       for(let i = 0; i<await rows.count(); ++i)
       {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if(ordResponse.orderId.includes(rowOrderId))
            {
               await rows.nth(i).locator("button").first().click();
                break;
            }
       }
       const orderIdDetails = await page.locator(".col-text").textContent();
  
        expect(ordResponse.orderId.includes(orderIdDetails)).toBeTruthy();
    }
);