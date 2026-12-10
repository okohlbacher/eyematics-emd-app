# Defect: AT-M-003 | Area: Fallansicht / Design | Source: Z0-R1-D4, Z0-R2-D10, Z0-R3-D8 | Cause: pre-existing
# Written by: NF on 2026-12-10 | drafted_by: ai-assisted
# Requirement: UIR-THEME-008
Feature: AT-M-003 Dunkles Design ohne helle Pills in der Fallansicht

  Background:
    Given I am logged in
    And I choose "Design" → "Dunkel"
    And I open the case view "/case/pat-uka-004"

  @visual
  Scenario: Pills und Badges der Fallansicht sind dunkel
    Then the pill "AMD (OS) seit 2.8.2023" has a dark background with light text
    And the eye badge "OS" has a dark background with light text
    And the medication pill "Aflibercept" has a dark background with light text
    And the injection number circles have a dark background with light text

  @visual
  Scenario: Keine hellen Flächen in der Fallansicht
    Then header, timeline, chart grids, tooltip boxes and all cards have a dark background
    And the chart hover cursor is not light
    And no element of the case view keeps a white or light background
