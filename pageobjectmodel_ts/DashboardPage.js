export class DashboardPage {
    products;
    productstext;
    cartbutton;
    constructor(page) {
        this.products = page.locator(".card-body");
        this.productstext = page.locator(".card-body b");
        this.cartbutton = page.locator("[routerlink*='cart']");
    }
    async searchtextAddcart(productName) {
        const titles = await this.productstext.allTextContents();
        console.log(titles);
        const count = await this.products.count();
        for (let i = 0; i < count; ++i) {
            if (await this.products.nth(i).locator("b").textContent() === productName) {
                await this.products.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
    }
    async addtocart() {
        await this.cartbutton.click();
    }
}
