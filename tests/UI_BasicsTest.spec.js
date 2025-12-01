const {test, expect} = require('@playwright/test');

test ('Browser Context fixture PlayWright Test', async ({browser})=>
    {

        const context = await browser.newContext();
        const page = await context.newPage();

//page.route('**/*.css', route=>route.abort());
//page.route('**/*.{jpg,png,jpeg}', route=>route.abort());

        const uname = page.locator('#username');
        const pword = page.locator("[type='password']");
        const cardTitles = page.locator(".card-body a");

page.on('request', request=>console.log(request.url()));
page.on('response', response=>console.log(response.url(), response.status()));



        const documentLink = page.locator("[href*='documents-request']");

        await page.goto("http://www.rahulshettyacademy.com/loginpagePractise/");
        await uname.fill("rahulshettyacademy");
        await pword.fill("learning");
        
        await page.locator(".radiotextsty").last().click();
        await page.locator("#okayBtn").click();

        const dropdown = page.locator("select.form-control");
        await dropdown.selectOption("Consultant");

        console.log(await page.locator(".radiotextsty").last().isChecked());
        await expect (page.locator(".radiotextsty").last()).toBeChecked();

        await page.locator("#terms").click();
        await expect (page.locator("#terms")).toBeChecked();
        await page.locator("#terms").uncheck();
        expect(await page.locator("#terms").isChecked()).toBeFalsy();

        await expect(documentLink).toHaveAttribute("class", "blinkingText")



        await page.locator("#signInBtn").click();
        console.log(await cardTitles.first().textContent());
        console.log(await cardTitles.nth(1).textContent());
        const allcardTitles =  await cardTitles.allTextContents();
       console.log(allcardTitles);

         /*
        console.log(await page.locator("[style*='block']").textContent());
        await expect(page.locator("[style*='block']")).toContainText("Incorrectjgj");
        */

    }
);

    test('Page Fixture PlayWright Test', async ({page})=>
    {

        await page.goto("http://www.google.com");
        console.log(await page.title());
        await expect(page).toHaveTitle("Google");

    }
    );

        test('Child windows handler', async ({browser})=>
    {

        const context = await browser.newContext();
        const page = await context.newPage();
        page.goto("http://www.rahulshettyacademy.com/loginpagePractise/")
        const documentLink = page.locator("[href*='documents-request']");
          const uname = page.locator('#username');

        const [newpage] = await Promise.all([
            context.waitForEvent('page'),
            documentLink.click(),
        ])

        const text = await newpage.locator(".red").textContent();
        console.log(text);
        const arrayText = text.split("@");
        const domain = arrayText[1].split(" ")[0]
        console.log(domain);
        await uname.fill(domain);
       // await page.pause();
        console.log(await uname.textContent());
        console.log(await uname.inputValue());
        

    }
    );