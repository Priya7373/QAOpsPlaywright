import {expect, Locator, Page} from '@playwright/test';
export class OrderHistoryPage{

    orderrows : Locator;
    orderIdDetails : Locator;

    constructor(page : Page){
        this.orderrows =  page.locator("tbody tr");
        this.orderIdDetails =  page.locator(".col-text");

    }

    async historyoforder(orderId : any){
         
           for (let i = 0; i < await this.orderrows.count(); ++i) {
              const rowOrderId = await this.orderrows.nth(i).locator("th").textContent();
              if (orderId.includes(rowOrderId)) {
                 await this.orderrows.nth(i).locator("button").first().click();
                 break;
              }
           }
    }

    async ordersummary(orderId : any){
         
        const orderIdDetailstext = await this.orderIdDetails.textContent();
        await expect(await orderId.includes(orderIdDetailstext)).toBeTruthy();
    }
}