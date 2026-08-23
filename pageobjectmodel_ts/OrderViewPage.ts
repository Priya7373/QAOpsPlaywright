import { expect, Locator, Page } from "@playwright/test";

export class OrderViewPage{

    thankstextloc : Locator;
    thankstext : string;
    orderIdloc : Locator;
    orderhistorybutton : Locator;
    page : Page;

    constructor(page : Page){
        this.page = page;
        this.thankstextloc = page.locator(".hero-primary");
        this.thankstext = " Thankyou for the order. ";
        this.orderIdloc = page.locator(".em-spacer-1 .ng-star-inserted");
        this.orderhistorybutton = page.locator("button[routerlink*='myorders']");
    }

    async Vieworder(){
        await expect(this.thankstextloc).toHaveText(this.thankstext);
        const orderId = await this.orderIdloc.textContent();
        await this.orderhistorybutton.click();
        await this.page.locator("tbody").waitFor();
        return orderId;
    }
}