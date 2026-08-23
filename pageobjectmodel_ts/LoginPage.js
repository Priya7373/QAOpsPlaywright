export class LoginPage {
    username;
    password;
    signinbutton;
    page;
    constructor(page) {
        this.username = page.locator("#userEmail");
        this.password = page.locator("#userPassword");
        this.signinbutton = page.locator("[value='Login']");
        this.page = page;
    }
    async gotologin() {
        await this.page.goto("https://rahulshettyacademy.com/client");
    }
    async validlogin(username, password) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.signinbutton.click();
        await this.page.waitForLoadState('networkidle');
    }
}
