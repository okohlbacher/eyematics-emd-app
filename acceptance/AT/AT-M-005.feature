# Defect: AT-M-005 | Area: Sprache | Source: Z0-R1-D6, Z0-R2-D12, Z0-R3-D10 | Cause: pre-existing
# Written by: NF on 2026-12-10 | drafted_by: ai-assisted
# Requirement: UIR-THEME-010 | Decision: English term for "Visus" = "Visual acuity"
Feature: AT-M-005 Englische Oberfläche ohne deutsche Restbegriffe

  Background:
    Given the stored locale "emd-locale" is cleared
    And I am logged in
    And the interface is German

  Scenario: Visus heißt in der englischen Oberfläche Visual acuity
    When I click "English"
    And I visit "Cohort", "Trajectories", a case view and "Settings" without reloading
    Then no label, heading, axis title or chart title contains "Visus"
    And the visual acuity labels read "Visual acuity"

  Scenario: Weitermachen-Einträge sind übersetzt
    Given the "Weitermachen" list contains entries from "Analyse" and "Datenqualität"
    When I click "English"
    Then no entry of the continue list shows the sub-label "Analyse" or "Datenqualität"
