Feature: The lobby starts players in the basement and opens the lift once it is all green
  The landing page reads each game's saved progress from the browser.
  Ground Control stays locked until all ten basement lights are green.

  Scenario: A new visitor starts in the basement
    Given a new visitor
    When I open the landing page
    Then the main button reads "PRESS START"
    And the main button opens "basement-bootcamp.html"
    And the lift sign reads "LIFT LOCKED · 10 LEFT"
    And the Ground Control button reads "LOCKED"

  Scenario: Part way through the basement
    Given the basement has 5 of its stations green
    When I open the landing page
    Then the main button reads "CONTINUE"
    And the lift sign reads "LIFT LOCKED · 5 LEFT"
    And 5 basement lessons are green

  Scenario: A finished basement opens the lift, even with a station scored 0
    Given every basement station is green, one of them scored 0
    When I open the landing page
    Then the main button reads "TAKE THE LIFT"
    And the main button opens "ground-control.html"
    And the lift sign reads "LIFT OPEN"
    And the Ground Control button reads "TAKE THE LIFT"

  Scenario: Everything green
    Given every station on both floors is green
    When I open the landing page
    Then the main button reads "PLAY AGAIN"
    And 10 basement lessons are green

  Scenario: Ground Control sends a player back while it is locked
    Given the basement has 3 of its stations green
    When Ground Control sends me back to the landing page
    Then the locked notice is shown
    And the Ground Control button reads "LOCKED"

  Scenario: Broken saved progress reads as not started
    Given the saved basement progress is broken
    When I open the landing page
    Then the main button reads "PRESS START"
    And the lift sign reads "LIFT LOCKED · 10 LEFT"
