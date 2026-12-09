# Problem: Z0-P15 | Area: Einzelfallansicht (Case Detail) | Severity: 2 | Source: PROBLEMS.md
# Written by: NF on 2026-11-18 | drafted_by: ai-assisted | Supersedes: — | Related earlier scenarios: —
# Thema: Abbildungen
Feature: Z0-P15 Vollständiger Titel der Abbildung „Veränderung zum Ausgangswert“

  Background:
    Given I am logged in as "klinikleitung"
    And I open the "Einzelfallansicht" of any case with at least "2" visus measurements

  Scenario: Vollständiger Titel ohne Kohortenvergleich
    Then the second chart is titled "Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)"

  # Amended by NF on 2026-12-09 (drafted_by: ai-assisted) after acceptance round 2, finding Z0-R2-F1, PLAN Q61 a,
  # Q62 a, Q63: the checkbox "Kohorten-Referenz anzeigen" is removed; the comparison is chosen and shown via "Kohorten vergleichen".
  Scenario: Vollständiger Titel mit Kohortenvergleich
    When I click "Kohorten vergleichen" and tick "Alle Patienten"
    Then the second chart is titled "Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)"

  Scenario: Englische Oberfläche
    Given the UI language is "English"
    Then the second chart is titled "Change in visual acuity and CRT from baseline (first measurement of each)"

  # Amended by NF on 2026-12-09 (drafted_by: ai-assisted) after acceptance round 2, finding Z0-R2-F1, PLAN Q61 a,
  # Q62 a, Q63: the checkbox "Kohorten-Referenz anzeigen" is removed; the comparison is chosen and shown via "Kohorten vergleichen".
  @visual
  Scenario: Legende und Achsenbeschriftung bleiben unverändert
    When I click "Kohorten vergleichen" and tick "Alle Patienten"
    Then legend entries and axis labels of the second chart are the same as before the change
