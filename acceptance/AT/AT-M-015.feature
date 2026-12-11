# Defect: AT-M-015 | Area: Analyse / Aggregiert | Source: Z0 release pre-check round 16 (PLAN.md "Observed, not changed"; class D, also in 1.20.3) | Cause: pre-existing
# Written by: NF on 2026-12-11 | drafted_by: ai-assisted
# Requirement: UIR-AGG-012, UIR-AGG-016, UIR-AGG-020 (amended with this defect: pie → horizontal bar chart)
Feature: AT-M-015 Diagnoseverteilung als horizontales Balkendiagramm

  Background:
    Given the stored locale "emd-locale" is cleared
    And I am logged in as "admin"
    And the interface is German
    And I open "Analyse" → "Aggregiert" with "Alle Patienten"

  Scenario: Einzelansicht zeigt Balken statt Kreis
    Then the card "Diagnoseverteilung" shows one horizontal bar per diagnosis and no pie chart
    And the bar labels include "Diabetische Retinopathie" in full
    And the hint under "Diagnoseverteilung" does not contain "Kuchenstücke"

  Scenario: Tooltip mit vollem Namen und Fallzahl
    When I hover the longest bar in "Diagnoseverteilung"
    Then the tooltip shows "Altersbedingte Makuladegeneration (267718000)"
    And the tooltip shows "Fälle: N" where N is the length of that bar on the axis

  Scenario: Vergleichsansicht zeigt Balken statt Kreisen
    Given the saved cohorts "AMD-Test" and "DR" exist
    When I open "Kohorten vergleichen" and select "AMD-Test" and "DR"
    Then the card "Diagnoseverteilung nach Kohorte" shows horizontal bars, one per diagnosis and cohort in the colour of the cohort legend, and no pie chart
    And the bar labels include "Diabetische Retinopathie" in full
    When I hover the bars of "Diabetische Retinopathie"
    Then the tooltip shows "Diabetische Retinopathie (312898008)"
    And the tooltip shows "AMD-Test" and "DR", each with "Fälle: N"

  Scenario: Sprache folgt der Oberfläche
    When I click "English"
    Then the card is titled "Diagnosis Distribution"
    And the bar labels include "Diabetic Retinopathy"
    And the bar labels do not include "Diabetische Retinopathie"
    When I hover the longest bar in "Diagnosis Distribution"
    Then the tooltip shows "Age-related macular degeneration (267718000)" and "Cases: N"

  @visual
  Scenario: Diagnosenamen sind vollständig lesbar
    Given the browser window is 1280 × 800 px
    When I look at "Diagnoseverteilung" and, with "AMD-Test" and "DR" compared, at "Diagnoseverteilung nach Kohorte"
    Then every diagnosis label is completely visible, not cut off at the card edge and not overlapping another label or bar
