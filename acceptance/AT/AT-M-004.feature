# Defect: AT-M-004 | Area: Datenqualität / Design | Source: Z0-R1-D5, Z0-R2-D11, Z0-R3-D9 | Cause: pre-existing
# Written by: NF on 2026-12-10 | drafted_by: ai-assisted
# Requirement: UIR-THEME-009
Feature: AT-M-004 Dunkles Design ohne helle Filter-Chips und Status-Pills in der Datenqualität

  Background:
    Given I am logged in as "admin"
    And I choose "Design" → "Dunkel"
    And I open "Datenqualität"
    And I select a flagged case

  @visual
  Scenario: Filter-Chip und Status-Pills der Falldetails sind dunkel
    Then the active filter chip "Alle 17" has a dark background with light text
    And the status pills "Offen" have a dark background with light text
    And no element of the case detail keeps a white or light background

  @visual
  Scenario: Dokumentationsqualität bleibt dunkel
    When I open "Dokumentationsqualität" and reveal the filter bar
    Then cards, filter bar, chart grid, ticks, tooltip and "Zentrumsdetails" have a dark background with light text
