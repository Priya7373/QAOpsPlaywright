import { expect, Locator, Page } from "@playwright/test";

export class CartPage{

    checkoutbutton : Locator;
    page : Page;

    constructor(page: Page){
        
        this.checkoutbutton = page.locator("text=Checkout");
        this.page = page;
    }

    async checkout(productName : string){
           await this.page.locator("div li").first().waitFor();
           await expect(await this.page.locator("h3:has-text('"+productName+"')").isVisible()).toBeTruthy();
           await this.checkoutbutton.click();
    }
}