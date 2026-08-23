const {test, expect, request} = require('@playwright/test');
const APIUtils = require('./utils/APIUtils');
const loginpayload = {userEmail: "priya773@gmail.com", userPassword: "Priya73@"};
const orderpayload = {orders:[{country:"India",productOrderedId:"6960eae1c941646b7a8b3ed3"}]};
let response;

test.beforeAll(async()=>{
    const apicontext = await request.newContext();
    const aPIUtils = new APIUtils(apicontext,loginpayload);
    response = await aPIUtils.createorder(orderpayload);
});


test("@API login", async({page})=> {   

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
        }, response.token);

    await page.goto("https://rahulshettyacademy.com/client");
    
    await page.locator("button[routerlink*='myorders']").click();
    await page.locator("tbody th").nth(0).waitFor();
    const orderids = await page.locator("tbody th");
    const orderidcount = await orderids.count();
    console.log(orderidcount);
    for(let i=0; i<orderidcount; i++){
        if(response.orderid.includes(await orderids.nth(i).textContent())){
            const view = await page.locator("tr td").nth(4);
            await view.locator(".btn-primary").click();
            break;
        }
    }
    const id = await page.locator(".col-text").textContent();
    await expect(response.orderid.includes(id)).toBeTruthy();
    const text = await page.locator(".title").textContent();
    console.log(text);

})