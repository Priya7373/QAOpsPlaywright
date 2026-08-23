const LoginPage = require('./LoginPage');
const DashboardPage = require('./DashboardPage');
const CartPage = require('./CartPage');
const CheckoutPage = require('./CheckoutPage');
const OrderViewPage = require('./OrderViewPage');
const OrderHistoryPage = require('./OrderHistoryPage');

module.exports = class POManager{

    constructor(page){
        this.loginpage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.cartPage = new CartPage(page);
        this.checkoutPage = new CheckoutPage(page);
        this.orderViewPage = new OrderViewPage(page);
        this.orderHistoryPage = new OrderHistoryPage(page);
    }

    getLoginpage(){
        return this.loginpage;
    }

    getDashboardpage(){
        return this.dashboardPage;
    }

    getCartpage(){
        return this.cartPage;
    }

    getCheckoutpage(){
        return this.checkoutPage;
    }

    getOrderviewPage(){
        return this.orderViewPage;
    }

    getOrderhistoryPage(){
        return this.orderHistoryPage;
    }
}