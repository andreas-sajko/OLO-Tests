@orderPickup
Feature: User Pickup Order Flow

  Scenario: Successful Pickup Order Flow
    Given the user is on the main page
    When the user closes popups
    When the user clicks order pickup button
    Then the user is redirected to the everyday page
    When the user enters city
    When the user picks a city
    When the user clicks order pickup
    When the user clicks item
    When the user clicks add to order
    When the user clicks proceed to cart
    When the user clicks checkout
    When the user fills in contact info
    When the user clicks payment
    When the user fills in payment info
    When the user clicks skip
    Then the user should see the order confirmation