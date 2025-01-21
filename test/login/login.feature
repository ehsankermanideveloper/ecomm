Feature: User Authentication tests

  Background:
    Given User navigates to the application
    And User click on the login link

  Scenario: Login should be success
    And User enter the username as "989915783567"
    And User enter the password as "1qaz!QAZ"
    When User click on the login button
    Then Login should be success

  Scenario: Login should not be success
    Given User enter the username as "989999999999"
    Given User click on Sign in with password
    Given User enter the password as "Passkoushik"
    When User click on the login button
    But Login should fail
