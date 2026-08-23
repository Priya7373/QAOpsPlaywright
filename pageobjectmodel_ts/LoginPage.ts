import { Locator, Page } from "@playwright/test";

export class LoginPage{
    username : Locator;
    password : Locator;
    signinbutton : Locator;
    page : Page;

    constructor(page : Page){
        this.username = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
        this.signinbutton = page.locator("[value='Login']");
        this.page = page;
    }
    async gotologin(){
        await this.page.goto("https://rahulshettyacademy.com/client");
    }
    async validlogin(username : string,password : string){
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signinbutton.click(); 
        await this.page.waitForLoadState('networkidle');
    }
}