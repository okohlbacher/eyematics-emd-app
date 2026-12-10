# Defect: AT-M-010 | Area: Analyse / Design | Source: Z0-R3-D17 | Cause: pre-existing
# Written by: NF on 2026-12-10 | drafted_by: ai-assisted
# Requirement: UIR-THEME-007
Feature: AT-M-010 Einstellungs-Drawer der Diagramm-Anzeige im dunklen Design

  Background:
    Given I am logged in
    And I choose "Design" → "Dunkel"
    And I open "Analyse" → "Verläufe"

  @visual
  Scenario: Drawer Einstellungen ist dunkel und lesbar
    When I click "Diagramm-Anzeige"
    Then the drawer "Einstellungen" has a dark background
    And the labels "X-Achse", "Y-Metrik" and "Anzeigeebenen" are light text on that dark background and readable
