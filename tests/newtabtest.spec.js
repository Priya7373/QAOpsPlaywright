const {test, expect} = require('@playwright/test');

test('newtab', async({browser})=>{
    
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://demoqa.com/browser-windows?utm");
    const [page2] = await Promise.all([ context.waitForEvent('page'),
                                        page.locator("#tabButton").click()])
    await expect(page2.locator("#sampleHeading")).toContainText("This is a sample page");

})