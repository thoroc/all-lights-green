Feature: Basement Bootcamp, built from TypeScript, plays as the original did
  The ported game keeps the original's save, colleagues, stations and certificate.
  Its completion record stays in the player's browser.

  Scenario: A new player starts with the intro
    Given a new player in Basement Bootcamp
    When I press "PRESS START"
    Then the window reads "INTRO.EXE"

  Scenario: Talking to a colleague unlocks their jobs
    Given a player in the basement who has met nobody
    When I talk to Agnes
    Then the window reads "AGNES.TXT"
    And Agnes has been met

  Scenario: A damaged save keeps its green lights
    Given a player whose save is damaged but has the prompt station green
    Then the prompt station's light is green
    And the window reads "JOBS.TXT"

  Scenario: A station is won with the right picks
    Given a player at the prompt station
    When I pick every wanted item and press the go button
    Then the window shows "STATION CLEAR"
    And the prompt station's light is green

  Scenario: Three mistakes use up the coffee
    Given a player at the prompt station
    When I press the go button 3 times with nothing picked
    Then the window shows "OUT OF COFFEE"

  Scenario: Someone from upstairs interrupts after the second station
    Given a player who has just won their second station
    When I press "BACK TO THE BASEMENT"
    Then the window reads "INCOMING.TXT"

  Scenario: Every light green opens the certificate and records the completion in this browser
    Given a player with every light green
    When I go through the way out
    Then the window reads "CERTIFICATE.PRN"
    And the completion is recorded in this browser

  Scenario: With a completions address set, the completion is also sent there
    Given a player with every light green, with completions sent to "https://records.test/in"
    When I go through the way out
    Then the completion is sent to "https://records.test/in"
