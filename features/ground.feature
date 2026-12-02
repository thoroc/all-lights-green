Feature: Ground Control, built from TypeScript, plays as the original did
  The ported game keeps the original's save, colleagues, stations, stairs, lift and certificate.
  Its completion record stays in the player's browser.

  Scenario: A new player starts with the intro
    Given a new player in Ground Control
    When I press "PRESS START"
    Then the window reads "INTRO.EXE"

  Scenario: Talking to a colleague unlocks their jobs
    Given a player on the ground floor who has met nobody
    When I talk to Odile
    Then the window reads "ODILE.TXT"
    And Odile has been met

  Scenario: A station is won with the right picks
    Given a player at the contract station on the ground floor
    When I pick every wanted item and press the go button
    Then the window shows "STATION CLEAR"
    And the contract station's light is green

  Scenario: Three mistakes lose the trust
    Given a player at the contract station on the ground floor
    When I press the go button 3 times with nothing picked
    Then the window shows "TRUST LOST"

  Scenario: The stairs lead back down to the basement
    Given a player on the ground floor who has met nobody
    When I use the stairs
    Then the window reads "STAIRS.TXT"

  Scenario: Every light green lets the lift give the certificate, recorded in this browser
    Given a player on the ground floor with every light green
    When I go through the way out
    Then the window reads "LIFT.TXT"
    When I press "G: COLLECT YOUR CERTIFICATE"
    Then the window reads "CERTIFICATE.PRN"
    And the completion is recorded in this browser
