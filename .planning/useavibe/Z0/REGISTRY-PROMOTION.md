# Z0 — Registry promotion proposal (cycle close)

Status: **decided by NF 2026-12-10 (all four as recommended), not applied** — originally awaited owner/study-lead approval (`/useavibe-close` step 2, rules of `/uat-triage` §5).
Drafted by Claude (Opus 5.5) on 2026-12-10 from the frozen scenarios `acceptance/Z0/*.feature` of the cycle accepted
in round 3 (1.21.2, `sha256:d63535a327fe…`, 0 findings). Generator: one entry per scenario; title = `<problem> — <scenario>`;
statement/expect = the scenario's Then steps (behaviour, not the fix); browser steps = Background + Given/When;
mapping via `e2e: [{file, name}]` (Playwright layer of `scripts/requirements-check.mjs --e2e`); `@visual` scenarios
carry `visual: true` (an e2e pass alone does not make them PASS for a round item). `tests: []` — the existing unit
mappings stay on the older entries.

## Summary

114 new entries (COH 8, TRAJ 49, AGG 37, QUAL 13, CASE 4, NAV 3); every scenario has a Playwright test of the same
title in `tests/acceptance/Z0/<ID>.spec.ts` (0 unmapped). Next free IDs computed from the registry at `572c069`.

| Problem | Feature | Area | Scenarios | Proposed IDs |
|---|---|---|---|---|
| Z0-P01 | Altersfilter ohne automatisch eingetragene Obergrenze | COH | 4 | UIR-COH-044 … UIR-COH-047 |
| Z0-P02 | Gespeicherte Kohorten erkennbar laden | COH | 4 | UIR-COH-048 … UIR-COH-051 |
| Z0-P03 | Selbsterklärende Y-Achse der Verläufe | TRAJ | 7 | UIR-TRAJ-046 … UIR-TRAJ-052 |
| Z0-P04 | Ausgewählte Kohorte wird in den Verläufen dargestellt | TRAJ | 6 | UIR-TRAJ-053 … UIR-TRAJ-058 |
| Z0-P05 | Grundgesamtheit als Standard im Kohortenvergleich der Verläufe | TRAJ | 4 | UIR-TRAJ-059 … UIR-TRAJ-062 |
| Z0-P06 | Diagramm-Einstellungen der Verläufe bleiben in der Sitzung erhalten | TRAJ | 3 | UIR-TRAJ-063 … UIR-TRAJ-065 |
| Z0-P07 | Streuband-Schalter wirkt auch im Kohortenvergleich | TRAJ | 3 | UIR-TRAJ-066 … UIR-TRAJ-068 |
| Z0-P08 | Mouseover der Verläufe wie in der Einzelfallansicht | TRAJ | 5 | UIR-TRAJ-069 … UIR-TRAJ-073 |
| Z0-P09 | Fälle mit kritischen Werten aus der Kohortenanalyse öffnen | AGG | 4 | UIR-AGG-021 … UIR-AGG-024 |
| Z0-P10 | Alle Kennzahlen der Verläufe verwenden die ausgewählte Kohorte | TRAJ | 2 | UIR-TRAJ-074 … UIR-TRAJ-075 |
| Z0-P11 | Hilfe erklärt die Möglichkeiten des Verläufe-Tabs | TRAJ | 4 | UIR-TRAJ-076 … UIR-TRAJ-079 |
| Z0-P12 | Fälle mit kritischen Werten in den Verläufen hervorheben | TRAJ | 3 | UIR-TRAJ-080 … UIR-TRAJ-082 |
| Z0-P13 | Sichtbarer Hinweis zur Einzelfallauswahl in den Verläufen | TRAJ | 3 | UIR-TRAJ-083 … UIR-TRAJ-085 |
| Z0-P14 | Einzelfallansicht und Kohortenvergleich aus der Datenqualität auffindbar | QUAL | 3 | UIR-QUAL-038 … UIR-QUAL-040 |
| Z0-P15 | Vollständiger Titel der Abbildung „Veränderung zum Ausgangswert“ | CASE | 4 | UIR-CASE-058 … UIR-CASE-061 |
| Z0-P16 | Filter der Datenqualität an einer Stelle | QUAL | 3 | UIR-QUAL-041 … UIR-QUAL-043 |
| Z0-P17 | Jederzeit erkennbar, welche Kohorte ausgewählt ist | AGG | 4 | UIR-AGG-025 … UIR-AGG-028 |
| Z0-P18 | Einzelfallansicht von jeder Seite aus öffnen | NAV | 3 | UIR-NAV-016 … UIR-NAV-018 |
| Z0-P19 | Einzelfälle über die Rohdaten der Verläufe auswählen | TRAJ | 3 | UIR-TRAJ-086 … UIR-TRAJ-088 |
| Z0-P20 | Mouseover zeigt, dass ein Einzelfall geöffnet werden kann | TRAJ | 3 | UIR-TRAJ-089 … UIR-TRAJ-091 |
| Z0-P21 | Einzelverlauf durch Klick auf die Kurve öffnen | TRAJ | 3 | UIR-TRAJ-092 … UIR-TRAJ-094 |
| Z0-P22 | Einzelne Kohorte in der Kohortenanalyse wählen und überall übernehmen | AGG | 4 | UIR-AGG-029 … UIR-AGG-032 |
| Z0-P23 | Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen | AGG | 19 | UIR-AGG-033 … UIR-AGG-051 |
| Z0-P24 | Erklärung von Bestätigen und Ausschließen in der Datenqualität | QUAL | 4 | UIR-QUAL-044 … UIR-QUAL-047 |
| Z0-P25 | Unterschiedliche Farben für Therapiestatus und auffällige/kritische Werte | QUAL | 3 | UIR-QUAL-048 … UIR-QUAL-050 |
| Z0-P26 | Grundgesamtheit als Standardvergleich in den aggregierten Daten | AGG | 6 | UIR-AGG-052 … UIR-AGG-057 |

## Decisions (NF, 2026-12-10, interactive)

1. **Area assignment:** as proposed; P23 stays in AGG as one block (UIR-AGG-033…051).
2. **Overlap:** new entries, the older entries stay unchanged (scenario = acceptance contract, older entry = detailed
   behaviour). Older entries citing the problems, for reference:
   - P01: COH-006 · P02: COH-035, COH-041 · P03: TRAJ-001/-006/-007 · P04: TRAJ-042 · P05: TRAJ-031 · P06: TRAJ-001/-019/-020
   - P08: TRAJ-010/-024 · P09: AGG-007/-008, CASE-004 · P11: TRAJ-044 · P12: AGG-007/-008, TRAJ-010 · P13: TRAJ-043
   - P14: CASE-002, QUAL-017 · P15: CASE-037 · P16: QUAL-001/-004/-006/-008/-010/-013 · P17: AGG-004, TRAJ-042
   - P18: NAV-015 · P19: TRAJ-040 · P20: TRAJ-023 · P21: TRAJ-026/-027/-029 · P24: QUAL-019/-026 · P25: QUAL-010/-011/-018
   - P23: AGG-011/-013/-015/-016, CASE-012/-013/-020/-022/-023/-034/-042/-056, DEPLOY-014, THEME-008/-016,
     TRAJ-008/-021/-022/-023/-026/-027/-029/-031/-033/-041/-045
   - P07, P10, P22, P26: no existing entry.
3. **Wording:** statements stay verbatim from the Gherkin Then-steps.
4. **Round-finding tests in `tests/acceptance/Z0/Z0-P23.spec.ts`:** mapped as `e2e:` to the existing entry they fixed
   (amendment; `statement` unchanged, add `sources: "Z0 round <n> <finding> — regression test, NF 2026-12-10"`):

   | Test title (`name`) | Existing entry | Basis |
   |---|---|---|
   | `[Z0-P23] Z0-R1-F2 Alter-vs-Visus-Punkte in der Farbe der Kohorte wie auf Verläufe` | UIR-AGG-015 | entry cites Z0-R1-F2 |
   | `[Z0-P23] Z0-R1-F4 Kohorten-Referenz anzeigen bleibt beim Wechsel zu einem anderen Fall angehakt` | UIR-CASE-018 | entry cites Z0-R1-F4 |
   | `[Z0-P23] Z0-R1-F5 IOD mit Kohorten-Referenz zeigt ganze Monate auf der x-Achse` | UIR-CASE-029 | by content (overlay → months since first visit) |
   | `[Z0-P23] Z0-R1-F7 Leerzustand der Verläufe ist im Theme Dunkel lesbar` | UIR-TRAJ-017 | by content (empty states) |
   | `[Z0-P23] Z0-R1-F8 Median hat in OD, OS und OD+OS dieselbe Farbe und ist im Theme Dunkel sichtbar` | UIR-TRAJ-041 | entry cites Z0-R1-F8 |
   | `[Z0-P23] Z0-R1-F9 Überschrift der Verläufe mit dem Kohortennamen ist im Theme Dunkel lesbar` | UIR-TRAJ-042 | by content (header names cohort) |
   | `[Z0-P23] Z0-R1-F10 Englischer Mouseover im Alter-vs-Visus-Diagramm ohne deutsche Einheit` | UIR-AGG-015 | by content (age vs. visus scatter) |
   | `[Z0-P23] Z0-R2-F1 Fall außerhalb der Vergleichskohorte zeigt Alle Patienten, und diese Wahl bleibt` | UIR-CASE-012 | entry cites Z0-R2-F1 |
   | `[Z0-P23] Z0-R2-F1 Englische Einzelfallansicht: Vergleich nur über Compare cohorts` | UIR-CASE-012 | entry cites Z0-R2-F1 |

   Snippet per entry (append; create `e2e:` if absent):
   ```yaml
       e2e:
         - file: tests/acceptance/Z0/Z0-P23.spec.ts
           name: "<test title from the table>"
   ```

Not validated: applying the block to `handoff/requirements/` and running `npm run requirements -- --no-run` was denied
to Claude (registry edits are owner-gated). Validation after approval: apply, then `npm run requirements -- --no-run`
(schema, file existence, title match) and with `--e2e <playwright.json>` of the 1.21.2 pre-check.

## Entries (append per area file)

```yaml
# ---- append to handoff/requirements/AGG.yaml
  - id: UIR-AGG-021
    title: "Z0-P09 — Anzahl kritischer Fälle ist bedienbar"
    statement: "Anzahl kritischer Fälle ist bedienbar: the text \"Fälle mit kritischen Werten (CRT > 400 µm)\" is part of a button."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P09 (Fälle mit kritischen Werten aus der Kohortenanalyse öffnen)", "acceptance/Z0/Z0-P09.feature: Scenario Anzahl kritischer Fälle ist bedienbar", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P09.spec.ts
        name: "[Z0-P09] Anzahl kritischer Fälle ist bedienbar"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists that contains at least \"1\" case with a CRT above \"400\" µm"
        - "And I open the cohort analysis for \"Testkohorte\""
      expect: "Then the text \"Fälle mit kritischen Werten (CRT > 400 µm)\" is part of a button"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-022
    title: "Z0-P09 — Liste der kritischen Fälle"
    statement: "Liste der kritischen Fälle: a list \"Fälle mit kritischen Werten\" opens; the list has as many entries as the number shown before \"Fälle mit kritischen Werten (CRT > 400 µm)\"; each entry shows the pseudonym and the highest CRT value in \"µm\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P09 (Fälle mit kritischen Werten aus der Kohortenanalyse öffnen)", "acceptance/Z0/Z0-P09.feature: Scenario Liste der kritischen Fälle", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P09.spec.ts
        name: "[Z0-P09] Liste der kritischen Fälle"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists that contains at least \"1\" case with a CRT above \"400\" µm"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "When I click \"Fälle mit kritischen Werten (CRT > 400 µm)\""
      expect: "Then a list \"Fälle mit kritischen Werten\" opens And the list has as many entries as the number shown before \"Fälle mit kritischen Werten (CRT > 400 µm)\" And each entry shows the pseudonym and the highest CRT value in \"µm\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-023
    title: "Z0-P09 — Vollständige Fallansicht aus der Liste öffnen"
    statement: "Vollständige Fallansicht aus der Liste öffnen: the \"Einzelfallansicht\" of that case opens; its header shows the pseudonym of the list entry next to \"Pseudonym\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P09 (Fälle mit kritischen Werten aus der Kohortenanalyse öffnen)", "acceptance/Z0/Z0-P09.feature: Scenario Vollständige Fallansicht aus der Liste öffnen", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P09.spec.ts
        name: "[Z0-P09] Vollständige Fallansicht aus der Liste öffnen"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists that contains at least \"1\" case with a CRT above \"400\" µm"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given the list \"Fälle mit kritischen Werten\" is open"
        - "When I click \"Vollständige Fallansicht\" in the first entry"
      expect: "Then the \"Einzelfallansicht\" of that case opens And its header shows the pseudonym of the list entry next to \"Pseudonym\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-024
    title: "Z0-P09 — Zurück zur Kohortenanalyse"
    statement: "Zurück zur Kohortenanalyse: the \"Kohortenanalyse\" shows the cohort \"Testkohorte\" again."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P09 (Fälle mit kritischen Werten aus der Kohortenanalyse öffnen)", "acceptance/Z0/Z0-P09.feature: Scenario Zurück zur Kohortenanalyse", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P09.spec.ts
        name: "[Z0-P09] Zurück zur Kohortenanalyse"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists that contains at least \"1\" case with a CRT above \"400\" µm"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given I have opened a case from the list \"Fälle mit kritischen Werten\""
        - "When I click \"Zurück\""
      expect: "Then the \"Kohortenanalyse\" shows the cohort \"Testkohorte\" again"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-025
    title: "Z0-P17 — Aktive Kohorte im Kopf beider Tabs"
    statement: "Aktive Kohorte im Kopf beider Tabs: the \"Kohortenanalyse\" header reads \"Aktive Kohorte: Testkohorte\"; after opening the tab \"Verläufe\" the header still reads \"Aktive Kohorte: Testkohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P17 (Jederzeit erkennbar, welche Kohorte ausgewählt ist)", "acceptance/Z0/Z0-P17.feature: Scenario Aktive Kohorte im Kopf beider Tabs", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P17.spec.ts
        name: "[Z0-P17] Aktive Kohorte im Kopf beider Tabs"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "When I open the cohort analysis for \"Testkohorte\""
      expect: "Then the \"Kohortenanalyse\" header reads \"Aktive Kohorte: Testkohorte\" And after opening the tab \"Verläufe\" the header still reads \"Aktive Kohorte: Testkohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-026
    title: "Z0-P17 — Gefilterte Kohorte wird ebenso benannt"
    statement: "Gefilterte Kohorte wird ebenso benannt: the \"Kohortenanalyse\" header starts with \"Aktive Kohorte: Gefilterte Kohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P17 (Jederzeit erkennbar, welche Kohorte ausgewählt ist)", "acceptance/Z0/Z0-P17.feature: Scenario Gefilterte Kohorte wird ebenso benannt", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P17.spec.ts
        name: "[Z0-P17] Gefilterte Kohorte wird ebenso benannt"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "Given in \"Kohortenbildung\" I have entered \"70\" in the \"Alter\" field \"Min\""
        - "When I open the cohort analysis for this filter"
      expect: "Then the \"Kohortenanalyse\" header starts with \"Aktive Kohorte: Gefilterte Kohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-027
    title: "Z0-P17 — Vergleich wird im Kopf benannt"
    statement: "Vergleich wird im Kopf benannt: the \"Kohortenanalyse\" header reads \"Aktive Kohorte: Testkohorte · verglichen mit: Vergleichskohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P17 (Jederzeit erkennbar, welche Kohorte ausgewählt ist)", "acceptance/Z0/Z0-P17.feature: Scenario Vergleich wird im Kopf benannt", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P17.spec.ts
        name: "[Z0-P17] Vergleich wird im Kopf benannt"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "Given I open the cohort analysis for \"Testkohorte\""
        - "When I compare \"Testkohorte\" with \"Vergleichskohorte\""
      expect: "Then the \"Kohortenanalyse\" header reads \"Aktive Kohorte: Testkohorte · verglichen mit: Vergleichskohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-028
    title: "Z0-P17 — Keine Kohorte ausgewählt"
    statement: "Keine Kohorte ausgewählt: the header reads \"Aktive Kohorte: Alle Patienten\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P17 (Jederzeit erkennbar, welche Kohorte ausgewählt ist)", "acceptance/Z0/Z0-P17.feature: Scenario Keine Kohorte ausgewählt", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P17.spec.ts
        name: "[Z0-P17] Keine Kohorte ausgewählt"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "When I open \"Analyse\" from the navigation without choosing a cohort"
      expect: "Then the header reads \"Aktive Kohorte: Alle Patienten\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-029
    title: "Z0-P22 — Kohortenwahl im Kopf der Kohortenanalyse"
    statement: "Kohortenwahl im Kopf der Kohortenanalyse: the header shows a selector \"Kohorte wählen\"; it lists \"Alle Patienten\", \"Testkohorte\" and \"Vergleichskohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P22 (Einzelne Kohorte in der Kohortenanalyse wählen und überall übernehmen)", "acceptance/Z0/Z0-P22.feature: Scenario Kohortenwahl im Kopf der Kohortenanalyse", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P22.spec.ts
        name: "[Z0-P22] Kohortenwahl im Kopf der Kohortenanalyse"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "When I open \"Analyse\" from the navigation"
      expect: "Then the header shows a selector \"Kohorte wählen\" And it lists \"Alle Patienten\", \"Testkohorte\" and \"Vergleichskohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-030
    title: "Z0-P22 — Gewählte Kohorte gilt für Verläufe"
    statement: "Gewählte Kohorte gilt für Verläufe: the \"Verläufe\" heading contains \"Testkohorte\"; the \"Verläufe\" view shows the same number of patients as the \"Kohortenanalyse\" header."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P22 (Einzelne Kohorte in der Kohortenanalyse wählen und überall übernehmen)", "acceptance/Z0/Z0-P22.feature: Scenario Gewählte Kohorte gilt für Verläufe", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P22.spec.ts
        name: "[Z0-P22] Gewählte Kohorte gilt für Verläufe"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "Given I open \"Analyse\" from the navigation"
        - "When I choose \"Testkohorte\" in \"Kohorte wählen\""
        - "And I open the tab \"Verläufe\""
      expect: "Then the \"Verläufe\" heading contains \"Testkohorte\" And the \"Verläufe\" view shows the same number of patients as the \"Kohortenanalyse\" header"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-031
    title: "Z0-P22 — Wechsel in den Verläufen gilt auch für Aggregiert"
    statement: "Wechsel in den Verläufen gilt auch für Aggregiert: the \"Kohortenanalyse\" header names \"Vergleichskohorte\"; the case count in the header equals the size of \"Vergleichskohorte\" shown in \"Kohortenbildung\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P22 (Einzelne Kohorte in der Kohortenanalyse wählen und überall übernehmen)", "acceptance/Z0/Z0-P22.feature: Scenario Wechsel in den Verläufen gilt auch für Aggregiert", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P22.spec.ts
        name: "[Z0-P22] Wechsel in den Verläufen gilt auch für Aggregiert"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "Given I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "When I choose \"Vergleichskohorte\" in \"Kohorte wählen\""
        - "And I open the tab \"Aggregiert\""
      expect: "Then the \"Kohortenanalyse\" header names \"Vergleichskohorte\" And the case count in the header equals the size of \"Vergleichskohorte\" shown in \"Kohortenbildung\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-032
    title: "Z0-P22 — Wechsel der Kohorte beendet einen laufenden Vergleich nicht"
    statement: "Wechsel der Kohorte beendet einen laufenden Vergleich nicht: the legend contains \"Vergleichskohorte\" and \"Alle Patienten\"; the legend does not contain \"Testkohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P22 (Einzelne Kohorte in der Kohortenanalyse wählen und überall übernehmen)", "acceptance/Z0/Z0-P22.feature: Scenario Wechsel der Kohorte beendet einen laufenden Vergleich nicht", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P22.spec.ts
        name: "[Z0-P22] Wechsel der Kohorte beendet einen laufenden Vergleich nicht"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "Given I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I compare \"Testkohorte\" with \"Alle Patienten\""
        - "When I choose \"Vergleichskohorte\" in \"Kohorte wählen\""
      expect: "Then the legend contains \"Vergleichskohorte\" and \"Alle Patienten\" And the legend does not contain \"Testkohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-033
    title: "Z0-P23 — Vergleich im Tab Aggregiert starten"
    statement: "Vergleich im Tab Aggregiert starten: a button \"Kohorten vergleichen\" is shown in the same position as on the tab \"Verläufe\"; When I click \"Kohorten vergleichen\"; the drawer \"Kohorten vergleichen\" opens with \"Testkohorte\" marked \"Basis-Kohorte (fest)\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Vergleich im Tab Aggregiert starten", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Vergleich im Tab Aggregiert starten"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given the tab \"Aggregiert\" is open"
      expect: "Then a button \"Kohorten vergleichen\" is shown in the same position as on the tab \"Verläufe\" When I click \"Kohorten vergleichen\" Then the drawer \"Kohorten vergleichen\" opens with \"Testkohorte\" marked \"Basis-Kohorte (fest)\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-034
    title: "Z0-P23 — Aggregierte Abbildungen zeigen den Vergleich"
    statement: "Aggregierte Abbildungen zeigen den Vergleich: the legend lists \"Testkohorte\" and \"Vergleichskohorte\" with their patient counts; the diagnosis chart shows \"2\" cohorts; the age-versus-visus chart shows \"2\" series named \"Testkohorte\" and \"Vergleichskohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Aggregierte Abbildungen zeigen den Vergleich", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Aggregierte Abbildungen zeigen den Vergleich"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given the tab \"Aggregiert\" is open"
        - "When I compare \"Testkohorte\" with \"Vergleichskohorte\""
      expect: "Then the legend lists \"Testkohorte\" and \"Vergleichskohorte\" with their patient counts And the diagnosis chart shows \"2\" cohorts And the age-versus-visus chart shows \"2\" series named \"Testkohorte\" and \"Vergleichskohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-035
    title: "Z0-P23 — Vergleich zurücksetzen im Tab Aggregiert"
    statement: "Vergleich zurücksetzen im Tab Aggregiert: the legend \"Vergleichskohorte\" is not shown; the charts show only \"Testkohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Vergleich zurücksetzen im Tab Aggregiert", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Vergleich zurücksetzen im Tab Aggregiert"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given the tab \"Aggregiert\" shows the comparison of \"Testkohorte\" with \"Vergleichskohorte\""
        - "When I click \"Einzelne Kohorte anzeigen\""
      expect: "Then the legend \"Vergleichskohorte\" is not shown And the charts show only \"Testkohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-036
    title: "Z0-P23 — Vergleichsauswahl gilt für beide Tabs"
    statement: "Vergleichsauswahl gilt für beide Tabs: the view shows \"2 Kohorten verglichen\"; after returning to the tab \"Aggregiert\" the legend still lists \"Vergleichskohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Vergleichsauswahl gilt für beide Tabs", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Vergleichsauswahl gilt für beide Tabs"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given the tab \"Aggregiert\" is open"
        - "When I compare \"Testkohorte\" with \"Vergleichskohorte\""
        - "And I open the tab \"Verläufe\""
      expect: "Then the view shows \"2 Kohorten verglichen\" And after returning to the tab \"Aggregiert\" the legend still lists \"Vergleichskohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-037
    title: "Z0-P23 — Gleiche Kohortenfarben in Aggregiert und Verläufe"
    statement: "Gleiche Kohortenfarben in Aggregiert und Verläufe: the legend colour of \"Testkohorte\" on \"Aggregiert\" equals its legend colour on \"Verläufe\"; the legend colour of \"Vergleichskohorte\" on \"Aggregiert\" equals its legend colour on \"Verläufe\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Gleiche Kohortenfarben in Aggregiert und Verläufe", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Gleiche Kohortenfarben in Aggregiert und Verläufe"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given I compare \"Testkohorte\" with \"Vergleichskohorte\""
      expect: "Then the legend colour of \"Testkohorte\" on \"Aggregiert\" equals its legend colour on \"Verläufe\" And the legend colour of \"Vergleichskohorte\" on \"Aggregiert\" equals its legend colour on \"Verläufe\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-038
    title: "Z0-P23 — Gleiche Achsenbeschriftung in Verläufe und Einzelfallansicht"
    statement: "Gleiche Achsenbeschriftung in Verläufe und Einzelfallansicht: both views label the visus axis \"Visus (logMAR)\"; both views label the CRT axis \"Netzhautdicke (µm)\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Gleiche Achsenbeschriftung in Verläufe und Einzelfallansicht", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Gleiche Achsenbeschriftung in Verläufe und Einzelfallansicht"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given I open the tab \"Verläufe\" with the metric tab \"Visus\" and the y-axis set to absolute values"
        - "And I open the \"Einzelfallansicht\" of a case of \"Testkohorte\""
      expect: "Then both views label the visus axis \"Visus (logMAR)\" And both views label the CRT axis \"Netzhautdicke (µm)\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-039
    title: "Z0-P23 — Gleiche Bezeichnung des Kohorten-Medians in Verläufe und Einzelfallansicht"
    statement: "Gleiche Bezeichnung des Kohorten-Medians in Verläufe und Einzelfallansicht: the median line is named \"Kohorten-Median CRT\" in both views."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Gleiche Bezeichnung des Kohorten-Medians in Verläufe und Einzelfallansicht", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Gleiche Bezeichnung des Kohorten-Medians in Verläufe und Einzelfallansicht"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given I open the tab \"Verläufe\" with the metric tab \"CRT\""
        - "And I open the \"Einzelfallansicht\" of a case of \"Testkohorte\" with \"Testkohorte\" ticked in \"Kohorten vergleichen\""
      expect: "Then the median line is named \"Kohorten-Median CRT\" in both views"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-040
    title: "Z0-P23 — Gleiches Mouseover-Format in Aggregiert, Verläufe und Einzelfallansicht"
    statement: "Gleiches Mouseover-Format in Aggregiert, Verläufe und Einzelfallansicht: each tooltip has \"1\" heading line with the x-axis value; each value row has the form \"<Bezeichnung>: <Wert>\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Gleiches Mouseover-Format in Aggregiert, Verläufe und Einzelfallansicht", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Gleiches Mouseover-Format in Aggregiert, Verläufe und Einzelfallansicht"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "When I hover over a data point in the age-versus-visus chart on \"Aggregiert\", a median point on \"Verläufe\" and a visus point in the \"Einzelfallansicht\""
      expect: "Then each tooltip has \"1\" heading line with the x-axis value And each value row has the form \"<Bezeichnung>: <Wert>\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-041
    title: "Z0-P23 — Gleiche Kohortenauswahl in Aggregiert, Verläufe und Einzelfallansicht"
    statement: "Gleiche Kohortenauswahl in Aggregiert, Verläufe und Einzelfallansicht: each is opened by a button labelled \"Kohorten vergleichen\"; each lists \"Alle Patienten\" as its first option; each option reads \"<Kohortenname> (N=<Anzahl> Patient:innen)\"; the options are sorted the same way in all \"3\" views."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Gleiche Kohortenauswahl in Aggregiert, Verläufe und Einzelfallansicht", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Gleiche Kohortenauswahl in Aggregiert, Verläufe und Einzelfallansicht"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "When I open the comparison selection on \"Aggregiert\", on \"Verläufe\" and in the \"Einzelfallansicht\" of a case of \"Testkohorte\""
      expect: "Then each is opened by a button labelled \"Kohorten vergleichen\" And each lists \"Alle Patienten\" as its first option And each option reads \"<Kohortenname> (N=<Anzahl> Patient:innen)\" And the options are sorted the same way in all \"3\" views"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-042
    title: "Z0-P23 — Einzelfallansicht nutzt dieselbe Auswahl mit genau einer Vergleichskohorte"
    statement: "Einzelfallansicht nutzt dieselbe Auswahl mit genau einer Vergleichskohorte: the header shows no checkbox \"Kohorten-Referenz anzeigen\"; no chart of the case shows a legend entry starting with \"Kohorte\"; When I click \"Kohorten vergleichen\"; the same selection panel as on \"Verläufe\" opens; \"0\" cohorts are ticked; it allows at most \"1\" comparison cohort at a time; it lists only cohorts that contain this case, plus \"Alle Patienten\"; When I tick \"Testkohorte\"; the chart \"Visusverlauf und Netzhautdicke (CRT)\" shows the legend entry \"Kohorten-Median Visus\"; When I open the \"Einzelfallansicht\" of another case of \"Testkohorte\"; \"Testkohorte\" is still ticked and its reference is shown; When I untick \"Testkohorte\"; no chart of the case shows a legend entry starting with \"Kohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Einzelfallansicht nutzt dieselbe Auswahl mit genau einer Vergleichskohorte", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Einzelfallansicht nutzt dieselbe Auswahl mit genau einer Vergleichskohorte"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given I open the \"Einzelfallansicht\" of a case of \"Testkohorte\""
      expect: "Then the header shows no checkbox \"Kohorten-Referenz anzeigen\" And no chart of the case shows a legend entry starting with \"Kohorte\" When I click \"Kohorten vergleichen\" Then the same selection panel as on \"Verläufe\" opens And \"0\" cohorts are ticked And it allows at most \"1\" comparison cohort at a time And it lists only cohorts that contain this case, plus \"Alle Patienten\" When I tick \"Testkohorte\" Then the chart \"Visusverlauf und Netzhautdicke (CRT)\" shows the legend entry \"Kohorten-Median Visus\" When I open the \"Einzelfallansicht\" of another case of \"Testkohorte\" Then \"Testkohorte\" is still ticked and its reference is shown When I untick \"Testkohorte\" Then no chart of the case shows a legend entry starting with \"Kohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-043
    title: "Z0-P23 — Einheitliches Erscheinungsbild der Kohortenauswahl"
    statement: "Einheitliches Erscheinungsbild der Kohortenauswahl: panel layout, checkbox style, colour swatches, option format and order look the same in all three views; the hint reads \"Bis zu 4 Kohorten auswählen\" on \"Aggregiert\" and \"Verläufe\" and \"Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)\" in the \"Einzelfallansicht\"; with the theme \"Dunkel\" the panel background is dark and every option label is clearly readable in all three views."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Einheitliches Erscheinungsbild der Kohortenauswahl", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Einheitliches Erscheinungsbild der Kohortenauswahl @visual"
    visual: true
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "When I compare the comparison selection on \"Aggregiert\", \"Verläufe\" and in the \"Einzelfallansicht\""
      expect: "Then panel layout, checkbox style, colour swatches, option format and order look the same in all three views And the hint reads \"Bis zu 4 Kohorten auswählen\" on \"Aggregiert\" and \"Verläufe\" and \"Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)\" in the \"Einzelfallansicht\" And with the theme \"Dunkel\" the panel background is dark and every option label is clearly readable in all three views"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-044
    title: "Z0-P23 — Verläufe bleiben bei großen Kohorten bedienbar"
    statement: "Verläufe bleiben bei großen Kohorten bedienbar: the chart shows the new state at most \"2\" s after the click; after ticking \"Streuband (IQR)\" again the chart shows the new state at most \"2\" s after the click."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Verläufe bleiben bei großen Kohorten bedienbar", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Verläufe bleiben bei großen Kohorten bedienbar"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given I open the cohort analysis without choosing a cohort, so that it shows \"Alle Patienten\""
        - "And I open the tab \"Verläufe\" with the metric tab \"Visus\""
        - "And \"Individuelle Kurven\" is ticked in \"Diagramm-Anzeige\""
        - "When I untick \"Streuband (IQR)\" in \"Diagramm-Anzeige\""
      expect: "Then the chart shows the new state at most \"2\" s after the click And after ticking \"Streuband (IQR)\" again the chart shows the new state at most \"2\" s after the click"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-045
    title: "Z0-P23 — Einheitliches Erscheinungsbild der Diagramme"
    statement: "Einheitliches Erscheinungsbild der Diagramme: card frame, title style, grid lines, axis font and tooltip box look the same in all three views; the same quantity uses the same colour in all three views; on \"Verläufe\" the median of a cohort has the same colour in the panels \"OD\", \"OS\" and \"OD+OS\"; with the theme \"Dunkel\" the median stays clearly visible on the card background (a lighter shade of the same colour is allowed)."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Einheitliches Erscheinungsbild der Diagramme", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Einheitliches Erscheinungsbild der Diagramme @visual"
    visual: true
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "When I compare the chart cards on \"Aggregiert\", \"Verläufe\" and in the \"Einzelfallansicht\""
      expect: "Then card frame, title style, grid lines, axis font and tooltip box look the same in all three views And the same quantity uses the same colour in all three views And on \"Verläufe\" the median of a cohort has the same colour in the panels \"OD\", \"OS\" and \"OD+OS\" And with the theme \"Dunkel\" the median stays clearly visible on the card background (a lighter shade of the same colour is allowed)"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-046
    title: "Z0-P23 — Achsenbeschriftungen der Verläufe zeigen gerundete Werte"
    statement: "Achsenbeschriftungen der Verläufe zeigen gerundete Werte: on both metric tabs every x-axis tick label of \"Tage seit Baseline\" is a whole number; every y-axis tick label is a multiple of \"1\", \"2\", \"2.5\" or \"5\" times a power of ten; no tick label shows more than \"2\" decimal places."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Achsenbeschriftungen der Verläufe zeigen gerundete Werte", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Achsenbeschriftungen der Verläufe zeigen gerundete Werte"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given I open the tab \"Verläufe\" with the metric tab \"CRT\" and the y-metric \"Δ (µm zur Baseline)\""
        - "And I open the metric tab \"Visus\" afterwards"
      expect: "Then on both metric tabs every x-axis tick label of \"Tage seit Baseline\" is a whole number And every y-axis tick label is a multiple of \"1\", \"2\", \"2.5\" or \"5\" times a power of ten And no tick label shows more than \"2\" decimal places"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-047
    title: "Z0-P23 — Kurven bleiben innerhalb der Diagrammfläche"
    statement: "Kurven bleiben innerhalb der Diagrammfläche: no curve, point or band of any chart card is drawn outside the plot area of that card."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Kurven bleiben innerhalb der Diagrammfläche", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Kurven bleiben innerhalb der Diagrammfläche @visual"
    visual: true
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given I open the tab \"Verläufe\" with the metric tab \"CRT\""
        - "And \"Individuelle Kurven\" is ticked in \"Diagramm-Anzeige\""
      expect: "Then no curve, point or band of any chart card is drawn outside the plot area of that card"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-048
    title: "Z0-P23 — Einheitliches Zahlenformat in Aggregiert, Verläufe und Einzelfallansicht"
    statement: "Einheitliches Zahlenformat in Aggregiert, Verläufe und Einzelfallansicht: every decimal number in the tooltips and axis tick labels uses a decimal comma, e.g. \"0,5\" and not \"0.5\"; with the UI language \"English\" every decimal number uses a decimal point, e.g. \"0.5\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Einheitliches Zahlenformat in Aggregiert, Verläufe und Einzelfallansicht", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Einheitliches Zahlenformat in Aggregiert, Verläufe und Einzelfallansicht"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given the UI language is \"Deutsch\""
        - "When I hover over a data point in the age-versus-visus chart on \"Aggregiert\", a median point on \"Verläufe\" and a visus point in the \"Einzelfallansicht\""
      expect: "Then every decimal number in the tooltips and axis tick labels uses a decimal comma, e.g. \"0,5\" and not \"0.5\" And with the UI language \"English\" every decimal number uses a decimal point, e.g. \"0.5\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-049
    title: "Z0-P23 — Gefilterte, nicht gespeicherte Kohorte lässt sich vergleichen"
    statement: "Gefilterte, nicht gespeicherte Kohorte lässt sich vergleichen: the drawer \"Kohorten vergleichen\" lists the cohort named after \"Aktive Kohorte: \" in the header, starting with \"Gefilterte Kohorte\", marked \"Basis-Kohorte (fest)\"; When I close the drawer with \"Alle Patienten\" selected; the legend lists the \"Gefilterte Kohorte\" entry and \"Alle Patienten\" with their patient counts; after opening the tab \"Verläufe\" the legend still lists both cohorts."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Gefilterte, nicht gespeicherte Kohorte lässt sich vergleichen", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Gefilterte, nicht gespeicherte Kohorte lässt sich vergleichen"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given in \"Kohortenbildung\" I have entered \"70\" in the \"Alter\" field \"Min\""
        - "And I have opened the cohort analysis for this filter"
        - "And the tab \"Aggregiert\" is open"
        - "When I click \"Kohorten vergleichen\""
      expect: "Then the drawer \"Kohorten vergleichen\" lists the cohort named after \"Aktive Kohorte: \" in the header, starting with \"Gefilterte Kohorte\", marked \"Basis-Kohorte (fest)\" When I close the drawer with \"Alle Patienten\" selected Then the legend lists the \"Gefilterte Kohorte\" entry and \"Alle Patienten\" with their patient counts And after opening the tab \"Verläufe\" the legend still lists both cohorts"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-050
    title: "Z0-P23 — Gefilterte Kohorte steht in beiden Auswahlen direkt nach Alle Patienten"
    statement: "Gefilterte Kohorte steht in beiden Auswahlen direkt nach Alle Patienten: the drawer \"Kohorten vergleichen\" lists \"Alle Patienten\" first and the \"Gefilterte Kohorte\" entry second, before \"Alterskohorte\", \"Testkohorte\" and \"Vergleichskohorte\"; the selector \"Kohorte wählen\" lists the entries in the same order; with the UI language \"English\" both lists show \"All patients\" first and the \"Filtered cohort\" entry second; When I close the drawer with \"Alle Patienten\" selected; I choose \"Testkohorte\" in \"Kohorte wählen\"; I choose the \"Gefilterte Kohorte\" entry in \"Kohorte wählen\"; the header reads \"Aktive Kohorte: \" followed by the \"Gefilterte Kohorte\" entry; the legend lists the \"Gefilterte Kohorte\" entry and \"Alle Patienten\" with their patient counts."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Gefilterte Kohorte steht in beiden Auswahlen direkt nach Alle Patienten", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Gefilterte Kohorte steht in beiden Auswahlen direkt nach Alle Patienten"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given a saved cohort \"Alterskohorte\" also exists"
        - "And in \"Kohortenbildung\" I have entered \"70\" in the \"Alter\" field \"Min\""
        - "And I have opened the cohort analysis for this filter"
        - "And the tab \"Aggregiert\" is open"
        - "When I click \"Kohorten vergleichen\""
      expect: "Then the drawer \"Kohorten vergleichen\" lists \"Alle Patienten\" first and the \"Gefilterte Kohorte\" entry second, before \"Alterskohorte\", \"Testkohorte\" and \"Vergleichskohorte\" And the selector \"Kohorte wählen\" lists the entries in the same order And with the UI language \"English\" both lists show \"All patients\" first and the \"Filtered cohort\" entry second When I close the drawer with \"Alle Patienten\" selected And I choose \"Testkohorte\" in \"Kohorte wählen\" And I choose the \"Gefilterte Kohorte\" entry in \"Kohorte wählen\" Then the header reads \"Aktive Kohorte: \" followed by the \"Gefilterte Kohorte\" entry And the legend lists the \"Gefilterte Kohorte\" entry and \"Alle Patienten\" with their patient counts"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-051
    title: "Z0-P23 — Zeitachsentitel steht unterhalb des Zeitbereichsreglers"
    statement: "Zeitachsentitel steht unterhalb des Zeitbereichsreglers: in every chart card the x-axis title \"Tag\" lies completely below the time range slider; the x-axis title \"Tag\" overlaps neither the time range slider, nor the x-axis tick labels, nor the legend; the x-axis title \"Tag\" is drawn in full inside its chart card; the same holds for the x-axis title \"Behandlung #\" after choosing \"Anzahl Behandlungen\" in \"Diagramm-Anzeige\"; the same holds when I compare \"Testkohorte\" with \"Alle Patienten\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P23 (Kohortenvergleich im Tab Aggregiert und einheitliche Abbildungen)", "acceptance/Z0/Z0-P23.feature: Scenario Zeitachsentitel steht unterhalb des Zeitbereichsreglers", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P23.spec.ts
        name: "[Z0-P23] Zeitachsentitel steht unterhalb des Zeitbereichsreglers"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "Given I open the tab \"Verläufe\" with the metric tab \"Visus\""
      expect: "Then in every chart card the x-axis title \"Tag\" lies completely below the time range slider And the x-axis title \"Tag\" overlaps neither the time range slider, nor the x-axis tick labels, nor the legend And the x-axis title \"Tag\" is drawn in full inside its chart card And the same holds for the x-axis title \"Behandlung #\" after choosing \"Anzahl Behandlungen\" in \"Diagramm-Anzeige\" And the same holds when I compare \"Testkohorte\" with \"Alle Patienten\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-052
    title: "Z0-P26 — Grundgesamtheit als erste Vergleichsoption"
    statement: "Grundgesamtheit als erste Vergleichsoption: the drawer lists \"Alle Patienten\" as its first comparison option; the option \"Alle Patienten\" is selected."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P26 (Grundgesamtheit als Standardvergleich in den aggregierten Daten)", "acceptance/Z0/Z0-P26.feature: Scenario Grundgesamtheit als erste Vergleichsoption", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P26.spec.ts
        name: "[Z0-P26] Grundgesamtheit als erste Vergleichsoption"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And the tab \"Aggregiert\" is open"
        - "When I click \"Kohorten vergleichen\""
      expect: "Then the drawer lists \"Alle Patienten\" as its first comparison option And the option \"Alle Patienten\" is selected"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-053
    title: "Z0-P26 — Vergleich mit der Grundgesamtheit"
    statement: "Vergleich mit der Grundgesamtheit: the legend lists \"Testkohorte\" and \"Alle Patienten\" with their patient counts; the diagnosis chart shows \"2\" cohorts."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P26 (Grundgesamtheit als Standardvergleich in den aggregierten Daten)", "acceptance/Z0/Z0-P26.feature: Scenario Vergleich mit der Grundgesamtheit", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P26.spec.ts
        name: "[Z0-P26] Vergleich mit der Grundgesamtheit"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And the tab \"Aggregiert\" is open"
        - "When I click \"Kohorten vergleichen\""
        - "And I close the drawer"
      expect: "Then the legend lists \"Testkohorte\" and \"Alle Patienten\" with their patient counts And the diagnosis chart shows \"2\" cohorts"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-054
    title: "Z0-P26 — Grundgesamtheit im Vergleich nutzt die Fälle aller berechtigten Standorte"
    statement: "Grundgesamtheit im Vergleich nutzt die Fälle aller berechtigten Standorte: the patient count of \"Alle Patienten\" equals the patient count shown for \"Alle Patienten\" in the \"Einzelfallansicht\" selector \"Vergleichskohorte wählen\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P26 (Grundgesamtheit als Standardvergleich in den aggregierten Daten)", "acceptance/Z0/Z0-P26.feature: Scenario Grundgesamtheit im Vergleich nutzt die Fälle aller berechtigten Standorte", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P26.spec.ts
        name: "[Z0-P26] Grundgesamtheit im Vergleich nutzt die Fälle aller berechtigten Standorte"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And the tab \"Aggregiert\" is open"
        - "When I compare \"Testkohorte\" with \"Alle Patienten\""
      expect: "Then the patient count of \"Alle Patienten\" equals the patient count shown for \"Alle Patienten\" in the \"Einzelfallansicht\" selector \"Vergleichskohorte wählen\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-055
    title: "Z0-P26 — Basis-Kohorte bleibt im Vergleich mit der Grundgesamtheit sichtbar"
    statement: "Basis-Kohorte bleibt im Vergleich mit der Grundgesamtheit sichtbar: in the age-versus-visus chart the points of \"Testkohorte\" are drawn on top of the points of \"Alle Patienten\"; the points of \"Testkohorte\" are visible in the colour of \"Testkohorte\" in the legend."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P26 (Grundgesamtheit als Standardvergleich in den aggregierten Daten)", "acceptance/Z0/Z0-P26.feature: Scenario Basis-Kohorte bleibt im Vergleich mit der Grundgesamtheit sichtbar", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P26.spec.ts
        name: "[Z0-P26] Basis-Kohorte bleibt im Vergleich mit der Grundgesamtheit sichtbar"
    visual: true
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And the tab \"Aggregiert\" is open"
        - "When I compare \"Testkohorte\" with \"Alle Patienten\""
      expect: "Then in the age-versus-visus chart the points of \"Testkohorte\" are drawn on top of the points of \"Alle Patienten\" And the points of \"Testkohorte\" are visible in the colour of \"Testkohorte\" in the legend"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-056
    title: "Z0-P26 — Basis-Kohorte bleibt nach Wechsel der Vergleichskohorte sichtbar"
    statement: "Basis-Kohorte bleibt nach Wechsel der Vergleichskohorte sichtbar: in the chart \"Alter vs. Visus nach Kohorte\" the series \"Testkohorte\" is drawn on top of the series \"Alle Patienten\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P26 (Grundgesamtheit als Standardvergleich in den aggregierten Daten)", "acceptance/Z0/Z0-P26.feature: Scenario Basis-Kohorte bleibt nach Wechsel der Vergleichskohorte sichtbar", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P26.spec.ts
        name: "[Z0-P26] Basis-Kohorte bleibt nach Wechsel der Vergleichskohorte sichtbar"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And the tab \"Aggregiert\" is open"
        - "Given a saved cohort \"Vergleichskohorte\" exists"
        - "When I compare \"Testkohorte\" with \"Vergleichskohorte\""
        - "And I tick \"Alle Patienten\" in the comparison panel"
        - "And I untick \"Vergleichskohorte\" in the comparison panel"
      expect: "Then in the chart \"Alter vs. Visus nach Kohorte\" the series \"Testkohorte\" is drawn on top of the series \"Alle Patienten\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-AGG-057
    title: "Z0-P26 — Punkte mehrerer Kohorten bleiben im Vergleich sichtbar"
    statement: "Punkte mehrerer Kohorten bleiben im Vergleich sichtbar: in the chart \"Alter vs. Visus nach Kohorte\" each point of \"Testkohorte\" lies inside a larger point of \"Alle Patienten\" at the same position; the visible ring of that larger point has the colour of \"Alle Patienten\" in the legend."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P26 (Grundgesamtheit als Standardvergleich in den aggregierten Daten)", "acceptance/Z0/Z0-P26.feature: Scenario Punkte mehrerer Kohorten bleiben im Vergleich sichtbar", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P26.spec.ts
        name: "[Z0-P26] Punkte mehrerer Kohorten bleiben im Vergleich sichtbar"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And the tab \"Aggregiert\" is open"
        - "When I compare \"Testkohorte\" with \"Alle Patienten\""
      expect: "Then in the chart \"Alter vs. Visus nach Kohorte\" each point of \"Testkohorte\" lies inside a larger point of \"Alle Patienten\" at the same position And the visible ring of that larger point has the colour of \"Alle Patienten\" in the legend"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

# ---- append to handoff/requirements/CASE.yaml
  - id: UIR-CASE-058
    title: "Z0-P15 — Vollständiger Titel ohne Kohortenvergleich"
    statement: "Vollständiger Titel ohne Kohortenvergleich: the second chart is titled \"Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P15 (Vollständiger Titel der Abbildung „Veränderung zum Ausgangswert“)", "acceptance/Z0/Z0-P15.feature: Scenario Vollständiger Titel ohne Kohortenvergleich", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P15.spec.ts
        name: "[Z0-P15] Vollständiger Titel ohne Kohortenvergleich"
    browser:
      route: "/case/<id>"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open the \"Einzelfallansicht\" of any case with at least \"2\" visus measurements"
      expect: "Then the second chart is titled \"Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-CASE-059
    title: "Z0-P15 — Vollständiger Titel mit Kohortenvergleich"
    statement: "Vollständiger Titel mit Kohortenvergleich: the second chart is titled \"Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P15 (Vollständiger Titel der Abbildung „Veränderung zum Ausgangswert“)", "acceptance/Z0/Z0-P15.feature: Scenario Vollständiger Titel mit Kohortenvergleich", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P15.spec.ts
        name: "[Z0-P15] Vollständiger Titel mit Kohortenvergleich"
    browser:
      route: "/case/<id>"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open the \"Einzelfallansicht\" of any case with at least \"2\" visus measurements"
        - "When I click \"Kohorten vergleichen\" and tick \"Alle Patienten\""
      expect: "Then the second chart is titled \"Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-CASE-060
    title: "Z0-P15 — Englische Oberfläche"
    statement: "Englische Oberfläche: the second chart is titled \"Change in visual acuity and CRT from baseline (first measurement of each)\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P15 (Vollständiger Titel der Abbildung „Veränderung zum Ausgangswert“)", "acceptance/Z0/Z0-P15.feature: Scenario Englische Oberfläche", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P15.spec.ts
        name: "[Z0-P15] Englische Oberfläche"
    browser:
      route: "/case/<id>"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open the \"Einzelfallansicht\" of any case with at least \"2\" visus measurements"
        - "Given the UI language is \"English\""
      expect: "Then the second chart is titled \"Change in visual acuity and CRT from baseline (first measurement of each)\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-CASE-061
    title: "Z0-P15 — Legende und Achsenbeschriftung bleiben unverändert"
    statement: "Legende und Achsenbeschriftung bleiben unverändert: legend entries and axis labels of the second chart are the same as before the change."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P15 (Vollständiger Titel der Abbildung „Veränderung zum Ausgangswert“)", "acceptance/Z0/Z0-P15.feature: Scenario Legende und Achsenbeschriftung bleiben unverändert", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P15.spec.ts
        name: "[Z0-P15] Legende und Achsenbeschriftung bleiben unverändert"
    visual: true
    browser:
      route: "/case/<id>"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open the \"Einzelfallansicht\" of any case with at least \"2\" visus measurements"
        - "When I click \"Kohorten vergleichen\" and tick \"Alle Patienten\""
      expect: "Then legend entries and axis labels of the second chart are the same as before the change"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

# ---- append to handoff/requirements/COH.yaml
  - id: UIR-COH-044
    title: "Z0-P01 — Untergrenze trägt keine Obergrenze ein"
    statement: "Untergrenze trägt keine Obergrenze ein: the \"Alter\" field \"Max\" is empty; the \"Alter\" field \"Max\" does not contain \"120\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P01 (Altersfilter ohne automatisch eingetragene Obergrenze)", "acceptance/Z0/Z0-P01.feature: Scenario Untergrenze trägt keine Obergrenze ein", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P01.spec.ts
        name: "[Z0-P01] Untergrenze trägt keine Obergrenze ein"
    browser:
      route: "/cohort"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Kohortenbildung\""
        - "When I enter \"70\" in the \"Alter\" field \"Min\""
      expect: "Then the \"Alter\" field \"Max\" is empty And the \"Alter\" field \"Max\" does not contain \"120\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-COH-045
    title: "Z0-P01 — Nur Untergrenze filtert ab der Untergrenze"
    statement: "Nur Untergrenze filtert ab der Untergrenze: every case in the result list has an age of at least \"70\"; no validation message is shown at the \"Alter\" field."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P01 (Altersfilter ohne automatisch eingetragene Obergrenze)", "acceptance/Z0/Z0-P01.feature: Scenario Nur Untergrenze filtert ab der Untergrenze", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P01.spec.ts
        name: "[Z0-P01] Nur Untergrenze filtert ab der Untergrenze"
    browser:
      route: "/cohort"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Kohortenbildung\""
        - "When I enter \"70\" in the \"Alter\" field \"Min\""
        - "And I leave the \"Alter\" field \"Max\" empty"
      expect: "Then every case in the result list has an age of at least \"70\" And no validation message is shown at the \"Alter\" field"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-COH-046
    title: "Z0-P01 — Eigene Obergrenze ohne vorheriges Löschen eingeben"
    statement: "Eigene Obergrenze ohne vorheriges Löschen eingeben: the \"Alter\" field \"Max\" contains \"85\"; every case in the result list has an age between \"70\" and \"85\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P01 (Altersfilter ohne automatisch eingetragene Obergrenze)", "acceptance/Z0/Z0-P01.feature: Scenario Eigene Obergrenze ohne vorheriges Löschen eingeben", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P01.spec.ts
        name: "[Z0-P01] Eigene Obergrenze ohne vorheriges Löschen eingeben"
    browser:
      route: "/cohort"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Kohortenbildung\""
        - "Given I have entered \"70\" in the \"Alter\" field \"Min\""
        - "When I type \"85\" into the \"Alter\" field \"Max\""
      expect: "Then the \"Alter\" field \"Max\" contains \"85\" And every case in the result list has an age between \"70\" and \"85\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-COH-047
    title: "Z0-P01 — Nur Obergrenze filtert bis zur Obergrenze"
    statement: "Nur Obergrenze filtert bis zur Obergrenze: the \"Alter\" field \"Min\" is empty; every case in the result list has an age of at most \"60\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P01 (Altersfilter ohne automatisch eingetragene Obergrenze)", "acceptance/Z0/Z0-P01.feature: Scenario Nur Obergrenze filtert bis zur Obergrenze", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P01.spec.ts
        name: "[Z0-P01] Nur Obergrenze filtert bis zur Obergrenze"
    browser:
      route: "/cohort"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Kohortenbildung\""
        - "When I enter \"60\" in the \"Alter\" field \"Max\""
      expect: "Then the \"Alter\" field \"Min\" is empty And every case in the result list has an age of at most \"60\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-COH-048
    title: "Z0-P02 — Schaltfläche der gespeicherten Suchen erklärt sich selbst"
    statement: "Schaltfläche der gespeicherten Suchen erklärt sich selbst: a tooltip reads \"Gespeicherte Kohorten anzeigen und laden\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P02 (Gespeicherte Kohorten erkennbar laden)", "acceptance/Z0/Z0-P02.feature: Scenario Schaltfläche der gespeicherten Suchen erklärt sich selbst", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P02.spec.ts
        name: "[Z0-P02] Schaltfläche der gespeicherten Suchen erklärt sich selbst"
    browser:
      route: "/cohort"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists with the \"Alter\" filter \"Min\" \"70\""
        - "And I open \"Kohortenbildung\""
        - "When I hover over the button \"Gespeicherte Suchen\""
      expect: "Then a tooltip reads \"Gespeicherte Kohorten anzeigen und laden\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-COH-049
    title: "Z0-P02 — Lade-Schaltfläche nennt Aktion und Kohorte"
    statement: "Lade-Schaltfläche nennt Aktion und Kohorte: the row \"Testkohorte\" has a button with the accessible name \"Kohorte „Testkohorte“ laden\"; hovering that button shows the tooltip \"Kohorte „Testkohorte“ laden\"; no button in the row \"Testkohorte\" is labelled only \"Ausführen\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P02 (Gespeicherte Kohorten erkennbar laden)", "acceptance/Z0/Z0-P02.feature: Scenario Lade-Schaltfläche nennt Aktion und Kohorte", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P02.spec.ts
        name: "[Z0-P02] Lade-Schaltfläche nennt Aktion und Kohorte"
    browser:
      route: "/cohort"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists with the \"Alter\" filter \"Min\" \"70\""
        - "And I open \"Kohortenbildung\""
        - "When I open \"Gespeicherte Suchen\""
      expect: "Then the row \"Testkohorte\" has a button with the accessible name \"Kohorte „Testkohorte“ laden\" And hovering that button shows the tooltip \"Kohorte „Testkohorte“ laden\" And no button in the row \"Testkohorte\" is labelled only \"Ausführen\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-COH-050
    title: "Z0-P02 — Laden ersetzt die aktuellen Filter durch die gespeicherten"
    statement: "Laden ersetzt die aktuellen Filter durch die gespeicherten: the \"Alter\" field \"Min\" contains \"70\"; the page shows the loaded cohort name \"Testkohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P02 (Gespeicherte Kohorten erkennbar laden)", "acceptance/Z0/Z0-P02.feature: Scenario Laden ersetzt die aktuellen Filter durch die gespeicherten", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P02.spec.ts
        name: "[Z0-P02] Laden ersetzt die aktuellen Filter durch die gespeicherten"
    browser:
      route: "/cohort"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists with the \"Alter\" filter \"Min\" \"70\""
        - "And I open \"Kohortenbildung\""
        - "Given I have entered \"50\" in the \"Alter\" field \"Min\""
        - "When I open \"Gespeicherte Suchen\""
        - "And I load the cohort \"Testkohorte\""
      expect: "Then the \"Alter\" field \"Min\" contains \"70\" And the page shows the loaded cohort name \"Testkohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-COH-051
    title: "Z0-P02 — Englische Oberfläche"
    statement: "Englische Oberfläche: a tooltip reads \"Show and load saved cohorts\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P02 (Gespeicherte Kohorten erkennbar laden)", "acceptance/Z0/Z0-P02.feature: Scenario Englische Oberfläche", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P02.spec.ts
        name: "[Z0-P02] Englische Oberfläche"
    browser:
      route: "/cohort"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists with the \"Alter\" filter \"Min\" \"70\""
        - "And I open \"Kohortenbildung\""
        - "Given the UI language is \"English\""
        - "When I hover over the button \"Saved Searches\""
      expect: "Then a tooltip reads \"Show and load saved cohorts\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

# ---- append to handoff/requirements/NAV.yaml
  - id: UIR-NAV-016
    title: "Z0-P18 — Fallsuche in der Navigation"
    statement: "Fallsuche in der Navigation: each of the \"4\" pages shows the search field \"Fall öffnen (Pseudonym)\" in the navigation."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P18 (Einzelfallansicht von jeder Seite aus öffnen)", "acceptance/Z0/Z0-P18.feature: Scenario Fallsuche in der Navigation", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P18.spec.ts
        name: "[Z0-P18] Fallsuche in der Navigation"
    browser:
      route: "/"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "When I open, one after another, \"Startseite\", \"Kohortenbildung\", \"Analyse\" and \"Datenqualität\""
      expect: "Then each of the \"4\" pages shows the search field \"Fall öffnen (Pseudonym)\" in the navigation"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-NAV-017
    title: "Z0-P18 — Fall über die Navigation öffnen"
    statement: "Fall über die Navigation öffnen: the \"Einzelfallansicht\" of that case opens."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P18 (Einzelfallansicht von jeder Seite aus öffnen)", "acceptance/Z0/Z0-P18.feature: Scenario Fall über die Navigation öffnen", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P18.spec.ts
        name: "[Z0-P18] Fall über die Navigation öffnen"
    browser:
      route: "/"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "Given I am on \"Analyse\""
        - "When I type the first \"8\" characters of an existing pseudonym into \"Fall öffnen (Pseudonym)\""
        - "And I choose that pseudonym from the suggestions"
      expect: "Then the \"Einzelfallansicht\" of that case opens"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-NAV-018
    title: "Z0-P18 — Nur berechtigte Fälle werden vorgeschlagen"
    statement: "Nur berechtigte Fälle werden vorgeschlagen: the suggestion list shows \"Kein Fall gefunden\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P18 (Einzelfallansicht von jeder Seite aus öffnen)", "acceptance/Z0/Z0-P18.feature: Scenario Nur berechtigte Fälle werden vorgeschlagen", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P18.spec.ts
        name: "[Z0-P18] Nur berechtigte Fälle werden vorgeschlagen"
    browser:
      route: "/"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "Given I am logged in as a user restricted to \"1\" site"
        - "When I type the first \"8\" characters of a pseudonym of another site into \"Fall öffnen (Pseudonym)\""
      expect: "Then the suggestion list shows \"Kein Fall gefunden\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

# ---- append to handoff/requirements/QUAL.yaml
  - id: UIR-QUAL-038
    title: "Z0-P14 — Einzelfallansicht als deutliche Schaltfläche"
    statement: "Einzelfallansicht als deutliche Schaltfläche: the case panel shows a button \"Vollständige Fallansicht\" in its header row next to the pseudonym; the button has the tooltip \"Einzelfallansicht mit Verläufen und Vergleich mit einer Kohorte öffnen\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P14 (Einzelfallansicht und Kohortenvergleich aus der Datenqualität auffindbar)", "acceptance/Z0/Z0-P14.feature: Scenario Einzelfallansicht als deutliche Schaltfläche", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P14.spec.ts
        name: "[Z0-P14] Einzelfallansicht als deutliche Schaltfläche"
    browser:
      route: "/quality"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Datenqualität\""
        - "And I select the first case in the case list"
      expect: "Then the case panel shows a button \"Vollständige Fallansicht\" in its header row next to the pseudonym And the button has the tooltip \"Einzelfallansicht mit Verläufen und Vergleich mit einer Kohorte öffnen\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-QUAL-039
    title: "Z0-P14 — Hinweis auf den Kohortenvergleich"
    statement: "Hinweis auf den Kohortenvergleich: the case panel shows the text \"In der vollständigen Fallansicht können Sie diesen Fall mit einer Kohorte vergleichen.\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P14 (Einzelfallansicht und Kohortenvergleich aus der Datenqualität auffindbar)", "acceptance/Z0/Z0-P14.feature: Scenario Hinweis auf den Kohortenvergleich", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P14.spec.ts
        name: "[Z0-P14] Hinweis auf den Kohortenvergleich"
    browser:
      route: "/quality"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Datenqualität\""
        - "And I select the first case in the case list"
      expect: "Then the case panel shows the text \"In der vollständigen Fallansicht können Sie diesen Fall mit einer Kohorte vergleichen.\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-QUAL-040
    title: "Z0-P14 — Einzelfallansicht öffnen"
    statement: "Einzelfallansicht öffnen: the \"Einzelfallansicht\" of the selected case opens; it shows the selector \"Vergleichskohorte wählen\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P14 (Einzelfallansicht und Kohortenvergleich aus der Datenqualität auffindbar)", "acceptance/Z0/Z0-P14.feature: Scenario Einzelfallansicht öffnen", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P14.spec.ts
        name: "[Z0-P14] Einzelfallansicht öffnen"
    browser:
      route: "/quality"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Datenqualität\""
        - "And I select the first case in the case list"
        - "When I click \"Vollständige Fallansicht\""
      expect: "Then the \"Einzelfallansicht\" of the selected case opens And it shows the selector \"Vergleichskohorte wählen\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-QUAL-041
    title: "Z0-P16 — Alle Filter in einem Filterbereich"
    statement: "Alle Filter in einem Filterbereich: one region labelled \"Filterkriterien\" contains the controls \"Zeitraum\", \"Prüfstatus\", \"Therapiestatus\", \"CRT-Wert\" and the search field \"Pseudonym suchen...\"; no filter control of the case list is placed outside the region \"Filterkriterien\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P16 (Filter der Datenqualität an einer Stelle)", "acceptance/Z0/Z0-P16.feature: Scenario Alle Filter in einem Filterbereich", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P16.spec.ts
        name: "[Z0-P16] Alle Filter in einem Filterbereich"
    browser:
      route: "/quality"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Datenqualität\""
      expect: "Then one region labelled \"Filterkriterien\" contains the controls \"Zeitraum\", \"Prüfstatus\", \"Therapiestatus\", \"CRT-Wert\" and the search field \"Pseudonym suchen...\" And no filter control of the case list is placed outside the region \"Filterkriterien\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-QUAL-042
    title: "Z0-P16 — Kohortenauswahl bleibt eine einzelne Schaltfläche"
    statement: "Kohortenauswahl bleibt eine einzelne Schaltfläche: exactly \"1\" control labelled \"Kohorte\" is shown; it is placed directly next to the region \"Filterkriterien\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P16 (Filter der Datenqualität an einer Stelle)", "acceptance/Z0/Z0-P16.feature: Scenario Kohortenauswahl bleibt eine einzelne Schaltfläche", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P16.spec.ts
        name: "[Z0-P16] Kohortenauswahl bleibt eine einzelne Schaltfläche"
    browser:
      route: "/quality"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Datenqualität\""
      expect: "Then exactly \"1\" control labelled \"Kohorte\" is shown And it is placed directly next to the region \"Filterkriterien\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-QUAL-043
    title: "Z0-P16 — Filter wirken weiterhin"
    statement: "Filter wirken weiterhin: every case in the case list carries the badge \"UB\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P16 (Filter der Datenqualität an einer Stelle)", "acceptance/Z0/Z0-P16.feature: Scenario Filter wirken weiterhin", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P16.spec.ts
        name: "[Z0-P16] Filter wirken weiterhin"
    browser:
      route: "/quality"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Datenqualität\""
        - "Given a saved cohort \"Testkohorte\" exists"
        - "When I choose \"Testkohorte\" in \"Kohorte\""
        - "And I choose \"Therapieunterbrecher\" in \"Therapiestatus\""
      expect: "Then every case in the case list carries the badge \"UB\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-QUAL-044
    title: "Z0-P24 — Bestätigen erklärt Wirkung und Geltungsbereich"
    statement: "Bestätigen erklärt Wirkung und Geltungsbereich: a tooltip contains \"Markiert diesen Messwert als geprüft und korrekt\"; the tooltip contains \"gilt nur für Ihr Benutzerkonto\"; the tooltip contains \"Die Daten im Quellsystem werden nicht verändert\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P24 (Erklärung von Bestätigen und Ausschließen in der Datenqualität)", "acceptance/Z0/Z0-P24.feature: Scenario Bestätigen erklärt Wirkung und Geltungsbereich", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P24.spec.ts
        name: "[Z0-P24] Bestätigen erklärt Wirkung und Geltungsbereich"
    browser:
      route: "/quality"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Datenqualität\""
        - "And I select the first case in the case list"
        - "When I hover over the first button \"Bestätigen\""
      expect: "Then a tooltip contains \"Markiert diesen Messwert als geprüft und korrekt\" And the tooltip contains \"gilt nur für Ihr Benutzerkonto\" And the tooltip contains \"Die Daten im Quellsystem werden nicht verändert\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-QUAL-045
    title: "Z0-P24 — Ausschließen erklärt Wirkung und Geltungsbereich"
    statement: "Ausschließen erklärt Wirkung und Geltungsbereich: a tooltip contains \"Dieser Fall wird in Ihren Kohortenanalysen nicht mehr berücksichtigt\"; the tooltip contains \"gilt nur für Ihr Benutzerkonto\"; the tooltip contains \"rückgängig\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P24 (Erklärung von Bestätigen und Ausschließen in der Datenqualität)", "acceptance/Z0/Z0-P24.feature: Scenario Ausschließen erklärt Wirkung und Geltungsbereich", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P24.spec.ts
        name: "[Z0-P24] Ausschließen erklärt Wirkung und Geltungsbereich"
    browser:
      route: "/quality"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Datenqualität\""
        - "And I select the first case in the case list"
        - "When I hover over the button \"Von Analysen ausschließen\""
      expect: "Then a tooltip contains \"Dieser Fall wird in Ihren Kohortenanalysen nicht mehr berücksichtigt\" And the tooltip contains \"gilt nur für Ihr Benutzerkonto\" And the tooltip contains \"rückgängig\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-QUAL-046
    title: "Z0-P24 — Erklärung per Tastatur erreichbar"
    statement: "Erklärung per Tastatur erreichbar: the same explanation is shown or announced as accessible description containing \"gilt nur für Ihr Benutzerkonto\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P24 (Erklärung von Bestätigen und Ausschließen in der Datenqualität)", "acceptance/Z0/Z0-P24.feature: Scenario Erklärung per Tastatur erreichbar", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P24.spec.ts
        name: "[Z0-P24] Erklärung per Tastatur erreichbar"
    browser:
      route: "/quality"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Datenqualität\""
        - "And I select the first case in the case list"
        - "When I move the keyboard focus to the button \"Von Analysen ausschließen\""
      expect: "Then the same explanation is shown or announced as accessible description containing \"gilt nur für Ihr Benutzerkonto\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-QUAL-047
    title: "Z0-P24 — Englische Oberfläche"
    statement: "Englische Oberfläche: a tooltip contains \"applies to your user account only\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P24 (Erklärung von Bestätigen und Ausschließen in der Datenqualität)", "acceptance/Z0/Z0-P24.feature: Scenario Englische Oberfläche", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P24.spec.ts
        name: "[Z0-P24] Englische Oberfläche"
    browser:
      route: "/quality"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Datenqualität\""
        - "And I select the first case in the case list"
        - "Given the UI language is \"English\""
        - "When I hover over the button \"Exclude from analyses\""
      expect: "Then a tooltip contains \"applies to your user account only\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-QUAL-048
    title: "Z0-P25 — Therapiestatus-Kennzeichen nutzen eine eigene Farbfamilie"
    statement: "Therapiestatus-Kennzeichen nutzen eine eigene Farbfamilie: the background colours of \"AB\" and \"UB\" differ from the colours used for \"auffällig\" and for \"Kritisch\"; \"AB\" and \"UB\" differ from each other."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P25 (Unterschiedliche Farben für Therapiestatus und auffällige/kritische Werte)", "acceptance/Z0/Z0-P25.feature: Scenario Therapiestatus-Kennzeichen nutzen eine eigene Farbfamilie", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P25.spec.ts
        name: "[Z0-P25] Therapiestatus-Kennzeichen nutzen eine eigene Farbfamilie"
    browser:
      route: "/quality"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Datenqualität\""
        - "Given the case list shows a case with the badge \"AB\" and a case with the badge \"UB\""
      expect: "Then the background colours of \"AB\" and \"UB\" differ from the colours used for \"auffällig\" and for \"Kritisch\" And \"AB\" and \"UB\" differ from each other"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-QUAL-049
    title: "Z0-P25 — Kennzeichen sind auch ohne Farbe unterscheidbar"
    statement: "Kennzeichen sind auch ohne Farbe unterscheidbar: the badge \"AB\" has the tooltip or accessible name \"Therapieabbrecher\"; the badge \"UB\" has the tooltip or accessible name \"Therapieunterbrecher\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P25 (Unterschiedliche Farben für Therapiestatus und auffällige/kritische Werte)", "acceptance/Z0/Z0-P25.feature: Scenario Kennzeichen sind auch ohne Farbe unterscheidbar", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P25.spec.ts
        name: "[Z0-P25] Kennzeichen sind auch ohne Farbe unterscheidbar"
    browser:
      route: "/quality"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Datenqualität\""
      expect: "Then the badge \"AB\" has the tooltip or accessible name \"Therapieabbrecher\" And the badge \"UB\" has the tooltip or accessible name \"Therapieunterbrecher\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-QUAL-050
    title: "Z0-P25 — Kein Verwechseln neben Werten"
    statement: "Kein Verwechseln neben Werten: the therapy status badge and the value status \"auffällig\" are clearly different colours in the case panel."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P25 (Unterschiedliche Farben für Therapiestatus und auffällige/kritische Werte)", "acceptance/Z0/Z0-P25.feature: Scenario Kein Verwechseln neben Werten", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P25.spec.ts
        name: "[Z0-P25] Kein Verwechseln neben Werten"
    visual: true
    browser:
      route: "/quality"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And I open \"Datenqualität\""
        - "When I select a case with the badge \"UB\" that also has an anomalous value"
      expect: "Then the therapy status badge and the value status \"auffällig\" are clearly different colours in the case panel"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

# ---- append to handoff/requirements/TRAJ.yaml
  - id: UIR-TRAJ-046
    title: "Z0-P03 — Veränderungsdarstellung CRT nennt Größe, Bezug und Einheit"
    statement: "Veränderungsdarstellung CRT nennt Größe, Bezug und Einheit: the y-axis title reads \"CRT-Veränderung zum Ausgangswert (µm)\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P03 (Selbsterklärende Y-Achse der Verläufe)", "acceptance/Z0/Z0-P03.feature: Scenario Veränderungsdarstellung CRT nennt Größe, Bezug und Einheit", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P03.spec.ts
        name: "[Z0-P03] Veränderungsdarstellung CRT nennt Größe, Bezug und Einheit"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I open the metric tab \"CRT\""
        - "Given the y-axis shows the change from baseline in µm"
      expect: "Then the y-axis title reads \"CRT-Veränderung zum Ausgangswert (µm)\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-047
    title: "Z0-P03 — Prozentuale Veränderung CRT"
    statement: "Prozentuale Veränderung CRT: the y-axis title reads \"CRT-Veränderung zum Ausgangswert (%)\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P03 (Selbsterklärende Y-Achse der Verläufe)", "acceptance/Z0/Z0-P03.feature: Scenario Prozentuale Veränderung CRT", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P03.spec.ts
        name: "[Z0-P03] Prozentuale Veränderung CRT"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I open the metric tab \"CRT\""
        - "When I set the y-axis to the percentage change in \"Diagramm-Anzeige\""
      expect: "Then the y-axis title reads \"CRT-Veränderung zum Ausgangswert (%)\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-048
    title: "Z0-P03 — Absolutwerte CRT"
    statement: "Absolutwerte CRT: the y-axis title reads \"Netzhautdicke (µm)\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P03 (Selbsterklärende Y-Achse der Verläufe)", "acceptance/Z0/Z0-P03.feature: Scenario Absolutwerte CRT", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P03.spec.ts
        name: "[Z0-P03] Absolutwerte CRT"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I open the metric tab \"CRT\""
        - "When I set the y-axis to absolute values in \"Diagramm-Anzeige\""
      expect: "Then the y-axis title reads \"Netzhautdicke (µm)\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-049
    title: "Z0-P03 — Veränderungsdarstellung Visus"
    statement: "Veränderungsdarstellung Visus: the y-axis title reads \"Visus-Veränderung zum Ausgangswert (logMAR)\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P03 (Selbsterklärende Y-Achse der Verläufe)", "acceptance/Z0/Z0-P03.feature: Scenario Veränderungsdarstellung Visus", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P03.spec.ts
        name: "[Z0-P03] Veränderungsdarstellung Visus"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I open the metric tab \"CRT\""
        - "When I open the metric tab \"Visus\""
      expect: "Then the y-axis title reads \"Visus-Veränderung zum Ausgangswert (logMAR)\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-050
    title: "Z0-P03 — Erklärung per Mouseover an der Y-Achse"
    statement: "Erklärung per Mouseover an der Y-Achse: a tooltip contains \"Ausgangswert\"; the tooltip contains \"erste Messung\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P03 (Selbsterklärende Y-Achse der Verläufe)", "acceptance/Z0/Z0-P03.feature: Scenario Erklärung per Mouseover an der Y-Achse", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P03.spec.ts
        name: "[Z0-P03] Erklärung per Mouseover an der Y-Achse"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I open the metric tab \"CRT\""
        - "When I hover over the info icon next to the y-axis title"
      expect: "Then a tooltip contains \"Ausgangswert\" And the tooltip contains \"erste Messung\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-051
    title: "Z0-P03 — Englische Oberfläche"
    statement: "Englische Oberfläche: the y-axis title reads \"CRT change from baseline (µm)\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P03 (Selbsterklärende Y-Achse der Verläufe)", "acceptance/Z0/Z0-P03.feature: Scenario Englische Oberfläche", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P03.spec.ts
        name: "[Z0-P03] Englische Oberfläche"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I open the metric tab \"CRT\""
        - "Given the UI language is \"English\""
      expect: "Then the y-axis title reads \"CRT change from baseline (µm)\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-052
    title: "Z0-P03 — Infosymbol verdeckt den Y-Achsentitel nicht"
    statement: "Infosymbol verdeckt den Y-Achsentitel nicht: in every chart card the info icon \"Erläuterung der Y-Achse\" stays at the upper end of the y-axis; the info icon \"Erläuterung der Y-Achse\" overlaps neither the y-axis title, nor the y-axis tick labels, nor the plot area; the y-axis title, e.g. \"Visus-Veränderung zum Ausgangswert (logMAR)\", is drawn in full inside its chart card, including the closing \")\"; the same holds with the UI language \"English\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P03 (Selbsterklärende Y-Achse der Verläufe)", "acceptance/Z0/Z0-P03.feature: Scenario Infosymbol verdeckt den Y-Achsentitel nicht", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P03.spec.ts
        name: "[Z0-P03] Infosymbol verdeckt den Y-Achsentitel nicht"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I open the metric tab \"CRT\""
        - "When I open each metric tab \"Visus\" and \"CRT\" with each y-axis setting \"Absolut\", \"Δ\" and \"Δ %\" in \"Diagramm-Anzeige\""
      expect: "Then in every chart card the info icon \"Erläuterung der Y-Achse\" stays at the upper end of the y-axis And the info icon \"Erläuterung der Y-Achse\" overlaps neither the y-axis title, nor the y-axis tick labels, nor the plot area And the y-axis title, e.g. \"Visus-Veränderung zum Ausgangswert (logMAR)\", is drawn in full inside its chart card, including the closing \")\" And the same holds with the UI language \"English\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-053
    title: "Z0-P04 — Gefilterte, nicht gespeicherte Kohorte erscheint in Verläufe"
    statement: "Gefilterte, nicht gespeicherte Kohorte erscheint in Verläufe: the \"Verläufe\" heading names the same cohort as the \"Kohortenanalyse\" header; the \"Verläufe\" view shows the same number of cases as \"Fälle in der aktuellen Kohorte\"; the text \"Keine Patient:innen in dieser Kohorte\" is not shown."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P04 (Ausgewählte Kohorte wird in den Verläufen dargestellt)", "acceptance/Z0/Z0-P04.feature: Scenario Gefilterte, nicht gespeicherte Kohorte erscheint in Verläufe", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P04.spec.ts
        name: "[Z0-P04] Gefilterte, nicht gespeicherte Kohorte erscheint in Verläufe"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "Given in \"Kohortenbildung\" I have entered \"70\" in the \"Alter\" field \"Min\""
        - "And I have opened the cohort analysis for this filter"
        - "And the \"Kohortenanalyse\" header shows the cohort name \"Gefilterte Kohorte\" with a case count"
        - "When I open the tab \"Verläufe\""
      expect: "Then the \"Verläufe\" heading names the same cohort as the \"Kohortenanalyse\" header And the \"Verläufe\" view shows the same number of cases as \"Fälle in der aktuellen Kohorte\" And the text \"Keine Patient:innen in dieser Kohorte\" is not shown"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-054
    title: "Z0-P04 — Gespeicherte Kohorte erscheint in Verläufe"
    statement: "Gespeicherte Kohorte erscheint in Verläufe: the \"Verläufe\" heading contains \"Testkohorte\"; the \"Verläufe\" view shows the same number of cases as \"Fälle in der aktuellen Kohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P04 (Ausgewählte Kohorte wird in den Verläufen dargestellt)", "acceptance/Z0/Z0-P04.feature: Scenario Gespeicherte Kohorte erscheint in Verläufe", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P04.spec.ts
        name: "[Z0-P04] Gespeicherte Kohorte erscheint in Verläufe"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "Given a saved cohort \"Testkohorte\" exists"
        - "When I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
      expect: "Then the \"Verläufe\" heading contains \"Testkohorte\" And the \"Verläufe\" view shows the same number of cases as \"Fälle in der aktuellen Kohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-055
    title: "Z0-P04 — Kohorte bleibt beim Wechsel zwischen Aggregiert und Verläufe erhalten"
    statement: "Kohorte bleibt beim Wechsel zwischen Aggregiert und Verläufe erhalten: the \"Kohortenanalyse\" header still shows \"Gefilterte Kohorte\"; the \"Verläufe\" view shows the same number of cases as \"Fälle in der aktuellen Kohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P04 (Ausgewählte Kohorte wird in den Verläufen dargestellt)", "acceptance/Z0/Z0-P04.feature: Scenario Kohorte bleibt beim Wechsel zwischen Aggregiert und Verläufe erhalten", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P04.spec.ts
        name: "[Z0-P04] Kohorte bleibt beim Wechsel zwischen Aggregiert und Verläufe erhalten"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "Given in \"Kohortenbildung\" I have entered \"70\" in the \"Alter\" field \"Min\""
        - "And I have opened the cohort analysis for this filter"
        - "When I open the tab \"Verläufe\""
        - "And I open the tab \"Aggregiert\""
        - "And I open the tab \"Verläufe\""
      expect: "Then the \"Kohortenanalyse\" header still shows \"Gefilterte Kohorte\" And the \"Verläufe\" view shows the same number of cases as \"Fälle in der aktuellen Kohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-056
    title: "Z0-P04 — Verläufe-Überschrift nennt die aktive Kohorte wie der Kopf"
    statement: "Verläufe-Überschrift nennt die aktive Kohorte wie der Kopf: the \"Verläufe\" heading reads \"Testkohorte\", the same text as after \"Aktive Kohorte: \" in the \"Kohortenanalyse\" header; the \"Verläufe\" heading does not contain \"Outcomes\"; the texts \"Gespeicherte Kohorte\" and \"Ad-hoc-Filter\" are not shown; with the UI language \"English\" the \"Verläufe\" heading reads \"Testkohorte\" and does not contain \"Outcomes\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P04 (Ausgewählte Kohorte wird in den Verläufen dargestellt)", "acceptance/Z0/Z0-P04.feature: Scenario Verläufe-Überschrift nennt die aktive Kohorte wie der Kopf", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P04.spec.ts
        name: "[Z0-P04] Verläufe-Überschrift nennt die aktive Kohorte wie der Kopf"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "Given a saved cohort \"Testkohorte\" exists"
        - "When I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
      expect: "Then the \"Verläufe\" heading reads \"Testkohorte\", the same text as after \"Aktive Kohorte: \" in the \"Kohortenanalyse\" header And the \"Verläufe\" heading does not contain \"Outcomes\" And the texts \"Gespeicherte Kohorte\" and \"Ad-hoc-Filter\" are not shown And with the UI language \"English\" the \"Verläufe\" heading reads \"Testkohorte\" and does not contain \"Outcomes\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-057
    title: "Z0-P04 — Verläufe-Überschrift einer gefilterten Kohorte und ohne Kohorte"
    statement: "Verläufe-Überschrift einer gefilterten Kohorte und ohne Kohorte: the \"Verläufe\" heading starts with \"Gefilterte Kohorte\", the same text as after \"Aktive Kohorte: \" in the \"Kohortenanalyse\" header; When I open \"Analyse\" from the navigation without choosing a cohort; I open the tab \"Verläufe\"; the \"Verläufe\" heading reads \"Alle Patienten\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P04 (Ausgewählte Kohorte wird in den Verläufen dargestellt)", "acceptance/Z0/Z0-P04.feature: Scenario Verläufe-Überschrift einer gefilterten Kohorte und ohne Kohorte", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P04.spec.ts
        name: "[Z0-P04] Verläufe-Überschrift einer gefilterten Kohorte und ohne Kohorte"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "Given in \"Kohortenbildung\" I have entered \"70\" in the \"Alter\" field \"Min\""
        - "And I have opened the cohort analysis for this filter"
        - "When I open the tab \"Verläufe\""
      expect: "Then the \"Verläufe\" heading starts with \"Gefilterte Kohorte\", the same text as after \"Aktive Kohorte: \" in the \"Kohortenanalyse\" header When I open \"Analyse\" from the navigation without choosing a cohort And I open the tab \"Verläufe\" Then the \"Verläufe\" heading reads \"Alle Patienten\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-058
    title: "Z0-P04 — Unverändert geladene gespeicherte Kohorte behält ihren Namen"
    statement: "Unverändert geladene gespeicherte Kohorte behält ihren Namen: the \"Kohortenanalyse\" header reads \"Aktive Kohorte: Testkohorte\"; after opening the tab \"Verläufe\" the \"Verläufe\" heading reads \"Testkohorte\"; When in \"Kohortenbildung\" I load \"Testkohorte\", change one of its filters and click \"Kohorte analysieren\"; the \"Kohortenanalyse\" header starts with \"Aktive Kohorte: Gefilterte Kohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P04 (Ausgewählte Kohorte wird in den Verläufen dargestellt)", "acceptance/Z0/Z0-P04.feature: Scenario Unverändert geladene gespeicherte Kohorte behält ihren Namen", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P04.spec.ts
        name: "[Z0-P04] Unverändert geladene gespeicherte Kohorte behält ihren Namen"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "Given a saved cohort \"Testkohorte\" exists"
        - "And in \"Kohortenbildung\" I have loaded \"Testkohorte\" without changing its filters"
        - "When I click \"Kohorte analysieren\""
      expect: "Then the \"Kohortenanalyse\" header reads \"Aktive Kohorte: Testkohorte\" And after opening the tab \"Verläufe\" the \"Verläufe\" heading reads \"Testkohorte\" When in \"Kohortenbildung\" I load \"Testkohorte\", change one of its filters and click \"Kohorte analysieren\" Then the \"Kohortenanalyse\" header starts with \"Aktive Kohorte: Gefilterte Kohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-059
    title: "Z0-P05 — Grundgesamtheit ist ohne eigene Kohortenbildung wählbar"
    statement: "Grundgesamtheit ist ohne eigene Kohortenbildung wählbar: the drawer \"Kohorten vergleichen\" lists \"Alle Patienten\" as its first comparison option; the option \"Alle Patienten\" shows the number of patients of all accessible cases."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P05 (Grundgesamtheit als Standard im Kohortenvergleich der Verläufe)", "acceptance/Z0/Z0-P05.feature: Scenario Grundgesamtheit ist ohne eigene Kohortenbildung wählbar", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P05.spec.ts
        name: "[Z0-P05] Grundgesamtheit ist ohne eigene Kohortenbildung wählbar"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "When I click \"Kohorten vergleichen\""
      expect: "Then the drawer \"Kohorten vergleichen\" lists \"Alle Patienten\" as its first comparison option And the option \"Alle Patienten\" shows the number of patients of all accessible cases"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-060
    title: "Z0-P05 — Grundgesamtheit ist beim ersten Öffnen vorausgewählt"
    statement: "Grundgesamtheit ist beim ersten Öffnen vorausgewählt: the option \"Alle Patienten\" is selected; the view shows \"2 Kohorten verglichen\"; the legend contains \"Testkohorte\" and \"Alle Patienten\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P05 (Grundgesamtheit als Standard im Kohortenvergleich der Verläufe)", "acceptance/Z0/Z0-P05.feature: Scenario Grundgesamtheit ist beim ersten Öffnen vorausgewählt", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P05.spec.ts
        name: "[Z0-P05] Grundgesamtheit ist beim ersten Öffnen vorausgewählt"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "When I click \"Kohorten vergleichen\""
      expect: "Then the option \"Alle Patienten\" is selected And the view shows \"2 Kohorten verglichen\" And the legend contains \"Testkohorte\" and \"Alle Patienten\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-061
    title: "Z0-P05 — Grundgesamtheit lässt sich wieder abwählen"
    statement: "Grundgesamtheit lässt sich wieder abwählen: the option \"Alle Patienten\" is not selected; the text \"2 Kohorten verglichen\" is not shown."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P05 (Grundgesamtheit als Standard im Kohortenvergleich der Verläufe)", "acceptance/Z0/Z0-P05.feature: Scenario Grundgesamtheit lässt sich wieder abwählen", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P05.spec.ts
        name: "[Z0-P05] Grundgesamtheit lässt sich wieder abwählen"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "Given I have opened \"Kohorten vergleichen\""
        - "When I deselect \"Alle Patienten\""
      expect: "Then the option \"Alle Patienten\" is not selected And the text \"2 Kohorten verglichen\" is not shown"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-062
    title: "Z0-P05 — Gleiche Bezeichnung wie in der Einzelfallansicht"
    statement: "Gleiche Bezeichnung wie in der Einzelfallansicht: the drawer lists \"All patients\" as its first comparison option."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P05 (Grundgesamtheit als Standard im Kohortenvergleich der Verläufe)", "acceptance/Z0/Z0-P05.feature: Scenario Gleiche Bezeichnung wie in der Einzelfallansicht", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P05.spec.ts
        name: "[Z0-P05] Gleiche Bezeichnung wie in der Einzelfallansicht"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "Given the UI language is \"English\""
        - "When I click \"Compare cohorts\""
      expect: "Then the drawer lists \"All patients\" as its first comparison option"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-063
    title: "Z0-P06 — Einstellungen überstehen den Wechsel zur Kohortenbildung"
    statement: "Einstellungen überstehen den Wechsel zur Kohortenbildung: \"Diagramm-Anzeige\" shows the x-axis \"Anzahl Behandlungen\" selected; \"Streuband (IQR)\" is unticked."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P06 (Diagramm-Einstellungen der Verläufe bleiben in der Sitzung erhalten)", "acceptance/Z0/Z0-P06.feature: Scenario Einstellungen überstehen den Wechsel zur Kohortenbildung", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P06.spec.ts
        name: "[Z0-P06] Einstellungen überstehen den Wechsel zur Kohortenbildung"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And in \"Diagramm-Anzeige\" I set the x-axis to \"Anzahl Behandlungen\""
        - "And in \"Diagramm-Anzeige\" I untick \"Streuband (IQR)\""
        - "When I open \"Kohortenbildung\""
        - "And I return to the tab \"Verläufe\" of the cohort analysis for \"Testkohorte\""
      expect: "Then \"Diagramm-Anzeige\" shows the x-axis \"Anzahl Behandlungen\" selected And \"Streuband (IQR)\" is unticked"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-064
    title: "Z0-P06 — Einstellungen gelten auch für eine neu gewählte Kohorte"
    statement: "Einstellungen gelten auch für eine neu gewählte Kohorte: \"Diagramm-Anzeige\" shows the x-axis \"Anzahl Behandlungen\" selected; \"Streuband (IQR)\" is unticked."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P06 (Diagramm-Einstellungen der Verläufe bleiben in der Sitzung erhalten)", "acceptance/Z0/Z0-P06.feature: Scenario Einstellungen gelten auch für eine neu gewählte Kohorte", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P06.spec.ts
        name: "[Z0-P06] Einstellungen gelten auch für eine neu gewählte Kohorte"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And in \"Diagramm-Anzeige\" I set the x-axis to \"Anzahl Behandlungen\""
        - "And in \"Diagramm-Anzeige\" I untick \"Streuband (IQR)\""
        - "When I open \"Kohortenbildung\""
        - "And I open the cohort analysis for \"Vergleichskohorte\""
        - "And I open the tab \"Verläufe\""
      expect: "Then \"Diagramm-Anzeige\" shows the x-axis \"Anzahl Behandlungen\" selected And \"Streuband (IQR)\" is unticked"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-065
    title: "Z0-P06 — Einstellungen überstehen den Wechsel zum Tab Aggregiert"
    statement: "Einstellungen überstehen den Wechsel zum Tab Aggregiert: \"Diagramm-Anzeige\" shows the x-axis \"Anzahl Behandlungen\" selected; \"Streuband (IQR)\" is unticked."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P06 (Diagramm-Einstellungen der Verläufe bleiben in der Sitzung erhalten)", "acceptance/Z0/Z0-P06.feature: Scenario Einstellungen überstehen den Wechsel zum Tab Aggregiert", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P06.spec.ts
        name: "[Z0-P06] Einstellungen überstehen den Wechsel zum Tab Aggregiert"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And in \"Diagramm-Anzeige\" I set the x-axis to \"Anzahl Behandlungen\""
        - "And in \"Diagramm-Anzeige\" I untick \"Streuband (IQR)\""
        - "When I open the tab \"Aggregiert\""
        - "And I open the tab \"Verläufe\""
      expect: "Then \"Diagramm-Anzeige\" shows the x-axis \"Anzahl Behandlungen\" selected And \"Streuband (IQR)\" is unticked"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-066
    title: "Z0-P07 — Streuband im Vergleich ausblenden"
    statement: "Streuband im Vergleich ausblenden: each chart panel shows \"0\" IQR bands."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P07 (Streuband-Schalter wirkt auch im Kohortenvergleich)", "acceptance/Z0/Z0-P07.feature: Scenario Streuband im Vergleich ausblenden", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P07.spec.ts
        name: "[Z0-P07] Streuband im Vergleich ausblenden"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I compare \"Testkohorte\" with \"Vergleichskohorte\""
        - "And I open the metric tab \"CRT\""
        - "Given \"Streuband (IQR)\" is ticked"
        - "When I untick \"Streuband (IQR)\" in \"Diagramm-Anzeige\""
      expect: "Then each chart panel shows \"0\" IQR bands"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-067
    title: "Z0-P07 — Streuband im Vergleich einblenden"
    statement: "Streuband im Vergleich einblenden: each chart panel shows \"2\" IQR bands, one per cohort; each band has the legend colour of its cohort \"Testkohorte\" or \"Vergleichskohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P07 (Streuband-Schalter wirkt auch im Kohortenvergleich)", "acceptance/Z0/Z0-P07.feature: Scenario Streuband im Vergleich einblenden", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P07.spec.ts
        name: "[Z0-P07] Streuband im Vergleich einblenden"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I compare \"Testkohorte\" with \"Vergleichskohorte\""
        - "And I open the metric tab \"CRT\""
        - "Given \"Streuband (IQR)\" is unticked"
        - "When I tick \"Streuband (IQR)\" in \"Diagramm-Anzeige\""
      expect: "Then each chart panel shows \"2\" IQR bands, one per cohort And each band has the legend colour of its cohort \"Testkohorte\" or \"Vergleichskohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-068
    title: "Z0-P07 — Einzelne Kohorte unverändert"
    statement: "Einzelne Kohorte unverändert: each chart panel shows \"0\" IQR bands; after ticking \"Streuband (IQR)\" each chart panel shows \"1\" IQR band."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P07 (Streuband-Schalter wirkt auch im Kohortenvergleich)", "acceptance/Z0/Z0-P07.feature: Scenario Einzelne Kohorte unverändert", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P07.spec.ts
        name: "[Z0-P07] Einzelne Kohorte unverändert"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I compare \"Testkohorte\" with \"Vergleichskohorte\""
        - "And I open the metric tab \"CRT\""
        - "Given I click \"Einzelne Kohorte anzeigen\""
        - "When I untick \"Streuband (IQR)\" in \"Diagramm-Anzeige\""
      expect: "Then each chart panel shows \"0\" IQR bands And after ticking \"Streuband (IQR)\" each chart panel shows \"1\" IQR band"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-069
    title: "Z0-P08 — Kopfzeile des Mouseovers nennt Achse und x-Wert"
    statement: "Kopfzeile des Mouseovers nennt Achse und x-Wert: the tooltip heading reads \"Anzahl Behandlungen: 5\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P08 (Mouseover der Verläufe wie in der Einzelfallansicht)", "acceptance/Z0/Z0-P08.feature: Scenario Kopfzeile des Mouseovers nennt Achse und x-Wert", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P08.spec.ts
        name: "[Z0-P08] Kopfzeile des Mouseovers nennt Achse und x-Wert"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I compare \"Testkohorte\" with \"Vergleichskohorte\""
        - "And I open the metric tab \"CRT\""
        - "And in \"Diagramm-Anzeige\" I set the x-axis to \"Anzahl Behandlungen\""
        - "When I hover over the median point at x = 5 of \"Testkohorte\""
      expect: "Then the tooltip heading reads \"Anzahl Behandlungen: 5\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-070
    title: "Z0-P08 — Zeilen des Mouseovers sind beschriftet und der Kohorte zugeordnet"
    statement: "Zeilen des Mouseovers sind beschriftet und der Kohorte zugeordnet: the tooltip has a row starting with \"Testkohorte · Median\"; that row shows a value with the unit \"µm\"; the row \"Testkohorte · Median\" has the legend colour of \"Testkohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P08 (Mouseover der Verläufe wie in der Einzelfallansicht)", "acceptance/Z0/Z0-P08.feature: Scenario Zeilen des Mouseovers sind beschriftet und der Kohorte zugeordnet", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P08.spec.ts
        name: "[Z0-P08] Zeilen des Mouseovers sind beschriftet und der Kohorte zugeordnet"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I compare \"Testkohorte\" with \"Vergleichskohorte\""
        - "And I open the metric tab \"CRT\""
        - "And in \"Diagramm-Anzeige\" I set the x-axis to \"Anzahl Behandlungen\""
        - "When I hover over the median point at x = 5 of \"Testkohorte\""
      expect: "Then the tooltip has a row starting with \"Testkohorte · Median\" And that row shows a value with the unit \"µm\" And the row \"Testkohorte · Median\" has the legend colour of \"Testkohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-071
    title: "Z0-P08 — Exakter Messpunkt bei ganzzahliger Behandlungsanzahl"
    statement: "Exakter Messpunkt bei ganzzahliger Behandlungsanzahl: a median point of \"Testkohorte\" is highlighted at exactly x = \"5\"; no median point of \"Testkohorte\" lies between x = \"4\" and x = \"5\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P08 (Mouseover der Verläufe wie in der Einzelfallansicht)", "acceptance/Z0/Z0-P08.feature: Scenario Exakter Messpunkt bei ganzzahliger Behandlungsanzahl", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P08.spec.ts
        name: "[Z0-P08] Exakter Messpunkt bei ganzzahliger Behandlungsanzahl"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I compare \"Testkohorte\" with \"Vergleichskohorte\""
        - "And I open the metric tab \"CRT\""
        - "And in \"Diagramm-Anzeige\" I set the x-axis to \"Anzahl Behandlungen\""
        - "When I hover over the chart at x = 5"
      expect: "Then a median point of \"Testkohorte\" is highlighted at exactly x = \"5\" And no median point of \"Testkohorte\" lies between x = \"4\" and x = \"5\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-072
    title: "Z0-P08 — Zeitachse im Mouseover"
    statement: "Zeitachse im Mouseover: the tooltip heading starts with \"Tage seit Baseline:\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P08 (Mouseover der Verläufe wie in der Einzelfallansicht)", "acceptance/Z0/Z0-P08.feature: Scenario Zeitachse im Mouseover", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P08.spec.ts
        name: "[Z0-P08] Zeitachse im Mouseover"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I compare \"Testkohorte\" with \"Vergleichskohorte\""
        - "And I open the metric tab \"CRT\""
        - "And in \"Diagramm-Anzeige\" I set the x-axis to \"Anzahl Behandlungen\""
        - "Given in \"Diagramm-Anzeige\" I set the x-axis to \"Tage seit Baseline\""
        - "When I hover over any median point of \"Testkohorte\""
      expect: "Then the tooltip heading starts with \"Tage seit Baseline:\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-073
    title: "Z0-P08 — Hervorhebung des Messpunkts wie in der Einzelfallansicht"
    statement: "Hervorhebung des Messpunkts wie in der Einzelfallansicht: the hovered point is visibly enlarged like the active point in the \"Einzelfallansicht\"; the tooltip uses the same box layout as the tooltip of the \"Einzelfallansicht\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P08 (Mouseover der Verläufe wie in der Einzelfallansicht)", "acceptance/Z0/Z0-P08.feature: Scenario Hervorhebung des Messpunkts wie in der Einzelfallansicht", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P08.spec.ts
        name: "[Z0-P08] Hervorhebung des Messpunkts wie in der Einzelfallansicht"
    visual: true
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And saved cohorts \"Testkohorte\" and \"Vergleichskohorte\" exist"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I compare \"Testkohorte\" with \"Vergleichskohorte\""
        - "And I open the metric tab \"CRT\""
        - "And in \"Diagramm-Anzeige\" I set the x-axis to \"Anzahl Behandlungen\""
        - "When I hover over a median point of \"Testkohorte\""
      expect: "Then the hovered point is visibly enlarged like the active point in the \"Einzelfallansicht\" And the tooltip uses the same box layout as the tooltip of the \"Einzelfallansicht\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-074
    title: "Z0-P10 — Jeder Kennzahl-Tab zeigt die ausgewählte Kohorte"
    statement: "Jeder Kennzahl-Tab zeigt die ausgewählte Kohorte: each of the \"4\" tabs shows the same number of patients as the \"Kohortenanalyse\" header; none of them shows the text \"Keine Patient:innen in dieser Kohorte\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P10 (Alle Kennzahlen der Verläufe verwenden die ausgewählte Kohorte)", "acceptance/Z0/Z0-P10.feature: Scenario Jeder Kennzahl-Tab zeigt die ausgewählte Kohorte", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P10.spec.ts
        name: "[Z0-P10] Jeder Kennzahl-Tab zeigt die ausgewählte Kohorte"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And in \"Kohortenbildung\" I have entered \"70\" in the \"Alter\" field \"Min\""
        - "And I have opened the cohort analysis for this filter"
        - "And I open the tab \"Verläufe\""
        - "When I open, one after another, the metric tabs \"Visus\", \"CRT\", \"Behandlungsintervall\" and \"Responder\""
      expect: "Then each of the \"4\" tabs shows the same number of patients as the \"Kohortenanalyse\" header And none of them shows the text \"Keine Patient:innen in dieser Kohorte\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-075
    title: "Z0-P10 — Rohdaten enthalten nur Fälle der ausgewählten Kohorte"
    statement: "Rohdaten enthalten nur Fälle der ausgewählten Kohorte: every pseudonym in the raw data table belongs to a case aged at least \"70\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P10 (Alle Kennzahlen der Verläufe verwenden die ausgewählte Kohorte)", "acceptance/Z0/Z0-P10.feature: Scenario Rohdaten enthalten nur Fälle der ausgewählten Kohorte", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P10.spec.ts
        name: "[Z0-P10] Rohdaten enthalten nur Fälle der ausgewählten Kohorte"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And in \"Kohortenbildung\" I have entered \"70\" in the \"Alter\" field \"Min\""
        - "And I have opened the cohort analysis for this filter"
        - "And I open the tab \"Verläufe\""
        - "When I click \"Rohdaten anzeigen\""
      expect: "Then every pseudonym in the raw data table belongs to a case aged at least \"70\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-076
    title: "Z0-P11 — Hilfe-Schaltfläche im Verläufe-Tab"
    statement: "Hilfe-Schaltfläche im Verläufe-Tab: a button with the accessible name \"Hilfe zu Verläufen\" is visible next to \"Diagramm-Anzeige\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P11 (Hilfe erklärt die Möglichkeiten des Verläufe-Tabs)", "acceptance/Z0/Z0-P11.feature: Scenario Hilfe-Schaltfläche im Verläufe-Tab", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P11.spec.ts
        name: "[Z0-P11] Hilfe-Schaltfläche im Verläufe-Tab"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
      expect: "Then a button with the accessible name \"Hilfe zu Verläufen\" is visible next to \"Diagramm-Anzeige\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-077
    title: "Z0-P11 — Hilfe erklärt Einzelfallauswahl, Vergleich und Anzeige"
    statement: "Hilfe erklärt Einzelfallauswahl, Vergleich und Anzeige: a dialog \"Hilfe zu Verläufen\" opens; it explains how to open a single case and contains \"Einzelfallansicht\"; it contains \"Kohorten vergleichen\"; it contains \"Diagramm-Anzeige\"; it contains \"Rohdaten anzeigen\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P11 (Hilfe erklärt die Möglichkeiten des Verläufe-Tabs)", "acceptance/Z0/Z0-P11.feature: Scenario Hilfe erklärt Einzelfallauswahl, Vergleich und Anzeige", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P11.spec.ts
        name: "[Z0-P11] Hilfe erklärt Einzelfallauswahl, Vergleich und Anzeige"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "When I click \"Hilfe zu Verläufen\""
      expect: "Then a dialog \"Hilfe zu Verläufen\" opens And it explains how to open a single case and contains \"Einzelfallansicht\" And it contains \"Kohorten vergleichen\" And it contains \"Diagramm-Anzeige\" And it contains \"Rohdaten anzeigen\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-078
    title: "Z0-P11 — Hilfe schließen"
    statement: "Hilfe schließen: the dialog \"Hilfe zu Verläufen\" is closed; the focus returns to the button \"Hilfe zu Verläufen\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P11 (Hilfe erklärt die Möglichkeiten des Verläufe-Tabs)", "acceptance/Z0/Z0-P11.feature: Scenario Hilfe schließen", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P11.spec.ts
        name: "[Z0-P11] Hilfe schließen"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "Given the dialog \"Hilfe zu Verläufen\" is open"
        - "When I press \"Escape\""
      expect: "Then the dialog \"Hilfe zu Verläufen\" is closed And the focus returns to the button \"Hilfe zu Verläufen\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-079
    title: "Z0-P11 — Englische Oberfläche"
    statement: "Englische Oberfläche: a dialog \"Help on trajectories\" opens."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P11 (Hilfe erklärt die Möglichkeiten des Verläufe-Tabs)", "acceptance/Z0/Z0-P11.feature: Scenario Englische Oberfläche", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P11.spec.ts
        name: "[Z0-P11] Englische Oberfläche"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "Given the UI language is \"English\""
        - "When I click \"Help on trajectories\""
      expect: "Then a dialog \"Help on trajectories\" opens"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-080
    title: "Z0-P12 — Option zum Hervorheben"
    statement: "Option zum Hervorheben: a checkbox \"Fälle mit kritischen Werten hervorheben\" is shown; \"Fälle mit kritischen Werten hervorheben\" is unticked by default."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P12 (Fälle mit kritischen Werten in den Verläufen hervorheben)", "acceptance/Z0/Z0-P12.feature: Scenario Option zum Hervorheben", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P12.spec.ts
        name: "[Z0-P12] Option zum Hervorheben"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists that contains at least \"1\" case with a CRT above \"400\" µm"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I open the metric tab \"CRT\""
        - "When I open \"Diagramm-Anzeige\""
      expect: "Then a checkbox \"Fälle mit kritischen Werten hervorheben\" is shown And \"Fälle mit kritischen Werten hervorheben\" is unticked by default"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-081
    title: "Z0-P12 — Kritische Fälle werden hervorgehoben"
    statement: "Kritische Fälle werden hervorgehoben: the chart shows as many highlighted per-patient curves as the number before \"Fälle mit kritischen Werten (CRT > 400 µm)\"; the legend contains \"Fälle mit kritischen Werten\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P12 (Fälle mit kritischen Werten in den Verläufen hervorheben)", "acceptance/Z0/Z0-P12.feature: Scenario Kritische Fälle werden hervorgehoben", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P12.spec.ts
        name: "[Z0-P12] Kritische Fälle werden hervorgehoben"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists that contains at least \"1\" case with a CRT above \"400\" µm"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I open the metric tab \"CRT\""
        - "When I tick \"Fälle mit kritischen Werten hervorheben\" in \"Diagramm-Anzeige\""
      expect: "Then the chart shows as many highlighted per-patient curves as the number before \"Fälle mit kritischen Werten (CRT > 400 µm)\" And the legend contains \"Fälle mit kritischen Werten\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-082
    title: "Z0-P12 — Hervorgehobenen Fall öffnen"
    statement: "Hervorgehobenen Fall öffnen: the \"Einzelfallansicht\" of that patient opens; its CRT chart contains a value above \"400\" µm."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P12 (Fälle mit kritischen Werten in den Verläufen hervorheben)", "acceptance/Z0/Z0-P12.feature: Scenario Hervorgehobenen Fall öffnen", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P12.spec.ts
        name: "[Z0-P12] Hervorgehobenen Fall öffnen"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists that contains at least \"1\" case with a CRT above \"400\" µm"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I open the metric tab \"CRT\""
        - "Given \"Fälle mit kritischen Werten hervorheben\" is ticked"
        - "When I click a measurement point of a highlighted curve"
      expect: "Then the \"Einzelfallansicht\" of that patient opens And its CRT chart contains a value above \"400\" µm"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-083
    title: "Z0-P13 — Hinweis ohne Interaktion sichtbar"
    statement: "Hinweis ohne Interaktion sichtbar: the text \"Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.\" is visible directly above the chart."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P13 (Sichtbarer Hinweis zur Einzelfallauswahl in den Verläufen)", "acceptance/Z0/Z0-P13.feature: Scenario Hinweis ohne Interaktion sichtbar", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P13.spec.ts
        name: "[Z0-P13] Hinweis ohne Interaktion sichtbar"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "Given \"Individuelle Kurven\" is ticked in \"Diagramm-Anzeige\""
      expect: "Then the text \"Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.\" is visible directly above the chart"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-084
    title: "Z0-P13 — Hinweis bei ausgeblendeten Einzelverläufen"
    statement: "Hinweis bei ausgeblendeten Einzelverläufen: the hint reads \"Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P13 (Sichtbarer Hinweis zur Einzelfallauswahl in den Verläufen)", "acceptance/Z0/Z0-P13.feature: Scenario Hinweis bei ausgeblendeten Einzelverläufen", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P13.spec.ts
        name: "[Z0-P13] Hinweis bei ausgeblendeten Einzelverläufen"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "Given \"Individuelle Kurven\" and \"Streupunkte\" are unticked in \"Diagramm-Anzeige\""
      expect: "Then the hint reads \"Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-085
    title: "Z0-P13 — Englische Oberfläche"
    statement: "Englische Oberfläche: the text \"Click a curve or a measurement point to open the case view.\" is visible directly above the chart."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P13 (Sichtbarer Hinweis zur Einzelfallauswahl in den Verläufen)", "acceptance/Z0/Z0-P13.feature: Scenario Englische Oberfläche", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P13.spec.ts
        name: "[Z0-P13] Englische Oberfläche"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "Given the UI language is \"English\""
        - "And \"Per-patient curves\" is ticked in \"Chart display\""
      expect: "Then the text \"Click a curve or a measurement point to open the case view.\" is visible directly above the chart"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-086
    title: "Z0-P19 — Pseudonyme in den Rohdaten sind Links"
    statement: "Pseudonyme in den Rohdaten sind Links: each value in the column \"Pseudonym\" is a link."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P19 (Einzelfälle über die Rohdaten der Verläufe auswählen)", "acceptance/Z0/Z0-P19.feature: Scenario Pseudonyme in den Rohdaten sind Links", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P19.spec.ts
        name: "[Z0-P19] Pseudonyme in den Rohdaten sind Links"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I click \"Rohdaten anzeigen\""
      expect: "Then each value in the column \"Pseudonym\" is a link"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-087
    title: "Z0-P19 — Einzelfallansicht aus den Rohdaten öffnen"
    statement: "Einzelfallansicht aus den Rohdaten öffnen: the \"Einzelfallansicht\" of that case opens; its header shows the pseudonym from the column \"Pseudonym\" of that row."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P19 (Einzelfälle über die Rohdaten der Verläufe auswählen)", "acceptance/Z0/Z0-P19.feature: Scenario Einzelfallansicht aus den Rohdaten öffnen", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P19.spec.ts
        name: "[Z0-P19] Einzelfallansicht aus den Rohdaten öffnen"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I click \"Rohdaten anzeigen\""
        - "When I click the pseudonym in the first row of the raw data table"
      expect: "Then the \"Einzelfallansicht\" of that case opens And its header shows the pseudonym from the column \"Pseudonym\" of that row"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-088
    title: "Z0-P19 — CSV-Export bleibt unverändert"
    statement: "CSV-Export bleibt unverändert: the exported file has the column \"Pseudonym\" as before; the column \"Pseudonym\" contains plain text without link markup such as \"http\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P19 (Einzelfälle über die Rohdaten der Verläufe auswählen)", "acceptance/Z0/Z0-P19.feature: Scenario CSV-Export bleibt unverändert", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P19.spec.ts
        name: "[Z0-P19] CSV-Export bleibt unverändert"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And I click \"Rohdaten anzeigen\""
        - "When I click \"CSV exportieren\""
      expect: "Then the exported file has the column \"Pseudonym\" as before And the column \"Pseudonym\" contains plain text without link markup such as \"http\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-089
    title: "Z0-P20 — Mouseover eines Einzelverlaufs nennt Pseudonym und Aktion"
    statement: "Mouseover eines Einzelverlaufs nennt Pseudonym und Aktion: the tooltip shows the pseudonym of that patient after \"Patient\"; the tooltip ends with \"Klicken öffnet die Einzelfallansicht\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P20 (Mouseover zeigt, dass ein Einzelfall geöffnet werden kann)", "acceptance/Z0/Z0-P20.feature: Scenario Mouseover eines Einzelverlaufs nennt Pseudonym und Aktion", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P20.spec.ts
        name: "[Z0-P20] Mouseover eines Einzelverlaufs nennt Pseudonym und Aktion"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And \"Individuelle Kurven\" is ticked in \"Diagramm-Anzeige\""
        - "When I hover over a measurement point of a per-patient curve"
      expect: "Then the tooltip shows the pseudonym of that patient after \"Patient\" And the tooltip ends with \"Klicken öffnet die Einzelfallansicht\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-090
    title: "Z0-P20 — Zeiger zeigt Klickbarkeit"
    statement: "Zeiger zeigt Klickbarkeit: the mouse cursor is \"pointer\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P20 (Mouseover zeigt, dass ein Einzelfall geöffnet werden kann)", "acceptance/Z0/Z0-P20.feature: Scenario Zeiger zeigt Klickbarkeit", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P20.spec.ts
        name: "[Z0-P20] Zeiger zeigt Klickbarkeit"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And \"Individuelle Kurven\" is ticked in \"Diagramm-Anzeige\""
        - "When I hover over a measurement point of a per-patient curve"
      expect: "Then the mouse cursor is \"pointer\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-091
    title: "Z0-P20 — Englische Oberfläche"
    statement: "Englische Oberfläche: the tooltip ends with \"Click to open the case view\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P20 (Mouseover zeigt, dass ein Einzelfall geöffnet werden kann)", "acceptance/Z0/Z0-P20.feature: Scenario Englische Oberfläche", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P20.spec.ts
        name: "[Z0-P20] Englische Oberfläche"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And \"Individuelle Kurven\" is ticked in \"Diagramm-Anzeige\""
        - "Given the UI language is \"English\""
        - "When I hover over a measurement point of a per-patient curve"
      expect: "Then the tooltip ends with \"Click to open the case view\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-092
    title: "Z0-P21 — Klick auf die Linie zwischen zwei Messungen"
    statement: "Klick auf die Linie zwischen zwei Messungen: the \"Einzelfallansicht\" of that patient opens; its header shows the pseudonym that the tooltip of that curve named after \"Patient\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P21 (Einzelverlauf durch Klick auf die Kurve öffnen)", "acceptance/Z0/Z0-P21.feature: Scenario Klick auf die Linie zwischen zwei Messungen", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P21.spec.ts
        name: "[Z0-P21] Klick auf die Linie zwischen zwei Messungen"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And \"Individuelle Kurven\" is ticked in \"Diagramm-Anzeige\""
        - "When I click a per-patient curve halfway between two of its measurement points"
      expect: "Then the \"Einzelfallansicht\" of that patient opens And its header shows the pseudonym that the tooltip of that curve named after \"Patient\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-093
    title: "Z0-P21 — Kurve beim Überfahren hervorheben"
    statement: "Kurve beim Überfahren hervorheben: that curve is drawn wider than the other per-patient curves, by at least \"1\" px; the tooltip shows the pseudonym of that patient after \"Patient\"."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P21 (Einzelverlauf durch Klick auf die Kurve öffnen)", "acceptance/Z0/Z0-P21.feature: Scenario Kurve beim Überfahren hervorheben", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P21.spec.ts
        name: "[Z0-P21] Kurve beim Überfahren hervorheben"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And \"Individuelle Kurven\" is ticked in \"Diagramm-Anzeige\""
        - "When I hover over a per-patient curve between two measurement points"
      expect: "Then that curve is drawn wider than the other per-patient curves, by at least \"1\" px And the tooltip shows the pseudonym of that patient after \"Patient\""
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."

  - id: UIR-TRAJ-094
    title: "Z0-P21 — Klick auf einen Messpunkt funktioniert weiterhin"
    statement: "Klick auf einen Messpunkt funktioniert weiterhin: the \"Einzelfallansicht\" of that patient opens."
    status: implemented
    sources: ["UseAVibe Z0 Z0-P21 (Einzelverlauf durch Klick auf die Kurve öffnen)", "acceptance/Z0/Z0-P21.feature: Scenario Klick auf einen Messpunkt funktioniert weiterhin", "accepted Z0 round 3 (1.21.2)"]
    tests: []
    e2e:
      - file: tests/acceptance/Z0/Z0-P21.spec.ts
        name: "[Z0-P21] Klick auf einen Messpunkt funktioniert weiterhin"
    browser:
      route: "/analysis"
      steps:
        - "Given I am logged in as \"klinikleitung\""
        - "And a saved cohort \"Testkohorte\" exists"
        - "And I open the cohort analysis for \"Testkohorte\""
        - "And I open the tab \"Verläufe\""
        - "And \"Individuelle Kurven\" is ticked in \"Diagramm-Anzeige\""
        - "When I click a measurement point of a per-patient curve"
      expect: "Then the \"Einzelfallansicht\" of that patient opens"
    notes: "Promoted at cycle close Z0 (2026-12-10) from the frozen acceptance scenario; proposal, pending owner approval."
```
