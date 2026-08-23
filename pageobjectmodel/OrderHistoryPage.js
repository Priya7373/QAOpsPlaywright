const {expect} = require('@playwright/test');
module.exports = class OrderHistoryPage{

    constructor(page){
        this.orderrows =  page.locator("tbody tr");
        this.orderIdDetails =  page.locator(".col-text");

    }

    async historyoforder(orderId){
         
           for (let i = 0; i < await this.orderrows.count(); ++i) {
              const rowOrderId = await this.orderrows.nth(i).locator("th").textContent();
              if (orderId.includes(rowOrderId)) {
                 await this.orderrows.nth(i).locator("button").first().click();
                 break;
              }
           }
    }

    async ordersummary(orderId){
         
        const orderIdDetailstext = await this.orderIdDetails.textContent();
        await expect(await orderId.includes(orderIdDetailstext)).toBeTruthy();
    }
}