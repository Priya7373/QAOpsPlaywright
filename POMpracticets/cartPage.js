import { expect } from '@playwright/test';
export class cartPage {
    page;
    constructor(page) {
        this.page = page;
    }
    async carttocheckout() {
        await expect(this.page.locator(".greenLogo")).toBeVisible();
        await this.page.getByText("Place Order").click();
    }
}
