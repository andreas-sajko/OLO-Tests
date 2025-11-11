@login
Feature: User Login

  Scenario: Successful login with valid credentials
    Given the user is on the login page
    When the user closes popups
    When the user enters a valid email and password
    When the user clicks the login button
    Then the user is redirected to the homepage
