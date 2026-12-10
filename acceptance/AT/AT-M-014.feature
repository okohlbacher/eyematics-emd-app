# Defect: AT-M-014 | Area: Sprache | Source: Z0-R1-D6, Z0-R2-D12, Z0-R3-D10 | Cause: pre-existing
# Written by: NF on 2026-12-10 | drafted_by: ai-assisted
# Requirement: UIR-THEME-010 ("visit all pages") | Follow-up of AT-M-005 (views outside its scope)
Feature: AT-M-014 Englische Oberfläche ohne "Visus" in Datenqualität, Dokumentationsqualität und Startseite

  Background:
    Given the stored locale "emd-locale" is cleared
    And I am logged in as "admin"
    And the interface is German

  Scenario: Datenqualität und Dokumentationsqualität ohne Visus
    When I click "English"
    And I visit "Data quality" with a case that has a missing parameter, and "Documentation quality" including its plausibility ranges table, without reloading
    Then no label, heading, table header or message contains "Visus"

  Scenario: Weitermachen-Hauptlabel ist übersetzt
    Given the "Weitermachen" list contains an "Analyse" entry without a saved search
    When I click "English"
    Then no entry of the continue list shows the label "Analyse"
