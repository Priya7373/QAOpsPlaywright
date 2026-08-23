import {test,expect, Page} from '@playwright/test';
import {POmanagerts} from '../POMpracticets/POmanagerts';
import dataset from './utils_ts/tspractice.json';

for(const data of dataset){
test(`green cart ${data.productName}`, async({page})=>{

    const pomanager = new POmanagerts(page);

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


