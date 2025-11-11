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