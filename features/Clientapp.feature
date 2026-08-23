Feature: ClientApp validations
  @Validation
  Scenario: Placing order
    Given A login Ecommerce application with "priya777@gmail.com" and "Priya@77"
    When Add "ZARA COAT 3" to Cart
    Then Verify "ZARA COAT 3" is displayed in the Cart
    When Enter valid details and place the order by verifying "priya777@gmail.com"
    Then verify order is present in the orderHistory page
  @Error
  Scenario: Login scenario
    Given A login Ecommerce2 application with "<username>" and "<password>"
    Then verify error message is displayed

    Examples:
        | username            | password  |
        | priya777@gmail.com  | Priya@77  |
        | priya7@gmail.com    | Priya@73  |

  @Regression
  Scenario: Placing veggies order
    Given Select veggies with "<productName>" and add to cart
    When Proceed to checkout
    Then Place the order by selecting country

      Examples:
          | productName |
          | Tomato      |
          | Grapes      |
          | Mushroom    |
