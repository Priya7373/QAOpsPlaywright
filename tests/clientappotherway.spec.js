const {test, expect} = require("@playwright/test");

test("login", async({page})=> {
    const products = page.locator(".card-body");
    const productname = "iphone 13 pro";
    const email = "priya773@gmail.com";
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.getByPlaceholder("email@example.com").fill(email);
    await page.getByPlaceholder("enter your passsword").fill("Priya73@");
    await page.getByRole("button",{name:'Login'}).click();
    await page.waitForLoadState('networkidle');
    await page.locator(".card-body b").first().waitFor();
    await page.locator(".card-body").filter({hasText:'iphone 13 pro'}).getByRole("button",{name:'Add To Cart'}).click();
    await page.getByRole("listitem").getByRole("button",{name:'Cart'}).click();
    await page.locator("div li").first().waitFor();
    await expect(page.getByText('iphone 13 pro')).toBeVisible();
    await page.getByRole("button",{name:"Checkout"}).click();
    const expiry = await page.locator(".form__cc").locator(".row").nth(1).locator(".field").nth(0);
    await expiry.locator(".input").nth(0).selectOption("05");
    await expiry.locator(".input").nth(1).selectOption("25");
    const cvv = await page.locator(".form__cc").locator(".row").nth(1).locator(".field").nth(1);
    await cvv.locator("[type='text']").fill("999");
    const cardname= await page.locator(".form__cc").locator(".row").nth(2).locator("[type='text']");
    await cardname.fill("priya");
    await expect(page.locator("label[type='text']")).toHaveText(email);
    await page.getByPlaceholder("Select Country").pressSequentially("ind", {delay:150});
    const dropdown = await page.locator(".ta-results");
    await dropdown.waitFor();
    await dropdown.getByRole("button",{name:'India'}).nth(1).click();
    await page.getByText("Place Order ").click();
    await expect(page.getByText("Thankyou for the order.")).toBeVisible();
    const orderid = await page.locator("label.ng-star-inserted").textContent();
    const finalorderid = await orderid.split(" ")[2];
    await page.getByText("Orders History Page").click();
    await page.locator("tbody th").nth(0).waitFor();
    const orderids = await page.locator("tbody tr");
    await orderids.filter({hasText:finalorderid}).getByRole("button",{name:'View'}).click();
    const id = await page.locator(".col-text").textContent();
    await expect(finalorderid.includes(id)).toBeTruthy();
    const text = await page.locator(".title").textContent();
    await expect(text.includes(productname)).toBeTruthy();

})