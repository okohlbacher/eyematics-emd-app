# Defect: AT-M-006 | Area: Analyse / Verläufe | Source: Z0-R1-D7, Z0-R2-D13, Z0-R3-D11 | Cause: pre-existing
# Written by: NF on 2026-12-10 | drafted_by: ai-assisted
# Requirement: UIR-TRAJ-001
Feature: AT-M-006 Pfeiltasten in der Metrik-Tabliste folgen Auswahl und Fokus

  Background:
    Given I am logged in
    And I open "Analyse" → "Verläufe"
    And I click "CRT"

  Scenario: Klick auf CRT wählt die Metrik
    Then the URL contains "metric=crt"
    And the tab "CRT" is selected

  Scenario: Pfeil rechts und links wechseln Auswahl und Fokus
    When I press ArrowRight on the focused tab "CRT"
    Then the tab "Behandlungsintervall" is selected and has keyboard focus
    And the tab "Behandlungsintervall" has tabindex "0"
    When I press ArrowLeft
    Then the tab "CRT" is selected and has keyboard focus
    And the URL contains "metric=crt"
