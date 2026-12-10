# Defect: AT-M-008 | Area: Dokumentationsqualität | Source: Z0-R2-D19, Z0-R3-D13 | Cause: pre-existing
# Written by: NF on 2026-12-10 | drafted_by: ai-assisted
# Requirement: UIR-DOCQ-011 | Decision: overview = same definition as the site column, over all sites of the filtered period
Feature: AT-M-008 Vollzähligkeit der Übersicht passt unter Zeitfilter zu den Standortwerten

  Background:
    Given I am logged in as "admin"
    And I open "Dokumentationsqualität"

  Scenario: Ohne Filter bleiben Übersicht und Standorte konsistent
    Then the card "Vollzähligkeit" shows "14 %"
    And the card "Vollzähligkeit" lies between the lowest and the highest value of the column "Vollzähligkeit" of the site table

  Scenario: Unter Zeitfilter folgt die Übersicht derselben Definition
    When I choose "Zeitraum" → "Letztes Jahr"
    Then the card "Vollzähligkeit" lies between the lowest and the highest value of the column "Vollzähligkeit" of the site table
    And the card "Vollzähligkeit" does not show "100 %" while every site shows less
