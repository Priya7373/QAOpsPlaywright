const {expect} = require('@playwright/test');
const dashboardPage = require('./dashboardPage');
const cartPage = require('./cartPage');
const checkoutPage = require('./checkoutPage');

module.exports = class POmanager{

    constructor(page){
        this.DashboardPage = new dashboardPage(page);
        this.CartPage = new cartPage(page);
        this.CheckoutPage = new checkoutPage(page);
    }

    gotodashpage(){
        return this.DashboardPage;
    }

    gotocartpage(){
        return this.CartPage;
    }

    gotocheckoutpage(){
        return this.CheckoutPage;
    }
}