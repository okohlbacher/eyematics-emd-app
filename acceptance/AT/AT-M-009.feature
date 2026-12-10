# Defect: AT-M-009 | Area: Analyse / Verläufe | Source: Z0-R2-D6, Z0-R3-D16 | Cause: pre-existing
# Written by: NF on 2026-12-10 | drafted_by: ai-assisted
# Requirement: UIR-TRAJ-032
Feature: AT-M-009 Abwählen bis auf eine Vergleichskohorte zeigt diese Kohorte

  Background:
    Given I am logged in
    And the saved cohorts "DR" with 19 patients and "AMD-Test" exist
    And I open "/analysis?tab=trajectories&cohorts=<DR>,<AMD-Test>" without a "cohort=" parameter

  Scenario: Verbleibende Kohorte wird als Einzelkohorte angezeigt
    When I open "Kohorten vergleichen" and untick "AMD-Test"
    Then the URL contains "cohorts=<DR>" only
    And the view shows the cohort "DR" with "19" patients
    And the view does not show "Alle Patienten"
