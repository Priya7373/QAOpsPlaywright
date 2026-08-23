import {expect, Page} from '@playwright/test';

export class checkoutPage{

    page : Page

    constructor(page : Page){
        this.page = page;

    }

    async checkoutproducts(){
        await this.page.locator("Select").selectOption("India");
        await this.page.locator(".chkAgree").click();
        await this.page.getByRole("button",{name:"Proceed"}).click();
        await expect(this.page.locator(".wrappertwo")).toBeVisible();
    }
}