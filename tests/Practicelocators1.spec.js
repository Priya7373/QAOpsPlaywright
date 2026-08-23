const {test,expect} = require('@playwright/test');

test('practicelocators', async({page})=>{

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");
    const linktexts = await page.locator(".list-group-item").allInnerTexts();
    console.log(await linktexts.length);
    const links = await page.locator(".list-group-item");
    await links.filter({hasText:"Forgotten Password"}).click();
    const footer = page.locator(".footer-strip div");
    const footertexts = await footer.allInnerTexts();
    console.log(footertexts);
    console.log(await footer.locator("a").allInnerTexts());

})

test('practicelocators3', async({page})=>{

    await page.goto("https://app.thetestingacademy.com/playwright/webtable");
    await page.locator("//td[@class='username']/preceding-sibling::td").first().click();
    const aravsharma = page.locator("tr[data-username='Aarav.Sharma']");
    const dataofaravsharma = aravsharma.locator("td[class='username'] ~ td");
    console.log(await dataofaravsharma.allInnerTexts());
    await page.locator("#employee-search").fill("Chennai");
    await expect(page.locator("#employee-body")).toContainText("Ananya.Iyer");

})