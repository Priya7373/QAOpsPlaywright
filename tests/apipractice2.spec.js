const {test, request} = require('@playwright/test');
let webcontext;

test.beforeAll(async({browser})=>{
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto("https://eventhub.rahulshettyacademy.com/login");
        await page.getByPlaceholder("you@email.com").fill("priya773@gmail.com");
        await page.getByLabel("password").fill('Priya73@');
        await page.getByRole("button",{name:'Sign In'}).click();
        await page.waitForLoadState('networkidle');
        await context.storageState({path:'statepractice.json'});
        webcontext = await browser.newContext({storageState:'statepractice.json'})

});

test('api2', async()=>{
    const page = await webcontext.newPage();
    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.locator("#nav-bookings").click();
})