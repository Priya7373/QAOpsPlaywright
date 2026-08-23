const {test,expect} = require('@playwright/test');

const BASE_URL      = 'https://eventhub.rahulshettyacademy.com';
const USER_EMAIL    = 'priya773@gmail.com';
const USER_PASSWORD = 'Priya73@'; 

async function login(page){

    await page.goto(BASE_URL+"/login");
    await page.getByPlaceholder("you@email.com").fill(USER_EMAIL);
    await page.getByLabel("password").fill(USER_PASSWORD);
    await page.getByRole("button",{name:'Sign In'}).click();
    await expect(page.getByRole("link",{name:'Browse Events →'})).toBeVisible();

}

test('1 ticket', async({page})=>{

    await login(page);

    await page.goto(BASE_URL+"/events");

    const alleventcards = await page.getByTestId('event-card');
    await expect(alleventcards.first()).toBeVisible();
    const firsteventcard = await alleventcards.nth(1);
    await firsteventcard.locator("[data-testid='book-now-btn']").click();
    expect(await page.locator(".ticket-count").textContent()).toEqual("1");
    await page.locator("#customerName").fill("priyadharchini");
    await page.locator("#customer-email").fill(USER_EMAIL);
    await page.getByPlaceholder("+91 98765 43210").fill("+91 9876543210");
    await page.getByRole("button",{name:'Confirm Booking'}).click();
    await expect(page.locator(".booking-ref")).toBeVisible();
    await page.getByRole("button",{name:"View My Bookings"}).click();

    await expect(page).toHaveURL(BASE_URL+"/bookings");
    const firstbookingcards = await page.locator("#booking-card").nth(0);
    await firstbookingcards.getByRole("button",{name:'View Details'}).click();

    await expect(page.getByText("Booking Information")).toBeVisible();
    const bookingref = await page.locator("a ~ span").nth(1).textContent();
    const eventtitle = await page.locator("div + h1").textContent();
    await expect(bookingref[0]).toEqual(eventtitle[0]);
    await page.getByRole("button",{name:"Check eligibility for refund?"}).click();
    await expect(page.locator("#refund-spinner")).toBeVisible();
    await expect(page.locator("#refund-spinner")).not.toBeVisible({timeout:6000});
    const refundresult = await page.locator("#refund-result");
    await expect(refundresult).toBeVisible();
    await expect(refundresult).toContainText("Eligible for refund.");
    await expect(refundresult).toContainText(" Single-ticket bookings qualify for a full refund.");
    //test 1

})

test('ticket 3', async({page})=>{
    await login(page);

    await page.goto(BASE_URL+"/events");

    const alleventcards = await page.getByTestId('event-card');
    await expect(alleventcards.first()).toBeVisible();
    const firsteventcard = await alleventcards.nth(1);
    await firsteventcard.locator("[data-testid='book-now-btn']").click();
    expect(await page.locator(".ticket-count").textContent()).toEqual("1");
    await page.getByRole("button",{name:'+'}).click();
    await expect(page.getByRole("button",{name:'+'})).toBeEnabled({timeout:5000});
    await page.getByRole("button",{name:'+'}).click();
    await page.locator("#customerName").fill("priyadharchini");
    await page.locator("#customer-email").fill(USER_EMAIL);
    await page.getByPlaceholder("+91 98765 43210").fill("+91 9876543210");
    await page.getByRole("button",{name:'Confirm Booking'}).click();

    await expect(page.locator(".booking-ref")).toBeVisible();
    await page.getByRole("button",{name:"View My Bookings"}).click();

    await expect(page).toHaveURL(BASE_URL+"/bookings");
    const firstbookingcards = await page.locator("#booking-card").nth(0);
    await firstbookingcards.getByRole("button",{name:'View Details'}).click();

    await expect(page.getByText("Booking Information")).toBeVisible();
    const bookingref = await page.locator("a ~ span").nth(1).textContent();
    const eventtitle = await page.locator("div + h1").textContent();
    await expect(bookingref[0]).toEqual(eventtitle[0]);
    await page.getByRole("button",{name:"Check eligibility for refund?"}).click();
    await expect(page.locator("#refund-spinner")).toBeVisible();
    await expect(page.locator("#refund-spinner")).not.toBeVisible({timeout:6000});
    const refundresult = await page.locator("#refund-result");
    await expect(refundresult).toBeVisible();
    await expect(refundresult).toContainText("Not eligible for refund.");
    await expect(refundresult).toContainText("Group bookings (3 tickets) are non-refundable");

})