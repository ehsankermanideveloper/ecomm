Feature: Order Register

  Scenario: User registers an order successfully
    Given I open the product page
    When I add the product to the cart
    And I view the cart
    And I continue to checkout
    And I log in with "989153344782" and password "1qaz!QAZ"
    And I add an address with "test", "09153344782", and "test address"
    And I select payment and confirm the order
    Then I should see a "Successful" message
