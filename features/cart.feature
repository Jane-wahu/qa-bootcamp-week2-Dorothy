  
Feature: Shopping cart

  Scenario: Add Pliers to the cart
    Given I am on the Toolshop homepage
    When I select the Pliers product
    And I add the product to the cart
    Then the cart should contain Pliers