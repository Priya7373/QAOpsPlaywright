import { expect } from "@playwright/test";
export class CartPage {
    checkoutbutton;
    page;
    constructor(page) {
        this.checkoutbutton = page.locator("text=Checkout");
        this.page = page;
    }
    async checkout(productName) {
        await this.page.locator("div li").first().waitFor();
        await expect(await this.page.locator("h3:has-text('" + productName + "')").isVisible()).toBeTruthy();
        await this.checkoutbutton.click();
    }
}
