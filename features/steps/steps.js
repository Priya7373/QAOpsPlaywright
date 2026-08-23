const { When, Then, Given } = require('@cucumber/cucumber');
const {expect} = require('@playwright/test');

//const {playwright} = require('@playwright/test');

Given('A login Ecommerce application with {string} and {string}', {timeout:100*1000}, async function (username, password) {
  //const browser = await playwright.chromium.launch();
  const loginpage = this.poManager.getLoginpage();
  await loginpage.gotologin();
  await loginpage.validlogin(username,password);
});

When('Add {string} to Cart', async function (productName) {
  const dashboardPage = this.poManager.getDashboardpage();
  await dashboardPage.searchtextAddcart(productName);
  await dashboardPage.addtocart();
});

Then('Verify {string} is displayed in the Cart', async function (productName) {
  const cartPage = this.poManager.getCartpage();
  await cartPage.checkout(productName);
});

When('Enter valid details and place the order by verifying {string}', async function (username) {
  const checkoutPage = this.poManager.getCheckoutpage();
  await checkoutPage.checkout(username);
  const orderViewPage = this.poManager.getOrderviewPage();
  this.orderId = await orderViewPage.Vieworder();
});

Then('verify order is present in the orderHistory page', async function () {
  const orderHistoryPage = this.poManager.getOrderhistoryPage();
  await orderHistoryPage.historyoforder(this.orderId);
  await orderHistoryPage.ordersummary(this.orderId);
});

Given('A login Ecommerce2 application with {string} and {string}', {timeout:100*1000}, async function (username, password) {
  const username1 = this.page.locator("#username");
  const password1 = this.page.locator("[type = 'password']");
  const signin = this.page.locator("input.btn");
  await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await username1.fill(username);
  await password1.fill(password);
  await signin.click();
});

Then('verify error message is displayed', async function () {
  console.log(await this.page.locator("[style*='block']").textContent());
  await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");
});
  
Given('Select veggies with {string} and add to cart', {timeout:100*1000}, async function (productName) {
  const dashboardpage = this.pomanager.gotodashpage();
  await dashboardpage.gotodashboard();
  await dashboardpage.addproducts(productName);
  await dashboardpage.addtocart();
});

When('Proceed to checkout', async function () {
  const cartpage = this.pomanager.gotocartpage();
  await cartpage.carttocheckout();
});

Then('Place the order by selecting country', async function () {
  const checkoutpage = this.pomanager.gotocheckoutpage();
  await checkoutpage.checkoutproducts();
});