const {test, expect} = require('@playwright/test');

test('flight booking',async({page})=>{

    await page.goto("https://rahulshettyacademy.com/dropdownsPractise/#");
    // await page.locator("#autosuggest").pressSequentially("Ind",{delay:150}).getByText("India").click();
    await page.getByRole("radio", { name: "Round Trip" }).check();
    await page.locator("#ctl00_mainContent_ddl_originStation1_CTXT").pressSequentially("Che",{delay:150});
    await page.locator("#glsctl00_mainContent_ddl_originStation1_CTNR").getByText("Chennai (MAA)").click();
    await page.locator("#ctl00_mainContent_ddl_destinationStation1_CTXT").pressSequentially("Be",{delay:150});
    await page.locator("#glsctl00_mainContent_ddl_destinationStation1_CTNR").getByText("Bengaluru (BLR)").click();
    await page.locator(".ui-datepicker-group-first").getByText("30").click();
    await page.locator(".ui-datepicker-group-last").getByText("15").click();
    await page.locator(".paxinfo").click();
    await page.locator("#hrefIncAdt").click();
    await expect(page.locator("#hrefIncAdt")).toBeEnabled();
    await page.locator("#hrefIncAdt").click();
    await page.locator("#hrefIncChd").click();
    await page.locator("#btnclosepaxoption").click();
    await page.locator("#ctl00_mainContent_DropDownListCurrency").selectOption("INR");
    await page.getByLabel(" Family and Friends").click();
    await page.locator("#ctl00_mainContent_btn_FindFlights").click();

})