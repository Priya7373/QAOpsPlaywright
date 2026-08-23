const {test,expect} = require('@playwright/test');
const POmanager = require('../POMpractice/POmanager');
const dataset = require('./utils/booking4PO.json');

for(const data of dataset){
test(`green cart ${data.productName}`, async({page})=>{

    const pomanager = new POmanager(page);

    const dashboardpage = pomanager.gotodashpage();
    await dashboardpage.gotodashboard();
    await dashboardpage.addproducts(data.productName);
    await dashboardpage.addtocart();

    const cartpage = pomanager.gotocartpage();
    await cartpage.carttocheckout();

    const checkoutpage = pomanager.gotocheckoutpage();
    await checkoutpage.checkoutproducts();

});
}


