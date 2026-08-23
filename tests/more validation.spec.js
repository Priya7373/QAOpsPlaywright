const {test,expect} = require('@playwright/test');

test.describe.configure({mode:'parallel'});
test('alerts', async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    // await page.goto("http://google.com");
    // await page.goBack();
    // await page.goForward();
    await expect(page.getByPlaceholder("Hide/Show Example")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.getByPlaceholder("Hide/Show Example")).toBeHidden();
    page.on("dialog",dialog=>dialog.accept());
    await page.locator("#confirmbtn").click();
    await page.locator("#mousehover").hover();
    const framepage = page.frameLocator("#courses-iframe");
    await framepage.locator("li a[href*='lifetime-access']:visible").click();
    const text = await framepage.locator(".text h2").textContent();
    console.log(text.split(" ")[1]);

    //await page.locator('iframe[name="iframe-name"]').contentFrame().getByRole('link', { name: 'NEW All Access plan' }).click();

});

test('screemshots', async({page})=>{

    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.getByPlaceholder("Hide/Show Example")).toBeVisible();
    await page.getByPlaceholder("Hide/Show Example").screenshot({path : 'partial screenshot.jpg'});
    await page.locator("#hide-textbox").click();
    await page.screenshot({path : 'screenshot.jpg'});
    await expect(page.getByPlaceholder("Hide/Show Example")).toBeHidden();


});

test('visual comparison', async({page})=>{
    await page.goto("https://google.com");
    await expect(await page.screenshot()).toMatchSnapshot('landing.png');
})