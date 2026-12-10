# Defect: AT-M-001 | Area: Kohortenbildung | Source: Z0-R2-D7, Z0-R3-D5 | Cause: pre-existing
# Written by: NF on 2026-12-10 | drafted_by: ai-assisted
# Requirement: UIR-COH-014 | Origin: Z0-R1-F6 (class D from round 2)
Feature: AT-M-001 Kohortenfilter bleiben nach Reload und Zurück-Navigation unverändert

  Background:
    Given I am logged in
    And I open "Kohortenbildung"
    And I tick "AMD"
    And I enter "60" in the "Alter" field "Min" and "70" in the "Alter" field "Max"
    And I enter "0,5" in the "Visus" field "Min"
    And I note the displayed number of "Fälle"

  Scenario: Reload behält Filterwerte und Fallzahl
    When I reload the page
    Then "AMD" is ticked
    And the "Alter" fields contain "60" and "70"
    And the "Visus" field "Min" contains "0,5"
    And the "Visus" field "Max" is empty
    And the message "Visus muss im Bereich 0–1 liegen" is not shown
    And the displayed number of "Fälle" equals the noted number

  Scenario: Analyse und Zurück behalten Filterwerte und Fallzahl
    When I click "Kohorte analysieren"
    And I go back with the browser's Back button
    Then "AMD" is ticked
    And the "Alter" fields contain "60" and "70"
    And the "Visus" field "Min" contains "0,5"
    And the "Visus" field "Max" is empty
    And the message "Visus muss im Bereich 0–1 liegen" is not shown
    And the displayed number of "Fälle" equals the noted number
