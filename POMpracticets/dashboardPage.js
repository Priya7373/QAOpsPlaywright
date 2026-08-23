import { expect } from '@playwright/test';
export class dashboardPage {
    page;
    products;
    constructor(page) {
        this.page = page;
        this.products = page.locator(".product");
    }
    getproductfilter(productName) {
        return this.products.filter({ hasText: `${productName} - 1 Kg` });
    }
    async gotodashboard() {
        await this.page.goto("https://rahulshettyacademy.com/seleniumPractise/#/");
    }
    ;
    async addproducts(productName) {
        const productTitle = this.getproductfilter(productName);
        await productTitle.locator(".increment").click();
        await productTitle.getByRole("button", { name: 'ADD TO CART' }).click();
        await expect(productTitle.locator(".product-action button[type='button']")).toContainText("ADDED", { timeout: 1000 });
    }
    async addtocart() {
        await this.page.locator("img[alt='Cart']").click();
        await this.page.getByRole("button", { name: 'PROCEED TO CHECKOUT' }).click();
    }
}
