# Defect: AT-M-002 | Area: Kohortenbildung | Source: Z0-R1-D2, Z0-R2-D8, Z0-R3-D6 | Cause: pre-existing
# Written by: NF on 2026-12-10 | drafted_by: ai-assisted
# Requirement: UIR-COH-025
Feature: AT-M-002 Diagnose-Tooltip in der Kohortentabelle zeigt den vollständigen Begriff

  Background:
    Given I am logged in
    And I open "Kohortenbildung"
    And I click "Detailansicht"

  Scenario: Tooltip zeigt den Diagnosebegriff statt des Codes
    When I hover over the diagnosis text of the first row for one second
    Then a native tooltip shows the full diagnosis term of that row
    And the tooltip does not show the code "267718000"

  Scenario: Zeilenklick öffnet den Fall mit demselben Pseudonym
    When I click the first row
    Then the case view "/case/pat-uka-001" opens
    And it shows the pseudonym "EM-UKA-0001"
