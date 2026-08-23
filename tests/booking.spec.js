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

test('new event', async({page})=>{

    await login(page);
    await page.goto(BASE_URL+"/admin/events");
    const eventTitle = "Test Event ${Date.now()}";
    await page.locator("#event-title-input").fill(eventTitle);
    await page.getByPlaceholder("Describe the event…").fill("playwright test event");
    await page.locator("#category").selectOption("Concert");
    await page.locator("#city").fill("Chennai");
    await page.locator("#venue").fill("Naidu hall");
    await page.getByLabel('Event Date & Time').fill('2027-12-31T10:00');
    await page.getByPlaceholder("0.00").fill("500");
    await page.locator("#total-seats").fill("50");
    await page.getByRole("button",{name:'+ Add Event'}).click();
    //await expect(page.getByText("Event Created")).toBeVisible();

    await page.goto(BASE_URL+"/events");
    const alleventcards = await page.getByTestId('event-card');
    await expect(alleventcards.first()).toBeVisible();
    const myeventcard = await alleventcards.filter({hasText:eventTitle});
    await expect(myeventcard).toBeVisible({timeout:5000});
    const seatsBeforeBooking =  parseInt(await myeventcard.getByText('seat').innerText());
    console.log(await seatsBeforeBooking);
    await myeventcard.locator("[data-testid='book-now-btn']").click();
    expect(await page.locator(".ticket-count").textContent()).toEqual("1");
    await page.locator("#customerName").fill("priyadharchini");
    await page.locator("#customer-email").fill(USER_EMAIL);
    await page.getByPlaceholder("+91 98765 43210").fill("+91 9876543210");
    await page.getByRole("button",{name:'Confirm Booking'}).click();
    await expect(page.locator(".booking-ref")).toBeVisible();
    const bookingRef = (await page.locator(".booking-ref").innerText());
    console.log(bookingRef);
    await page.getByRole("button",{name:"View My Bookings"}).click();

    await expect(page).toHaveURL(BASE_URL+"/bookings");
    const bookingcards = await page.locator("#booking-card");
    await expect(bookingcards.nth(1)).toBeVisible();
    const mycard= await bookingcards.filter({hasText:bookingRef});
    await expect(mycard).toBeVisible();
    await expect(mycard).toContainText(eventTitle);

    await page.goto(BASE_URL+"/events");
    const alleventcardsfinal = await page.getByTestId('event-card');
    await expect(alleventcardsfinal.first()).toBeVisible();
    const myeventcardfinal = await alleventcardsfinal.filter({hasText:eventTitle});
    await expect(myeventcardfinal).toBeVisible();
    const seatsAfterBooking =  parseInt(await myeventcardfinal.getByText('seat').innerText());
    console.log(await seatsAfterBooking);
    await expect(seatsAfterBooking).toEqual(seatsBeforeBooking-1);

    await page.locator("#nav-bookings").click();
    await expect(page).toHaveURL(BASE_URL+"/bookings");
    const bookingcards2 = await page.locator("#booking-card");
    await expect(bookingcards2.nth(1)).toBeVisible();
    const mycard2= await bookingcards2.filter({hasText:bookingRef});
    await mycard2.getByRole("button",{name:"View Details"}).click();
    await expect(page.getByText(bookingRef)).toBeVisible();
    await page.getByRole("button",{name:"Check eligibility for refund?"}).click();
    await expect(page.locator("#refund-result")).toContainText("Eligible for refund.");

})