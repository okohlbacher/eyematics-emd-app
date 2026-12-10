# Defect: AT-M-014 | Area: Sprache | Source: Z0-R1-D6, Z0-R2-D12, Z0-R3-D10 | Cause: pre-existing
# Written by: NF on 2026-12-10 | drafted_by: ai-assisted
# Requirement: UIR-THEME-010 ("visit all pages") | Follow-up of AT-M-005 (views outside its scope)
# Amended 2026-12-10 (NF): the demo data has no case without visual acuity, so the label of the "missing parameter" row in Datenqualität is in scope but verified by a unit test (RTL) of QualityCaseDetail, not in the container.
Feature: AT-M-014 Englische Oberfläche ohne "Visus" in Datenqualität, Dokumentationsqualität und Startseite

  Background:
    Given the stored locale "emd-locale" is cleared
    And I am logged in as "admin"
    And the interface is German

  Scenario: Datenqualität und Dokumentationsqualität ohne Visus
    When I click "English"
    And I open "Data quality" and select a case, then open "Documentation quality" including its plausibility ranges table, without reloading
    Then no label, heading, table header or message contains "Visus"

  Scenario: Weitermachen-Hauptlabel ist übersetzt
    Given the "Weitermachen" list contains an "Analyse" entry without a saved search
    When I click "English"
    Then no entry of the continue list shows the label "Analyse"
