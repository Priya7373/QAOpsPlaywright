const {test, expect, request} = require('@playwright/test');
const loginpayload = {userEmail: "priya773@gmail.com", userPassword: "Priya73@"};
let webContext;

test.beforeAll(async({browser})=>{

    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill("priya773@gmail.com");
    await page.getByPlaceholder("enter your passsword").fill("Priya73@");
    await page.getByRole("button",{name:'Login'}).click();
    await page.waitForLoadState('networkidle');
    await context.storageState({path:'state.json'});
    webContext = await browser.newContext({storageState:'state.json'});

})


test("@API login", async({})=> {

    const email = "priya773@gmail.com";
    const productname = "iphone 13 pro";
    const page = await webContext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    const products = page.locator(".card-body");
    console.log(await page.locator(".card-body b").allTextContents());
    const count = await products.count();

    for (let i =0; i<count; ++i){
        if(await products.nth(i).locator("b").textContent() === productname){
            await products.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    await page.locator("[routerlink*='cart']").click();
    await page.locator("div li").first().waitFor();
    expect(await page.locator("h3:has-text('iphone 13 pro')").isVisible()).toBeTruthy();
    await page.locator("button[type='button']").nth(1).click();
    const expiry = await page.locator(".form__cc").locator(".row").nth(1).locator(".field").nth(0);
    await expiry.locator(".input").nth(0).selectOption("05");
    await expiry.locator(".input").nth(1).selectOption("25");
    const cvv = await page.locator(".form__cc").locator(".row").nth(1).locator(".field").nth(1);
    await cvv.locator("[type='text']").fill("999");
    const cardname= await page.locator(".form__cc").locator(".row").nth(2).locator("[type='text']");
    await cardname.fill("priya");
    await expect(page.locator("label[type='text']")).toHaveText(email);
    await page.locator("[placeholder*='Country']").pressSequentially("ind", {delay:150});
    const dropdown = await page.locator(".ta-results");
    await dropdown.waitFor();
    const optionscount = await dropdown.locator(".ta-item").count();
    for(let i = 0; i<optionscount; i++){
        if(await dropdown.locator("button").nth(i).textContent() === " India"){
            await dropdown.locator("button").nth(i).click();
            break;
        }

    }
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const orderid = await page.locator("label.ng-star-inserted").textContent();
    console.log(orderid);
    await page.locator("label[routerlink='/dashboard/myorders']").click();
    await page.locator("tbody th").nth(0).waitFor();
    const orderids = await page.locator("tbody th");
    const orderidcount = await orderids.count();
    console.log(orderidcount);
    for(let i=0; i<orderidcount; i++){
        if(orderid.includes(await orderids.nth(i).textContent())){
            const view = await page.locator("tr td").nth(4);
            await view.locator(".btn-primary").click();
            break;
        }
    }
    const id = await page.locator(".col-text").textContent();
    await expect(orderid.includes(id)).toBeTruthy();
    const text = await page.locator(".title").textContent();
    await expect(text.includes(productname)).toBeTruthy();
    console.log(text);

})