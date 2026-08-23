const {expect} = require('@playwright/test');

module.exports = class cartPage{
    constructor(page){
        this.page = page;
    }

    async carttocheckout(){
        await expect(this.page.locator(".greenLogo")).toBeVisible();   
        await this.page.getByText("Place Order").click();
    }
}