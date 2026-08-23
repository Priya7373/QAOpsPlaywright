import {expect, Page, Locator} from '@playwright/test';
export class dashboardPage{

    page : Page
    products : Locator

    constructor(page : Page){
        this.page = page;
        this.products = page.locator(".product");

    }

    getproductfilter(productName : string){
        return this.products.filter({hasText: `${productName} - 1 Kg`});
    }

    async gotodashboard(){
    await this.page.goto("https://rahulshettyacademy.com/seleniumPractise/#/");
   };

   
    async addproducts(productName : string){
        const productTitle = this.getproductfilter(productName);
        await productTitle.locator(".increment").click();
        await productTitle.getByRole("button", {name:'ADD TO CART'}).click();
        await expect(productTitle.locator(".product-action button[type='button']")).toContainText("ADDED",{timeout:1000});
    }
    
    async addtocart(){
        await this.page.locator("img[alt='Cart']").click();
        await this.page.getByRole("button",{name:'PROCEED TO CHECKOUT'}).click();
    }
    

}

