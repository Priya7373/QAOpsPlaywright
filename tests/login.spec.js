const {test, expect} = require('@playwright/test');
const { request } = require('node:http');

test.only('login test', async ({ page }) => {

  //change code in main... changes for pull request
  const username = page.locator("#username");
  const password = page.locator("[type = 'password']");
  const signin = page.locator("input.btn");
  const cardtitles = page.locator(".card-title a");
  const downloadlink = page.locator("[href*='documents-request']");
  //page.route('**/*.{jpg,png,jpeg}',route=>route.abort());
  page.on('request',request=>console.log(request.url()));
  page.on('response',response=>console.log(response.url(),response.status()));
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  await username.fill("riya73@gmail.com");
  await password.fill("riyariya");
  await signin.click();
  console.log(await page.locator("[style*='block']").textContent());
  await expect(page.locator("[style*='block']")).toContainText("Incorrect");
  await username.fill("");
  await username.fill("rahulshettyacademy");
  await password.fill("");
  await password.fill("Learning@830$3mK2");
  const dropdown =  page.locator("select.form-control");
  await dropdown.selectOption('Consultant');
  await page.locator(".checkmark").last().click();
  await page.locator("#okayBtn").click();
  console.log(await page.locator(".checkmark").last().isChecked());
  await expect(page.locator(".checkmark").last()).toBeChecked();
  await page.locator("#terms").click();
  console.log(await page.locator("#terms").isChecked());
  await expect(page.locator("#terms")).toBeChecked();
  await page.locator("#terms").uncheck();
  expect(await page.locator("#terms").isChecked()).toBeFalsy();
  await expect(downloadlink).toHaveAttribute("class", "blinkingText");
  await signin.click();
  console.log(await cardtitles.nth(0).textContent());
  const alltitles = await cardtitles.allTextContents();
  console.log(alltitles);
  //await page.pause();
 
});   

test('newpage', async({browser})=>{

  const context = await browser.newContext();
  const page = await context.newPage();
  const username = page.locator("#username");
  const downloadlink = page.locator("[href*='documents-request']");
  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
  const [page2]= await Promise.all([context.waitForEvent('page'),
                        downloadlink.click()]);
  const text = await page2.locator(".red").textContent()
  console.log(text);
  const splittext = text.split("@");
  const email = splittext[1].split(" ")[0];
  console.log(email);
  await username.fill(email);
  console.log(await username.inputValue());
  await page.pause();
  
})