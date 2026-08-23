// const { Before, After, BeforeStep, AfterStep, Status, BeforeAll, AfterAll } = require("@cucumber/cucumber");
// const POManager = require('../../pageobjectmodel/POManager');
// const { chromium } = require('playwright');

// Before(async function(){
//       const browser = await chromium.launch({
//         headless: false
//       });
//       const context = await browser.newContext();
//       this.page = await context.newPage();
//       this.poManager = new POManager(this.page);
//       console.log("I will excute before each scnerios");
// });

// After(function(){
//     console.log("I will excute after each scnerios");
// });

// BeforeStep({tags:"@Error"},async function(){
//     console.log("I will execute before each step");
// });

// AfterStep("@Error",async function({result}){
//     if(result.status === Status.FAILED){
//         this.page.screenshot({path:'failscreenshot.png'});
//     }
// });

// BeforeAll(function(){
//     console.log("I will execute before any scenario begins");
// });

// AfterAll(function(){
//     console.log("I will execute after all scenario ends");
// });

