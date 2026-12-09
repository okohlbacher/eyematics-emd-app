# Problem: Z0-P26 | Area: Kohortenanalyse | Severity: 4 | Source: PROBLEMS.md
# Written by: NF on 2026-11-18 | drafted_by: ai-assisted | Supersedes: — | Related earlier scenarios: —
# Thema: Kohortenauswahl · Duplikat lt. PL12 (Team): Z0-P23; Z0-P05 · eigener Aspekt: Grundgesamtheit als Standardvergleich im Tab Aggregiert
Feature: Z0-P26 Grundgesamtheit als Standardvergleich in den aggregierten Daten

  Background:
    Given I am logged in as "klinikleitung"
    And a saved cohort "Testkohorte" exists
    And I open the cohort analysis for "Testkohorte"
    And the tab "Aggregiert" is open

  Scenario: Grundgesamtheit als erste Vergleichsoption
    When I click "Kohorten vergleichen"
    Then the drawer lists "Alle Patienten" as its first comparison option
    And the option "Alle Patienten" is selected

  Scenario: Vergleich mit der Grundgesamtheit
    When I click "Kohorten vergleichen"
    And I close the drawer
    Then the legend lists "Testkohorte" and "Alle Patienten" with their patient counts
    And the diagnosis chart shows "2" cohorts

  Scenario: Grundgesamtheit im Vergleich nutzt die Fälle aller berechtigten Standorte
    When I compare "Testkohorte" with "Alle Patienten"
    Then the patient count of "Alle Patienten" equals the patient count shown for "Alle Patienten" in the "Einzelfallansicht" selector "Vergleichskohorte wählen"

  # Added by NF on 2026-11-23 (drafted_by: ai-assisted) from the second /useavibe-release 0 browser pass on emd-smoke
  # built from 4b7b17e: the active cohort was hidden under "Alle Patienten" in the age-versus-visus chart (Q44 a:
  # series drawn in descending patient count, so subsets lie on top).
  @visual
  Scenario: Basis-Kohorte bleibt im Vergleich mit der Grundgesamtheit sichtbar
    When I compare "Testkohorte" with "Alle Patienten"
    Then in the age-versus-visus chart the points of "Testkohorte" are drawn on top of the points of "Alle Patienten"
    And the points of "Testkohorte" are visible in the colour of "Testkohorte" in the legend

  # Added by NF on 2026-12-09 (drafted_by: ai-assisted) from the fifth /useavibe-release 0 browser pass on emd-verify
  # built from adc8178 (PLAN Q59 a): after switching the comparison to "Alle Patienten" the active cohort lay under it.
  # Amended by NF on 2026-12-09 (PLAN Q60 b): order of the two checkbox changes stated; the other order rebuilds the chart.
  Scenario: Basis-Kohorte bleibt nach Wechsel der Vergleichskohorte sichtbar
    Given a saved cohort "Vergleichskohorte" exists
    When I compare "Testkohorte" with "Vergleichskohorte"
    And I tick "Alle Patienten" in the comparison panel
    And I untick "Vergleichskohorte" in the comparison panel
    Then in the chart "Alter vs. Visus nach Kohorte" the series "Testkohorte" is drawn on top of the series "Alle Patienten"

  # Added by NF on 2026-12-09 (drafted_by: ai-assisted) after acceptance round 2, finding Z0-R2-F5, PLAN Q64 a,
  # Q65 a, Q66: every cohort a point belongs to stays visible (larger cohorts drawn with larger symbols).
  Scenario: Punkte mehrerer Kohorten bleiben im Vergleich sichtbar
    When I compare "Testkohorte" with "Alle Patienten"
    Then in the chart "Alter vs. Visus nach Kohorte" each point of "Testkohorte" lies inside a larger point of "Alle Patienten" at the same position
    And the visible ring of that larger point has the colour of "Alle Patienten" in the legend
