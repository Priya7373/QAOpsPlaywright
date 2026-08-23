import { LoginPage } from './LoginPage';
import { DashboardPage } from './DashboardPage';
import { CartPage } from './CartPage';
import { CheckoutPage } from './CheckoutPage';
import { OrderViewPage } from './OrderViewPage';
import { OrderHistoryPage } from './OrderHistoryPage';
export class PoManager {
    loginpage;
    dashboardPage;
    cartPage;
    checkoutPage;
    orderViewPage;
    orderHistoryPage;
    constructor(page) {
        this.loginpage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.cartPage = new CartPage(page);
        this.checkoutPage = new CheckoutPage(page);
        this.orderViewPage = new OrderViewPage(page);
        this.orderHistoryPage = new OrderHistoryPage(page);
    }
    getLoginpage() {
        return this.loginpage;
    }
    getDashboardpage() {
        return this.dashboardPage;
    }
    getCartpage() {
        return this.cartPage;
    }
    getCheckoutpage() {
        return this.checkoutPage;
    }
    getOrderviewPage() {
        return this.orderViewPage;
    }
    getOrderhistoryPage() {
        return this.orderHistoryPage;
    }
}
