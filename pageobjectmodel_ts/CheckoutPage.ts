import {expect, Locator, Page} from '@playwright/test';

export class CheckoutPage{

    dropdown : Locator;
    placeorderbutton : Locator;
    page : Page;

    constructor(page :Page){
        this.dropdown = page.locator(".ta-results");
        this.placeorderbutton = page.locator(".action__submit");
        this.page = page;
    }

    async checkout(username : string){
        await this.page.getByPlaceholder('Select Country').pressSequentially("ind", { delay: 150 }) 
        await this.dropdown.waitFor();
        const optionsCount = await this.dropdown.locator("button").count();
        for (let i = 0; i < optionsCount; ++i) {
            const text = await this.dropdown.locator("button").nth(i).textContent();
            if (text === " India") {
                await this.dropdown.locator("button").nth(i).click();
                break;
            }
        }
        await expect(this.page.locator(".user__name [type='text']").first()).toHaveText(username);
        await this.placeorderbutton.click();
    }
}