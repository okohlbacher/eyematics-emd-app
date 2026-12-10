# Defect: AT-M-011 | Area: Kohortenbildung | Source: Z0-R1-D11, Z0-R2-D15, Z0-R3-D19 | Cause: pre-existing
# Written by: NF on 2026-12-10 | drafted_by: ai-assisted
# Requirement: AT-KOH-002-03 | Decision: message text "Bitte eine Zahl eingeben."
Feature: AT-M-011 Nicht-numerische Eingabe im Visus-Bereich wird abgewiesen

  Background:
    Given I am logged in
    And I open "Kohortenbildung"
    And I note the displayed number of "Fälle"

  Scenario: Text im Visus-Feld zeigt eine Validierungsmeldung
    When I enter "abc" in the "Visus" field "Min"
    Then the message "Bitte eine Zahl eingeben." is shown at the "Visus" field
    And the "Visus" field "Min" is marked invalid
    And the displayed number of "Fälle" equals the noted number

  Scenario: Min größer als Max bleibt abgewiesen
    When I enter "80" in the "Alter" field "Min" and "70" in the "Alter" field "Max"
    Then the message "Untergrenze darf die Obergrenze nicht überschreiten" is shown
    And the displayed number of "Fälle" equals the noted number
