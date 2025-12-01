const {test, expect} = require('@playwright/test');
const { exitCode } = require('process');

test('Browser Context fixture PlayWright Test', async ({browser})=>
    {

        const context = await browser.newContext();
        const page = await context.newPage();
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
        const allcardTitles =  await cardTitles.allTextContents();
       console.log(allcardTitles);

       const count = await products.count();
       for(let i=0; i<count; ++i) 
       {
            if(await products.nth(i).locator("b").textContent()=== products_name)
            {
                await products.nth(i).locator("text=Add To Cart").click();
                console.log("clicked at cart button");
                break;
            }
       }
       await page.locator("[routerlink*='cart']").click();
       await page.locator("div li").first().waitFor();
       const bool = page.locator("h3:has-text('ZARA COAT 3')").isVisible();
       expect(bool).toBeTruthy();

       await page.locator("text=Checkout").click();
       await page.locator("[placeholder*='Country']").pressSequentially("Ind");
      // await page.locator("[placeholder*='Country']").pressSequentially("ind", {delay:100});
       const searchOptions =  page.locator(".ta-results");
       await searchOptions.waitFor();
       const searchOptCount = await searchOptions.locator("button").count();
       for(let i=0; i<searchOptCount; i++)
       {
        const text = await searchOptions.locator("button").nth(i).textContent();
        if(text.trim() === "India")
        {
             await searchOptions.locator("button").nth(i).click();
             break;
        }
       }
       await expect(page.locator(".user__name [type='text']").first()).toHaveText(emailadd);
       await page.locator(".action__submit").click();
       await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
       const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
         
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
        expect(orderId.includes(orderIdDetails)).toBeTruthy();

       //await page.pause();


         /*
        console.log(await page.locator("[style*='block']").textContent());
        await expect(page.locator("[style*='block']")).toContainText("Incorrectjgj");
        */

    }
);

    
