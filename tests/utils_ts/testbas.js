import { test as baseTest } from '@playwright/test';
;
export const customTest = baseTest.extend({
    testdatafixture: {
        username: "priya773@gmail.com",
        productName: "iphone 13 pro",
        password: "Priya73@"
    }
});
