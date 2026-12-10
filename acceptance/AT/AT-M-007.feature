# Defect: AT-M-007 | Area: Datenqualität | Source: Z0-R2-D17, Z0-R3-D12 | Cause: pre-existing
# Written by: NF on 2026-12-10 | drafted_by: ai-assisted
# Requirement: UIR-QUAL-025
Feature: AT-M-007 Bestätigen beurteilt genau eine Zeile

  Background:
    Given I am logged in as "admin"
    And I open "Datenqualität"
    And I select the case "EM-UKC-0004"
    And it shows "Fortschritt: 0 / 24 beurteilt"

  Scenario: Nur die geklickte Zeile wird bestätigt
    When I click "Bestätigen" in the row "Visual acuity" "2024-03-20" with the value "0.28"
    Then that row shows "bestätigt"
    And the other row "Visual acuity" "2024-03-20" still shows "Offen"
    And the case shows "Fortschritt: 1 / 24 beurteilt"
