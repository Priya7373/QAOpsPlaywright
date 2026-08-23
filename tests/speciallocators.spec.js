const {test,expect} = require('@playwright/test');

test('speciallocators', async({page})=>{
    
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.locator(".ng-invalid .form-group .form-control").nth(0).fill("priya");
    await page.locator(".ng-invalid .form-group .form-control").nth(1).fill("priya773@gmail.com");
    await page.getByPlaceholder("Password").fill("Priya73@");
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByLabel("Employed").check();
    //await page.locator("[name = 'bday']").fill("11071999"); 
    await page.getByRole("button", {name:'Submit'}).click();
    expect(await page.getByText(" The Form has been submitted successfully!.").isVisible()).toBeTruthy();
    await page.getByRole("link",{name:'Shop'}).click();
    await page.locator(".card").filter({hasText:'Nokia Edge'}).getByRole("button").click();

})