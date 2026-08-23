import {expect, Page} from '@playwright/test';

export class cartPage{

    page : Page
    
    constructor(page : Page){
        this.page = page;
    }

    async carttocheckout(){
        await expect(this.page.locator(".greenLogo")).toBeVisible();   
        await this.page.getByText("Place Order").click();
    }
}