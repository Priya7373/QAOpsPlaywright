const {test, request} = require('@playwright/test');
const loginpayload = {email: "priya773@gmail.com", password: "Priya73@"}
const practice1 = require('./utils/practice1');
let token;

test.beforeAll(async()=>{
    const apicontext = await request.newContext();
    const utils = new practice1(apicontext, loginpayload);
    token = await utils.login();

});

test('api', async({page})=>{

    await page.addInitScript(tokenvalue=>{
        window.localStorage.setItem('eventhub_token', tokenvalue);

    },token);

    await page.goto("https://eventhub.rahulshettyacademy.com/");
    await page.locator("#nav-bookings").click();
})