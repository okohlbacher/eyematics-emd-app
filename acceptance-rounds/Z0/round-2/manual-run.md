# Manual-item pre-run — cycle Z0, round 2 (pretest)

Executed by Claude at the operator's request (pretest time pressure, 2026-12-09); extends O-51 (registry items only) — the operator records this as a deviation. Every result must be reviewed and transferred by a tester; every fail is reproduced manually before it becomes a finding. RESULT.yaml is not edited.

| Field | Value |
|---|---|
| Round / cycle | round 2 / Z0 |
| Version | 1.21.1 |
| Digest | `sha256:c62c07ab36cf93d0901241c6ea410b1cd25ec70696bcabe28121abd3db768f4a` |
| Container | `emd-manual`, `docker run -d --name emd-manual -p 127.0.0.1:3314:3000 -v emd-manual-vol:/data ghcr.io/okohlbacher/eyematics-emd-app@<digest>` (started by the operator via `!`, fresh volume) |
| `healthz` | `{"status":"ok","version":"1.21.1"}` — equals `version` |
| `docker inspect --format '{{.Image}}' emd-manual` | `sha256:ef183af4a0f57ca889f18f9ff1f7e9153809e3893c2e8de324e97169a312479a` (local image ID) |
| `docker image inspect … RepoDigests` | `ghcr.io/okohlbacher/eyematics-emd-app@sha256:c62c07ab36cf…768f4a` — contains the round digest |
| Differences to EMD-accept | local plain HTTP on `127.0.0.1:3314`, no reverse proxy, fresh default seed, image-default `settings.yaml` |
| Browser tool | `mcp__claude-in-chrome__*` |
| Date | 2026-12-09 (Europe/Berlin) |
| Claude Code | 2.1.340 (cycle pins 2.1.327 — deviation; `USEAVIBE_OPERATOR` not set in this session) |
| Scope | round.json items of kind `fix` (113), `re-test` (9), `at` (42); order: re-test, fix, then AT (operator instruction). Not in scope: `registry` (separate session), `pflichtenheft` (EMDREQ-QUAL-009, NF) |
| Sources of steps/expectations | fix: frozen `acceptance/Z0/<Problem>.feature` (verbatim scenario); at: `RESULT.yaml` (read only); re-test: `round-1/findings/*.md` |
| Seeded test cohorts (klinikleitung, via API) | Testkohorte `ageRange [70,null]`, Vergleichskohorte `[null,60]`, Alterskohorte `[50,null]` |

Result values: `pass`, `fail` (expected vs observed), `not testable` (reason), `review` (visual judgement or ambiguous — tester decides).

## Run notes

- **Order:** executed re-test → fix → AT as instructed; within the AT block some cases were executed out of order to save logins (forscher1 / klinikleitung / admin blocks). Sections below are sorted in `round.json` order.
- **Users:** fix scenarios and most AT cases as klinikleitung (as in round 1); AT-DAT-001, AT-KOH-007, AT-USM-004-01/-03, -005-03, -006-01, -007-01 and Z0-P18/S3 as forscher1; AT-USM-006-02 with forscher2; AT-KOH-001-01, AT-QUAL-009-01, AT-USM-001-*, -004-02, -008-03 as admin. Seeded accounts and the documented seed password (docs/Konfiguration.md).
- **Agent permission limits:** the auto-mode permission classifier of this Claude Code session refused two API probes (write/delete probes against admin endpoints, and a direct API read of a foreign site's bundle as forscher1). The affected parts are marked in AT-USM-004-01 and AT-USM-004-03; the tester runs them.
- **Downloads:** CSV/JSON exports (Z0-P19/S3, AT-KOH-007-01) were read from the in-page blob; the download itself was suppressed, no file was written.
- **State changes in the throwaway volume `emd-manual-vol`:** saved searches Testkohorte, Vergleichskohorte, Alterskohorte (via API) and Testkohorte:W (AT-KOH-003-02); users attest1 and attest2 created, their passwords reset once by admin (AT-USM-001); forscher2 temporarily locked (AT-USM-006-02); therapy threshold t changed to 200 and restored to 120 (AT-QUAL-009-01); display settings of Verläufe reset to standard several times; theme/language toggled and left on Hell/Deutsch.
- **Credentials:** no generated password is contained in this file or in the screenshots (the creation banner screenshot was discarded).
- **Screenshots:** one per item where a visual state exists; some items reuse the screenshot of the run that produced the evidence (noted in the section); items marked '—' have no visual result (exports, not-testable cases).
- **Tooling retries:** two hover/click attempts in Z0-P21/S3 and one in Z0-P23/S8 missed because of a wrong coordinate / sub-pixel rounding and were repeated once (noted in the sections).

## Summary

**Totals (164 items):** pass 135 · fail 6 · review 13 · not testable 10

- re-test (9): pass 4 · fail 1 · review 2 · not testable 2 (the 2 not testable are the pre-existing class-D findings Z0-R1-F3 and Z0-R1-F6, observed only)
- fix (113): pass 106 · fail 0 · review 7 · not testable 0
- at (42): pass 25 · fail 5 · review 4 · not testable 8

| Item | Result | Observed (short) | Screenshot |
|---|---|---|---|
| Z0-R1-F1 | review | Checkboxes + hints now as amended S11; dark drawers dark with light labels; swatch of 'Alle Patienten' differs (amber on analysis, emerald in case view); headings differ | [Z0-R1-F1.jpg](manual-run/Z0-R1-F1.jpg) |
| Z0-R1-F2 | fail | Points still green #10b981 (245 points), expected orange; ticks 51/66/81/95 J., dashed red 'Median: 0.35', tooltip 'Alter: 53 J.' / 'Visus: 0,78' as expected | [Z0-R1-F2.jpg](manual-run/Z0-R1-F2.jpg) |
| Z0-R1-F3 | not testable (pre-existing, class D) | Observed: case opens with same pseudonym EM-UKA-0001; 'Zurück' returns to /cohort summary, Detailansicht not shown (unchanged from round 1) | [Z0-R1-F3.jpg](manual-run/Z0-R1-F3.jpg) |
| Z0-R1-F4 | pass | New case EM-UKA-0007: no tile highlight, chip 'Vergleichskohorte: Alle Patienten (N=245)', 'Kohorten-Referenz anzeigen' still ticked | [Z0-R1-F4.jpg](manual-run/Z0-R1-F4.jpg) |
| Z0-R1-F5 | pass | IOD overlay x ticks '0','10','20' (integers), title 'Monate seit Erstvisite'; dashed #a5b4fc median, #6366f1 IQR band, legend entries; 0 bars | [Z0-R1-F5.jpg](manual-run/Z0-R1-F5.jpg) |
| Z0-R1-F6 | not testable (pre-existing, class D) | Observed: before reload 4 Fälle; after reload Visus Max '2' + 'Visus muss im Bereich 0–1 liegen', 33 Fälle; same after Analyse + Back (unchanged from round 1) | [Z0-R1-F6.jpg](manual-run/Z0-R1-F6.jpg) |
| Z0-R1-F7 | pass | Dark: card title 'Keine Patient:innen in dieser Kohorte' color oklch(0.967 …) on card bg oklch(0.21 …); link 'Zur Kohortenbildung' → /cohort | [Z0-R1-F7.jpg](manual-run/Z0-R1-F7.jpg) |
| Z0-R1-F9 | pass | Dark: 'Alle Patienten' / '245 Patient:innen · 245 Fälle' and via 'Outcomes anzeigen' 'Testkohorte' / '147 Patient:innen · 147 Fälle'; heading oklch(0.967 …) on oklch(0.21 …) | [Z0-R1-F9.jpg](manual-run/Z0-R1-F9.jpg) |
| Z0-R1-F10 | review | '-0' and 'Age: 62 J.' not observed (IQR '-0,01 – 0', 'Age: 53 yr'); but German chart labels keep decimal points ('Median: 0.35', 'Visus Ø 0.51') and case-view last x tick '26,5' | [Z0-R1-F10.jpg](manual-run/Z0-R1-F10.jpg) |
| Z0-P01/S1 | pass | Min '70' typed → Max empty (value ''), no '120' | [Z0-P01-S1.jpg](manual-run/Z0-P01-S1.jpg) |
| Z0-P01/S2 | pass | Min 70, Max empty → 147 rows, ages 70–95; no validation message | [Z0-P01-S2.jpg](manual-run/Z0-P01-S2.jpg) |
| Z0-P01/S3 | pass | Min 70, typed 85 into Max without clearing → Max '85', 129 rows, ages 70–85 | [Z0-P01-S3.jpg](manual-run/Z0-P01-S3.jpg) |
| Z0-P01/S4 | pass | 'Zurücksetzen', Max 60 → Min empty, 33 rows, ages 51–60 | [Z0-P01-S4.jpg](manual-run/Z0-P01-S4.jpg) |
| Z0-P02/S1 | pass | Hover 'Gespeicherte Suchen (3)' → tooltip 'Gespeicherte Kohorten anzeigen und laden' | [Z0-P02-S1.png](manual-run/Z0-P02-S1.png) |
| Z0-P02/S2 | pass | Row Testkohorte: button aria-label 'Kohorte „Testkohorte“ laden', tooltip same; no 'Ausführen' button | [Z0-P02-S2.jpg](manual-run/Z0-P02-S2.jpg) |
| Z0-P02/S3 | pass | Min '50' → load Testkohorte → Min '70', 'Geladene Kohorte: Testkohorte', 147 Fälle | [Z0-P02-S3.jpg](manual-run/Z0-P02-S3.jpg) |
| Z0-P02/S4 | pass | English: hover 'Saved Searches (3)' → tooltip 'Show and load saved cohorts' | [Z0-P02-S4.png](manual-run/Z0-P02-S4.png) |
| Z0-P03/S1 | pass | CRT, Δ (µm zur Baseline) default: y title 'CRT-Veränderung zum Ausgangswert (µm)' in all 3 panels | [Z0-P03-S1.jpg](manual-run/Z0-P03-S1.jpg) |
| Z0-P03/S2 | pass | Δ % → y title 'CRT-Veränderung zum Ausgangswert (%)' | [Z0-P03-S2.jpg](manual-run/Z0-P03-S2.jpg) |
| Z0-P03/S3 | pass | Absolut (µm) → y title 'Netzhautdicke (µm)' | [Z0-P03-S3.jpg](manual-run/Z0-P03-S3.jpg) |
| Z0-P03/S4 | pass | Metric tab Visus → y title 'Visus-Veränderung zum Ausgangswert (logMAR)' | [Z0-P03-S4.jpg](manual-run/Z0-P03-S4.jpg) |
| Z0-P03/S5 | pass | Hover info icon 'Erläuterung der Y-Achse' → 'Ausgangswert = erste Messung der jeweiligen Kennzahl je Auge. …' | [Z0-P03-S5.png](manual-run/Z0-P03-S5.png) |
| Z0-P03/S6 | pass | English, CRT Δ (µm): y title 'CRT change from baseline (µm)' | [Z0-P03-S6.png](manual-run/Z0-P03-S6.png) |
| Z0-P03/S7 | pass | 12 combinations (Visus/CRT × Absolut/Δ/Δ % × DE/EN), 3 cards each: icon above title, no overlap with title/ticks/plot, title fully inside card | [Z0-P03-S7.png](manual-run/Z0-P03-S7.png) |
| Z0-P04/S1 | pass | Min 70 → analyse: header 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70', 147 Fälle; Verläufe heading same, '147 Patient:innen · 147 Fälle'; no empty-state text | [Z0-P04-S1.jpg](manual-run/Z0-P04-S1.jpg) |
| Z0-P04/S2 | pass | Testkohorte via 'Kohorte wählen' → Verläufe heading 'Testkohorte', 147 Fälle = header 147 | [Z0-P04-S2.jpg](manual-run/Z0-P04-S2.jpg) |
| Z0-P04/S3 | pass | Verläufe → Aggregiert → Verläufe: header still 'Gefilterte Kohorte · Alter ≥ 70', Verläufe 147 Fälle = header 147 | [Z0-P04-S3.jpg](manual-run/Z0-P04-S3.jpg) |
| Z0-P04/S4 | pass | DE: Verläufe heading 'Testkohorte' = header; no 'Outcomes', no 'Gespeicherte Kohorte'/'Ad-hoc-Filter'; EN heading 'Testkohorte' | [Z0-P04-S4.jpg](manual-run/Z0-P04-S4.jpg) |
| Z0-P04/S5 | pass | Filtered: heading 'Gefilterte Kohorte · Alter ≥ 70' = header text; Analyse from nav → Verläufe heading 'Alle Patienten' | [Z0-P04-S5.jpg](manual-run/Z0-P04-S5.jpg) |
| Z0-P04/S6 | pass | Unchanged load → 'Aktive Kohorte: Testkohorte', Verläufe 'Testkohorte'; load + tick 'Weiblich' → 'Aktive Kohorte: Gefilterte Kohorte · Geschlecht: female · Alter ≥ 70' | [Z0-P04-S6.jpg](manual-run/Z0-P04-S6.jpg) |
| Z0-P05/S1 | pass | Drawer first option 'Alle Patienten (N=245 Patient:innen)' (245 = all accessible patients for klinikleitung) | [Z0-P05-S1.jpg](manual-run/Z0-P05-S1.jpg) |
| Z0-P05/S2 | pass | On first open 'Alle Patienten' ticked; '2 Kohorten verglichen · Testkohorte, Alle Patienten'; legend 'Testkohorte (N=147 …)', 'Alle Patienten (N=245 …)' | [Z0-P05-S2.jpg](manual-run/Z0-P05-S2.jpg) |
| Z0-P05/S3 | pass | Unticked 'Alle Patienten' → unchecked; '2 Kohorten verglichen' no longer shown | [Z0-P05-S3.jpg](manual-run/Z0-P05-S3.jpg) |
| Z0-P05/S4 | pass | English: 'Compare cohorts' → drawer 'Compare Cohorts', first option 'All patients (N=245 patients)' | [Z0-P05-S4.jpg](manual-run/Z0-P05-S4.jpg) |
| Z0-P06/S1 | pass | After Kohortenbildung → 'Outcomes anzeigen' Testkohorte: x 'Anzahl Behandlungen' selected, 'Streuband (IQR)' unticked | [Z0-P06-S1.jpg](manual-run/Z0-P06-S1.jpg) |
| Z0-P06/S2 | pass | Kohortenbildung → load Vergleichskohorte → analyse → Verläufe: 'Anzahl Behandlungen' selected, IQR unticked | [Z0-P06-S2.jpg](manual-run/Z0-P06-S2.jpg) |
| Z0-P06/S3 | pass | Verläufe → Aggregiert → Verläufe: 'Anzahl Behandlungen' selected, IQR unticked | [Z0-P06-S3.jpg](manual-run/Z0-P06-S3.jpg) |
| Z0-P07/S1 | pass | Comparison Testkohorte vs Vergleichskohorte, CRT: untick 'Streuband (IQR)' → 0 IQR areas in each of 3 panels | [Z0-P07-S1.jpg](manual-run/Z0-P07-S1.jpg) |
| Z0-P07/S2 | pass | Tick IQR → 2 bands per panel, fills #047857 / #b45309 = legend colours rgb(4,120,87) Testkohorte / rgb(180,83,9) Vergleichskohorte | [Z0-P07-S2.jpg](manual-run/Z0-P07-S2.jpg) |
| Z0-P07/S3 | pass | 'Einzelne Kohorte anzeigen' → untick IQR: 0 per panel; tick: 1 per panel | [Z0-P07-S3.jpg](manual-run/Z0-P07-S3.jpg) |
| Z0-P08/S1 | pass | x 'Anzahl Behandlungen', hover x=5 → tooltip heading 'Anzahl Behandlungen: 5' | [Z0-P08-S1.png](manual-run/Z0-P08-S1.png) |
| Z0-P08/S2 | pass | Row 'Testkohorte · Median: 386,33 µm', colour rgb(4,120,87) = legend colour of Testkohorte | [Z0-P08-S2.png](manual-run/Z0-P08-S2.png) |
| Z0-P08/S3 | pass | Active dot of Testkohorte at cx 186.2 = x tick '5'; line vertices at 162.56 (x=4) and 186.2 (x=5), none in between | [Z0-P08-S3.png](manual-run/Z0-P08-S3.png) |
| Z0-P08/S4 | pass | x 'Tage seit Baseline', hover median → heading 'Tage seit Baseline: 326' | [Z0-P08-S4.png](manual-run/Z0-P08-S4.png) |
| Z0-P08/S5 | review | @visual. Verläufe active dot r 4, fill #047857, white stroke 2 (line has no dots otherwise); case view active dot r 4, white stroke 2 (normal dots also r 4); tooltip box CSS identical | [Z0-P08-S5.png](manual-run/Z0-P08-S5.png) |
| Z0-P09/S1 | pass | '90 Fälle mit kritischen Werten (CRT > 400 µm)' is inside a <button> | [Z0-P09-S1.jpg](manual-run/Z0-P09-S1.jpg) |
| Z0-P09/S2 | pass | Dialog 'Fälle mit kritischen Werten' with 90 entries (= 90), each 'EM-…' + 'Höchster CRT: <n> µm' | [Z0-P09-S2.jpg](manual-run/Z0-P09-S2.jpg) |
| Z0-P09/S3 | pass | 'Vollständige Fallansicht' of EM-UKC-0007 → /case/pat-ukc-0007, header 'Pseudonym' 'EM-UKC-0007' | [Z0-P09-S3.jpg](manual-run/Z0-P09-S3.jpg) |
| Z0-P09/S4 | pass | 'Zurück' → /analysis, 'Aktive Kohorte: Testkohorte', 147 Fälle | [Z0-P09-S4.jpg](manual-run/Z0-P09-S4.jpg) |
| Z0-P10/S1 | pass | Min 70 analysis: Visus/CRT/Behandlungsintervall/Responder each '147 Patient:innen · 147 Fälle' = header 147; no empty-state text | [Z0-P10-S1.jpg](manual-run/Z0-P10-S1.jpg) |
| Z0-P10/S2 | pass | Rohdaten: 2,282 rows, 147 distinct pseudonyms, all with age ≥ 70 (checked against the /cohort table) | [Z0-P10-S2.jpg](manual-run/Z0-P10-S2.jpg) |
| Z0-P11/S1 | pass | Button 'Hilfe' (aria-label 'Hilfe zu Verläufen') visible, same container, 8 px right of 'Diagramm-Anzeige' | [Z0-P11-S1.png](manual-run/Z0-P11-S1.png) |
| Z0-P11/S2 | pass | Dialog 'Hilfe zu Verläufen' with sections 'Einzelfallansicht öffnen', 'Kohorten vergleichen', 'Diagramm-Anzeige', 'Rohdaten anzeigen' | [Z0-P11-S2.jpg](manual-run/Z0-P11-S2.jpg) |
| Z0-P11/S3 | pass | Escape → dialog removed; document.activeElement = button 'Hilfe zu Verläufen' | [Z0-P11-S3.jpg](manual-run/Z0-P11-S3.jpg) |
| Z0-P11/S4 | pass | English: 'Help on trajectories' → dialog 'Help on trajectories' | [Z0-P11-S4.jpg](manual-run/Z0-P11-S4.jpg) |
| Z0-P12/S1 | pass | 'Diagramm-Anzeige' has checkbox 'Fälle mit kritischen Werten hervorheben', unticked | [Z0-P12-S1.jpg](manual-run/Z0-P12-S1.jpg) |
| Z0-P12/S2 | pass | Ticked: red (#dc2626) per-patient curves OD 65, OS 55, OD+OS 90 (= '90 Fälle mit kritischen Werten'); legend 'Fälle mit kritischen Werten' in each card | [Z0-P12-S2.jpg](manual-run/Z0-P12-S2.jpg) |
| Z0-P12/S3 | pass | Clicked a red measurement point (OD) → /case/pat-ukt-020 EM-UKT-0020, 'Kritische Überschreitungen: 4× CRT > 400 µm' | [Z0-P12-S3.jpg](manual-run/Z0-P12-S3.jpg) |
| Z0-P13/S1 | pass | Individuelle Kurven ticked → 'Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.' visible, 8 px above the chart row | [Z0-P13-S1.jpg](manual-run/Z0-P13-S1.jpg) |
| Z0-P13/S2 | pass | Individuelle Kurven + Streupunkte unticked → 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.' | [Z0-P13-S2.jpg](manual-run/Z0-P13-S2.jpg) |
| Z0-P13/S3 | pass | English, 'Per-patient curves' ticked → 'Click a curve or a measurement point to open the case view.' | [Z0-P13-S3.jpg](manual-run/Z0-P13-S3.jpg) |
| Z0-P14/S1 | pass | Button 'Vollständige Fallansicht' in the header row right of 'EM-UKA-0001'; tooltip 'Einzelfallansicht mit Verläufen und Vergleich mit einer Kohorte öffnen' | [Z0-P14-S1.jpg](manual-run/Z0-P14-S1.jpg) |
| Z0-P14/S2 | pass | Panel text 'In der vollständigen Fallansicht können Sie diesen Fall mit einer Kohorte vergleichen.' | [Z0-P14-S2.jpg](manual-run/Z0-P14-S2.jpg) |
| Z0-P14/S3 | review | Opens /case/pat-uka-001 (EM-UKA-0001); no visible control labelled 'Vergleichskohorte wählen' — the selector is the drawer 'Vergleichskohorte wählen' behind 'Kohorten vergleichen' (Z0-P23/S11) | [Z0-P14-S3.jpg](manual-run/Z0-P14-S3.jpg) |
| Z0-P15/S1 | pass | Reference unticked: second chart title 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)' | [Z0-P15-S1.jpg](manual-run/Z0-P15-S1.jpg) |
| Z0-P15/S2 | pass | Reference ticked: same full title | [Z0-P15-S2.jpg](manual-run/Z0-P15-S2.jpg) |
| Z0-P15/S3 | pass | English: 'Change in visual acuity and CRT from baseline (first measurement of each)' | [Z0-P15-S3.jpg](manual-run/Z0-P15-S3.jpg) |
| Z0-P15/S4 | review | @visual; 'before the change' (pre-fix version) not available here. Toggle comparison: without reference legend 'CRT %', 'Visus %', axis '%' + date ticks; with reference + 4 cohort legend entries and x title 'Monate seit Erstvisite' | [Z0-P15-S4.jpg](manual-run/Z0-P15-S4.jpg) |
| Z0-P16/S1 | pass | Region (section role=region aria-label 'Filterkriterien') holds Zeitraum, search 'Pseudonym suchen...', and (after its funnel toggle) Prüfstatus, Zentrum, Therapiestatus, CRT-Wert; outside only 'Kohorte' and 'CSV exportieren' | [Z0-P16-S1.jpg](manual-run/Z0-P16-S1.jpg) |
| Z0-P16/S2 | pass | Exactly 1 control labelled 'Kohorte' (select), directly left of the region (12 px gap) | [Z0-P16-S2.jpg](manual-run/Z0-P16-S2.jpg) |
| Z0-P16/S3 | pass | Kohorte 'Testkohorte' + Therapiestatus 'Therapieunterbrecher' → 24 of 147 cases, every entry badge 'UB' | [Z0-P16-S3.jpg](manual-run/Z0-P16-S3.jpg) |
| Z0-P17/S1 | pass | Aggregiert and Verläufe: 'Aktive Kohorte: Testkohorte' | [Z0-P17-S1.jpg](manual-run/Z0-P17-S1.jpg) |
| Z0-P17/S2 | pass | Alter Min 70 → analysis header 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70' | [Z0-P17-S2.jpg](manual-run/Z0-P17-S2.jpg) |
| Z0-P17/S3 | pass | Compare Testkohorte with Vergleichskohorte → 'Aktive Kohorte: Testkohorte · verglichen mit: Vergleichskohorte' | [Z0-P17-S3.png](manual-run/Z0-P17-S3.png) |
| Z0-P17/S4 | pass | Nav 'Analyse' without cohort → 'Aktive Kohorte: Alle Patienten' | [Z0-P17-S4.jpg](manual-run/Z0-P17-S4.jpg) |
| Z0-P18/S1 | pass | Startseite, Kohortenbildung, Analyse, Datenqualität: input 'Fall öffnen (Pseudonym)' in the sidebar navigation, visible | [Z0-P18-S1.png](manual-run/Z0-P18-S1.png) |
| Z0-P18/S2 | pass | On Analyse typed 'EM-UKA-0' → suggestions EM-UKA-0001…; chose 'EM-UKA-0007' → /case/pat-uka-007 'EM-UKA-0007' | [Z0-P18-S2.jpg](manual-run/Z0-P18-S2.jpg) |
| Z0-P18/S3 | pass | forscher1 (UKA only): typed 'EM-UKC-0' → suggestion list 'Kein Fall gefunden' | [Z0-P18-S3.png](manual-run/Z0-P18-S3.png) |
| Z0-P19/S1 | pass | Rohdaten: all 2,282 'Pseudonym' cells contain an <a> (e.g. href /case/pat-uka-001), cursor pointer | [Z0-P19-S1.jpg](manual-run/Z0-P19-S1.jpg) |
| Z0-P19/S2 | pass | Clicked 'EM-UKA-0001' in row 1 → /case/pat-uka-001, header 'Pseudonym EM-UKA-0001' | [Z0-P19-S2.png](manual-run/Z0-P19-S2.png) |
| Z0-P19/S3 | pass | CSV 'outcomes-cohort-2026-12-09.csv': header "Pseudonym",…; values plain text e.g. "EM-UKA-0001"; no 'http'/'href'/'<a' | [Z0-P19-S3.jpg](manual-run/Z0-P19-S3.jpg) |
| Z0-P20/S1 | pass | Hover on a per-patient vertex → 'Tage seit Baseline: 295 / Patient: EM-UKA-0011 / … / Klicken öffnet die Einzelfallansicht' | [Z0-P20-S1.png](manual-run/Z0-P20-S1.png) |
| Z0-P20/S2 | pass | Element under the pointer = per-patient path, computed cursor 'pointer' | [Z0-P20-S2.png](manual-run/Z0-P20-S2.png) |
| Z0-P20/S3 | pass | English: tooltip '… Patient: EM-UKA-0031 … Click to open the case view' | [Z0-P20-S3.png](manual-run/Z0-P20-S3.png) |
| Z0-P21/S1 | pass | Click halfway between two vertices of the curve named 'Patient: EM-UKA-0011' → /case/pat-uka-011 'EM-UKA-0011' | [Z0-P21-S1.png](manual-run/Z0-P21-S1.png) |
| Z0-P21/S2 | pass | Hover between two vertices → hovered curve stroke-width 3.75 vs 1.5 for the other 93 curves (+2.25 px); tooltip 'Patient: EM-UKA-0011' | [Z0-P21-S2.png](manual-run/Z0-P21-S2.png) |
| Z0-P21/S3 | pass | Click on a vertex of the curve 'Patient: EM-UKA-0031' → /case/pat-uka-031 'EM-UKA-0031' | [Z0-P21-S3.png](manual-run/Z0-P21-S3.png) |
| Z0-P22/S1 | pass | Nav 'Analyse': selector 'Kohorte wählen' in the page header block, options Alle Patienten, Alterskohorte, Testkohorte, Vergleichskohorte | [Z0-P22-S1.png](manual-run/Z0-P22-S1.png) |
| Z0-P22/S2 | pass | Choose Testkohorte → Verläufe heading 'Testkohorte', 147 Patient:innen = header 147 | [Z0-P22-S2.jpg](manual-run/Z0-P22-S2.jpg) |
| Z0-P22/S3 | pass | In Verläufe choose Vergleichskohorte → Aggregiert: 'Aktive Kohorte: Vergleichskohorte', 33 Fälle = size in Kohortenbildung (33) | [Z0-P22-S3.jpg](manual-run/Z0-P22-S3.jpg) |
| Z0-P22/S4 | pass | Comparison Testkohorte + Alle Patienten, choose Vergleichskohorte → legend 'Vergleichskohorte (N=33 …)', 'Alle Patienten (N=245 …)', no Testkohorte | [Z0-P22-S4.jpg](manual-run/Z0-P22-S4.jpg) |
| Z0-P23/S1 | pass | Aggregiert: 'Kohorten vergleichen' at y 352/width 193 as on Verläufe (x 2259 vs 2269 = 10 px page scrollbar); drawer marks 'Testkohorte … · Basis-Kohorte (fest)' | [Z0-P23-S1.jpg](manual-run/Z0-P23-S1.jpg) |
| Z0-P23/S2 | pass | Compare with Vergleichskohorte: legend 'Testkohorte (N=147 …)', 'Vergleichskohorte (N=33 …)'; 'Diagnoseverteilung nach Kohorte' 2 pies; 'Alter vs. Visus nach Kohorte' 2 series (147 / 33) | [Z0-P23-S2.jpg](manual-run/Z0-P23-S2.jpg) |
| Z0-P23/S3 | pass | 'Einzelne Kohorte anzeigen' → no visible 'Vergleichskohorte' legend; charts single cohort (1 pie, 1 scatter series of 147) | [Z0-P23-S3.jpg](manual-run/Z0-P23-S3.jpg) |
| Z0-P23/S4 | pass | Compare on Aggregiert → Verläufe shows '2 Kohorten verglichen · Testkohorte, Vergleichskohorte' → back on Aggregiert legend 'Vergleichskohorte (N=33 …)' | [Z0-P23-S4.jpg](manual-run/Z0-P23-S4.jpg) |
| Z0-P23/S5 | pass | Legend colours Aggregiert = Verläufe: Testkohorte rgb(4,120,87), Vergleichskohorte rgb(180,83,9) | [Z0-P23-S5.jpg](manual-run/Z0-P23-S5.jpg) |
| Z0-P23/S6 | pass | Verläufe Absolut: 'Visus (logMAR)' / 'Netzhautdicke (µm)'; case view EM-UKA-0001: 'Visus (logMAR)' / 'Netzhautdicke (µm)' | [Z0-P23-S6.png](manual-run/Z0-P23-S6.png) |
| Z0-P23/S7 | pass | Verläufe CRT legend/tooltip 'Kohorten-Median CRT'; case view with reference legend/tooltip 'Kohorten-Median CRT' | [Z0-P23-S7.png](manual-run/Z0-P23-S7.png) |
| Z0-P23/S8 | pass | Each tooltip: 1 bold heading with the x value ('Alter: 71 J.' / 'Tage seit Baseline: 293' / '9,8 Monate seit Erstvisite'), rows '<label>: <value>' | [Z0-P23-S8.png](manual-run/Z0-P23-S8.png) |
| Z0-P23/S9 | pass | All 3 views opened by 'Kohorten vergleichen'; first option 'Alle Patienten (N=245 Patient:innen)'; format '<Name> (N=<n> Patient:innen)'; order Alle Patienten, Alterskohorte, Testkohorte(, Vergleichskohorte) in all | [Z0-P23-S9.jpg](manual-run/Z0-P23-S9.jpg) |
| Z0-P23/S10 | pass | Case view drawer 'Vergleichskohorte wählen': checkboxes, ticking one unticks the other (always exactly 1); lists Alle Patienten + Alterskohorte + Testkohorte (cohorts containing the case) | [Z0-P23-S10.jpg](manual-run/Z0-P23-S10.jpg) |
| Z0-P23/S11 | review | @visual: checkboxes in all 3 views, hints 'Bis zu 4 Kohorten auswählen' / 'Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)', dark drawers with light labels; differences: heading, swatch colour of 'Alle Patienten' | [Z0-P23-S11.jpg](manual-run/Z0-P23-S11.jpg) |
| Z0-P23/S12 | pass | Alle Patienten, Visus, Individuelle Kurven on (159 curves in OD): untick IQR → bands gone after ~0.1 s; tick → back after ~0.1 s | [Z0-P23-S12.jpg](manual-run/Z0-P23-S12.jpg) |
| Z0-P23/S13 | review | @visual: card frame/title/tick/grid CSS identical in all 3 views; visus #10b981 and CRT #8b5cf6 throughout, but the case view's cohort median visus is #6ee7b7 (lighter) vs #10b981 on Verläufe; Verläufe median #10b981 in OD/OS/OD+OS, also in dark | [Z0-P23-S13.jpg](manual-run/Z0-P23-S13.jpg) |
| Z0-P23/S14 | pass | CRT Δ: x 0…1000 step 200, y -100/0/100 (OS -50/0/50); Visus: x 0…1000 step 250, y -1/-0,5/0/0,5/1; ≤ 1 decimal place | [Z0-P23-S14.jpg](manual-run/Z0-P23-S14.jpg) |
| Z0-P23/S15 | pass | CRT with Individuelle Kurven: per-patient paths that extend beyond the plot are clipped by clipPath 'perpatient-clip' = grid rect (68,8,591,260); median/band inside | [Z0-P23-S15.jpg](manual-run/Z0-P23-S15.jpg) |
| Z0-P23/S16 | pass | Tooltips/ticks DE: '0,78', '-0,06', '0,41', ticks '-0,5', '0,25'; EN: '0.78', '-0.06', '0.41', '-0.5' | [Z0-P23-S16.jpg](manual-run/Z0-P23-S16.jpg) |
| Z0-P23/S17 | pass | Min 70 → Aggregiert → drawer lists 'Gefilterte Kohorte · Alter ≥ 70 (N=147 …)· Basis-Kohorte (fest)'; with Alle Patienten → legend both with counts on Aggregiert and Verläufe | [Z0-P23-S17.jpg](manual-run/Z0-P23-S17.jpg) |
| Z0-P23/S18 | pass | Order in drawer and selector: Alle Patienten, Gefilterte Kohorte · Alter ≥ 70, Alterskohorte, Testkohorte, Vergleichskohorte; EN 'All patients', 'Filtered cohort · Age ≥ 70'; Testkohorte → filtered again: header + legend as required | [Z0-P23-S18.jpg](manual-run/Z0-P23-S18.jpg) |
| Z0-P23/S19 | pass | 'Tag' / 'Behandlung #' 3 px below the slider in all 3 cards, no overlap with slider, x ticks or legend, inside the card; same in comparison with Alle Patienten | [Z0-P23-S19.png](manual-run/Z0-P23-S19.png) |
| Z0-P24/S1 | pass | Hover first 'Bestätigen' → tooltip 'Markiert diesen Messwert als geprüft und korrekt. Die Markierung gilt nur für Ihr Benutzerkonto. Die Daten im Quellsystem werden nicht verändert.' | [Z0-P24-S1.jpg](manual-run/Z0-P24-S1.jpg) |
| Z0-P24/S2 | pass | Hover 'Von Analysen ausschließen' → 'Dieser Fall wird in Ihren Kohortenanalysen nicht mehr berücksichtigt. Der Ausschluss gilt nur für Ihr Benutzerkonto und ist jederzeit rückgängig zu machen …' | [Z0-P24-S2.jpg](manual-run/Z0-P24-S2.jpg) |
| Z0-P24/S3 | pass | Tab focus on 'Von Analysen ausschließen' → tooltip shown and aria-describedby text contains 'gilt nur für Ihr Benutzerkonto' | [Z0-P24-S3.jpg](manual-run/Z0-P24-S3.jpg) |
| Z0-P24/S4 | pass | English: hover 'Exclude from analyses' → '… The exclusion applies to your user account only and can be undone at any time …' | [Z0-P24-S4.jpg](manual-run/Z0-P24-S4.jpg) |
| Z0-P25/S1 | pass | AB bg slate oklch(0.929 0.013 255.5), UB bg sky oklch(0.901 0.058 230.9); 'auffällig' amber oklch(0.987 0.022 95.3)/text oklch(0.666 0.179 58.3); 'Kritisch' red (not present on /quality in this data) | [Z0-P25-S1.png](manual-run/Z0-P25-S1.png) |
| Z0-P25/S2 | pass | 'AB' aria-label 'Therapieabbrecher' (title 'Therapieabbrecher – 1034 Tage ohne Behandlung'); 'UB' aria-label 'Therapieunterbrecher' (title '… – 289 Tage ohne Behandlung') | [Z0-P25-S2.png](manual-run/Z0-P25-S2.png) |
| Z0-P25/S3 | review | @visual: EM-UKA-0001 (UB, CRT 412 'auffällig'): therapy pill 'Therapieunterbrecher (289d)' sky bg oklch(0.901 0.058 230.9) vs 'auffällig' amber oklch(0.987 0.022 95.3)/oklch(0.666 0.179 58.3) | [Z0-P25-S3.png](manual-run/Z0-P25-S3.png) |
| Z0-P26/S1 | pass | Aggregiert 'Kohorten vergleichen': first option 'Alle Patienten (N=245 Patient:innen)', ticked | [Z0-P26-S1.jpg](manual-run/Z0-P26-S1.jpg) |
| Z0-P26/S2 | pass | Drawer closed: legend 'Testkohorte (N=147 …)', 'Alle Patienten (N=245 …)'; 'Diagnoseverteilung nach Kohorte' 2 pies (Testkohorte, Alle Patienten) | [Z0-P26-S2.jpg](manual-run/Z0-P26-S2.jpg) |
| Z0-P26/S3 | pass | 'Alle Patienten' N=245 in the comparison = N=245 in the case-view selector 'Vergleichskohorte wählen' | [Z0-P26-S3.jpg](manual-run/Z0-P26-S3.jpg) |
| Z0-P26/S4 | review | @visual: 'Alter vs. Visus nach Kohorte' SVG order Alle Patienten (245, #b45309) first, Testkohorte (147, #047857) last → drawn on top; green = legend colour of Testkohorte | [Z0-P26-S4.jpg](manual-run/Z0-P26-S4.jpg) |
| Z0-P26/S5 | pass | Testkohorte+Vergleichskohorte → tick Alle Patienten → untick Vergleichskohorte: series order Alle Patienten (245) then Testkohorte (147) → Testkohorte on top | [Z0-P26-S5.jpg](manual-run/Z0-P26-S5.jpg) |
| AT-ANL-002-01 | pass | Testkohorte Verläufe (Visus, Absolut): axes 'Tag' / 'Visus (logMAR)'; day-0 median OD 0,57 / OS 0,59 = reference 0.569 / 0.585 recomputed from /api/fhir/bundles | [AT-ANL-002-01.jpg](manual-run/AT-ANL-002-01.jpg) |
| AT-ANL-002-02 | pass | Verläufe comparison Testkohorte vs Vergleichskohorte: one median + IQR band per cohort, colours #047857 / #b45309, legend 'Testkohorte (N=147 …)', 'Vergleichskohorte (N=33 …)' | [AT-ANL-002-02.jpg](manual-run/AT-ANL-002-02.jpg) |
| AT-DAT-001-01 | pass | forscher1 login → '/' landing 'Willkommen, Anna Müller.' with data overview; via nav to /cohort and back with 'Startseite' → same landing page | [AT-DAT-001-01.jpg](manual-run/AT-DAT-001-01.jpg) |
| AT-DAT-002-01 | pass | Landing lists UKA Aachen (NRW), UKC Chemnitz (SN), UKG Greifswald (MV), UKL Leipzig (SN), UKM Münster (NRW), UKT Tübingen (Baden-Württemberg) = 6 entries of data/centers.json; forscher1 sees only UKA | [AT-DAT-002-01.jpg](manual-run/AT-DAT-002-01.jpg) |
| AT-DAT-003-01 | pass | Per centre Fälle/date = bundle values: UKA 35/08.04.26, UKC 45/24.04.26, UKG 45/28.04.26, UKL 45/03.04.26, UKM 45/05.04.26, UKT 30/08.04.26; totals 245 Fälle, 8.171 Messwerte, 245/1775 Patienten | [AT-DAT-003-01.jpg](manual-run/AT-DAT-003-01.jpg) |
| AT-DAT-003-02 | not testable | Seed data deliver a total (stub patients): 'Datenvollzähligkeit 14 % · 245 / 1775 Patienten'; the 'no total delivered' variant needs different bundles in /data (host access) | [AT-DAT-003-02.jpg](manual-run/AT-DAT-003-02.jpg) |
| AT-FALL-001-01 | pass | Testkohorte Detailansicht row 'EM-UKA-0011' → /case/pat-uka-011, header 'Pseudonym EM-UKA-0011' | [AT-FALL-001-01.jpg](manual-run/AT-FALL-001-01.jpg) |
| AT-FALL-002-01 | pass | Case EM-UKA-0011: only the pseudonym; birthDate not shown (only 'Alter: 86 Jahre'); URL /case/pat-uka-011; title 'emd-app'; FHIR Patient has no name/address | [AT-FALL-002-01.jpg](manual-run/AT-FALL-002-01.jpg) |
| AT-FALL-003-01 | pass | EM-UKA-0011: FHIR 17 IVI procedures 2024-03-05…2026-01-24 = UI 'Intravitreale Injektionen (17)' 5.3.2024…24.1.2026 ascending; '85 Kontakte' = 68 observations + 17 procedures | [AT-FALL-003-01.jpg](manual-run/AT-FALL-003-01.jpg) |
| AT-FALL-004-01 | review | Single values, derived Δ-chart and summary cards present; reference lines 'Visus Ø 0.51' / 'CRT Ø 360' are not this case's means (case: visus 0.360 logMAR, CRT 318.9 µm) and are not explained; decimal point in German | [AT-FALL-004-01.jpg](manual-run/AT-FALL-004-01.jpg) |
| AT-FALL-005-01 | pass | EM-UKA-0011: FHIR CRT > 400 = 1, IOD > 21 = 5 → header 'Kritische Überschreitungen: 1× CRT > 400 µm, 5× IOD > 21 mmHg'; red dashed 'Kritisch' line | [AT-FALL-005-01.jpg](manual-run/AT-FALL-005-01.jpg) |
| AT-FALL-006-01 | review | With 'Kohorten-Referenz anzeigen': 'Kohorten-Median Visus/CRT' lines and 'Kohorten-IQR … (25.–75. Perz.)' bands, comparison cohort 'Alle Patienten (N=245)'; aggregation method named (Median, IQR); aggregate values not recomputed | [AT-FALL-006-01.png](manual-run/AT-FALL-006-01.png) |
| AT-KOH-001-01 | not testable | Admin /settings sections: Zwei-Faktor-Authentisierung, Meine Authenticator-App (TOTP), Sitzungstoken-Gültigkeiten, Therapieunterbrechung, Klinische Schwellenwerte, Plausibilitätsbereiche, Datenquelle, Issues exportieren — none configures cohort filter parameters | [AT-KOH-001-01.jpg](manual-run/AT-KOH-001-01.jpg) |
| AT-KOH-001-02 | review | Offered filters: Diagnose, Geschlecht, Zentren, Alter, Visus, Netzhautdicke; extended: Diagnose-Untertyp, Komorbiditäten, HbA1c, Wirkstoff, Lateralität — each maps to data in the bundles; no Kerndatensatz feature list available to compare | [AT-KOH-001-02.jpg](manual-run/AT-KOH-001-02.jpg) |
| AT-KOH-002-01 | fail | Numeric range Visus 0,5–0,6 → 20 Fälle = reference 20 (identical set, 6 boundary cases included); but no time-period/date range filter exists in Kohortenbildung (0 date inputs, no 'Zeitraum') | [AT-KOH-002-01.jpg](manual-run/AT-KOH-002-01.jpg) |
| AT-KOH-002-02 | pass | AMD → 149; AMD+DR → 168; + Weiblich + UKA + UKC → 39 — all equal the reference from the bundles; 39 pseudonyms identical | [AT-KOH-002-02.jpg](manual-run/AT-KOH-002-02.jpg) |
| AT-KOH-002-03 | fail | Alter 80–70 → 'Untergrenze darf die Obergrenze nicht überschreiten', no query (245); but 'abc' in Visus Min accepted silently (no message, no aria-invalid, filter ignored, 245 Fälle); no date fields to test | [AT-KOH-002-03.jpg](manual-run/AT-KOH-002-03.jpg) |
| AT-KOH-003-01 | pass | Cohorts in this run match the bundle reference exactly: Visus 0,5–0,6 → 20 (same set); AMD+DR+W+UKA/UKC → 39 (same set); Testkohorte (age ≥ 70) → 147 = reference 147 | [AT-KOH-003-01.jpg](manual-run/AT-KOH-003-01.jpg) |
| AT-KOH-003-02 | fail | Level 1 'Testkohorte:W' saved (84 of 147, subset); level 2 filters to 9 (all W, ≥ 70, Aachen) but the prefilled 'Testkohorte:W:' + 'UKA' cannot be saved: 'Name darf nur einen Doppelpunkt enthalten', button disabled | [AT-KOH-003-02.jpg](manual-run/AT-KOH-003-02.jpg) |
| AT-KOH-003-03 | pass | Alter Min 110 → 'Kohorte: 0 Fälle · von 245 Gesamtfällen', table header only, CSV/JSON/'Kohorte analysieren' disabled, no error | [AT-KOH-003-03.jpg](manual-run/AT-KOH-003-03.jpg) |
| AT-KOH-004-01 | pass | Saved 'Testkohorte:W' (W, Alter ≥ 70); logout + login; load → 'Geladene Kohorte: Testkohorte:W', Weiblich ticked, Alter Min 70, 84 Fälle | [AT-KOH-004-01.jpg](manual-run/AT-KOH-004-01.jpg) |
| AT-KOH-004-02 | pass | Empty name → 'Kohorte speichern' disabled; name 'Testkohorte' (exists) → inline 'Dieser Name ist bereits vergeben', button disabled, nothing saved/overwritten | [AT-KOH-004-02.jpg](manual-run/AT-KOH-004-02.jpg) |
| AT-KOH-005-01 | fail | 4 definitions listed; toggle alternates only 'Nach Datum' (newest first) and 'Nach Name' (A→Z) — no name descending / date ascending; list shows date without time; loading works | [AT-KOH-005-01.jpg](manual-run/AT-KOH-005-01.jpg) |
| AT-KOH-006-01 | not testable | Saved definitions are re-evaluated on load (counts from current bundles), but a data update with changed test data requires replacing bundles in the container volume (host access) | — |
| AT-KOH-007-01 | pass | forscher1 export: CSV 35 rows, JSON 35 objects, only UKA/org-uka, pseudonyms only; no names/addresses/case numbers — JSON contains exact birthDate (indirect identifier) | — |
| AT-QUAL-009-01 | pass | Settings t = 120 / t' = 365 → /quality 54 UB / 184 AB / 7 active = reference; t → 200 saved → 53 / 184 / 8 = reference for 200; criterion shown in Settings and badge tooltip ('… – 289 Tage ohne Behandlung'); restored 120 | [AT-QUAL-009-01.jpg](manual-run/AT-QUAL-009-01.jpg) |
| AT-QUAL-010-01 | pass | /quality Therapiestatus 'Therapieunterbrecher' → 54 rows (all UB), 'Therapieabbrecher' → 184 (all AB) = reference 54 / 184 (identical sets) | [AT-QUAL-010-01.jpg](manual-run/AT-QUAL-010-01.jpg) |
| AT-USM-001-01 | pass | Admin created 'attest1' (Test Eins, Forscher/in, UKA) → list row 'attest1 Test Eins Forscher/in UKA 9.12.2026', '8 Nutzer'; login as attest1 → 'Willkommen, Test Eins.', 1 centre (UKA) | [AT-USM-001-01.jpg](manual-run/AT-USM-001-01.jpg) |
| AT-USM-001-02 | pass | Created 'attest2' (Test Zwei, Forscher/in, UKA + UKC) → row 'Forscher/in UKA UKC'; 'Bearbeiten' highlights UKA and UKC; login as attest2 → centres Aachen + Chemnitz, 80 Fälle | [AT-USM-001-02.jpg](manual-run/AT-USM-001-02.jpg) |
| AT-USM-001-03 | pass | Empty form → 'Pflichtfeld' at Benutzerkennung, Vorname, Nachname and 'Mindestens ein Standort muss zugewiesen werden'; without Benutzerkennung → 'Pflichtfeld'; nothing saved (7 Nutzer); Rolle has no empty option | [AT-USM-001-03.jpg](manual-run/AT-USM-001-03.jpg) |
| AT-USM-004-01 | pass | forscher1: nav only Startseite/Kohortenbildung/Analyse/Datenqualität; /admin, /settings, /audit → '/'; GET /api/auth/users 403 | [AT-USM-004-01.jpg](manual-run/AT-USM-004-01.jpg) |
| AT-USM-004-02 | fail | admin: nav includes Kohortenbildung/Analyse/Datenqualität; /cohort 'Kohorte: 245 Fälle'; /analysis 245 Fälle; /case/pat-ukc-0007 shows 'EM-UKC-0007 · Alter: 85 Jahre · Weiblich' — data display not refused | [AT-USM-004-02.jpg](manual-run/AT-USM-004-02.jpg) |
| AT-USM-004-03 | review | forscher1: landing shows 1 centre (UKA, 35 Fälle); direct URL /case/pat-ukc-0007 → 'Fall nicht gefunden.'; suggestion search for 'EM-UKC-0' → 'Kein Fall gefunden'; direct API call not executed | [AT-USM-004-03.jpg](manual-run/AT-USM-004-03.jpg) |
| AT-USM-005-01 | not testable | Needs a TOTP authenticator app (2FA enrolment under Einstellungen 'Meine Authenticator-App (TOTP)'); not done by the agent | — |
| AT-USM-005-02 | not testable | Needs TOTP enrolment / authenticator app; not executed | — |
| AT-USM-005-03 | pass | No session: /cohort, /admin, /analysis, /quality, /case/pat-uka-001 → /login without data; GET /api/fhir/bundles, /api/fhir/centers, /api/data/saved-searches, /api/settings without credentials → 401 | [AT-USM-005-03.jpg](manual-run/AT-USM-005-03.jpg) |
| AT-USM-006-01 | pass | Wrong password → 'Falsches Passwort. Bitte versuchen Sie es erneut.' / 'Noch 4 Versuch(e) übrig.'; corrected → '/' as forscher1 | [AT-USM-006-01.jpg](manual-run/AT-USM-006-01.jpg) |
| AT-USM-006-02 | pass | forscher2 via login form: attempts 1–4 'Falsches Passwort … Noch 4/3/2/1 Versuch(e) übrig'; attempt 5 → 'Zu viele Fehlversuche. Bitte warten Sie.' / 'Konto gesperrt. Bitte warten Sie 00:25', 'Weiter' disabled; correct password then not accepted (stays /login) | [AT-USM-006-02.jpg](manual-run/AT-USM-006-02.jpg) |
| AT-USM-007-01 | pass | forscher1: 'Abmelden' on /, /cohort, /analysis, /quality, /case/pat-uka-001, /account; logout on case page → /login, token removed; Back and direct URL → /login, no data | [AT-USM-007-01.jpg](manual-run/AT-USM-007-01.jpg) |
| AT-USM-008-01 | not testable | Configured inactivityTimeoutMs 600000 (10 min); waiting timeout + 1 min was not done in this run (time budget) | — |
| AT-USM-008-02 | not testable | Timer test (act at ~9 min, wait < 10 min) not executed (time budget) | — |
| AT-USM-008-03 | not testable | /settings offers token lifetimes (Refresh 8 h, max. session 12 h), not the inactivity timeout; inactivityTimeoutMs 600000 lives in settings.yaml (host access needed) | [AT-USM-008-03.jpg](manual-run/AT-USM-008-03.jpg) |

## Items

### Z0-R1-F1

**Result: review**

Re-test of Z0-R1-F1 (class A, Z0-P23/S11) as klinikleitung with Testkohorte/Vergleichskohorte saved.

- Aggregiert (`/analysis?cohort=<Testkohorte>`) → 'Kohorten vergleichen': heading 'Kohorten vergleichen', hint 'Bis zu 4 Kohorten auswählen', 4 **checkboxes** 'Alle Patienten (N=245 Patient:innen)', 'Alterskohorte (N=245 …)', 'Testkohorte (N=147 …)· Basis-Kohorte (fest)', 'Vergleichskohorte (N=33 …)'.
- Verläufe: identical heading, hint, checkboxes and order.
- Einzelfallansicht (EM-UKA-0001, row of Testkohorte, /case/pat-uka-001) → 'Kohorten vergleichen': heading **'Vergleichskohorte wählen'**, hint 'Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)', 3 **checkboxes** (Alle Patienten ticked, Alterskohorte, Testkohorte). Radio buttons of round 1 are gone; the hint matches the amended S11 wording.
- Theme 'Dunkel' (html class `dark`): drawer background `oklch(0.278 0.033 256.848)` in all three views; every option label colour `oklch(0.95 0.005 90)` (light). The round-1 white drawer with near-invisible labels no longer occurs.
- Swatches (DOM backgroundColor, dark): Aggregiert/Verläufe 'Alle Patienten' `rgb(252,211,77)` (amber), 'Testkohorte' `rgb(110,231,183)` (emerald); case view 'Alle Patienten' `rgb(110,231,183)` (emerald). Unselected options carry no swatch in all views.

Review: the F1 defects (radio vs checkbox, hint, dark-mode readability) are no longer observed. Remaining differences for the tester's visual judgement under S11 ('colour swatches … look the same'): the heading differs ('Kohorten vergleichen' vs 'Vergleichskohorte wählen' — S11 amendment cites Q56 for headings), and 'Alle Patienten' has a different swatch colour in the case view than on Aggregiert/Verläufe.

### Z0-R1-F2

**Result: fail**

Steps (RESULT.yaml re-test block): /analysis (Alle Patienten, theme 'Hell'), card 'Alter vs. Visus (letzter Messwert)'; read x ticks, median line, hovered a point. Run as **klinikleitung**, not admin (session user; the chart colour does not depend on the role — tester to confirm as admin).

- Points: 245 `.recharts-symbols`, every `fill="#10b981"` (emerald/green).
- x ticks: '51 J.', '66 J.', '81 J.', '95 J.' (strictly increasing left to right).
- Reference line: stroke `#dc2626`, dasharray `4 4`, label 'Median: 0.35'.
- Tooltip on hover: 'Alter: 53 J.' / 'Visus: 0,78'.

Expected: 'Orange points; x-axis ages increase strictly left to right; dashed red line 'Median: 0.xx'; tooltip 'Alter: <n> J.' and 'Visus: <v>''.
Observed: everything as expected except the point colour, which is still green `#10b981` — the round-1 observation is unchanged.

Note for the tester: the amended Z0-P23/S13 ('the same quantity uses the same colour in all three views') may be the reason visus points are emerald; if so, F2's expectation (orange, UIR-AGG-015) conflicts with S13 — a disposition question for NF, not a judgement made here. Also observed: the median label uses a decimal point ('0.35') while the tooltip uses a comma ('0,78'); relevant to Z0-P23/S18, recorded there.

### Z0-R1-F3

**Result: not testable (pre-existing, class D)**

Classified pre-existing (class D) by 8b8c893 — observed only, no result.

/cohort (filter state of the session: Alter Min 70 from the loaded Testkohorte, 147 Fälle) → 'Detailansicht' → first row 'EM-UKA-0001' → URL `/case/pat-uka-001`, page shows 'EM-UKA-0001' (same pseudonym) → 'Zurück' → URL `/cohort`, no table rows present, only the 'Detailansicht' toggle button: the summary view is shown, not the Detailansicht. Behaviour as in round 1.

### Z0-R1-F4

**Result: pass**

1. /cohort Detailansicht → EM-UKA-0001 (/case/pat-uka-001); clicked the first Behandlungsverlauf tile (10.12.23) → tile highlighted (amber); ticked 'Kohorten-Referenz anzeigen'; 'Kohorten vergleichen' → ticked 'Testkohorte' (exactly one ticked) → chip 'Vergleichskohorte: Testkohorte (N=147)'.
2. Browser Back → /cohort. The Detailansicht was not shown (see Z0-R1-F3, pre-existing), so 'Detailansicht' was clicked again; clicked the second row 'EM-UKA-0007'.
3. /case/pat-uka-007: no highlighted tile (the only remaining amber elements are the comorbidity card 'Diabetes mellitus Typ 2' and the 'Problem melden' tab, not tiles); chip 'Vergleichskohorte: Alle Patienten (N=245)'; checkbox 'Kohorten-Referenz anzeigen' `checked = true`.

Expected 'No amber highlight; comparison cohort back on 'Alle Patienten'; 'Kohorten-Referenz anzeigen' still ticked' — holds. The round-1 defect (checkbox unticked) is not observed.

### Z0-R1-F5

**Result: pass**

/cohort (filters reset, 245 Fälle) → Detailansicht → row 'EM-UKT-0027' → /case/pat-ukt-027. 'Kohorten-Referenz anzeigen' was already ticked (kept from the previous case, cf. F4). Card 'Augeninnendruck (IOD) (OD)':

- x-axis tick labels: '0', '10', '20' — all whole numbers; axis title 'Monate seit Erstvisite'.
- y ticks '0', '8', '16', '24', '30'; reference label '21'.
- Lines: `#a5b4fc` with dasharray `4px, 3px` (dashed light indigo median), `#6366f1` (patient curve); area `.recharts-area-area` fill `#6366f1`, opacity 0.15 (IQR band).
- Legend: 'Augeninnendruck (IOD)', 'Kohorten-IQR IOD (25.–75. Perz.)', 'Kohorten-Median IOD'.
- `.recharts-bar-rectangle`: 0.

Expected 'Only integer month ticks with title 'Monate seit Erstvisite'; dashed light-indigo median line and indigo IQR band with legend entries; no bars' — holds. Non-integer ticks of round 1 not observed.

### Z0-R1-F6

**Result: not testable (pre-existing, class D)**

Classified pre-existing (class D) by 7ef4e38 — observed only, no result.

/cohort: ticked 'AMD (Altersbedingte Makuladegeneration)', Alter 60 / 70, typed '0,5' into the Visus field (placeholder '0,0'), Tab → 'Kohorte: 4 Fälle', Visus Max empty, no message.
Reload (/cohort): AMD ticked, Alter 60/70, Visus Min '0.5' (now with a decimal point), Visus Max **'2'**, red message 'Visus muss im Bereich 0–1 liegen', 'Kohorte: 33 Fälle'.
'Kohorte analysieren' → `/analysis?filters={"diagnosis":["267718000"],"ageRange":[60,70],"visusRange":[0.5,2]}` → browser Back → same state (Max '2', message, 33 Fälle). Behaviour as in round 1.

### Z0-R1-F7

**Result: pass**

Theme 'Dunkel' (html class `dark`). `/analysis?tab=trajectories&cohort=does-not-exist`: header 'Alle Patienten', '0 Patient:innen · 0 Fälle'; card with H2 'Keine Patient:innen in dieser Kohorte' — text colour `oklch(0.967 0.003 264.542)` (light) on card background `oklch(0.21 0.034 264.665)` (dark); link 'Zur Kohortenbildung' (href /cohort). Clicked the link → `/cohort`.

Expected 'Card 'Keine Patient:innen in dieser Kohorte' with link 'Zur Kohortenbildung'; link navigates to /cohort' — holds; the title is no longer drawn in the background colour. (Round-1 step 3 — CRT-free cohort — not part of this re-test block.)

### Z0-R1-F9

**Result: pass**

Theme 'Dunkel'.
1. `/analysis?tab=trajectories` (no cohort): heading 'Alle Patienten', subtitle '245 Patient:innen · 245 Fälle'; heading colour `oklch(0.967 0.003 264.542)` on surrounding background `oklch(0.21 0.034 264.665)`.
2. /cohort → 'Gespeicherte Suchen' → row 'Testkohorte' → 'Outcomes anzeigen' → Verläufe with cohort Testkohorte: heading 'Testkohorte', subtitle '147 Patient:innen · 147 Fälle'; same light heading colour on the dark background.

Expected 'Heading 'Alle Patienten' / '<saved search name>' with subtitle '<p> Patient:innen · <c> Fälle'' — holds; the heading is no longer drawn in the background colour.

### Z0-R1-F10

**Result: review**

Alle Patienten, theme 'Dunkel'.

1. Verläufe tick labels (all text in the three panel SVGs):
   - CRT: x '0,200,400,600,800,1000' / '0…800', 'Tag'; y '-100, 0, 100' (OS: '-50, 0, 50').
   - Visus: x '0,200,400,600,800', y '-1 | -0,5 | 0 | 0,5 | 1'. Whole-number x ticks, round y ticks.
2. Tooltips (DE): Verläufe OD median at several positions: 'Tage seit Baseline: 9 / IQR: -0,01 – 0 / Kohorten-Median Visus: 0'; '51 / IQR: -0,03 – 0,01 / -0,01'; '102 / IQR: -0,05 – 0 / -0,02'; '299 / IQR: -0,11 – -0,01 / -0,06'; '700 / -0,22 – -0,08 / -0,15'; '982 / -0,11 – -0,07 / -0,08' — no '-0'. Aggregiert 'Alter vs. Visus': 'Alter: 53 J. / Visus: 0,78' (F2). Case view EM-UKA-0001 visus point: '9,8 Monate seit Erstvisite / Kohorten-Median Visus: 0,47 / Kohorten-Median CRT: 334 µm / Visus (logMAR): 0,41 / CRT (µm): 350 µm'.
   EN ('English' button, no reload): Verläufe 'Days since baseline: 299 / IQR: -0.11 – -0.01 / Cohort median visual acuity: -0.06', y ticks '-1|-0.5|0|0.5|1'; Aggregiert 'Age: 53 yr / Visual Acuity: 0.78' (x ticks '51 yr … 95 yr'); case view '9.8 Months since first visit / Cohort median visual acuity: 0.47 / … / Visual acuity (logMAR): 0.41 / CRT (µm): 350 µm'. No thousands separators seen.

The two round-1 defects ('-0' IQR bound, 'Age: 62 J.' in English) are not observed.

Review points (outside the literal round-1 defect, against 'DE decimal commas, EN decimal points'): in German the SVG labels 'Median: 0.35' (Aggregiert scatter reference line) and 'Visus Ø 0.51' (case view reference line) use a decimal point; the case view's top chart has a last x tick '26,5' (EN '26.5'; second chart '26,4'), i.e. not a whole number — step 1 names only Verläufe. Tester decides whether these count against F10.

### Z0-P01/S1

**Result: pass**

/cohort as klinikleitung (filters reset, Detailansicht open). Typed '70' into Alter 'Min'. Alter 'Max' value `''` (empty); does not contain '120'. 'Kohorte: 147 Fälle'.

### Z0-P01/S2

**Result: pass**

Same state as S1 (Min '70', Max left empty): result table 147 rows, minimum age 70, maximum 95 (all ≥ 70). No `[role=alert]` / red text at the Alter field. Screenshot shared with S1.

### Z0-P01/S3

**Result: pass**

With Min '70' entered, clicked Alter 'Max' and typed '85' (nothing deleted before): Max value '85'; 'Kohorte: 129 Fälle'; table 129 rows, ages min 70, max 85. No validation message.

### Z0-P01/S4

**Result: pass**

'Zurücksetzen' (245 Fälle), typed '60' into Alter 'Max': Min value '' (empty); 'Kohorte: 33 Fälle'; table 33 rows, ages 51–60 (all ≤ 60). No validation message.

### Z0-P02/S1

**Result: pass**

/cohort as klinikleitung, Testkohorte {ageRange:[70,null]} saved. Hovered 'Gespeicherte Suchen (3)' ~1.5 s: visible tooltip 'Gespeicherte Kohorten anzeigen und laden' (`role=tooltip`, linked via aria-describedby).

### Z0-P02/S2

**Result: pass**

Opened 'Gespeicherte Suchen'. Row 'Testkohorte' buttons (accessible name / text / title): 'Kohorte aufteilen', 'Als Unterkohorte aufteilen', 'Outcomes anzeigen', **'Kohorte „Testkohorte“ laden'** (icon only), 'Löschen' (title). Hovering the load button shows the tooltip 'Kohorte „Testkohorte“ laden'. No button in the row is labelled 'Ausführen'.

### Z0-P02/S3

**Result: pass**

'Zurücksetzen', typed '50' into Alter 'Min' (245 Fälle), 'Gespeicherte Suchen' open → clicked 'Kohorte „Testkohorte“ laden': Alter Min '70', filter panel shows 'Geladene Kohorte: Testkohorte', 'Kohorte: 147 Fälle'.

### Z0-P02/S4

**Result: pass**

Clicked 'English' (no reload). Hovered 'Saved Searches (3)' → tooltip 'Show and load saved cohorts'.

### Z0-P03/S1

**Result: pass**

Analysis for Testkohorte → Verläufe → metric tab 'CRT'. 'Diagramm-Anzeige' shows Y-METRIK 'Δ (µm zur Baseline)' selected (default). Y-axis title in OD, OS and OD+OS: 'CRT-Veränderung zum Ausgangswert (µm)'.

### Z0-P03/S2

**Result: pass**

'Diagramm-Anzeige' → 'Δ % (prozentuale Änderung)': y-axis title in all three panels 'CRT-Veränderung zum Ausgangswert (%)'.

### Z0-P03/S3

**Result: pass**

'Diagramm-Anzeige' → 'Absolut (µm)': y-axis title in all three panels 'Netzhautdicke (µm)'.

### Z0-P03/S4

**Result: pass**

From CRT with Δ (µm) → metric tab 'Visus': y-axis title in all three panels 'Visus-Veränderung zum Ausgangswert (logMAR)'.

### Z0-P03/S5

**Result: pass**

CRT, Δ (µm). Hovered the info button (aria-label 'Erläuterung der Y-Achse') of the OD card: tooltip 'Ausgangswert = erste Messung der jeweiligen Kennzahl je Auge. Δ zeigt die Differenz, Δ % die prozentuale Änderung zum Ausgangswert.' — contains 'Ausgangswert' and 'erste Messung'.

### Z0-P03/S6

**Result: pass**

'English' (no reload), metric tab CRT, Δ (µm): y-axis title in all three panels 'CRT change from baseline (µm)'. Info tooltip in English 'Baseline = first measurement of the metric per eye. …'.

### Z0-P03/S7

**Result: pass**

Scripted DOM geometry check (getBoundingClientRect) for every chart card after each setting, metric tabs 'Visus' and 'CRT', Y-METRIK 'Absolut', 'Δ', 'Δ %', German and English (36 card checks):
- info button ('Erläuterung der Y-Achse' / EN aria-label) bottom ≤ y-title top in every card; icon top 8 px above the plot grid in all cards (upper end of the y-axis);
- icon rect overlaps neither the y-axis title, nor any SVG text (tick labels), nor the cartesian grid (plot area);
- y-axis title rect lies fully inside its card (titles e.g. 'Visus-Veränderung zum Ausgangswert (logMAR)', 'Visus-Veränderung zum Ausgangswert (%)', 'Visus (logMAR)', 'Netzhautdicke (µm)', 'CRT-Veränderung zum Ausgangswert (µm)/(%)'; EN 'Visual acuity change from baseline (logMAR)', 'Retinal thickness (µm)', 'CRT change from baseline (µm)/(%)').
Violations: none. Screenshot (EN, CRT Δ) shows the icons above the full titles incl. ')'.

### Z0-P04/S1

**Result: pass**

/cohort, 'Zurücksetzen', typed '70' into Alter Min, 'Kohorte analysieren' → /analysis: 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70', '147 Fälle in der aktuellen Kohorte · 147 Patient:innen'. Tab 'Verläufe': heading 'Gefilterte Kohorte · Alter ≥ 70' (same as header), subtitle '147 Patient:innen · 147 Fälle'; 'Keine Patient:innen in dieser Kohorte' not present.

### Z0-P04/S2

**Result: pass**

/analysis (Verläufe) → 'Kohorte wählen' = 'Testkohorte': header 'Aktive Kohorte: Testkohorte', '147 Fälle in der aktuellen Kohorte'; Verläufe heading 'Testkohorte', subtitle '147 Patient:innen · 147 Fälle'.

### Z0-P04/S3

**Result: pass**

Continuing from S1 (filter Min 70, analysis open): Verläufe → Aggregiert → Verläufe. Header 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70', '147 Fälle in der aktuellen Kohorte'; Verläufe heading 'Gefilterte Kohorte · Alter ≥ 70', '147 Patient:innen · 147 Fälle'.

### Z0-P04/S4

**Result: pass**

Analysis for Testkohorte, tab Verläufe: heading 'Testkohorte' — same as after 'Aktive Kohorte: ' ('Aktive Kohorte: Testkohorte'); heading contains no 'Outcomes'; page body contains neither 'Gespeicherte Kohorte' nor 'Ad-hoc-Filter'. 'English': header 'Active cohort: Testkohorte', Verläufe heading 'Testkohorte' (subtitle '147 patients · 147 cases'), no 'Outcomes'.

### Z0-P04/S5

**Result: pass**

Filter Min 70 → analysis → Verläufe: heading 'Gefilterte Kohorte · Alter ≥ 70', identical to the text after 'Aktive Kohorte: ' (see S1). Then nav 'Analyse' (/analysis, 'Aktive Kohorte: Alle Patienten') → 'Verläufe': heading 'Alle Patienten', '245 Patient:innen · 245 Fälle'.

### Z0-P04/S6

**Result: pass**

/cohort: 'Zurücksetzen', 'Gespeicherte Suchen' → 'Kohorte „Testkohorte“ laden' ('Geladene Kohorte: Testkohorte', 147 Fälle) → 'Kohorte analysieren': header 'Aktive Kohorte: Testkohorte'; tab Verläufe heading 'Testkohorte'.
Again /cohort → load Testkohorte → ticked 'Weiblich' (84 Fälle) → 'Kohorte analysieren': header 'Aktive Kohorte: Gefilterte Kohorte · Geschlecht: female · Alter ≥ 70' (starts with 'Aktive Kohorte: Gefilterte Kohorte').
Observed, not judged: the German header shows the wire value 'female' ('Geschlecht: female').

### Z0-P05/S1

**Result: pass**

Analysis for Testkohorte (`?cohort=<id>`, no comparison in the URL; before the click 'Kohorten verglichen' not shown) → Verläufe → 'Kohorten vergleichen': options in order 'Alle Patienten (N=245 Patient:innen)', 'Alterskohorte (N=245 …)', 'Testkohorte (N=147 …)· Basis-Kohorte (fest)', 'Vergleichskohorte (N=33 …)'. 245 equals the total patients shown for 'Alle Patienten' (klinikleitung, all sites).

### Z0-P05/S2

**Result: pass**

Same click as S1: 'Alle Patienten' checkbox `checked = true`; view text '2 Kohorten verglichen · Testkohorte, Alle Patienten'; OD card legend 'Testkohorte (N=147 Patient:innen)' and 'Alle Patienten (N=245 Patient:innen)'.

### Z0-P05/S3

**Result: pass**

Drawer open; clicked 'Alle Patienten' checkbox → `checked = false` (only Testkohorte ticked); main text no longer contains '2 Kohorten verglichen'; subtitle back to '147 Patient:innen · 147 Fälle'.

### Z0-P05/S4

**Result: pass**

Fresh load of the Testkohorte analysis, Verläufe, 'English', clicked 'Compare cohorts': drawer 'Compare Cohorts', options 'All patients (N=245 patients)' (first, ticked), 'Alterskohorte', 'Testkohorte (N=147 patients)· Primary cohort (locked)', 'Vergleichskohorte'.

### Z0-P06/S1

**Result: pass**

Testkohorte analysis → Verläufe → 'Diagramm-Anzeige': X-ACHSE 'Anzahl Behandlungen', unticked 'Streuband (IQR)'. Nav 'Kohortenbildung' → 'Gespeicherte Suchen' → row Testkohorte 'Outcomes anzeigen' → /analysis Verläufe, 'Aktive Kohorte: Testkohorte'. 'Diagramm-Anzeige': radio 'Anzahl Behandlungen' checked, checkbox 'Streuband (IQR)' unchecked; x-axis title 'Behandlung #'.

### Z0-P06/S2

**Result: pass**

Continuing with the same session settings: nav 'Kohortenbildung' → 'Kohorte „Vergleichskohorte“ laden' → 'Kohorte analysieren' ('Aktive Kohorte: Vergleichskohorte') → tab 'Verläufe' → 'Diagramm-Anzeige': 'Anzahl Behandlungen' checked, 'Streuband (IQR)' unchecked. (Individuelle Kurven is ticked here — default for a cohort ≤ 30/33 patients, not part of the scenario.)

### Z0-P06/S3

**Result: pass**

Tab 'Aggregiert' → tab 'Verläufe' → 'Diagramm-Anzeige': 'Anzahl Behandlungen' checked, 'Streuband (IQR)' unchecked. Deviation from the Background: executed on the Vergleichskohorte analysis (continuing from S2) instead of Testkohorte; the settings are session-wide (S2), the tester may repeat on Testkohorte.

### Z0-P07/S1

**Result: pass**

Setup: Testkohorte analysis, Verläufe, 'Diagramm-Anzeige' → 'Auf Standard zurücksetzen' (Tage seit Baseline, Streuband ticked) to undo the P06 session settings; 'Kohorten vergleichen' → ticked Vergleichskohorte, unticked Alle Patienten → '2 Kohorten verglichen · Testkohorte, Vergleichskohorte'; metric tab CRT. With IQR ticked each panel had 2 `.recharts-area-area`. Unticked 'Streuband (IQR)' → areas per panel OD/OS/OD+OS: 0, 0, 0.
Observed, not judged: after 'Auf Standard zurücksetzen' the Y-METRIK is 'Absolut (µm)', whereas a fresh session showed 'Δ (µm zur Baseline)' as default (P03/S1).

### Z0-P07/S2

**Result: pass**

Ticked 'Streuband (IQR)' again: each panel has 2 `.recharts-area-area`, fills `#047857` and `#b45309` (opacity 0.15). Legend swatches: 'Testkohorte (N=147 Patient:innen)' rgb(4,120,87) = #047857; 'Vergleichskohorte (N=33 Patient:innen)' rgb(180,83,9) = #b45309; median lines use the same two colours.

### Z0-P07/S3

**Result: pass**

'Kohorten vergleichen' → 'Einzelne Kohorte anzeigen' (no 'Kohorten verglichen' text; 1 band per panel). Unticked 'Streuband (IQR)' → 0, 0, 0; ticked again → 1, 1, 1.

### Z0-P08/S1

**Result: pass**

Testkohorte analysis, Verläufe, comparison 'Testkohorte, Vergleichskohorte', metric CRT, 'Diagramm-Anzeige' → 'Anzahl Behandlungen' (Absolut µm after reset to standard). Hovered the OD panel at the x tick '5': tooltip 'Anzahl Behandlungen: 5' / 'Testkohorte · Median: 386,33 µm' / 'Vergleichskohorte · Median: 357,33 µm'.

### Z0-P08/S2

**Result: pass**

Same hover: a row starting 'Testkohorte · Median' with value '386,33 µm' (unit µm). The row span colour `rgb(4, 120, 87)` (= #047857) equals the Testkohorte legend swatch and line colour (#047857, see P07/S2).

### Z0-P08/S3

**Result: pass**

Hover at x = 5: `.recharts-active-dot` of Testkohorte (#047857, r 4) at cx 186.2, which equals the x position of tick '5' (186.2; tick '0' at 68, '10' at 304.4). The Testkohorte median path has 26 vertices at integer steps of 23.64 px (x = 0…25): …138.92, 162.56 (x=4), 186.2 (x=5), 209.84… — no vertex between x = 4 and x = 5.

### Z0-P08/S4

**Result: pass**

'Diagramm-Anzeige' → 'Tage seit Baseline'; hovered the Testkohorte median in OD: tooltip 'Tage seit Baseline: 326' / 'Testkohorte · Median: 354,55 µm' — heading starts with 'Tage seit Baseline:'.

### Z0-P08/S5

**Result: review**

@visual scenario — facts for the tester:
- Verläufe (S4 hover): the median line has no visible dots (r 0); the hovered point is an active dot r 4, fill #047857, stroke #fff, stroke-width 2. Tooltip box: background #fff, border-radius 8px, border 1px solid rgb(229,231,235), padding 8px 12px, font-size 12px, bold heading line.
- Einzelfallansicht (EM-UKA-0001, hovered a visus point): active dots r 4, white stroke width 2 (fills #10b981, #8b5cf6, #6ee7b7, #c4b5fd); the ordinary data dots are also r 4. Tooltip box: identical CSS values.
So the highlighted point has the same size/style in both views; in the case view it is not larger than the ordinary dots (r 4 = r 4). Whether this counts as 'visibly enlarged like the active point in the Einzelfallansicht' is the tester's judgement. Screenshot: case view tooltip (Verläufe tooltip see S4 screenshot).

### Z0-P09/S1

**Result: pass**

Analysis for Testkohorte (Aggregiert): the text '90 Fälle mit kritischen Werten (CRT > 400 µm)' is a leaf inside a `BUTTON` element (`closest('button')`).

### Z0-P09/S2

**Result: pass**

Clicked the button → `role=dialog` with heading 'Fälle mit kritischen Werten' (subtitle Testkohorte). 90 list entries = number '90' before the button text. Every entry contains a pseudonym and 'Höchster CRT: <n> µm' plus 'Vollständige Fallansicht', e.g. first 'EM-UKC-0007 Höchster CRT: 632 µm', last 'EM-UKA-0028 Höchster CRT: 401 µm' (sorted descending).

### Z0-P09/S3

**Result: pass**

Clicked 'Vollständige Fallansicht' in the first entry (EM-UKC-0007) → `/case/pat-ukc-0007`; header text 'Pseudonym' followed by 'EM-UKC-0007' ('Alter: 85 Jahre', 'Kritische Überschreitungen: 3× CRT > 400 µm').

### Z0-P09/S4

**Result: pass**

On the case opened from the list clicked 'Zurück' → `/analysis?cohort=<Testkohorte>`: 'Aktive Kohorte: Testkohorte', '147 Fälle in der aktuellen Kohorte', selector 'Testkohorte'.

### Z0-P10/S1

**Result: pass**

/cohort: 'Zurücksetzen', Alter Min '70', 'Kohorte analysieren' → header '147 Fälle in der aktuellen Kohorte · 147 Patient:innen' ('Gefilterte Kohorte · Alter ≥ 70'). Verläufe, metric tabs one after another:
- Visus: subtitle '147 Patient:innen · 147 Fälle', KPI 'Patient:innen 147';
- CRT, Behandlungsintervall, Responder: subtitle '147 Patient:innen · 147 Fälle' each.
'Keine Patient:innen in dieser Kohorte' not shown in any tab. Screenshot: Responder tab.

### Z0-P10/S2

**Result: pass**

Verläufe → Visus → 'Rohdaten anzeigen': table (PSEUDONYM | AUGE | DATUM | TAGE SEIT BASELINE | BEHANDLUNGSINDEX | VISUS (LOGMAR) | SNELLEN …) with 2,282 rows (= 'Messungen gesamt 2.282'), 147 distinct pseudonyms. Each pseudonym was looked up in the pseudonym→age map read from the unfiltered /cohort Detailansicht (245 rows) just before: all 147 have age ≥ 70; none below.

### Z0-P11/S1

**Result: pass**

Testkohorte, Verläufe: button with visible text 'Hilfe' and accessible name 'Hilfe zu Verläufen', visible, same parent as 'Diagramm-Anzeige', 8 px to its right, same top.

### Z0-P11/S2

**Result: pass**

Click → `role=dialog`, accessible name and heading 'Hilfe zu Verläufen'. Content: 'Einzelfallansicht öffnen — Klicken Sie im Diagramm auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu diesem Pseudonym zu öffnen. Dafür müssen unter „Diagramm-Anzeige“ individuelle Kurven oder Streupunkte eingeblendet sein. …'; sections 'Kohorten vergleichen', 'Diagramm-Anzeige', 'Rohdaten anzeigen'. Contains all of 'Einzelfallansicht', 'Kohorten vergleichen', 'Diagramm-Anzeige', 'Rohdaten anzeigen'.

### Z0-P11/S3

**Result: pass**

With the dialog open pressed Escape (keyboard): no `[role=dialog]` remains; `document.activeElement` aria-label 'Hilfe zu Verläufen' (focus ring visible on 'Hilfe').

### Z0-P11/S4

**Result: pass**

'English', clicked the button with accessible name 'Help on trajectories' (visible text 'Help') → dialog with name and heading 'Help on trajectories' (sections 'Open the case view', 'Compare cohorts', 'Chart display', 'Show raw data').

### Z0-P12/S1

**Result: pass**

Testkohorte, Verläufe, CRT, 'Diagramm-Anzeige': checkbox 'Fälle mit kritischen Werten hervorheben' present, `checked = false`. Note: the session's display settings had been reset with 'Auf Standard zurücksetzen' (P07); the default after that reset and in a fresh session are both unticked.

### Z0-P12/S2

**Result: pass**

Ticked the checkbox: each card gets red (#dc2626, width 2.5) per-patient curves plus the purple median; counts OD 65, OS 55, OD + OS kombiniert **90** = the number in '90 Fälle mit kritischen Werten (CRT > 400 µm)'. Each card legend: 'Kohorten-Median CRT', 'Fälle mit kritischen Werten'.
Note: the per-eye panels show fewer curves (only eyes with a critical value); the combined panel matches the header count.

### Z0-P12/S3

**Result: pass**

With highlighting ticked, clicked a red measurement point (circle r 3.5, topmost at that position) in the OD card → `/case/pat-ukt-020`, Einzelfallansicht 'EM-UKT-0020'. Header 'Kritische Überschreitungen: 4× CRT > 400 µm'; the CRT curve in 'Visusverlauf und Netzhautdicke (CRT)' crosses the red 'Kritisch' reference line (400 µm) (screenshot). The CRT value > 400 is taken from the header count and the chart, not from a single tooltip.

### Z0-P13/S1

**Result: pass**

Testkohorte, Verläufe, 'Diagramm-Anzeige' → ticked 'Individuelle Kurven' (critical highlighting unticked), closed the drawer without further interaction. Text 'Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.' visible; its element is directly followed by the chart grid (8 px gap).

### Z0-P13/S2

**Result: pass**

'Individuelle Kurven' and 'Streupunkte' unticked: hint text 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.' (visible, directly above the charts).

### Z0-P13/S3

**Result: pass**

'English'; 'Chart display' shows 'Per-patient curves' ticked; text 'Click a curve or a measurement point to open the case view.' visible directly above the charts.

### Z0-P14/S1

**Result: pass**

/quality ('Alle Fälle'), clicked the first list entry 'EM-UKA-0001'. Case panel header: pseudonym 'EM-UKA-0001' at y 504, `BUTTON` 'Vollständige Fallansicht' at y 501 directly to its right. Hover → tooltip 'Einzelfallansicht mit Verläufen und Vergleich mit einer Kohorte öffnen' (aria-describedby target with the same text).

### Z0-P14/S2

**Result: pass**

Same panel: leaf text 'In der vollständigen Fallansicht können Sie diesen Fall mit einer Kohorte vergleichen.' present below the header row.

### Z0-P14/S3

**Result: review**

Clicked 'Vollständige Fallansicht' → `/case/pat-uka-001`, Einzelfallansicht 'EM-UKA-0001' (the selected case). Expected 'it shows the selector "Vergleichskohorte wählen"'. Observed: the page shows the button 'Kohorten vergleichen', the checkbox 'Kohorten-Referenz anzeigen' and the chip 'Vergleichskohorte: Alle Patienten (N=245)'. The text 'Vergleichskohorte wählen' exists only as the heading/aria-label of the closed drawer (`ASIDE aria-label="Vergleichskohorte wählen"`, off-screen at x 2519 > viewport 2494), which opens after clicking 'Kohorten vergleichen' (see Z0-R1-F1). Ambiguous after the Z0-P23 drawer change — tester decides whether this satisfies 'shows the selector'.

### Z0-P15/S1

**Result: pass**

Case EM-UKA-0001 (20 visus measurements). 'Kohorten-Referenz anzeigen' unticked: second chart heading 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)' (complete, not truncated in the DOM; fully visible in the screenshot).

### Z0-P15/S2

**Result: pass**

Ticked 'Kohorten-Referenz anzeigen': heading unchanged 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)'.

### Z0-P15/S3

**Result: pass**

'English' (no reload): second chart heading 'Change in visual acuity and CRT from baseline (first measurement of each)'.

### Z0-P15/S4

**Result: review**

@visual scenario. 'The same as before the change' refers to the state before the Z0-P15 title fix, which cannot be compared in this run (only image 1.21.1). What is observed in 1.21.1, second chart of EM-UKA-0001:
- reference unticked: legend 'CRT %', 'Visus %'; axis text '%', x ticks are dates (e.g. '12/23', '01/24').
- reference ticked: legend 'CRT %', 'Kohorten-IQR CRT-Änderung (25.–75. Perz.)', 'Kohorten-IQR Visus-Änderung (25.–75. Perz.)', 'Kohorten-Median CRT-Änderung', 'Kohorten-Median Visus-Änderung', 'Visus %'; axis '%', x title 'Monate seit Erstvisite'.
Tester to judge against their knowledge of the pre-change chart. Observed elsewhere on the page, not judged: the IOD card's x tick labels run into each other without reference ('06/24 07/24 08/24 …').

### Z0-P16/S1

**Result: pass**

/quality as klinikleitung. `SECTION role=region aria-label="Filterkriterien"` contains: 'Zeitraum:' with buttons 'Letzte 3 Monate', 'Letzte 6 Monate', 'Letztes Jahr', 'Gesamter Zeitraum', 'Benutzerdefiniert'; input placeholder 'Pseudonym suchen...'; a funnel button (title 'Filterkriterien', aria-expanded false). After clicking the funnel the same region additionally shows selects 'PRÜFSTATUS' (Alle/Ungeprüft/In Bearbeitung/Geprüft), 'THERAPIESTATUS' (Alle/Aktiv/Therapieunterbrecher/Therapieabbrecher), 'CRT-WERT' (Alle/Unplausibel (> 400 µm)), 'ZENTRUM' chips and 'Ausgeschlossene anzeigen'. Visible controls in main outside the region (excluding case-list entries): only the select 'Kohorte' and the button 'CSV exportieren' (export, not a filter).
Note: Prüfstatus/Therapiestatus/CRT-Wert are collapsed by default behind the funnel toggle of the region.

### Z0-P16/S2

**Result: pass**

One control with label 'Kohorte' (`SELECT` with `<label>` 'Kohorte'; options Alle Fälle, Alterskohorte, Vergleichskohorte, Testkohorte). Its right edge at 483 px, the region 'Filterkriterien' starts at 495 px (12 px gap, same row).

### Z0-P16/S3

**Result: pass**

Chose 'Testkohorte' in 'Kohorte' (147 Fälle), then 'Therapieunterbrecher' in 'THERAPIESTATUS': list '24 gefiltert / 147 Fälle', 24 entries, the set of status badges over all entries is {'UB'}.

### Z0-P17/S1

**Result: pass**

`/analysis?cohort=<Testkohorte>`: header 'Aktive Kohorte: Testkohorte' on Aggregiert; after tab 'Verläufe' still 'Aktive Kohorte: Testkohorte'.

### Z0-P17/S2

**Result: pass**

Same run as Z0-P04/S1 (this session): /cohort, Alter Min '70', 'Kohorte analysieren' → header 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70' (starts with 'Aktive Kohorte: Gefilterte Kohorte'). Screenshot shared with Z0-P04/S1.

### Z0-P17/S3

**Result: pass**

Testkohorte analysis → 'Kohorten vergleichen' → ticked Vergleichskohorte, unticked Alle Patienten → header 'Aktive Kohorte: Testkohorte · verglichen mit: Vergleichskohorte'.

### Z0-P17/S4

**Result: pass**

Same run as Z0-P04/S5: nav 'Analyse' (/analysis, no cohort chosen) → header 'Aktive Kohorte: Alle Patienten'. Screenshot shared with Z0-P04/S5.

### Z0-P18/S1

**Result: pass**

As klinikleitung, opened via the navigation '/', '/cohort', '/analysis', '/quality': on each page an input with placeholder 'Fall öffnen (Pseudonym)' exists inside the navigation (`closest('nav,aside')`) and is visible.

### Z0-P18/S2

**Result: pass**

/analysis; clicked 'Fall öffnen (Pseudonym)', typed 'EM-UKA-0' (first 8 characters of 'EM-UKA-0007'): suggestion list (`role=option`) 'EM-UKA-0001', 'EM-UKA-0002', …; clicked 'EM-UKA-0007' → `/case/pat-uka-007`, Einzelfallansicht 'EM-UKA-0007'.

### Z0-P18/S3

**Result: pass**

Logged out, logged in as **forscher1** (seeded user, site UKA; Startseite '1 Angeschlossene Zentren'). Typed 'EM-UKC-0' (first 8 characters of a Chemnitz pseudonym, e.g. EM-UKC-0007) into 'Fall öffnen (Pseudonym)': the listbox shows only 'Kein Fall gefunden'.

### Z0-P19/S1

**Result: pass**

Testkohorte, Verläufe (Visus), 'Rohdaten anzeigen': table columns PSEUDONYM | AUGE | DATUM | …; 2,282 rows, the first cell of every row contains an `A` element (first: text 'EM-UKA-0001', href '/case/pat-uka-001', cursor pointer).

### Z0-P19/S2

**Result: pass**

Clicked the pseudonym link of the first raw-data row ('EM-UKA-0001') → `/case/pat-uka-001`; header 'Pseudonym' / 'EM-UKA-0001'.

### Z0-P19/S3

**Result: pass**

Clicked 'CSV exportieren'. The download was intercepted in the page (anchor click with `download` suppressed, blob read via JS) so no file was written to disk. File name 'outcomes-cohort-2026-12-09.csv', 2,283 lines (header + 2,282 rows). Header: `"Pseudonym","Auge","Datum","Tage seit Baseline","Behandlungsindex","Visus (logMAR)","Snellen Zähler","Snellen Nenner"`; first rows `"EM-UKA-0001","OS","2023-12-10","0","0","0.420","20","53"`. The whole file contains no 'http', 'href' or '<a'.
'As before' (column set of the previous version) is not compared here; the column 'Pseudonym' is present and first.

### Z0-P20/S1

**Result: pass**

Testkohorte, Verläufe (Visus, Δ), 'Individuelle Kurven' ticked (94 grey per-patient paths in OD). Hovered a vertex (measurement point) of a per-patient curve: tooltip 'Tage seit Baseline: 295' / 'Patient: EM-UKA-0011' / 'Visus-Veränderung zum Ausgangswert (logMAR): -0,21' / last line 'Klicken öffnet die Einzelfallansicht' (italic). Per-patient curves draw no visible dots; the 'measurement point' is the curve vertex.

### Z0-P20/S2

**Result: pass**

At the hovered vertex `document.elementFromPoint` is the grey per-patient path (#9ca3af); `getComputedStyle(...).cursor` = 'pointer'.

### Z0-P20/S3

**Result: pass**

'English' (no reload), hovered a per-patient vertex: tooltip 'Days since baseline: 553' / 'Patient: EM-UKA-0031' / 'Visual acuity change from baseline (logMAR): 0.04' / last line 'Click to open the case view'.

### Z0-P21/S1

**Result: pass**

Hovered the midpoint between vertices 7 and 8 of one per-patient curve (elementFromPoint = that path): tooltip names 'Patient: EM-UKA-0011' (S2 screenshot). Clicked there → `/case/pat-uka-011`, header 'Pseudonym EM-UKA-0011'.

### Z0-P21/S2

**Result: pass**

At the midpoint between two vertices: exactly 1 per-patient path has stroke-width 3.75, all others 1.5 (difference 2.25 px ≥ 1 px). Tooltip (screenshot) 'Tage seit Baseline: 295 / Patient: EM-UKA-0011 / … / Klicken öffnet die Einzelfallansicht'.

### Z0-P21/S3

**Result: pass**

Hovered a vertex (tooltip 'Tage seit Baseline: 553 / Patient: EM-UKA-0031 / … / Klicken öffnet die Einzelfallansicht'), clicked it → `/case/pat-uka-031`, header 'EM-UKA-0031'.
Tooling note: two earlier click attempts at other vertices hit next to the 1.5 px line (the median tooltip appeared, no navigation) — one because I typed a wrong coordinate, one from sub-pixel rounding of the screenshot coordinate frame (0.606 scale). The vertex was then chosen so that the rounded pointer position lies on the line. The narrow hit target is a usability observation for the tester, not judged here.

### Z0-P22/S1

**Result: pass**

Nav 'Analyse' → /analysis ('Aktive Kohorte: Alle Patienten'). Below the heading 'Kohortenanalyse' and the header lines: `SELECT` labelled 'Kohorte wählen' with options 'Alle Patienten', 'Alterskohorte', 'Testkohorte', 'Vergleichskohorte'. (The block is not an HTML `<header>` element; it is the page header area under the H1.)

### Z0-P22/S2

**Result: pass**

'Kohorte wählen' = 'Testkohorte' → header 'Aktive Kohorte: Testkohorte', '147 Fälle in der aktuellen Kohorte · 147 Patient:innen'; tab 'Verläufe': heading 'Testkohorte', subtitle '147 Patient:innen · 147 Fälle', KPI 'Patient:innen 147'.

### Z0-P22/S3

**Result: pass**

From Testkohorte/Verläufe chose 'Vergleichskohorte' in 'Kohorte wählen', then tab 'Aggregiert': header 'Aktive Kohorte: Vergleichskohorte', '33 Fälle in der aktuellen Kohorte · 33 Patient:innen'. In Kohortenbildung the same cohort shows 'Kohorte: 33 Fälle' (Alter Max 60 in P01/S4; loaded Vergleichskohorte in P06/S2).

### Z0-P22/S4

**Result: pass**

Testkohorte, Verläufe, 'Kohorten vergleichen' with 'Alle Patienten' (legend 'Testkohorte (N=147 …)', 'Alle Patienten (N=245 …)'). 'Kohorte wählen' = 'Vergleichskohorte' → header 'Aktive Kohorte: Vergleichskohorte · verglichen mit: Alle Patienten', '2 Kohorten verglichen · Vergleichskohorte, Alle Patienten'; OD legend 'Vergleichskohorte (N=33 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'; 'Testkohorte' not in the legend.

### Z0-P23/S1

**Result: pass**

Testkohorte analysis (display settings reset to standard). Button 'Kohorten vergleichen': Verläufe x 2269, y 352, width 193 (CSS px); Aggregiert x 2259, y 352, width 193. The 10 px horizontal offset equals the width of the vertical scrollbar of `MAIN`, which scrolls on Aggregiert only (right edge 42 vs 32 px from the window edge). Clicked on Aggregiert → drawer 'Kohorten vergleichen' with 'Testkohorte (N=147 Patient:innen)· Basis-Kohorte (fest)' ticked and disabled.

### Z0-P23/S2

**Result: pass**

Aggregiert → drawer: ticked Vergleichskohorte, unticked Alle Patienten → '2 Kohorten verglichen', header '… verglichen mit: Vergleichskohorte'. Legend above the charts 'Testkohorte (N=147 Patient:innen)', 'Vergleichskohorte (N=33 Patient:innen)'. 'Diagnoseverteilung nach Kohorte': 2 pie charts headed 'Testkohorte' and 'Vergleichskohorte'. 'Alter vs. Visus nach Kohorte': 2 scatter series, 147 points #047857 and 33 points #b45309, legend 'Testkohorte', 'Vergleichskohorte'.

### Z0-P23/S3

**Result: pass**

Drawer → 'Einzelne Kohorte anzeigen': header 'Aktive Kohorte: Testkohorte', no 'Kohorten verglichen'; no visible element starting 'Vergleichskohorte' outside the drawer; 'Diagnoseverteilung' 1 pie; 'Alter vs. Visus (letzter Messwert)' 1 series (147); centre/CRT bars in single-cohort colours (#3b82f6, #8b5cf6).

### Z0-P23/S4

**Result: pass**

Aggregiert: compared Testkohorte with Vergleichskohorte (drawer). Tab 'Verläufe': text '2 Kohorten verglichen · Testkohorte, Vergleichskohorte'. Back to 'Aggregiert': visible legend 'Vergleichskohorte (N=33 Patient:innen)'.
Screenshot: Aggregiert after returning from Verläufe.

### Z0-P23/S5

**Result: pass**

Same comparison. Legend swatch colours: Aggregiert 'Testkohorte' rgb(4, 120, 87) (#047857), 'Vergleichskohorte' rgb(180, 83, 9) (#b45309); Verläufe identical values. Screenshot: Aggregiert after returning from Verläufe (also evidence for S4).

### Z0-P23/S6

**Result: pass**

Testkohorte, Verläufe, Y-METRIK 'Absolut': Visus tab y title 'Visus (logMAR)' (3 panels), CRT tab 'Netzhautdicke (µm)' (3 panels). Einzelfallansicht of EM-UKA-0001 (member of Testkohorte, age 70): left axis 'Visus (logMAR)', right axis 'Netzhautdicke (µm)'.

### Z0-P23/S7

**Result: pass**

Verläufe, metric CRT: legend 'Kohorten-Median CRT', tooltip row 'Kohorten-Median CRT: 355,18'. Case EM-UKA-0001 with 'Kohorten-Referenz anzeigen' ticked: legend 'Kohorten-Median CRT', tooltip row 'Kohorten-Median CRT: 334 µm'.

### Z0-P23/S8

**Result: pass**

Tooltip DOM (first child = heading, font-weight 600; following rows weight 400):
- Aggregiert 'Alter vs. Visus': 'Alter: 71 J.' | 'Visus: 0,19'.
- Verläufe median (CRT): 'Tage seit Baseline: 293' | 'IQR: 306,94 – 425,08' | 'Kohorten-Median CRT: 355,18'.
- Einzelfallansicht visus point: '9,8 Monate seit Erstvisite' | 'Visus (logMAR): 0,41' | 'CRT (µm): 350 µm' | 'Kohorten-Median Visus: 0,47' | 'Kohorten-Median CRT: 334 µm'.
Exactly one heading line with the x value in each; every value row has the form '<Bezeichnung>: <Wert>'. Observed, not judged: the heading forms differ ('Alter: …', 'Tage seit Baseline: …' vs '9,8 Monate seit Erstvisite' without colon), and the Verläufe CRT median value has no unit while the case view shows 'µm'.

### Z0-P23/S9

**Result: pass**

- Aggregiert and Verläufe (Testkohorte analysis): button 'Kohorten vergleichen'; options 'Alle Patienten (N=245 Patient:innen)', 'Alterskohorte (N=245 Patient:innen)', 'Testkohorte (N=147 Patient:innen)· Basis-Kohorte (fest)', 'Vergleichskohorte (N=33 Patient:innen)' (P23/S1, Z0-R1-F1).
- Einzelfallansicht EM-UKA-0001: button 'Kohorten vergleichen'; options 'Alle Patienten (N=245 Patient:innen)', 'Alterskohorte (N=245 Patient:innen)', 'Testkohorte (N=147 Patient:innen)'.
First option 'Alle Patienten' everywhere; option text '<Kohortenname> (N=<Anzahl> Patient:innen)' (the base cohort on Aggregiert/Verläufe carries the suffix '· Basis-Kohorte (fest)'); the common options appear in the same order (alphabetical after 'Alle Patienten') in all three views. Vergleichskohorte is absent in the case view because the case (age 70) is not in it (S10).

### Z0-P23/S10

**Result: pass**

EM-UKA-0001 (age 70; Alterskohorte ≥ 50 and Testkohorte ≥ 70 contain it, Vergleichskohorte ≤ 60 does not). 'Kohorten vergleichen' → drawer 'Vergleichskohorte wählen' (same drawer component as Verläufe: checkbox list with swatch, see Z0-R1-F1). Start: Alle Patienten ticked. Tick Testkohorte → only Testkohorte ticked; tick Alterskohorte → only Alterskohorte ticked; tick Alle Patienten → only Alle Patienten ticked. Exactly 1 ticked at all times. Listed: 'Alle Patienten', 'Alterskohorte', 'Testkohorte' — Vergleichskohorte not listed.
Observed: headings differ between the views ('Vergleichskohorte wählen' vs 'Kohorten vergleichen'), see S11.

### Z0-P23/S11

**Result: review**

Same observations as re-test Z0-R1-F1 in this run (see that section for values):
- Panel layout: right-hand drawer in all three views; checkbox style in all three; option format '<Name> (N=<n> Patient:innen)', same order.
- Hints: Aggregiert/Verläufe 'Bis zu 4 Kohorten auswählen'; Einzelfallansicht 'Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)' — wording as required.
- Theme 'Dunkel': drawer background oklch(0.278 0.033 256.848), option labels oklch(0.95 0.005 90) in all three views.
- Differences for the visual judgement: heading 'Kohorten vergleichen' (Aggregiert/Verläufe) vs 'Vergleichskohorte wählen' (case view); swatch of 'Alle Patienten' amber rgb(252,211,77) on Aggregiert/Verläufe (dark) vs emerald rgb(110,231,183) in the case view.
Tester decides ('look the same').

### Z0-P23/S12

**Result: pass**

Nav 'Analyse' without cohort ('Aktive Kohorte: Alle Patienten', 245 Patient:innen) → Verläufe → Visus; 'Diagramm-Anzeige': 'Individuelle Kurven' ticked (159 grey per-patient paths in OD). Measured in the page (performance.now from the checkbox click until the DOM shows the new state, polled each animation frame, plus two frames for paint):
- untick 'Streuband (IQR)': IQR areas 3 → 0 after 102 ms (≈105 ms incl. paint);
- tick again: 0 → 3 after 106 ms (≈109 ms).
Both well below 2 s. (Measured with script clicks, not a stopwatch; Y-METRIK was 'Absolut' after the earlier reset to standard.)

### Z0-P23/S13

**Result: review**

@visual scenario — DOM facts (light theme unless stated):
- Card frame (first chart card): Verläufe, Aggregiert and Einzelfallansicht all `1px solid oklch(0.928 0.006 264.531)`, radius 12px, background #fff, no shadow; title H3 16px / 600 / oklch(0.21 0.034 264.665); tick text 11px 'Inter Variable', fill #6b7280; grid #e5e7eb dash '3 3'. Tooltip box identical CSS (see P08/S5).
- Colours of quantities: visus #10b981 (Aggregiert scatter and mean line, Verläufe median, case-view patient visus); CRT #8b5cf6 (Aggregiert CRT bars, Verläufe CRT median, case-view CRT). Case view with reference: 'Kohorten-Median Visus' dashed #6ee7b7 and 'Kohorten-Median CRT' #c4b5fd (lighter shades), while the Verläufe cohort median is #10b981 / #8b5cf6.
- Verläufe median in OD, OS, OD+OS: #10b981 (width 4) in all three panels, light and dark.
- Dark ('Dunkel'): card background oklch(0.278 0.033 256.848); median stays #10b981 — visible in the screenshot against the dark card.
Tester decides whether the lighter cohort-median shade in the case view counts as 'the same quantity uses the same colour'. Related: Z0-R1-F2 (scatter points emerald instead of the orange of UIR-AGG-015).

### Z0-P23/S14

**Result: pass**

Alle Patienten, Verläufe; 'Diagramm-Anzeige' → 'Δ (µm zur Baseline)' (Individuelle Kurven ticked). Tick labels per panel (OD | OS | OD+OS):
- CRT: x '0, 200, 400, 600, 800, 1000' / '0 … 800' / '0 … 1000' (axis 'Tag'); y '-100, 0, 100' / '-50, 0, 50' / '-100, 0, 100'.
- then metric tab Visus: x '0, 250, 500, 750, 1000' in all panels; y '-1, -0,5, 0, 0,5, 1'.
All x labels whole numbers; all y labels are 0 or 1/5 × 10^n multiples (100, 50, 1, 0,5); max 1 decimal place. (Theme 'Dunkel' during this check.)

### Z0-P23/S15

**Result: pass**

@visual scenario, DOM check plus screenshot. Alle Patienten, Verläufe, CRT, Δ (µm), 'Individuelle Kurven' ticked. Per panel 142/142/229 drawn elements; the bounding boxes of 15 / 23 / 32 grey per-patient paths extend beyond the cartesian grid (e.g. up to 171 px below it), but every one of them sits under `clip-path=url(#perpatient-clip-…)` whose rect (x 68, y 8, w 591, h 260) equals the grid box (68, 8, 591, 260) — they are not drawn outside the plot area. Median lines and IQR areas lie inside the grid box. Visus tab: 0 elements outside. Screenshot: nothing visible outside the plot areas.

### Z0-P23/S16

**Result: pass**

Same hovers as re-test Z0-R1-F10 in this run (Aggregiert 'Alter vs. Visus' point, Verläufe median point, Einzelfallansicht visus point), German and English:
- DE tooltips: 'Visus: 0,78'; 'IQR: -0,11 – -0,01', 'Kohorten-Median Visus: -0,06'; '9,8 Monate seit Erstvisite', 'Visus (logMAR): 0,41', 'Kohorten-Median Visus: 0,47'. DE ticks: '-0,5', '0,5', '0,25', '0,75', case x '26,5'.
- EN tooltips: 'Visual Acuity: 0.78'; 'IQR: -0.11 – -0.01', '-0.06'; '9.8 Months since first visit', '0.41', '0.47'. EN ticks '-0.5', '0.5', '0.25'.
Every decimal in tooltips and axis tick labels uses a comma in German and a point in English.
Observed outside the scenario's scope (not tooltips or axis ticks): German reference-line labels 'Median: 0.35' (Aggregiert scatter) and 'Visus Ø 0.51' (case view) use a decimal point — see Z0-R1-F10.

### Z0-P23/S17

**Result: pass**

/cohort 'Zurücksetzen', Alter Min '70', 'Kohorte analysieren' → Aggregiert, header 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70'. 'Kohorten vergleichen': entry 'Gefilterte Kohorte · Alter ≥ 70 (N=147 Patient:innen)· Basis-Kohorte (fest)' (ticked, disabled) — the same name as after 'Aktive Kohorte: '; 'Alle Patienten' ticked. Closed the drawer: legend 'Gefilterte Kohorte · Alter ≥ 70 (N=147 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'. Tab Verläufe: legend lists the same two entries.

### Z0-P23/S18

**Result: pass**

(Saved cohorts Alterskohorte, Testkohorte, Vergleichskohorte exist.) Filter Min 70 → analysis → Aggregiert → 'Kohorten vergleichen': 'Alle Patienten', 'Gefilterte Kohorte · Alter ≥ 70 …', 'Alterskohorte', 'Testkohorte', 'Vergleichskohorte'. Selector 'Kohorte wählen': same order. English: drawer 'All patients (N=245 patients)', 'Filtered cohort · Age ≥ 70 (N=147 patients)· Primary cohort (locked)', …; selector 'All patients', 'Filtered cohort · Age ≥ 70', … (screenshot 104 not stored separately; values from DOM).
Back to German, drawer closed with 'Alle Patienten' ticked; 'Kohorte wählen' = 'Testkohorte' ('Aktive Kohorte: Testkohorte · verglichen mit: Alle Patienten'); then the entry 'Gefilterte Kohorte · Alter ≥ 70' → header 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70 · verglichen mit: Alle Patienten'; legend 'Gefilterte Kohorte · Alter ≥ 70 (N=147 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'.
Observed, not judged: after this switch the 'Verteilung über Zentren' bars show 'Alle Patienten' (orange) left of the filtered cohort (green), the reverse of S17's order, while the legend keeps the filtered cohort first.

### Z0-P23/S19

**Result: pass**

Testkohorte, Verläufe, Visus. DOM geometry per card (getBoundingClientRect of the SVG x-axis title text, the `.recharts-brush` slider, x tick labels below the grid, the HTML legend items, the card):
- 'Tage seit Baseline': title 'Tag' top = slider bottom + 3 px in OD, OS, OD+OS; overlaps neither slider, nor tick labels, nor legend (legend 15 px below); fully inside the card.
- 'Anzahl Behandlungen': title 'Behandlung #' — same values.
- Compared with 'Alle Patienten' (legend 'Testkohorte (N=147 …)', 'Alle Patienten (N=245 …)'): 'Tag' and 'Behandlung #' — same values, all checks met.
Screenshot: comparison with 'Behandlung #'.

### Z0-P24/S1

**Result: pass**

/quality ('Alle Fälle'), first case EM-UKA-0001. Hovered the first 'Bestätigen' (row 'Visual acuity 2023-12-10'): visible `role=tooltip` 'Markiert diesen Messwert als geprüft und korrekt. Die Markierung gilt nur für Ihr Benutzerkonto. Die Daten im Quellsystem werden nicht verändert.' — contains all three required phrases. (The button additionally has a native `title="Bestätigen"`.) Nothing was clicked.

### Z0-P24/S2

**Result: pass**

Hovered 'Von Analysen ausschließen' (not clicked): tooltip 'Dieser Fall wird in Ihren Kohortenanalysen nicht mehr berücksichtigt. Der Ausschluss gilt nur für Ihr Benutzerkonto und ist jederzeit rückgängig zu machen über „In Analysen einschließen“.' — contains 'Dieser Fall wird in Ihren Kohortenanalysen nicht mehr berücksichtigt', 'gilt nur für Ihr Benutzerkonto', 'rückgängig'.

### Z0-P24/S3

**Result: pass**

Focused the preceding control ('Vollständige Fallansicht') and pressed Tab: `document.activeElement` = 'Von Analysen ausschließen'; the tooltip is visible (no mouse over it) and the button's `aria-describedby` points to the same text ('… Der Ausschluss gilt nur für Ihr Benutzerkonto …').

### Z0-P24/S4

**Result: pass**

'English' (no reload), hovered 'Exclude from analyses': tooltip 'This case will no longer be included in your cohort analyses. The exclusion applies to your user account only and can be undone at any time via “Include in analyses”.' — contains 'applies to your user account only'.
Observed, not judged: in both languages the measurement table shows parameter names 'Visual acuity', 'Central retinal thickness', 'Intraocular pressure' and visus values like '0.38 decimal'.

### Z0-P25/S1

**Result: pass**

/quality list: badge 'AB' (EM-UKA-0002) background oklch(0.929 0.013 255.508) (slate), text oklch(0.279 0.041 260.031); badge 'UB' (EM-UKA-0001) background oklch(0.901 0.058 230.902) (sky), text oklch(0.391 0.09 240.876) — they differ from each other. Value status 'auffällig' (case panel): background oklch(0.987 0.022 95.277), text oklch(0.666 0.179 58.318) (amber); row highlight amber-50.
'Kritisch' does not occur on /quality with the cases inspected (searched the DOM; the label appears as a red '#ef4444' reference label in the case view chart). AB and UB differ from amber and red.
Limitation: no 'Kritisch' status element on /quality was found to compare directly; the tester may check a case with a critical value status if one exists.

### Z0-P25/S2

**Result: pass**

Badge 'AB': `aria-label="Therapieabbrecher"`, `title="Therapieabbrecher – 1034 Tage ohne Behandlung"`. Badge 'UB': `aria-label="Therapieunterbrecher"`, `title="Therapieunterbrecher – 289 Tage ohne Behandlung"`. The list button's accessible name also contains the term ('EM-UKA-0001, Therapieunterbrecher, Universitätsklinikum Aachen').

### Z0-P25/S3

**Result: review**

@visual scenario. Selected EM-UKA-0001 (badge UB; row 'Central retinal thickness 2023-12-10 412 µm' status 'auffällig', annotation 'auffällig: CRT > 400 µm'). Case panel: 'Therapieabbruch/-unterbrechung: Therapieunterbrecher (289d)' pill background oklch(0.901 0.058 230.902) (sky), text oklch(0.391 0.09 240.876); 'auffällig' status pill background oklch(0.987 0.022 95.277) (amber-50), text oklch(0.666 0.179 58.318) (amber). Different hue families (sky/blue vs amber). Tester judges 'clearly different colours'.

### Z0-P26/S1

**Result: pass**

Fresh `/analysis?cohort=<Testkohorte>` (tab 'Aggregiert'). 'Kohorten vergleichen': options 'Alle Patienten (N=245 Patient:innen)' (first, checked), 'Alterskohorte', 'Testkohorte … · Basis-Kohorte (fest)' (checked), 'Vergleichskohorte'.

### Z0-P26/S2

**Result: pass**

After closing the drawer: legend 'Testkohorte (N=147 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'; diagnosis chart 'Diagnoseverteilung nach Kohorte' with 2 pies headed 'Testkohorte' and 'Alle Patienten'.

### Z0-P26/S3

**Result: pass**

Comparison legend/drawer: 'Alle Patienten (N=245 Patient:innen)'. Einzelfallansicht EM-UKA-0001, drawer 'Vergleichskohorte wählen': 'Alle Patienten (N=245 Patient:innen)' (P23/S9–S10 in this run). Equal (klinikleitung, all sites).

### Z0-P26/S4

**Result: review**

@visual scenario. Scatter series in DOM (paint) order: 1) 245 points #b45309 (Alle Patienten), 2) 147 points #047857 (Testkohorte) — the later series is painted on top. Legend swatch of Testkohorte rgb(4,120,87) = #047857. Screenshot: green points visible over the orange ones for ages ≥ 70. Tester confirms visually.

### Z0-P26/S5

**Result: pass**

Drawer: Testkohorte + Vergleichskohorte (series order 147 #047857, 33 #b45309). Ticked 'Alle Patienten' (order 245 #0e7490, 147 #047857, 33 #b45309), then unticked 'Vergleichskohorte' → order 245 #b45309 (Alle Patienten), 147 #047857 (Testkohorte): Testkohorte is the last-painted series, i.e. on top. Legend 'Testkohorte (N=147 …)', 'Alle Patienten (N=245 …)'.
Observed, not judged: 'Alle Patienten' changes colour with its slot (teal #0e7490 as third cohort, orange #b45309 as second).

### AT-ANL-002-01

**Result: pass**

Run as klinikleitung (as in round 1; data access of a Forscher*in would be site-restricted). Cohort 'Testkohorte' (age ≥ 70), Verläufe, display settings 'Auf Standard zurücksetzen' (Tage seit Baseline, Absolut, Median + IQR). Panels OD/OS/OD+OS: x axis 'Tag' with ticks 0…800, y axis 'Visus (logMAR)' 0…1; median line with IQR band; subtitle per panel e.g. '94 · 1152' (patients · measurements).
Reference (computed in the page from GET /api/fhir/bundles, 1,775 Patient resources, 245 with visus data): patients aged ≥ 70 on 2026-12-09 = 147 (= header); first visus observation (LOINC 79880-1, decimal) per patient and eye converted to logMAR (−log10): OD n = 94, median 0.569; OS n = 93, median 0.585.
UI tooltips at 'Tage seit Baseline: 0': OD 'Kohorten-Median Visus: 0,57' (IQR 0,43 – 0,76); OS '0,59' (IQR 0,43 – 0,77). Match after rounding to 2 decimals.
Limitation: only the baseline time point was recomputed; later points depend on the interpolation grid ('120 Stützstellen') and were not re-implemented. Reference derived from the app's own API, not an independent reference dataset.

### AT-ANL-002-02

**Result: pass**

Executed in this run under Z0-P07/S2 and Z0-P23/S4–S5, S17, Z0-P22/S4: Verläufe with 'Kohorten vergleichen' (Testkohorte + Vergleichskohorte; also Testkohorte + Alle Patienten, filtered cohort + Alle Patienten, Vergleichskohorte + Alle Patienten) shows per cohort one coloured median line and one IQR band (CRT tab: fills #047857 and #b45309), legend entries with patient counts in each panel, text '2 Kohorten verglichen · …'. Cohorts are distinguishable by colour and legend. Screenshot from Z0-P07/S2.

### AT-DAT-001-01

**Result: pass**

Logged in as forscher1 (after one deliberately wrong password, see AT-USM-006-01) → `/`: 'Willkommen, Anna Müller.', 'Klinischer Demonstrator — Datenübersicht', cards 'Angeschlossene Zentren 1 (1 online)', 'Pseudonymisierte Fälle 35', 'Messwerte gesamt 2.117', 'OCT-Aufnahmen 69', 'Datenvollzähligkeit 14 % · 35 / 245 Patienten', section 'Angeschlossene Zentren und Standorte'. Nav 'Kohortenbildung' (/cohort) → nav 'Startseite' → `/` with the same heading. Navigation of forscher1: Startseite, Kohortenbildung, Analyse, Datenqualität.

### AT-DAT-002-01

**Result: pass**

Reference list: repository `data/centers.json` — org-uka … org-ukt (6: Aachen, Chemnitz, Greifswald, Leipzig, Münster, Tübingen); GET /api/fhir/centers returns the same 6.
klinikleitung landing page, section 'Angeschlossene Zentren und Standorte': 'UKA Universitätsklinikum Aachen · Aachen, NRW', 'UKC Universitätsklinikum Chemnitz · Chemnitz, SN', 'UKG Universitätsklinikum Greifswald · Greifswald, MV', 'UKL Universitätsklinikum Leipzig · Leipzig, SN', 'UKM Universitätsklinikum Münster · Münster, NRW', 'UKT Universitätsklinikum Tübingen · Tübingen, Baden-Württemberg'; card '6 Angeschlossene Zentren · 6 online'. No missing or extra entry.
Role note: the AT role is Forscher*in; forscher1 (site UKA) sees only 'Universitätsklinikum Aachen · Aachen, NRW' ('Angeschlossene Zentren 1'), consistent with the site restriction (AT-USM-004-03). The complete list was checked as klinikleitung (all sites).

### AT-DAT-003-01

**Result: pass**

Sollwerte computed in the page from GET /api/fhir/bundles (klinikleitung): per bundle (meta.source) Patient resources with observations / all Patient resources / Observations / meta.lastUpdated — UKA 35/245/2,117/2026-04-08, UKC 45/315/1,000/2026-04-24, UKG 45/405/1,133/2026-04-28, UKL 45/180/985/2026-04-03, UKM 45/360/979/2026-04-05, UKT 30/270/1,957/2026-04-08.
Landing page: 'FÄLLE 35 · 08.04.26', '45 · 24.04.26', '45 · 28.04.26', '45 · 03.04.26', '45 · 05.04.26', '30 · 08.04.26' — identical. Totals: 'Pseudonymisierte Fälle 245' (= Σ 35…30), 'Messwerte gesamt 8.171' (= Σ observations), 'Datenvollzähligkeit 14 % · 245 / 1775 Patienten' (1,775 = all Patient resources incl. stub patients). forscher1: 35 Fälle, 2.117 Messwerte, 35 / 245 (UKA only).
Limitation: Sollwerte come from the app's own API, not from an independent reference dataset.

### AT-DAT-003-02

**Result: not testable**

Variant 'total delivered': with the seeded bundles the total number of treated patients is delivered as stub Patient resources and shown ('Datenvollzähligkeit 14 % · 245 / 1775 Patienten'). Variant 'total not delivered' requires replacing the FHIR bundles in the container volume (operator/host access) — not possible from the browser. Same situation as round 1.

### AT-FALL-001-01

**Result: pass**

klinikleitung (as in round 1, O-11). /cohort → 'Kohorte „Testkohorte“ laden' ('Kohorte: 147 Fälle') → Detailansicht, row 5 'EM-UKA-0011 W 86 …' clicked → `/case/pat-uka-011`, header 'Pseudonym' / 'EM-UKA-0011' — same as the selected row.

### AT-FALL-002-01

**Result: pass**

FHIR Patient pat-uka-011 keys: resourceType, id, meta, gender, birthDate, identifier [{system urn:eyematics:pseudonym, value EM-UKA-0011}] — no name, address or hospital numbers in the source. Checked page text plus all `title`/`aria-label` attributes for the birth date (ISO and German forms): not present; header shows 'Alter: 86 Jahre'. URL `/case/pat-uka-011` (internal resource id, no pseudonym, no clinical number); `document.title` 'emd-app'. The case view offers no download.
Limitation: the synthetic data contain no direct identifiers, so the check shows that none are added, not that existing ones would be suppressed.

### AT-FALL-003-01

**Result: pass**

FHIR for pat-uka-011: Observations 19 visus (79880-1), 19 CRT (LP267955-5), 24 IOD (56844-4), 2 refraction (79846-2), 2 anterior-, 2 posterior-segment = 68; 17 Procedures (SNOMED 36189003) 2024-03-05 … 2026-01-24; 4 Conditions; 1 MedicationStatement; 1 ImagingStudy.
UI: 'Intravitreale Injektionen (17)', 17 dates from 5.3.2024 to 24.1.2026 in ascending order; header '85 Kontakte' (= 68 + 17); Behandlungsverlauf tiles and the combined Visus/CRT chart with injection markers ('IVI').
Not checked individually: every chart point against its observation value.

### AT-FALL-004-01

**Result: review**

EM-UKA-0011: single values in 'Visusverlauf und Netzhautdicke (CRT)'; derived values in 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)'; summary cards 'Visus-Verteilung', 'CRT-Verteilung (µm)', 'Visus vs. CRT' — all three display types present.
Recalculated from /api/fhir/bundles: mean visus of this case 0.360 logMAR (19 values), mean CRT 318.9 µm (19 values). The chart's reference labels read 'Visus Ø 0.51' and 'CRT Ø 360' — identical to EM-UKA-0001 (Z0-R1-F10), i.e. not this case's values; the label does not state what they average; German UI shows '0.51' with a decimal point. Same observation as round-1 defect Z0-R1-D8 (class D). Tester decides.

### AT-FALL-005-01

**Result: pass**

FHIR pat-uka-011: CRT values > 400 µm: 1 of 19; IOD > 21 mmHg: 5 of 24. Header chip (red) 'Kritische Überschreitungen: 1× CRT > 400 µm · 5× IOD > 21 mmHg'; chart reference line labelled 'Kritisch'. No adverse event for this case (no 'Unerwünschte Ereignisse' chip); EM-UKA-0001 shows '1 Unerwünschte Ereignisse' (orange) and its IOD/CRT exceedances. Strong deviations are flagged on /quality as 'auffällig' (e.g. 'auffällig: CRT > 400 µm', 'auffällig: Sprung > 0.3' for EM-UKA-0001, Z0-P24/P25).
Not cross-checked: the AE count of EM-UKA-0001 against FHIR AdverseEvent resources.

### AT-FALL-006-01

**Result: review**

Case EM-UKA-0001 (member of Testkohorte) with 'Kohorten-Referenz anzeigen': legend 'Kohorten-IQR CRT (25.–75. Perz.)', 'Kohorten-IQR Visus (25.–75. Perz.)', 'Kohorten-Median CRT', 'Kohorten-Median Visus'; tooltip at '9,8 Monate seit Erstvisite': 'Visus (logMAR): 0,41', 'CRT (µm): 350 µm', 'Kohorten-Median Visus: 0,47', 'Kohorten-Median CRT: 334 µm'; chip 'Vergleichskohorte: Alle Patienten (N=245)'. Patient and aggregate values are shown together; the aggregation method (median, IQR 25.–75. percentile) is stated.
Not recomputed: the cohort median at a given 'Monate seit Erstvisite' (the time-alignment rule is not stated in the UI). Tester verifies a sample.

### AT-KOH-001-01

**Result: not testable**

As admin (Techn. Admin), /settings: sections 'Zwei-Faktor-Authentisierung', 'Meine Authenticator-App (TOTP)', 'Sitzungstoken-Gültigkeiten' (Refresh-Token-Gültigkeit 8 h, Maximale Sitzungsdauer 12 h), 'Therapieunterbrechung' (120 / 365), 'Klinische Schwellenwerte' (CRT 400 …), 'Plausibilitätsbereiche', 'Datenquelle', 'Issues exportieren'. No setting for cohort filter parameters (page text contains no 'Filter'). If the configuration is meant to live in code/settings.yaml, the tester needs host access; if it is meant to be in the UI, this is a fail — decision for the tester (same as round 1).

### AT-KOH-001-02

**Result: review**

/cohort filter panel incl. 'Erweiterte Filterkriterien': Schnellauswahl (Therapie-Abbrecher, Unplausible CRT-Werte, Markierte Qualitätsfälle, Implausible Visus), Diagnose (AMD, Diabetische Retinopathie), Geschlecht, Zentren (6), Alter (Jahre), Visus (0.0 – 1.0), Netzhautdicke (µm); extended: Diagnose-Untertyp (AMD allgemein/trocken/feucht, DR allgemein/NPDR/PDR), Komorbiditäten, HbA1c (%), Wirkstoff / Medikament (Aflibercept, Bevacizumab, Brolucizumab, Dexamethasone, Faricimab, Ranibizumab), Lateralität (OD/OS/OU). Each corresponds to FHIR content present in the bundles (Condition codes, Patient gender/birthDate, organisation, Observation LOINC 79880-1 / LP267955-5 / HbA1c, MedicationStatement, bodySite).
The EyeMatics Kerndatensatz feature list is not available to the agent (docs/Pflichtenheft.md references it without listing it). Present data without a filter (e.g. IOD 56844-4, refraction 79846-2) — see round-1 defect Z0-R1-D9. Tester compares with the Kerndatensatz.
Observed: German label 'Visus (0.0 – 1.0)' uses decimal points.

### AT-KOH-002-01

**Result: fail**

1. Visus Min '0,5', Max '0,6' (typed) → 'Kohorte: 20 Fälle'. Reference computed from GET /api/fhir/bundles with the rule of `shared/patientCases.ts` applyFilters (latest visus observation, decimal, inclusive bounds): 20 pseudonyms; UI Detailansicht list identical (no extra, none missing), incl. the 6 boundary cases EM-UKA-0005 = 0.5, EM-UKA-0014 = 0.6, EM-UKA-0026 = 0.5, EM-UKC-0039 = 0.5, EM-UKG-0030 = 0.6, EM-UKT-0020 = 0.6 → bounds inclusive.
2. Time-period range filter: Kohortenbildung (incl. 'Erweiterte Filter') has no date/period control — 0 `input[type=date|month]`, no 'Zeitraum'/'Datum' label (the period selector exists only on /quality).
Expected: 'Bereichsfilter für numerische und zeitliche Merkmale funktionieren'. Observed: numeric works; temporal range filter does not exist. Same as round-1 defect Z0-R1-D10 (class D, AT defect track) — reproduce manually.

### AT-KOH-002-02

**Result: pass**

'Zurücksetzen', then ticked one after another: 'AMD' → 'Kohorte: 149 Fälle'; '+ Diabetische Retinopathie' (multi-select within Diagnose) → 168; '+ Weiblich', '+ Universitätsklinikum Aachen', '+ Universitätsklinikum Chemnitz' → 39.
Reference from GET /api/fhir/bundles (patients with observations; Condition codes 267718000 AMD / 312898008 DR, Patient.gender, Patient.meta.source org-uka/org-ukc): 149, 168, 39. The 39 pseudonyms in the Detailansicht equal the reference set (no extra, none missing).

### AT-KOH-002-03

**Result: fail**

1. Alter Min '80', Max '70' → red message 'Untergrenze darf die Obergrenze nicht überschreiten'; count stays 'Kohorte: 245 Fälle' (filter not applied). (Screenshot of this state: manual-run step image not stored separately; values from DOM.)
2. 'Zurücksetzen', typed 'abc' into Visus Min (text input, inputmode decimal, placeholder '0,0') → value 'abc' kept, no message, no `aria-invalid`, 'Kohorte: 245 Fälle' (filter silently ignored). Alter and Netzhautdicke are `type=number` inputs (letters cannot be typed).
3. Date in wrong format: no date inputs exist in Kohortenbildung (see AT-KOH-002-01).
Expected 'Eingabe wird validiert; verständliche Fehlermeldung; keine fehlerhafte Abfrage'. Observed: Min > Max validated; non-numeric visus input not validated and without message. Same as round-1 defect Z0-R1-D11 (class D) — reproduce manually.

### AT-KOH-003-01

**Result: pass**

See AT-KOH-002-01 (20 = 20, identical pseudonyms), AT-KOH-002-02 (149 / 168 / 39, identical 39 pseudonyms) and AT-ANL-002-01 (age ≥ 70 on 2026-12-09: reference 147 = 'Kohorte: 147 Fälle' of Testkohorte). Count ('Kohorte: n Fälle') and Detailansicht list correspond exactly to the reference sets.
Limitation: reference computed from the app's own API data, not from a separate reference dataset.

### AT-KOH-003-02

**Result: fail**

Precondition: Testkohorte (age ≥ 70, 147 Fälle).
1. Loaded Testkohorte, ticked 'Weiblich' → 'Kohorte: 84 Fälle'; row button 'Als Unterkohorte aufteilen' (Testkohorte) prefilled and focused the name field with 'Testkohorte:'; appended 'W', 'Kohorte speichern' → saved search 'Testkohorte:W' = {gender:[female], ageRange:[70,null]} (subset of the parent filter).
2. Loaded 'Testkohorte:W' (84), ticked 'Universitätsklinikum Aachen' → 'Kohorte: 9 Fälle'; Detailansicht 9 rows, all 'W', age ≥ 70, Aachen (subset; cases displayed). Row button 'Als Unterkohorte aufteilen' of 'Testkohorte:W' prefilled 'Testkohorte:W:'; appended 'UKA' → red message 'Name darf nur einen Doppelpunkt enthalten', 'Kohorte speichern' disabled; saved searches unchanged (Testkohorte:W, Alterskohorte, Vergleichskohorte, Testkohorte).
Expected 'mehrstufige Unterteilung möglich'. Observed: the second level can be filtered but not saved as a sub-sub-cohort; the app proposes a name its own validation rejects. Same as round-1 defect Z0-R1-D12 (class D) — reproduce manually.
State change: saved search 'Testkohorte:W' now exists (used by AT-KOH-004/005).

### AT-KOH-003-03

**Result: pass**

'Zurücksetzen', Alter Min '110' → header 'Kohorte: 0 Fälle' / 'von 245 Gesamtfällen'; Detailansicht shows the column header and 0 rows; 'CSV', 'JSON', 'Kohorte analysieren' disabled. No error for the empty result. (The only red text on the page is the unrelated name-field message 'Name darf nur einen Doppelpunkt enthalten' left over from AT-KOH-003-02 — 'Zurücksetzen' does not clear the save-name field.)

### AT-KOH-004-01

**Result: pass**

Saved 'Testkohorte:W' = {gender: female, ageRange: [70, null]} (AT-KOH-003-02, 84 Fälle). Logged out (→ /login), logged in again as klinikleitung, /cohort → 'Zurücksetzen' (245) → 'Gespeicherte Suchen (4)' → 'Kohorte „Testkohorte:W“ laden': 'Geladene Kohorte: Testkohorte:W', 'Weiblich' checked, 'Männlich' unchecked, Alter Min '70', Max empty, 'Kohorte: 84 Fälle' — identical to the state before saving.

### AT-KOH-004-02

**Result: pass**

Criteria: Alter Min 75 ('Kohorte: 102 Fälle'). Name field cleared → 'Kohorte speichern' disabled (no save possible; no message). Typed 'Testkohorte' (already saved) → inline message 'Dieser Name ist bereits vergeben', button disabled; a click does nothing. Saved searches afterwards unchanged: Testkohorte:W {gender female, age ≥ 70}, Alterskohorte {≥ 50}, Vergleichskohorte {≤ 60}, Testkohorte {≥ 70} — no duplicate, Testkohorte not overwritten.

### AT-KOH-005-01

**Result: fail**

4 saved definitions (createdAt 14:11:05.952 / .958 / .961 and 14:55:24 UTC, all '9.12.2026' in the list). Sort toggle in 'Gespeicherte Suchdefinitionen' (the only sort control):
- 'Nach Datum': Testkohorte:W, Alterskohorte, Vergleichskohorte, Testkohorte (descending by createdAt — correct);
- click → 'Nach Name': Alterskohorte, Testkohorte, Testkohorte:W, Vergleichskohorte (ascending — correct);
- further clicks alternate between exactly these two orders (4 clicks observed) — no descending name order and no ascending date order.
Selecting a definition loads it ('Kohorte „Testkohorte“ laden' → 'Geladene Kohorte: Testkohorte', Alter Min 70, 147 Fälle — Z0-P02/S3, AT-KOH-003-02).
Expected 'Sortierung nach Name und Datum (auf-/absteigend) korrekt'. Observed: only one direction per key. Same as round-1 result — reproduce manually.

### AT-KOH-006-01

**Result: not testable**

'Kohorte „…“ laden' recomputes the count from the currently loaded bundles (AT-KOH-004-01). Step 1 (import a data update with changed test data) needs operator/host access to the container volume — not possible from the browser.

### AT-KOH-007-01

**Result: pass**

forscher1 (site UKA), /cohort without filters ('Kohorte: 35 Fälle'). Clicked 'CSV' and 'JSON'; the generated blobs were read in the page and the download anchor click was suppressed (no file written to disk).
- CSV 'cohort-export-2026-12-09.csv': header "Pseudonym","Gender","Age","Diagnosis","Visus","CRT (µm)","Center"; 35 rows; all pseudonyms EM-UKA-*; Center 'Universitätsklinikum Aachen' only; e.g. "EM-UKA-0001","female","70","267718000; I25.1; E11; T85.8","0.52","404","Universitätsklinikum Aachen".
- JSON 'cohort-export-2026-12-09.json': 35 objects with keys pseudonym, gender, birthDate, centerId, centerName, conditions, observations, procedures, medications; centerId org-uka only; no key containing name (except centerName), address, telecom or identifier.
No other site's data, no direct identifiers. Note (as in round 1): the JSON contains the exact birthDate (e.g. '1956-11-19'), an indirect identifier, while the UI shows only the age — tester to judge. No screenshot (export has no visual result; values from the blobs).

### AT-QUAL-009-01

**Result: pass**

Criteria (admin /settings 'Therapieunterbrechung'): 'Therapieunterbrecher-Schwellenwert (Tage) (t)' = 120 — 'Patienten mit einer Behandlungspause > t Tage werden als Unterbrecher gekennzeichnet.'; 'Therapieabbrecher-Schwellenwert (Tage) (t')' = 365.
Marking with 120/365: /quality 54 UB, 184 AB, 7 without badge — equal to the reference rule (getTherapyStatus on the FHIR bundles, AT-QUAL-010-01), identical sets.
Changed t to 200 → 'Speichern' → 'Einstellungen gespeichert'. /quality (fresh load): 53 UB, 184 AB, 8 without badge = reference recomputed with t = 200 (53 / 184 / 8). Badge tooltips state the gap, e.g. 'Therapieunterbrecher – 289 Tage ohne Behandlung'.
Restored t = 120 via the same form (re-read after reload: 120 / 365).
The criterion (threshold) is shown in Settings; the case badge shows the gap, not the threshold. Screenshot: settings with t = 200 saved.

### AT-QUAL-010-01

**Result: pass**

Reference: rule of `shared/qualityPredicates.ts` getTherapyStatus re-implemented in the page on GET /api/fhir/bundles (IVI SNOMED 36189003, maximum gap between injections incl. last injection → today, thresholds 120 / 365 days as configured): breaker 184, interrupter 54, active 7 (245 patients with data).
/quality ('Alle Fälle'), funnel 'Filterkriterien' → 'THERAPIESTATUS': 'Therapieunterbrecher' → 54 list entries, all badge 'UB', set identical to the reference; 'Therapieabbrecher' → 184 entries, all 'AB', identical set. Screenshot: Therapieabbrecher.
Note: the counts differ from round 1 (183 / 55) because the 'last injection → today' gap grows with the date (2026-12-09 vs 2026-12-07); the reference was recomputed for today.

### AT-USM-001-01

**Result: pass**

admin → /admin 'Nutzerverwaltung' → 'Nutzer anlegen': Benutzerkennung 'attest1', Vorname 'Test', Nachname 'Eins', Rolle 'Forscher/in' (preselected), Zentrum 'UKA' → 'Speichern' → banner 'Benutzer erfolgreich erstellt' with a one-time generated password; list '8 Nutzer', row 'attest1 · Test Eins · Forscher/in · UKA · 9.12.2026'.
Login with the new account: the first attempt failed because the agent mis-read the one-time password from the banner (tooling error; one failed attempt on attest1). The admin then used 'Passwort zurücksetzen' for attest1 (confirm 'Passwort für "attest1" wirklich zurücksetzen? …'), the new password was read from its code element and entered in the login form (not printed or stored in this record) → '/', 'Willkommen, Test Eins.', 'Angeschlossene Zentren 1' (Universitätsklinikum Aachen), nav without administration. The screenshot of the creation banner is not used because it shows the generated password.

### AT-USM-001-02

**Result: pass**

'Nutzer anlegen': 'attest2', 'Test', 'Zwei', Forscher/in, centres 'UKA' and 'UKC' → '9 Nutzer', row 'attest2 · Test Zwei · Forscher/in · UKA UKC · 9.12.2026'. 'Bearbeiten' on attest2: centre buttons UKA and UKC selected (bg-blue-50), UKG/UKL/UKM/UKT not (closed without saving). Login as attest2 (password set via 'Passwort zurücksetzen', not recorded): landing 'Willkommen, Test Zwei.', 'Angeschlossene Zentren 2' — Universitätsklinikum Aachen (35) and Universitätsklinikum Chemnitz (45), 'Pseudonymisierte Fälle 80'.

### AT-USM-001-03

**Result: pass**

'Nutzer anlegen', 'Speichern' on the empty form: red borders and 'Pflichtfeld' under Benutzerkennung, Vorname, Nachname; under 'Zentren zuweisen': 'Mindestens ein Standort muss zugewiesen werden'; still '7 Nutzer'. With Vorname 'Test', Nachname 'Eins', centre UKA but no Benutzerkennung: 'Pflichtfeld' at Benutzerkennung, still 7 Nutzer. Without centre: the centre message (first attempt). 'Rolle' is a select with 6 roles (Forscher/in, IT-Administrator, Epidemiolog/in, Kliniker/in, DIZ Data Manager, Klinikleitung) and no empty option (preselected 'Forscher/in') — an account without role cannot be submitted, so a role validation message cannot occur. Messages read 'Pflichtfeld' below the respective field rather than naming the field.

### AT-USM-004-01

**Result: pass**

forscher1 (Forscher/in, UKA). Data views reachable: /, /cohort, /analysis, /quality, /case/pat-uka-001 (AT-USM-007-01). Navigation: 'Startseite, Kohortenbildung, Analyse, Datenqualität' — no 'Verwaltung', 'Einstellungen', 'Protokoll'. Direct URLs (full page load and client navigation) /admin, /settings, /audit → redirected to '/' ('Willkommen, Anna Müller.'). API with forscher1's token: GET /api/auth/users → 403 {"error":"Admin access required"}; GET /api/admin/users → 404.
Not executed in this run: the write probes (PUT /api/settings, DELETE /api/auth/users/…) and GET /api/settings / /api/audit — the agent's auto-mode permission classifier refused the probe call. Round 1 recorded PUT/DELETE → 403 and read access to /api/settings and own /api/audit entries; tester to repeat the API part.

### AT-USM-004-02

**Result: fail**

Seeded 'admin' (IT-Administrator, all six sites). Administration accessible: nav 'Protokoll', 'Verwaltung' (/admin 'Nutzerverwaltung', 9 Nutzer after AT-USM-001), 'Einstellungen' (/settings).
Data processing/display: nav also shows 'Startseite, Kohortenbildung, Analyse, Datenqualität, Dokumentationsqualität'; /cohort → 'Kohorte: 245 Fälle'; /analysis → '245 Fälle in der aktuellen Kohorte · 245 Patient:innen'; direct URL /case/pat-ukc-0007 → 'Pseudonym EM-UKC-0007 · Alter: 85 Jahre · Weiblich · Universitätsklinikum Chemnitz' (screenshot).
Expected 'Nutzer- und Systemadministration zugänglich; Datenverarbeitung/-anzeige verweigert'. Observed: data display is not refused for the admin role (API not probed in this run). Same as round 1 — reproduce manually / clarify the intended role separation.

### AT-USM-004-03

**Result: review**

forscher1 (site UKA). Site-bound functions: landing page lists only 'Universitätsklinikum Aachen' ('Angeschlossene Zentren 1', 35 Fälle); case search 'EM-UKC-0' → 'Kein Fall gefunden' (Z0-P18/S3); direct URL of a foreign case `/case/pat-ukc-0007` → 'Fall nicht gefunden.' with link 'Zurück' (the page's own API request returns no UKC data).
Not executed: the explicit direct API call for a foreign resource (e.g. GET /api/fhir/bundles with a centre parameter of UKC) — the agent's permission classifier refused it. Expected requires that the check also applies to direct API calls (server-side); tester to run it (round 1: parameter ignored, only UKA bundle returned).

### AT-USM-005-01

**Result: not testable**

2FA is off ('OTP-Prüfung bei Anmeldung' switch, /settings). Completing a login with a second factor requires codes from an authenticator app after TOTP enrolment — not available to the agent. Tester: enrol TOTP for a test user and log in (see also round-1 defect Z0-R1-D1 on the demo OTP code).

### AT-USM-005-02

**Result: not testable**

Tester: after enrolling TOTP for a test user, (a) omit the OTP, (b) enter a wrong code (e.g. 000000), (c) enter an expired code — login must be refused.

### AT-USM-005-03

**Result: pass**

After logout (sessionStorage token removed): direct URL /case/pat-uka-001 (full load) → /login, no case data; /cohort, /admin, /analysis, /quality (loaded in a hidden iframe) → /login, no cohort/case/user data in the document. fetch without credentials: /api/fhir/bundles, /api/fhir/centers, /api/data/saved-searches, /api/settings → 401 {"error":"Authentication required"}.

### AT-USM-006-01

**Result: pass**

Login form: 'forscher1' + wrong password → stays on /login, red box 'Falsches Passwort. Bitte versuchen Sie es erneut.' / 'Noch 4 Versuch(e) übrig.'; user name kept ('forscher1'), the wrong password stays in the field (9 characters). Selected the password field content (Ctrl+A), typed the seeded password, Enter → '/', 'Willkommen, Anna Müller.', sidebar user 'forscher1'.

### AT-USM-006-02

**Result: pass**

Login form, user 'forscher2', wrong passwords: 1 → 'Falsches Passwort. Bitte versuchen Sie es erneut.' / 'Noch 4 Versuch(e) übrig.'; 2 → 'Noch 3 …'; 3 → 'Noch 2 …'; 4 → 'Noch 1 Versuch(e) übrig.'; 5 → lockout. Attempt 6 and the subsequent correct password: 'Weiter' disabled (`disabled=true`), page stays /login; message 'Zu viele Fehlversuche. Bitte warten Sie.' / 'Konto gesperrt. Bitte warten Sie 00:25' (countdown).
Documented value: `maxLoginAttempts: 5`, `lockoutCapMs: 900000` (exponential backoff, min(2^failures·1 s, cap)) in the repository's config/settings.yaml and docs/Konfiguration.md (§ Konfiguration, table row 'maxLoginAttempts … Default 5'); the image default was not read via API in this run. Configurability: key in settings.yaml (host file); no field in the admin UI — changing it was not tested (host access). forscher2 unlocks after the backoff (not waited for).

### AT-USM-007-01

**Result: pass**

forscher1: a button with accessible name 'Abmelden' exists on /, /cohort, /analysis, /quality, /case/pat-uka-001 and /account (sidebar). Clicked it on /case/pat-uka-001 → /login, `sessionStorage['emd-token']` removed. Browser Back → /login, no case text; direct URL /case/pat-uka-001 → /login (screenshot). Unauthenticated API access → 401 (AT-USM-005-03).

### AT-USM-008-01

**Result: not testable**

Configured value (repository config/settings.yaml, docs/Konfiguration.md): `inactivityTimeoutMs: 600000` (10 min). Waiting 11 minutes without activity was not executed in this pretest run (operator time budget). Tester: log in, stay idle ≥ 11 min, then act — expect automatic logout with a notice.

### AT-USM-008-02

**Result: not testable**

Tester: log in, act at about 9 min, wait another ~5 min, confirm no logout (timer reset by activity). Timeout 10 min as configured.

### AT-USM-008-03

**Result: not testable**

Admin /settings 'Sitzungstoken-Gültigkeiten': 'Refresh-Token-Gültigkeit (Stunden)' = 8, 'Maximale Sitzungsdauer (Stunden)' = 12 — session lifetime, not the inactivity timeout. The inactivity timeout is `inactivityTimeoutMs: 600000` (10 min) in config/settings.yaml (repository default; docs/Konfiguration.md). Changing it requires editing the settings file in the container volume and a restart — not possible from the browser.
