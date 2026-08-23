const {test,expect} = require('@playwright/test');
const BASE_URL = "https://eventhub.rahulshettyacademy.com";
const API_URL = BASE_URL + "/api";
const yahoocredential = {email : 'priya773@yahoo.com', password : 'Priya73@'};
const gmailcredential = {email : 'priya773@gmail.com', password : 'Priya73@'};

async function login(page, user){
        await page.goto(BASE_URL+"/login");
        await page.getByPlaceholder("you@email.com").fill(user.email);
        await page.getByLabel("password").fill(user.password);
        await page.getByRole("button",{name:'Sign In'}).click();
        await expect(page.getByRole("link",{name:'Browse Events →'})).toBeVisible();
};

test('Login as Yahoo user via API', async({page,request})=>{
    const loginresponse = await request.post(API_URL+'/auth/login',
        {
            data : {email : 'priya773@yahoo.com', password : 'Priya73@'},
    });

    await expect(loginresponse.ok()).toBeTruthy();
    const jsonloginresponse = await loginresponse.json();
    const token = jsonloginresponse.token();

    const eventresponse = await request.get(API_URL+'/events',
        {
            headers: { Authorization: 'Bearer' + token },
    })

    await expect(eventresponse.ok()).toBeTruthy();
    const jsoneventresponse = await eventresponse.json();
    const eventid = jsoneventresponse.data[0].id;

    const bookingresponse = await request.post(API_URL+'/bookings',
        {
            headers: { Authorization: 'Bearer' + token },
            data : {
                    eventId,
                    "customerName": 'yahoo user',
                    "customerEmail": 'priya773@yahoo.com',
                    "customerPhone": "+91-9876543210",
                    "quantity": 1,
                    }
    })

    await expect(bookingresponse.ok()).toBeTruthy();
    const jsonbookingresponse = await bookingresponse.json();
    const yahooBookingId = jsonbookingresponse.data.id;

    login(page, gmailcredential);
    await page.goto(BASE_URL+'/bookings/'+{yahooBookingId}, { waitUntil: 'networkidle' });
    await expect(page.getByText('Access Denied')).toBeVisible();
    await expect(page.getByText('You are not authorized to view this booking')).toBeVisible();


})


