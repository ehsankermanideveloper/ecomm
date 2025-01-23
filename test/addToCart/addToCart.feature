Feature: Add product to cart and verify cart item

  Background:
    Given User navigates to the product page

  Scenario: User adds a product to the cart and verifies the cart has 1 item
    When User click on add to cart
    Then User navigate to cart and cart should have 1 item





