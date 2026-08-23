const { test, expect, request } = require('@playwright/test');
const APIUtils = require('./utils/APIUtils');
const loginpayload = { userEmail: "priya773@gmail.com", userPassword: "Priya73@" };
const orderpayload = { orders: [{ country: "India", productOrderedId: "6960eae1c941646b7a8b3ed3" }] };
let response;
const fakepayload = { data: [], message: "No Orders" };

test.beforeAll(async () => {
    const apicontext = await request.newContext();
    const aPIUtils = new APIUtils(apicontext, loginpayload);
    response = await aPIUtils.createorder(orderpayload);
});

test("login", async ({ page }) => {

    await page.addInitScript(value => {
        window.localStorage.setItem('token', value);
    }, response.token);

    await page.goto("https://rahulshettyacademy.com/client");
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route => {
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakepayload);
            route.fulfill(
                {
                    response,
                    body,
                }
            );
        }
    );
    await page.locator("button[routerlink*='myorders']").click();
    await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await page.locator(".mt-4").textContent());

});