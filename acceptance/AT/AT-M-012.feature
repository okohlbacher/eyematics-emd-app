# Defect: AT-M-012 | Area: Fallansicht | Source: Z0-R1-D8 | Cause: pre-existing
# Written by: NF on 2026-12-10 | drafted_by: ai-assisted
# Requirement: AT-FALL-004-01 | Decision: "Visus Ø" / "CRT Ø" = mean of this patient's measurements, explained in the UI
Feature: AT-M-012 Referenzwerte der Fallansicht sind die Werte der Patient*in

  Background:
    Given I am logged in

  Scenario: Visus Ø und CRT Ø sind patientenbezogen
    When I open the case of "EM-UKA-0001" and then the case of "EM-UKA-0011"
    Then the values of "Visus Ø" differ between the two cases
    And "Visus Ø" of "EM-UKA-0011" equals the mean of its visual acuity measurements, shown as "0,46"
    And "CRT Ø" of each case equals the mean of its CRT measurements

  Scenario: Definition und deutsches Zahlenformat
    When I open the case of "EM-UKA-0011"
    Then the definition of "Visus Ø" is stated next to it or in its tooltip
    And "Visus Ø" uses a decimal comma, not a decimal point
