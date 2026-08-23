import { dashboardPage } from '../POMpracticets/dashboardPage';
import { cartPage } from '../POMpracticets/cartPage';
import { checkoutPage } from '../POMpracticets/checkoutPage';
export class POmanagerts {
    DashboardPage;
    CartPage;
    CheckoutPage;
    constructor(page) {
        this.DashboardPage = new dashboardPage(page);
        this.CartPage = new cartPage(page);
        this.CheckoutPage = new checkoutPage(page);
    }
    gotodashpage() {
        return this.DashboardPage;
    }
    gotocartpage() {
        return this.CartPage;
    }
    gotocheckoutpage() {
        return this.CheckoutPage;
    }
}
