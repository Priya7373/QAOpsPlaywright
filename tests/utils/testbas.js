const base = require('@playwright/test');

exports.customtest = base.test.extend({
    testdatafixture : {
    username: "priya773@gmail.com",
    productName: "iphone 13 pro",
    password: "Priya73@"
  }
})