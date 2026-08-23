const { Before, After, BeforeStep, AfterStep, Status } = require('@cucumber/cucumber');
const POmanager = require('../../POMpractice/POmanager');
const {chromium} = require('playwright');

Before(async function (){
    const browser = await chromium.launch({
        headless : false
    });
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.pomanager = new POmanager(this.page);
    console.log("I will run before each scenario");
});

After(function(){
    console.log("I will excute after each scenarios");
});

BeforeStep(function(){
    console.log("I will execute before each step");
});

AfterStep(function({result}){
    if(result.status === Status.FAILED){
        this.page.screenshot({path:'failss.png'});
    }
    console.log("I will execute after each step");
});

