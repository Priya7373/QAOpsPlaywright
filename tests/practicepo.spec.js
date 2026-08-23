const {test,expect} = require('@playwright/test');

test('green kart 2', async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/");
    await page.getByPlaceholder("Search for Vegetables and Fruits").pressSequentially("musk",{delay:150});
    const musk = await page.locator(".products .product");
    await musk.locator(".increment").nth(0).click();
    await musk.locator(".increment").nth(0).click();
    await musk.getByRole('button',{name:"ADD TO CART"}).click();
    //expect(await musk).toContainText("added");
    await page.locator("img[alt='Cart']").click();
    await page.getByRole('button',{name:"PROCEED TO CHECKOUT"}).click();
    await page.locator(".promoBtn").click();
    expect(await page.locator(".promoInfo")).toContainText("Empty code");
    await page.getByRole('button',{name:"Place Order"}).click();
    await page.locator("select").selectOption("India");
    await page.locator("[type='checkbox']").check();

});