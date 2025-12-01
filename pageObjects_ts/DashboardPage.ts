export class DashboardPage
{
    constructor(page)
    {
        this.page=page;
        this.cardTitles = page.locator(".card-body b");
    this.products = page.locator(".card-body");
    this.cart = page.locator("[routerlink*='cart']");
   
    
    }

    async searchProductAddCart(productsname)
    {


        const allcardTitles =  await this.cardTitles.allTextContents();
       console.log(allcardTitles);

            const count = await this.products.count();
            for (let i = 0; i < count; ++i) {

                if (await this.products.nth(i).locator("b").textContent() === productsname) {
     
                    await this.products.nth(i).locator("text=Add To Cart").click();
                    console.log("clicked at cart button");
                    break;
                }
            }
    }
   async navigateToCart()
    {
            await this.cart.click();
    }

}
module.exports = {DashboardPage};