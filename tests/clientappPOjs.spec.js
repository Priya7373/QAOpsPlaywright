import { test } from "@playwright/test";
import { PoManager } from '../pageobjectmodel_ts/PoManager';
import dataset from './utils_ts/clientappPO.json';
import { customTest } from './utils_ts/testbas';
for (const data of dataset) {
    test(`webClient App login ${data.productName}`, async ({ page }) => {
        const poManager = new PoManager(page);
        const loginpage = poManager.getLoginpage();
        await loginpage.gotologin();
        await loginpage.validlogin(data.username, data.password);
        const dashboardPage = poManager.getDashboardpage();
        await dashboardPage.searchtextAddcart(data.productName);
        await dashboardPage.addtocart();
        const cartPage = poManager.getCartpage();
        await cartPage.checkout(data.productName);
        const checkoutPage = poManager.getCheckoutpage();
        await checkoutPage.checkout(data.username);
        const orderViewPage = poManager.getOrderviewPage();
        const orderId = await orderViewPage.Vieworder();
        const orderHistoryPage = poManager.getOrderhistoryPage();
        await orderHistoryPage.historyoforder(orderId);
        await orderHistoryPage.ordersummary(orderId);
    });
}
customTest.only("customfixturetest", async ({ page, testdatafixture }) => {
    const poManager = new PoManager(page);
    const loginpage = poManager.getLoginpage();
    await loginpage.gotologin();
    await loginpage.validlogin(testdatafixture.username, testdatafixture.password);
    const dashboardPage = poManager.getDashboardpage();
    await dashboardPage.searchtextAddcart(testdatafixture.productName);
    await dashboardPage.addtocart();
});
