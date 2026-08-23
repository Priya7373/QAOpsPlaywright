const {test, expect} = require('@playwright/test');

test("calendar", async({page})=>{

    const monthnum = "6";
    const date = "15";
    const year = "2027";
    const expectedvalue = [monthnum,date,year];
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    await page.locator(".react-date-picker__inputGroup").click();
    await page.locator(".react-calendar__navigation__label__labelText").click();
    await page.locator(".react-calendar__navigation__label__labelText").click();
    await page.getByText(year).click();
    await page.locator(".react-calendar__year-view__months__month").nth(Number(monthnum)-1).click();
    await page.locator("abbr:has-text('15')").click();
    const input = await page.locator(".react-date-picker__inputGroup__input");

    for(let i =0; i<expectedvalue.length; i++){
        const actualvalue = await input.nth(i).inputValue();
        await expect(actualvalue).toEqual(expectedvalue[i]);
    }  
});