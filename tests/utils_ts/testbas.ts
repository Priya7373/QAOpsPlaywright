import {test as baseTest} from '@playwright/test';

interface Testdatafixture{
    username: string,
    productName: string,
    password: string
};


export const customTest = baseTest.extend<{testdatafixture:Testdatafixture}>({
    testdatafixture : {
    username: "priya773@gmail.com",
    productName: "iphone 13 pro",
    password: "Priya73@"
  }
});
