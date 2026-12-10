# Defect: AT-M-013 | Area: Kohortenbildung | Source: Z0-R1-D9 | Cause: pre-existing
# Written by: NF on 2026-12-10 | drafted_by: ai-assisted
# Requirement: AT-KOH-001-02 | Decision: scope = IOD only
Feature: AT-M-013 Augeninnendruck als Kohortenfilter

  Background:
    Given I am logged in
    And I open "Kohortenbildung"
    And I open "Erweiterte Filter"

  Scenario: IOD wird als Filter angeboten und filtert
    Then a filter "IOD" is offered
    When I set a range for "IOD"
    Then every case in the result list has an IOD measurement within that range
