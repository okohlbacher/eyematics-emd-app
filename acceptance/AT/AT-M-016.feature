# Defect: AT-M-016 | Area: Analyse / Kritische Werte | Source: test lead NF 2026-12-11 (critical-case definition of Z0-P09/Z0-P12 covers CRT only) | Cause: pre-existing
# Written by: NF on 2026-12-11 | drafted_by: ai-assisted
# Requirement: UIR-AGG-007, UIR-AGG-008, UIR-AGG-021, UIR-AGG-022, UIR-TRAJ-010, UIR-TRAJ-081, UIR-TRAJ-082 (amended with this defect) | Supersedes: label "(CRT > 400 µm)" and "highest CRT" of Z0-P09, CRT-only highlight of Z0-P12
# Demo data (public/data, thresholds 400 µm / 0.1 / 21 mmHg): 233 of 245 cases are critical, 65 of them only by IOD, e.g. "EM-UKA-0002" (one IOD 21.6 mmHg, no CRT > 400 µm, no Visus < 0.1).
Feature: AT-M-016 Kritische Fälle umfassen CRT, Visus und IOD

  Background:
    Given I am logged in as "admin"
    And the interface is German
    And "Klinische Schwellenwerte" shows "CRT kritischer Schwellenwert (µm)" 400, "Visus kritischer Schwellenwert" 0.1 and "IOD kritischer Schwellenwert (mmHg)" 21
    And I open "Analyse" → "Aggregiert" with "Alle Patienten"

  Scenario: Zähler nennt keine einzelne Metrik
    Then a red button "N Fälle mit kritischen Werten" is shown
    And the button text does not contain "CRT > 400 µm"

  Scenario: Fall nur über IOD kritisch
    When I click "Fälle mit kritischen Werten"
    Then a dialog "Fälle mit kritischen Werten" opens
    And it contains an entry "EM-UKA-0002" showing "1× IOD > 21 mmHg"
    And that entry shows neither "CRT > 400 µm" nor "Visus < 0.1"

  Scenario: Aufschlüsselung und Sortierung der Liste
    When I click "Fälle mit kritischen Werten"
    Then the dialog "Fälle mit kritischen Werten" has as many entries as the number N on the button
    And each entry shows its pseudonym and one or more of "<n>× CRT > 400 µm", "<n>× Visus < 0.1" and "<n>× IOD > 21 mmHg"
    And no entry shows "Höchster CRT"
    And the entries are sorted by the sum of their "<n>×" values descending, equal sums by pseudonym ascending

  Scenario: Fallansicht öffnen und zurück
    Given the dialog "Fälle mit kritischen Werten" is open
    When I click "Vollständige Fallansicht" in the entry "EM-UKA-0002"
    Then the case view shows "EM-UKA-0002" next to "Pseudonym"
    When I click "Zurück"
    Then "Kohortenanalyse" is shown with the same URL as before
    And the button "N Fälle mit kritischen Werten" shows the same N as before

  Scenario: Schwelle aus den Einstellungen
    Given I set "IOD kritischer Schwellenwert (mmHg)" to 30 under "Klinische Schwellenwerte" and click "Speichern"
    When I reload, open "Analyse" → "Aggregiert" with "Alle Patienten" and click "Fälle mit kritischen Werten"
    Then the dialog "Fälle mit kritischen Werten" contains no entry "EM-UKA-0002"
    And no entry shows "IOD >"
    And the button "N Fälle mit kritischen Werten" shows a smaller N than with 21

  Scenario: Vergleichsmodus mit Zähler und Liste je Kohorte
    Given the saved cohorts "AMD-Test" and "DR" exist
    When I open "Kohorten vergleichen" and select "AMD-Test" and "DR"
    Then there is one red button "AMD-Test: N Fälle mit kritischen Werten" and one "DR: N Fälle mit kritischen Werten"
    When I click "DR: N Fälle mit kritischen Werten"
    Then the dialog "Fälle mit kritischen Werten" shows "DR" and as many entries as that N
    And every entry is a case of the cohort "DR"

  Scenario: Hervorhebung in Verläufe nutzt dieselbe Definition
    Given I note the number N on the button "N Fälle mit kritischen Werten"
    When I open "Verläufe", open the metric tab "CRT" and tick "Fälle mit kritischen Werten hervorheben" in "Diagramm-Anzeige"
    Then the chart shows N highlighted per-patient curves
    And the curve of "EM-UKA-0002" is highlighted
    And the legend contains "Fälle mit kritischen Werten"
