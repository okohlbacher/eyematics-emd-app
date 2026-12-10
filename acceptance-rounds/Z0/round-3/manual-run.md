# Manual-item pre-run — cycle Z0, round 3

Status: complete — all 157 manual items of round.json (fix 114, re-test 1, AT 42) have a section below

Executed by Claude at the operator's request (2026-12-10); extends O-51 (registry items only) as in round 2 — the operator records this as a deviation. Every result must be reviewed and transferred by a tester; every fail is reproduced manually before it becomes a finding. RESULT.yaml is not edited.

| Field | Value |
|---|---|
| Round / cycle | round 3 / Z0 |
| Version | 1.21.2 |
| Digest | `sha256:d63535a327fe00b5bcecb7a56cdddbbed8d9323f12a251bf2a9948a5f1ada81c` |
| Container | `emd-manual`, `docker run -d --name emd-manual -p 127.0.0.1:3314:3000 -v emd-manual-vol:/data ghcr.io/okohlbacher/eyematics-emd-app@<digest>` (fresh volume) |
| `healthz` | `{"status":"ok","version":"1.21.2"}` — equals `version` |
| `docker inspect --format '{{.Image}}' emd-manual` | `sha256:6d9809059410756ec354003e1124ec8ae2617557f188e4dcda2ccae8c7b436b1` (local image ID) |
| `docker image inspect … RepoDigests` | `ghcr.io/okohlbacher/eyematics-emd-app@sha256:d63535a327fe…ada81c` — contains the round digest |
| Differences to EMD-accept | local plain HTTP on `127.0.0.1:3314`, no reverse proxy, fresh default seed, image-default `settings.yaml` |
| Browser tool | `mcp__claude-in-chrome__*` |
| Date | 2026-12-10, about 08:30–09:50 (Europe/Berlin) |
| Claude Code | 2.1.341 (cycle pins 2.1.327 — deviation) |
| Scope | round.json items of kind `fix` (114), `re-test` (1: Z0-R2-F5), `at` (42), in round.json order. Not in scope: `registry` (done, registry-run.md), `pflichtenheft` (EMDREQ-QUAL-009, NF) |
| Sources of steps/expectations | the item comments in `RESULT.yaml` (read only): fix = the frozen `acceptance/Z0/<Problem>.feature` scenario incl. Background; at = AT case; re-test = round-2 finding |

Result values: `pass`, `fail` (expected vs observed), `not testable` (reason), `review` (visual judgement or ambiguous — tester decides).

## Run notes

- Users: klinikleitung for the fix scenarios (Background of every feature); seeded accounts and the documented seed password. Theme Hell, language Deutsch at start.
- Saved cohorts created through the UI as klinikleitung ('Kohorte speichern'): Vergleichskohorte (Alter Max 60, 33 Fälle), Testkohorte (Alter Min 70, 147 Fälle), Alterskohorte (Alter Min 50).
- Testkohorte opened via 'Kohorte analysieren' with the loaded cohort (/analysis?cohort=<Testkohorte id>). Radio buttons in the 'Diagramm-Anzeige' drawer and the S7 tab/axis matrix were switched with in-page element.click() (the drawer radios are not in the extension's accessibility tree); everything else by mouse/keyboard.
- From Z0-P05 on, the Testkohorte analysis is opened by loading /analysis?cohort=<Testkohorte id>&tab=trajectories in the address bar (same state as 'Kohorte analysieren' + 'Verläufe'). The browser viewport is 1854 CSS px wide (screenshot frame 1512 px); coordinates were converted accordingly.
- Saved-cohort ids in this volume: Testkohorte 6dca538f-bbbe-497f-9a80-791975008f96, Vergleichskohorte 53317e51-9c74-44fe-837e-54a743644cbd. Background 'Diagramm-Anzeige' settings of Z0-P06 (x 'Anzahl Behandlungen', 'Streuband (IQR)' off) were set with in-page clicks on the drawer inputs; the drawer state was read from the DOM and shown in each screenshot.
- Review items whose observation equals round 2 carry the note 'as round 2 (T1: …)' so the tester can take over the earlier decision.
- Datenqualität filters set in Z0-P16/S3 (Kohorte Testkohorte, Therapiestatus Therapieunterbrecher) were reset to 'Alle Fälle' / 'Alle' afterwards.
- CSV exports are read from the in-page Blob (URL.createObjectURL hook); the browser download itself was suppressed, no file was written.
- From Z0-P23/S7 on the browser window frame is 1469 px wide (viewport 1854 CSS px); click coordinates converted accordingly. The case-view comparison selection persists across cases and page loads (Alle Patienten from Z0-P15, then Testkohorte from Z0-P23/S7).
- Theme switched to Dunkel for Z0-P23/S11 and S13 via the sidebar 'Design' menu and back to Hell afterwards.
- AT reference values are recomputed in the page from GET /api/fhir/bundles (klinikleitung's own authorised bundles: 6 sites, 245 cases, 8171 observations), as in round 2. The bundles were fetched with the session token after a regular POST /api/auth/refresh.
- Therapy-status reference implemented as in shared/qualityPredicates.ts getTherapyStatus (cases with < 2 IVI = active; otherwise max(largest gap between IVIs, days since the last IVI) > t' → Abbrecher, > t → Unterbrecher).
- Therapy threshold t changed to 200 for AT-QUAL-009-01 and restored to 120 (re-read after navigating away and back: 120 / 365).
- Users attest1 (Test Eins, Forscher/in, UKA) and attest2 (Test Zwei, Forscher/in, UKA + UKC) created by admin. Their generated one-time passwords were read in the page, kept only in the tab's sessionStorage for the login and deleted afterwards; they are not in this file or in any screenshot (screenshots taken after the 30 s banner disappeared).
- Operator walkthrough (2026-12-10, after the run): the 13 fail/review items were shown or decided interactively. AT-KOH-002-01, -002-03, -003-02 confirmed as repeat fails of known defects (Z0-R2-D14/-D15/-D16); the remaining fail/review items take over T1's round-2 decision (same observation). AT-USM-008-01/-02: timer test aborted at the operator's request → not testable.
- Correction to the registry run found during Z0-P23/S11: the 'Kohorten vergleichen' drawer is dark in dark mode (registry-run.md UIR-TRAJ-030/-035 corrected; finding Z0-R3-D17 to be corrected via script).
<!-- STATE -->

## Summary

<!-- SUMMARY:BEGIN -->
Totals: 157 of 157 items — pass 136, fail 5, review 8, not testable 8

**Fail:** AT-KOH-002-01, AT-KOH-002-03, AT-KOH-003-02, AT-KOH-005-01, AT-USM-004-02

**Review:** Z0-P14/S3, Z0-P15/S4, Z0-P23/S11, Z0-P23/S13, AT-FALL-004-01, AT-FALL-006-01, AT-KOH-001-02, AT-USM-004-03

**Not testable:** AT-DAT-003-02, AT-KOH-001-01, AT-KOH-006-01, AT-USM-005-01, AT-USM-005-02, AT-USM-008-01, AT-USM-008-02, AT-USM-008-03

| # | ID | Result | Short | Screenshot |
|---|---|---|---|---|
| 1 | [Z0-P01/S1](#z0-p01s1) | pass | Min '70' typed → Max empty (value ''), no '120' | [Z0-P01-S1.png](manual-run/Z0-P01-S1.png) |
| 2 | [Z0-P01/S2](#z0-p01s2) | pass | Min 70, Max empty → 147 rows, ages 70–95; no validation message | [Z0-P01-S2.jpg](manual-run/Z0-P01-S2.jpg) |
| 3 | [Z0-P01/S3](#z0-p01s3) | pass | Min 70, typed 85 into Max without clearing → Max '85', 129 rows, ages 70–85 | [Z0-P01-S3.jpg](manual-run/Z0-P01-S3.jpg) |
| 4 | [Z0-P01/S4](#z0-p01s4) | pass | 'Zurücksetzen', Max 60 → Min empty, 33 rows, ages 51–60 | [Z0-P01-S4.jpg](manual-run/Z0-P01-S4.jpg) |
| 5 | [Z0-P02/S1](#z0-p02s1) | pass | Hover 'Gespeicherte Suchen (3)' → tooltip 'Gespeicherte Kohorten anzeigen und laden' | [Z0-P02-S1.jpg](manual-run/Z0-P02-S1.jpg) |
| 6 | [Z0-P02/S2](#z0-p02s2) | pass | Row Testkohorte: button aria-label 'Kohorte „Testkohorte“ laden', tooltip same; no 'Ausführen' button | [Z0-P02-S2.jpg](manual-run/Z0-P02-S2.jpg) |
| 7 | [Z0-P02/S3](#z0-p02s3) | pass | Min '50' → load Testkohorte → Min '70', 'Geladene Kohorte: Testkohorte', 147 Fälle | [Z0-P02-S3.jpg](manual-run/Z0-P02-S3.jpg) |
| 8 | [Z0-P02/S4](#z0-p02s4) | pass | English: hover 'Saved Searches (3)' → tooltip 'Show and load saved cohorts' | [Z0-P02-S4.jpg](manual-run/Z0-P02-S4.jpg) |
| 9 | [Z0-P03/S1](#z0-p03s1) | pass | CRT, Δ (default): y title 'CRT-Veränderung zum Ausgangswert (µm)' in all 3 cards | [Z0-P03-S1.jpg](manual-run/Z0-P03-S1.jpg) |
| 10 | [Z0-P03/S2](#z0-p03s2) | pass | Δ % → 'CRT-Veränderung zum Ausgangswert (%)' | [Z0-P03-S2.jpg](manual-run/Z0-P03-S2.jpg) |
| 11 | [Z0-P03/S3](#z0-p03s3) | pass | Absolut (µm) → 'Netzhautdicke (µm)' | [Z0-P03-S3.jpg](manual-run/Z0-P03-S3.jpg) |
| 12 | [Z0-P03/S4](#z0-p03s4) | pass | Back to Δ, metric tab Visus → 'Visus-Veränderung zum Ausgangswert (logMAR)' | [Z0-P03-S4.jpg](manual-run/Z0-P03-S4.jpg) |
| 13 | [Z0-P03/S5](#z0-p03s5) | pass | Hover ⓘ 'Erläuterung der Y-Achse' → 'Ausgangswert = erste Messung der jeweiligen Kennzahl je Auge. …' | [Z0-P03-S5.jpg](manual-run/Z0-P03-S5.jpg) |
| 14 | [Z0-P03/S6](#z0-p03s6) | pass | English, CRT: 'CRT change from baseline (µm)' | [Z0-P03-S6.jpg](manual-run/Z0-P03-S6.jpg) |
| 15 | [Z0-P03/S7](#z0-p03s7) | pass | 2 metrics × 3 y settings × 2 languages × 3 cards: icon top-left above title, no overlap with title/ticks/plot, title inside card with ')' | [Z0-P03-S7.jpg](manual-run/Z0-P03-S7.jpg) |
| 16 | [Z0-P04/S1](#z0-p04s1) | pass | Min 70 → Analyse: header 'Gefilterte Kohorte · Alter ≥ 70', 147 Fälle; Verläufe heading same, '147 Patient:innen · 147 Fälle'; no 'Keine Patient:innen…' | [Z0-P04-S1.jpg](manual-run/Z0-P04-S1.jpg) |
| 17 | [Z0-P04/S2](#z0-p04s2) | pass | 'Kohorte wählen' → Testkohorte: Verläufe heading 'Testkohorte', 147 Fälle = header 147 | [Z0-P04-S2.jpg](manual-run/Z0-P04-S2.jpg) |
| 18 | [Z0-P04/S3](#z0-p04s3) | pass | Verläufe → Aggregiert → Verläufe: header still 'Gefilterte Kohorte · Alter ≥ 70', 147 = 147 | [Z0-P04-S3.jpg](manual-run/Z0-P04-S3.jpg) |
| 19 | [Z0-P04/S4](#z0-p04s4) | pass | Heading 'Testkohorte' = text after 'Aktive Kohorte: '; no 'Outcomes', 'Gespeicherte Kohorte', 'Ad-hoc-Filter'; EN heading 'Testkohorte' | [Z0-P04-S4.jpg](manual-run/Z0-P04-S4.jpg) |
| 20 | [Z0-P04/S5](#z0-p04s5) | pass | Filter cohort heading 'Gefilterte Kohorte · Alter ≥ 70' = header; nav 'Analyse' → Verläufe heading 'Alle Patienten' | [Z0-P04-S5.jpg](manual-run/Z0-P04-S5.jpg) |
| 21 | [Z0-P04/S6](#z0-p04s6) | pass | Loaded unchanged → 'Aktive Kohorte: Testkohorte', Verläufe 'Testkohorte'; loaded + 'Weiblich' → 'Aktive Kohorte: Gefilterte Kohorte · Geschlecht: female · Alter ≥ 70' | [Z0-P04-S6.jpg](manual-run/Z0-P04-S6.jpg) |
| 22 | [Z0-P05/S1](#z0-p05s1) | pass | Drawer options: 'Alle Patienten (N=245 Patient:innen)' first, then Alterskohorte, Testkohorte (Basis, fest), Vergleichskohorte | [Z0-P05-S1.jpg](manual-run/Z0-P05-S1.jpg) |
| 23 | [Z0-P05/S2](#z0-p05s2) | pass | First open: 'Alle Patienten' ticked, '2 Kohorten verglichen · Testkohorte, Alle Patienten', legend both | [Z0-P05-S2.jpg](manual-run/Z0-P05-S2.jpg) |
| 24 | [Z0-P05/S3](#z0-p05s3) | pass | Unticked 'Alle Patienten' → not selected, no '2 Kohorten verglichen'; view 'Testkohorte' 147 | [Z0-P05-S3.jpg](manual-run/Z0-P05-S3.jpg) |
| 25 | [Z0-P05/S4](#z0-p05s4) | pass | EN: 'Compare cohorts' → first option 'All patients (N=245 patients)' | [Z0-P05-S4.jpg](manual-run/Z0-P05-S4.jpg) |
| 26 | [Z0-P06/S1](#z0-p06s1) | pass | x 'Anzahl Behandlungen', IQR off → Kohortenbildung → 'Outcomes anzeigen' Testkohorte → still 'Anzahl Behandlungen', IQR off | [Z0-P06-S1.jpg](manual-run/Z0-P06-S1.jpg) |
| 27 | [Z0-P06/S2](#z0-p06s2) | pass | Kohortenbildung → 'Outcomes anzeigen' Vergleichskohorte → 'Anzahl Behandlungen', IQR off | [Z0-P06-S2.jpg](manual-run/Z0-P06-S2.jpg) |
| 28 | [Z0-P06/S3](#z0-p06s3) | pass | Aggregiert → Verläufe: 'Anzahl Behandlungen', IQR off | [Z0-P06-S3.jpg](manual-run/Z0-P06-S3.jpg) |
| 29 | [Z0-P07/S1](#z0-p07s1) | pass | Compare Testkohorte + Vergleichskohorte, CRT, IQR on (2 bands) → untick → 0 bands in OD, OS, OD+OS | [Z0-P07-S1.jpg](manual-run/Z0-P07-S1.jpg) |
| 30 | [Z0-P07/S2](#z0-p07s2) | pass | Tick IQR → 2 bands per panel, #047857 (Testkohorte) and #b45309 (Vergleichskohorte) = legend colours | [Z0-P07-S2.jpg](manual-run/Z0-P07-S2.jpg) |
| 31 | [Z0-P07/S3](#z0-p07s3) | pass | 'Einzelne Kohorte anzeigen' → 1 band; untick → 0; tick → 1 (#8b5cf6) | [Z0-P07-S3.jpg](manual-run/Z0-P07-S3.jpg) |
| 32 | [Z0-P08/S1](#z0-p08s1) | pass | x = Anzahl Behandlungen, hover Testkohorte median at x=5 → heading 'Anzahl Behandlungen: 5' | [Z0-P08-S1.png](manual-run/Z0-P08-S1.png) |
| 33 | [Z0-P08/S2](#z0-p08s2) | pass | Rows 'Testkohorte · Median: 386,33 µm' (#047857 = legend) and 'Vergleichskohorte · Median: 357,33 µm' (#b45309) | [Z0-P08-S2.png](manual-run/Z0-P08-S2.png) |
| 34 | [Z0-P08/S3](#z0-p08s3) | pass | Active Testkohorte dot at exactly x tick 5 (cx 428 = tick 428); median vertices at integer treatment counts only | [Z0-P08-S3.png](manual-run/Z0-P08-S3.png) |
| 35 | [Z0-P08/S4](#z0-p08s4) | pass | x = Tage seit Baseline → hover a median point → heading 'Tage seit Baseline: 345' | [Z0-P08-S4.png](manual-run/Z0-P08-S4.png) |
| 36 | [Z0-P08/S5](#z0-p08s5) | pass | Active median point r=4, white stroke 2 — same as case view active point; tooltip same box classes (rounded-lg shadow-lg px-3 py-2 text-xs border, white) | [Z0-P08-S5.png](manual-run/Z0-P08-S5.png) |
| 37 | [Z0-P09/S1](#z0-p09s1) | pass | '90 Fälle mit kritischen Werten (CRT > 400 µm)' is a <button> | [Z0-P09-S1.jpg](manual-run/Z0-P09-S1.jpg) |
| 38 | [Z0-P09/S2](#z0-p09s2) | pass | Dialog 'Fälle mit kritischen Werten' (Testkohorte), 90 entries = 90; each pseudonym + 'Höchster CRT: … µm' | [Z0-P09-S2.jpg](manual-run/Z0-P09-S2.jpg) |
| 39 | [Z0-P09/S3](#z0-p09s3) | pass | 'Vollständige Fallansicht' of EM-UKC-0007 → /case/pat-ukc-0007, 'Pseudonym' EM-UKC-0007 | [Z0-P09-S3.jpg](manual-run/Z0-P09-S3.jpg) |
| 40 | [Z0-P09/S4](#z0-p09s4) | pass | 'Zurück' → /analysis 'Aktive Kohorte: Testkohorte', 147 Fälle | [Z0-P09-S4.jpg](manual-run/Z0-P09-S4.jpg) |
| 41 | [Z0-P10/S1](#z0-p10s1) | pass | Alter ≥ 70 cohort: Visus, CRT, Behandlungsintervall, Responder each '147 Patient:innen · 147 Fälle' = header 147; no 'Keine Patient:innen…' | [Z0-P10-S1.jpg](manual-run/Z0-P10-S1.jpg) |
| 42 | [Z0-P10/S2](#z0-p10s2) | pass | Rohdaten: 2282 rows, 147 pseudonyms, all aged ≥ 70 (min 70) | [Z0-P10-S2.jpg](manual-run/Z0-P10-S2.jpg) |
| 43 | [Z0-P11/S1](#z0-p11s1) | pass | Button aria-label 'Hilfe zu Verläufen' (text 'Hilfe') visible 8 px right of 'Diagramm-Anzeige' | [Z0-P11-S1.jpg](manual-run/Z0-P11-S1.jpg) |
| 44 | [Z0-P11/S2](#z0-p11s2) | pass | Dialog 'Hilfe zu Verläufen': 'Einzelfallansicht öffnen' (click curve/point or pseudonym), 'Kohorten vergleichen', 'Diagramm-Anzeige', 'Rohdaten anzeigen' | [Z0-P11-S2.jpg](manual-run/Z0-P11-S2.jpg) |
| 45 | [Z0-P11/S3](#z0-p11s3) | pass | Escape → dialog closed, focus on button 'Hilfe zu Verläufen' | [Z0-P11-S3.jpg](manual-run/Z0-P11-S3.jpg) |
| 46 | [Z0-P11/S4](#z0-p11s4) | pass | EN: 'Help on trajectories' → dialog 'Help on trajectories' | [Z0-P11-S4.jpg](manual-run/Z0-P11-S4.jpg) |
| 47 | [Z0-P12/S1](#z0-p12s1) | pass | Drawer shows checkbox 'Fälle mit kritischen Werten hervorheben', unticked by default | [Z0-P12-S1.jpg](manual-run/Z0-P12-S1.jpg) |
| 48 | [Z0-P12/S2](#z0-p12s2) | pass | Ticked → red #dc2626 curves OD 65, OS 55, OD+OS 90 = '90 Fälle …'; legend 'Fälle mit kritischen Werten' | [Z0-P12-S2.jpg](manual-run/Z0-P12-S2.jpg) |
| 49 | [Z0-P12/S3](#z0-p12s3) | pass | Click top red point (OD) → /case/pat-ukc-0043 EM-UKC-0043, CRT ~600 µm, 'Kritische Überschreitungen: 3× CRT > 400 µm' | [Z0-P12-S3.jpg](manual-run/Z0-P12-S3.jpg) |
| 50 | [Z0-P13/S1](#z0-p13s1) | pass | 'Individuelle Kurven' on → 'Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.' directly above the chart cards | [Z0-P13-S1.jpg](manual-run/Z0-P13-S1.jpg) |
| 51 | [Z0-P13/S2](#z0-p13s2) | pass | Kurven + Streupunkte off → 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.' | [Z0-P13-S2.jpg](manual-run/Z0-P13-S2.jpg) |
| 52 | [Z0-P13/S3](#z0-p13s3) | pass | EN, 'Per-patient curves' ticked → 'Click a curve or a measurement point to open the case view.' above the chart | [Z0-P13-S3.jpg](manual-run/Z0-P13-S3.jpg) |
| 53 | [Z0-P14/S1](#z0-p14s1) | pass | Case EM-UKA-0001: button 'Vollständige Fallansicht' next to the pseudonym heading (same row, 12 px right); tooltip 'Einzelfallansicht mit Verläufen und Vergleich mit einer Kohorte öffnen' | [Z0-P14-S1.jpg](manual-run/Z0-P14-S1.jpg) |
| 54 | [Z0-P14/S2](#z0-p14s2) | pass | Panel text 'In der vollständigen Fallansicht können Sie diesen Fall mit einer Kohorte vergleichen.' | [Z0-P14-S2.jpg](manual-run/Z0-P14-S2.jpg) |
| 55 | [Z0-P14/S3](#z0-p14s3) | review | Opens /case/pat-uka-001 (EM-UKA-0001); 'Vergleichskohorte wählen' is the drawer opened by 'Kohorten vergleichen' — as round 2 (T1: pass) | [Z0-P14-S3.jpg](manual-run/Z0-P14-S3.jpg) |
| 56 | [Z0-P15/S1](#z0-p15s1) | pass | EM-UKA-0001 (20 visus), no comparison: 2nd chart 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)' | [Z0-P15-S1.jpg](manual-run/Z0-P15-S1.jpg) |
| 57 | [Z0-P15/S2](#z0-p15s2) | pass | 'Kohorten vergleichen' + 'Alle Patienten' → title unchanged | [Z0-P15-S2.jpg](manual-run/Z0-P15-S2.jpg) |
| 58 | [Z0-P15/S3](#z0-p15s3) | pass | EN: 'Change in visual acuity and CRT from baseline (first measurement of each)' | [Z0-P15-S3.jpg](manual-run/Z0-P15-S3.jpg) |
| 59 | [Z0-P15/S4](#z0-p15s4) | review | Legend/axes before vs with comparison recorded; 'before the change' (pre-fix chart) not comparable here — as round 2 (T1: pass) | [Z0-P15-S4.jpg](manual-run/Z0-P15-S4.jpg) |
| 60 | [Z0-P16/S1](#z0-p16s1) | pass | SECTION role=region 'Filterkriterien' holds Zeitraum chips, search 'Pseudonym suchen...', filter toggle → Prüfstatus, Zentrum, Therapiestatus, CRT-Wert; only 'Kohorte' outside | [Z0-P16-S1.jpg](manual-run/Z0-P16-S1.jpg) |
| 61 | [Z0-P16/S2](#z0-p16s2) | pass | Exactly 1 control 'Kohorte' (select), directly left of the 'Filterkriterien' region | [Z0-P16-S2.jpg](manual-run/Z0-P16-S2.jpg) |
| 62 | [Z0-P16/S3](#z0-p16s3) | pass | Kohorte Testkohorte + Therapiestatus Therapieunterbrecher → 24 cases, all badge 'UB' | [Z0-P16-S3.jpg](manual-run/Z0-P16-S3.jpg) |
| 63 | [Z0-P17/S1](#z0-p17s1) | pass | 'Aktive Kohorte: Testkohorte' on Aggregiert and after 'Verläufe' | [Z0-P17-S1.jpg](manual-run/Z0-P17-S1.jpg) |
| 64 | [Z0-P17/S2](#z0-p17s2) | pass | Min 70 → 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70' | [Z0-P17-S2.jpg](manual-run/Z0-P17-S2.jpg) |
| 65 | [Z0-P17/S3](#z0-p17s3) | pass | Compare with Vergleichskohorte → 'Aktive Kohorte: Testkohorte · verglichen mit: Vergleichskohorte' | [Z0-P17-S3.png](manual-run/Z0-P17-S3.png) |
| 66 | [Z0-P17/S4](#z0-p17s4) | pass | Sidebar 'Analyse' without cohort → 'Aktive Kohorte: Alle Patienten' | [Z0-P17-S4.jpg](manual-run/Z0-P17-S4.jpg) |
| 67 | [Z0-P18/S1](#z0-p18s1) | pass | Startseite, Kohortenbildung, Analyse, Datenqualität: search field 'Fall öffnen (Pseudonym)' in the NAV on each | [Z0-P18-S1.jpg](manual-run/Z0-P18-S1.jpg) |
| 68 | [Z0-P18/S2](#z0-p18s2) | pass | On Analyse typed 'EM-UKG-0' → suggestions EM-UKG-0001 …; chose EM-UKG-0004 → /case/pat-ukg-0004 | [Z0-P18-S2.jpg](manual-run/Z0-P18-S2.jpg) |
| 69 | [Z0-P18/S3](#z0-p18s3) | pass | forscher1 (UKA) types 'EM-UKC-0' → suggestion list 'Kein Fall gefunden' | [Z0-P18-S3.jpg](manual-run/Z0-P18-S3.jpg) |
| 70 | [Z0-P19/S1](#z0-p19s1) | pass | Rohdaten: 2282 rows, every 'Pseudonym' cell is an <a> (e.g. 'EM-UKA-0001' → /case/pat-uka-001) | [Z0-P19-S1.jpg](manual-run/Z0-P19-S1.jpg) |
| 71 | [Z0-P19/S2](#z0-p19s2) | pass | Click 'EM-UKA-0001' in row 1 → /case/pat-uka-001, header 'EM-UKA-0001' | [Z0-P19-S2.jpg](manual-run/Z0-P19-S2.jpg) |
| 72 | [Z0-P19/S3](#z0-p19s3) | pass | 'CSV exportieren' → outcomes-cohort-2026-12-10.csv, header 'Pseudonym',…; 2282 rows; values plain '"EM-UKA-0001"', 0 with http/href | [Z0-P19-S3.jpg](manual-run/Z0-P19-S3.jpg) |
| 73 | [Z0-P20/S1](#z0-p20s1) | pass | Hover per-patient point → 'Tage seit Baseline: 764 / Patient: EM-UKM-0040 / Visus (logMAR): 0,96 / Klicken öffnet die Einzelfallansicht' | [Z0-P20-S1.png](manual-run/Z0-P20-S1.png) |
| 74 | [Z0-P20/S2](#z0-p20s2) | pass | Cursor over the per-patient point/curve: 'pointer' | [Z0-P20-S2.png](manual-run/Z0-P20-S2.png) |
| 75 | [Z0-P20/S3](#z0-p20s3) | pass | EN: tooltip 'Days since baseline: 764 / Patient: EM-UKM-0040 / Visual acuity (logMAR): 0.96 / Click to open the case view' | [Z0-P20-S3.png](manual-run/Z0-P20-S3.png) |
| 76 | [Z0-P21/S1](#z0-p21s1) | pass | Click the EM-UKM-0040 curve halfway between two points (day ~782) → /case/pat-ukm-0040 'EM-UKM-0040' (= tooltip name) | [Z0-P21-S1.jpg](manual-run/Z0-P21-S1.jpg) |
| 77 | [Z0-P21/S2](#z0-p21s2) | pass | Hover between two points → that curve stroke-width 3.75 vs 1.5 for all other per-patient curves (+2.25 px); tooltip 'Patient: EM-UKM-0040' | [Z0-P21-S2.png](manual-run/Z0-P21-S2.png) |
| 78 | [Z0-P21/S3](#z0-p21s3) | pass | Click a measurement point (day 664, EM-UKM-0040) → /case/pat-ukm-0040 | [Z0-P21-S3.jpg](manual-run/Z0-P21-S3.jpg) |
| 79 | [Z0-P22/S1](#z0-p22s1) | pass | Sidebar 'Analyse' → selector 'Kohorte wählen' lists Alle Patienten, Alterskohorte, Testkohorte, Vergleichskohorte | [Z0-P22-S1.jpg](manual-run/Z0-P22-S1.jpg) |
| 80 | [Z0-P22/S2](#z0-p22s2) | pass | Choose Testkohorte, tab Verläufe → heading 'Testkohorte', 147 Patient:innen = header 147 | [Z0-P22-S2.jpg](manual-run/Z0-P22-S2.jpg) |
| 81 | [Z0-P22/S3](#z0-p22s3) | pass | In Verläufe choose Vergleichskohorte → Aggregiert: 'Aktive Kohorte: Vergleichskohorte', 33 Fälle = size in Kohortenbildung (33) | [Z0-P22-S3.jpg](manual-run/Z0-P22-S3.jpg) |
| 82 | [Z0-P22/S4](#z0-p22s4) | pass | Testkohorte vs Alle Patienten → choose Vergleichskohorte: legend 'Vergleichskohorte (N=33)', 'Alle Patienten (N=245)', no Testkohorte | [Z0-P22-S4.jpg](manual-run/Z0-P22-S4.jpg) |
| 83 | [Z0-P23/S1](#z0-p23s1) | pass | Aggregiert: 'Kohorten vergleichen' at the same position as on Verläufe (x 1619, y 352 px); drawer with 'Testkohorte … · Basis-Kohorte (fest)' | [Z0-P23-S1.jpg](manual-run/Z0-P23-S1.jpg) |
| 84 | [Z0-P23/S2](#z0-p23s2) | pass | Testkohorte vs Vergleichskohorte on Aggregiert: legend 'Testkohorte (N=147 …)', 'Vergleichskohorte (N=33 …)'; 'Diagnoseverteilung nach Kohorte' 2 pies; 'Alter vs. Visus nach Kohorte' 2 series | [Z0-P23-S2.jpg](manual-run/Z0-P23-S2.jpg) |
| 85 | [Z0-P23/S3](#z0-p23s3) | pass | 'Einzelne Kohorte anzeigen' → no Vergleichskohorte legend; single-cohort charts ('Diagnoseverteilung', 'Alter vs. Visus (letzter Messwert)') | [Z0-P23-S3.jpg](manual-run/Z0-P23-S3.jpg) |
| 86 | [Z0-P23/S4](#z0-p23s4) | pass | Compare on Aggregiert → Verläufe shows '2 Kohorten verglichen · Testkohorte, Vergleichskohorte' → back on Aggregiert legend still 'Vergleichskohorte (N=33 …)' | [Z0-P23-S4.jpg](manual-run/Z0-P23-S4.jpg) |
| 87 | [Z0-P23/S5](#z0-p23s5) | pass | Legend colours: Testkohorte #047857, Vergleichskohorte #b45309 on both Aggregiert and Verläufe | [Z0-P23-S5.jpg](manual-run/Z0-P23-S5.jpg) |
| 88 | [Z0-P23/S6](#z0-p23s6) | pass | Verläufe (Absolut): 'Visus (logMAR)' / 'Netzhautdicke (µm)'; case view EM-UKA-0001: left 'Visus (logMAR)', right 'Netzhautdicke (µm)' | [Z0-P23-S6.png](manual-run/Z0-P23-S6.png) |
| 89 | [Z0-P23/S7](#z0-p23s7) | pass | Median named 'Kohorten-Median CRT' on Verläufe CRT and in the case view with Testkohorte ticked | [Z0-P23-S7.jpg](manual-run/Z0-P23-S7.jpg) |
| 90 | [Z0-P23/S8](#z0-p23s8) | pass | Tooltips: Aggregiert 'Alter: 75 J.' + 'Visus: 0,40'; Verläufe 'Tage seit Baseline: 410' + 'IQR: …', 'Kohorten-Median Visus: -0,08'; case '16,5 Monate seit Erstvisite' + 'Label: Wert' rows | [Z0-P23-S8.png](manual-run/Z0-P23-S8.png) |
| 91 | [Z0-P23/S9](#z0-p23s9) | pass | Aggregiert, Verläufe, case view: button 'Kohorten vergleichen'; first option 'Alle Patienten (N=245 Patient:innen)'; '<Name> (N=<n> Patient:innen)'; same order | [Z0-P23-S9.jpg](manual-run/Z0-P23-S9.jpg) |
| 92 | [Z0-P23/S10](#z0-p23s10) | pass | EM-UKA-0001: no 'Kohorten-Referenz anzeigen', no 'Kohorte…' legend; drawer 0 ticked, max 1, lists Alle Patienten + cohorts with the case; Testkohorte → 'Kohorten-Median Visus'; EM-UKA-0007 still ticked; untick → no 'Kohorte…' legend | [Z0-P23-S10.jpg](manual-run/Z0-P23-S10.jpg) |
| 93 | [Z0-P23/S11](#z0-p23s11) | review | Panels alike (checkbox accent-blue-600, swatch dots, '<Name> (N=<n> Patient:innen)', same order); hints 'Bis zu 4 Kohorten auswählen' / 'Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)'; dark: all 3 panels dark, labels light — as round 2 (T1: pass) | [Z0-P23-S11.jpg](manual-run/Z0-P23-S11.jpg) |
| 94 | [Z0-P23/S12](#z0-p23s12) | pass | Alle Patienten (245), Visus, Individuelle Kurven on: IQR off → 190 ms, on → 214 ms | [Z0-P23-S12.jpg](manual-run/Z0-P23-S12.jpg) |
| 95 | [Z0-P23/S13](#z0-p23s13) | review | Dunkel: all chart cards radius 12 px, same border/background, titles 16 px/600, grid #374151, ticks #9ca3af 11 px; Visus #10b981, CRT #8b5cf6 in all views; median same colour in OD/OS/OD+OS — as round 2 (T1: pass) | [Z0-P23-S13.jpg](manual-run/Z0-P23-S13.jpg) |
| 96 | [Z0-P23/S14](#z0-p23s14) | pass | CRT Δ: x 0 200 … 800, y -50 0 50; Visus Δ: x 0 250 … 1000 / 0 200 … 800, y -1 -0,5 0 0,5 1; max 1 decimal | [Z0-P23-S14.jpg](manual-run/Z0-P23-S14.jpg) |
| 97 | [Z0-P23/S15](#z0-p23s15) | pass | CRT, Individuelle Kurven on: every curve/point/band either inside the plot or clipped by a clip-path equal to the plot rect (Absolut, Δ, Δ %) | [Z0-P23-S15.jpg](manual-run/Z0-P23-S15.jpg) |
| 98 | [Z0-P23/S16](#z0-p23s16) | pass | DE tooltips/ticks with decimal comma ('0,40', '-0,08', '16,5', '0,25'); EN with point ('0.40', '0.42', '16.5 Months', '0.25') | [Z0-P23-S16.png](manual-run/Z0-P23-S16.png) |
| 99 | [Z0-P23/S17](#z0-p23s17) | pass | Alter ≥ 70 filter cohort, Aggregiert → drawer lists 'Gefilterte Kohorte · Alter ≥ 70 (N=147 Patient:innen) · Basis-Kohorte (fest)' | [Z0-P23-S17.jpg](manual-run/Z0-P23-S17.jpg) |
| 100 | [Z0-P23/S18](#z0-p23s18) | pass | Drawer and 'Kohorte wählen': Alle Patienten, Gefilterte Kohorte · Alter ≥ 70, Alterskohorte, Testkohorte, Vergleichskohorte; EN 'All patients', 'Filtered cohort · Age ≥ 70' …; Testkohorte → filter entry: header and legend as expected | [Z0-P23-S18.jpg](manual-run/Z0-P23-S18.jpg) |
| 101 | [Z0-P23/S19](#z0-p23s19) | pass | 'Tag' and 'Behandlung #' below the time-range slider in all 3 cards (title 1073–1087 px, slider bottom 1070, legend top 1102); no overlap; also with Testkohorte vs Alle Patienten | [Z0-P23-S19.jpg](manual-run/Z0-P23-S19.jpg) |
| 102 | [Z0-P24/S1](#z0-p24s1) | pass | Hover first 'Bestätigen' → 'Markiert diesen Messwert als geprüft und korrekt. Die Markierung gilt nur für Ihr Benutzerkonto. Die Daten im Quellsystem werden nicht verändert.' | [Z0-P24-S1.jpg](manual-run/Z0-P24-S1.jpg) |
| 103 | [Z0-P24/S2](#z0-p24s2) | pass | Hover 'Von Analysen ausschließen' → '… nicht mehr berücksichtigt. Der Ausschluss gilt nur für Ihr Benutzerkonto und ist jederzeit rückgängig zu machen …' | [Z0-P24-S2.jpg](manual-run/Z0-P24-S2.jpg) |
| 104 | [Z0-P24/S3](#z0-p24s3) | pass | Tab onto the button → tooltip shown; aria-describedby → same text ('gilt nur für Ihr Benutzerkonto') | [Z0-P24-S3.jpg](manual-run/Z0-P24-S3.jpg) |
| 105 | [Z0-P24/S4](#z0-p24s4) | pass | EN: hover 'Exclude from analyses' → '… The exclusion applies to your user account only …' | [Z0-P24-S4.jpg](manual-run/Z0-P24-S4.jpg) |
| 106 | [Z0-P25/S1](#z0-p25s1) | pass | AB oklch(0.929 0.013 255.5) slate, UB oklch(0.901 0.058 230.9) sky — differ from each other, from 'auffällig' amber oklch(0.987 0.022 95.3) and from the red 'Kritisch' family | [Z0-P25-S1.jpg](manual-run/Z0-P25-S1.jpg) |
| 107 | [Z0-P25/S2](#z0-p25s2) | pass | Badge 'AB' title 'Therapieabbrecher – 1034 Tage ohne Behandlung'; 'UB' title 'Therapieunterbrecher – 289 Tage ohne Behandlung' | [Z0-P25-S2.jpg](manual-run/Z0-P25-S2.jpg) |
| 108 | [Z0-P25/S3](#z0-p25s3) | pass | EM-UKA-0001 (UB, 5 auffällig values): 'Therapieunterbrecher (289d)' sky-blue badge vs amber 'auffällig' pills — clearly different | [Z0-P25-S3.jpg](manual-run/Z0-P25-S3.jpg) |
| 109 | [Z0-P26/S1](#z0-p26s1) | pass | Testkohorte, Aggregiert, 'Kohorten vergleichen' → first option 'Alle Patienten (N=245 Patient:innen)', ticked | [Z0-P26-S1.jpg](manual-run/Z0-P26-S1.jpg) |
| 110 | [Z0-P26/S2](#z0-p26s2) | pass | Close drawer → legend 'Testkohorte (N=147 …)', 'Alle Patienten (N=245 …)'; 'Diagnoseverteilung nach Kohorte' 2 pies | [Z0-P26-S2.jpg](manual-run/Z0-P26-S2.jpg) |
| 111 | [Z0-P26/S3](#z0-p26s3) | pass | 'Alle Patienten (N=245)' in the comparison = 'Alle Patienten (N=245 Patient:innen)' in the case-view selector 'Vergleichskohorte wählen' | [Z0-P26-S3.jpg](manual-run/Z0-P26-S3.jpg) |
| 112 | [Z0-P26/S4](#z0-p26s4) | pass | 'Alter vs. Visus nach Kohorte': Testkohorte series (147, #047857) drawn after/on top of Alle Patienten (245, #b45309); green points visible = legend colour | [Z0-P26-S4.jpg](manual-run/Z0-P26-S4.jpg) |
| 113 | [Z0-P26/S5](#z0-p26s5) | pass | Testkohorte vs Vergleichskohorte → tick Alle Patienten → untick Vergleichskohorte: Testkohorte series on top of Alle Patienten | [Z0-P26-S5.jpg](manual-run/Z0-P26-S5.jpg) |
| 114 | [Z0-P26/S6](#z0-p26s6) | pass | All 147 Testkohorte points lie inside a larger (15 vs 12 px) Alle Patienten point at the same position; visible ring #b45309 = Alle Patienten legend | [Z0-P26-S6.jpg](manual-run/Z0-P26-S6.jpg) |
| 115 | [Z0-R2-F5](#z0-r2-f5) | pass | Problem no longer occurs: Testkohorte points (#047857) on top, each inside a larger Alle Patienten point (#b45309 ring) — both cohorts visible where a point belongs to both | [Z0-R2-F5.jpg](manual-run/Z0-R2-F5.jpg) |
| 116 | [AT-ANL-002-01](#at-anl-002-01) | pass | Testkohorte Verläufe (Visus, Absolut): axes 'Tag' / 'Visus (logMAR)'; day-0 median OD 0,57 / OS 0,59 = reference 0.569 / 0.585 from the bundles | [AT-ANL-002-01.png](manual-run/AT-ANL-002-01.png) |
| 117 | [AT-ANL-002-02](#at-anl-002-02) | pass | Verläufe Testkohorte vs Vergleichskohorte: per panel 2 medians + 2 IQR bands (#047857 / #b45309); legend 'Testkohorte (N=147 …)', 'Vergleichskohorte (N=33 …)' | [AT-ANL-002-02.jpg](manual-run/AT-ANL-002-02.jpg) |
| 118 | [AT-DAT-001-01](#at-dat-001-01) | pass | forscher1 login → '/' landing 'Willkommen, Anna Müller.' with data overview; via nav to /cohort and back with 'Startseite' → same landing page | [AT-DAT-001-01.jpg](manual-run/AT-DAT-001-01.jpg) |
| 119 | [AT-DAT-002-01](#at-dat-002-01) | pass | Landing lists UKA Aachen (NRW), UKC Chemnitz (SN), UKG Greifswald (MV), UKL Leipzig (SN), UKM Münster (NRW), UKT Tübingen (Baden-Württemberg) = the 6 Organization resources | [AT-DAT-002-01.jpg](manual-run/AT-DAT-002-01.jpg) |
| 120 | [AT-DAT-003-01](#at-dat-003-01) | pass | Per site Fälle/date = bundles: UKA 35/08.04.26, UKC 45/24.04.26, UKG 45/28.04.26, UKL 45/03.04.26, UKM 45/05.04.26, UKT 30/08.04.26; totals 245 Fälle, 8.171 Messwerte, 129 OCT, 245/1775 | [AT-DAT-003-01.jpg](manual-run/AT-DAT-003-01.jpg) |
| 121 | [AT-DAT-003-02](#at-dat-003-02) | not testable | Seed delivers a total (1775 Patient resources): '14 % · 245 / 1775 Patienten'; the 'no total delivered' variant needs other bundles in /data — as round 2 | [AT-DAT-003-02.jpg](manual-run/AT-DAT-003-02.jpg) |
| 122 | [AT-FALL-001-01](#at-fall-001-01) | pass | Testkohorte Detailansicht row 'EM-UKA-0011' → /case/pat-uka-011, header 'Pseudonym EM-UKA-0011' | [AT-FALL-001-01.jpg](manual-run/AT-FALL-001-01.jpg) |
| 123 | [AT-FALL-002-01](#at-fall-002-01) | pass | EM-UKA-0011: only the pseudonym; no birth date (only 'Alter: 86 Jahre'); URL /case/pat-uka-011; title 'emd-app'; FHIR Patient has no name/address (identifier = pseudonym) | [AT-FALL-002-01.jpg](manual-run/AT-FALL-002-01.jpg) |
| 124 | [AT-FALL-003-01](#at-fall-003-01) | pass | 17 IVI procedures 2024-03-05…2026-01-24 = UI 'Intravitreale Injektionen (17)' (identical dates, ascending); '86 Kontakte' = 68 observations + 17 procedures + 1 ImagingStudy | [AT-FALL-003-01.jpg](manual-run/AT-FALL-003-01.jpg) |
| 125 | [AT-FALL-004-01](#at-fall-004-01) | review | Single values, Δ chart, summary cards present; Δ recomputed: 12.12.2024 'Visus %: 62,1%' / 'CRT %: -15,9%' = reference; but reference lines 'Visus Ø 0.51' / 'CRT Ø 360' ≠ this case (0.360 logMAR / 318.9 µm) — as round 2 (T1: pass, known Z0-R1-D8) | [AT-FALL-004-01.jpg](manual-run/AT-FALL-004-01.jpg) |
| 126 | [AT-FALL-005-01](#at-fall-005-01) | pass | FHIR: CRT > 400 = 1, IOD > 21 = 5 → header 'Kritische Überschreitungen: 1× CRT > 400 µm 5× IOD > 21 mmHg'; red dashed 'Kritisch' line; CRT-Verteilung '>400' bar red | [AT-FALL-005-01.jpg](manual-run/AT-FALL-005-01.jpg) |
| 127 | [AT-FALL-006-01](#at-fall-006-01) | review | EM-UKA-0011 with 'Vergleichskohorte: Testkohorte (N=147)': case values plus 'Kohorten-Median …' and 'Kohorten-IQR … (25.–75. Perz.)' in all charts; method named (Median, IQR); aggregate values not recomputed — as round 2 (T1: pass) | [AT-FALL-006-01.jpg](manual-run/AT-FALL-006-01.jpg) |
| 128 | [AT-KOH-001-01](#at-koh-001-01) | not testable | Admin /settings has no cohort filter configuration (sections: 2FA, TOTP, Sitzungstoken, Therapieunterbrechung, Klinische Schwellenwerte, Plausibilitätsbereiche, Datenquelle, Issues exportieren) — as round 2 | [AT-KOH-001-01.jpg](manual-run/AT-KOH-001-01.jpg) |
| 129 | [AT-KOH-001-02](#at-koh-001-02) | review | Offered filters: Diagnose, Geschlecht, Zentren, Alter, Visus, Netzhautdicke (+ Schnellauswahl); extended: Diagnose-Untertyp, Komorbiditäten, HbA1c, Wirkstoff/Medikament, Lateralität — each maps to data in the bundles; no Kerndatensatz feature list to compare — as round 2 (T1: pass, missing filters e.g. IOD = known Z0-R1-D9) | [AT-KOH-001-02.jpg](manual-run/AT-KOH-001-02.jpg) |
| 130 | [AT-KOH-002-01](#at-koh-002-01) | fail | Visus 0,5–0,6 → 20 Fälle = reference 20 (identical set; boundaries 0,50 and 0,60 included); but no time-period/date range filter exists (0 date inputs, no 'Zeitraum') | [AT-KOH-002-01.jpg](manual-run/AT-KOH-002-01.jpg) |
| 131 | [AT-KOH-002-02](#at-koh-002-02) | pass | AMD → 149; AMD + DR → 168; + Weiblich + UKA + UKC → 39 — all equal the reference sets from the bundle Conditions | [AT-KOH-002-02.jpg](manual-run/AT-KOH-002-02.jpg) |
| 132 | [AT-KOH-002-03](#at-koh-002-03) | fail | Alter 80–70 → 'Untergrenze darf die Obergrenze nicht überschreiten', no query (245); but 'abc' in Visus Min accepted silently (no message, no aria-invalid, 245 Fälle); no date fields to test | [AT-KOH-002-03.jpg](manual-run/AT-KOH-002-03.jpg) |
| 133 | [AT-KOH-003-01](#at-koh-003-01) | pass | Cohorts match the bundle reference exactly: Visus 0,5–0,6 → 20 (same set); AMD+DR+W+UKA/UKC → 39 (same set); Testkohorte (Alter ≥ 70) → 147 = reference 147 | [AT-KOH-003-01.jpg](manual-run/AT-KOH-003-01.jpg) |
| 134 | [AT-KOH-003-02](#at-koh-003-02) | fail | Level 1 'Testkohorte:W' saved (84 of 147, subset); level 2 filters to 9 (W, ≥ 70, Aachen) but 'Testkohorte:W:UKA' cannot be saved: 'Name darf nur einen Doppelpunkt enthalten', button disabled | [AT-KOH-003-02.jpg](manual-run/AT-KOH-003-02.jpg) |
| 135 | [AT-KOH-003-03](#at-koh-003-03) | pass | Alter Min 110 → 'Kohorte: 0 Fälle · von 245 Gesamtfällen', table header only, CSV/JSON/'Kohorte analysieren' disabled, no error | [AT-KOH-003-03.jpg](manual-run/AT-KOH-003-03.jpg) |
| 136 | [AT-KOH-004-01](#at-koh-004-01) | pass | Saved 'Testkohorte:W' (W, Alter ≥ 70); logout + login; load → 'Geladene Kohorte: Testkohorte:W', Weiblich ticked, Alter Min 70, 84 Fälle | [AT-KOH-004-01.jpg](manual-run/AT-KOH-004-01.jpg) |
| 137 | [AT-KOH-004-02](#at-koh-004-02) | pass | Empty name → 'Kohorte speichern' disabled; existing name 'Testkohorte' → 'Dieser Name ist bereits vergeben', button disabled; nothing saved/overwritten (still 4) | [AT-KOH-004-02.jpg](manual-run/AT-KOH-004-02.jpg) |
| 138 | [AT-KOH-005-01](#at-koh-005-01) | fail | 4 definitions listed; toggle alternates only 'Nach Datum' (newest first) and 'Nach Name' (A→Z) — no name descending / date ascending; loading works — as round 2 (T1: pass, toggle accepted) | [AT-KOH-005-01.jpg](manual-run/AT-KOH-005-01.jpg) |
| 139 | [AT-KOH-006-01](#at-koh-006-01) | not testable | Re-execution needs a data update with changed test data (replacing the bundles in the container volume, host access) — as round 2 | — |
| 140 | [AT-KOH-007-01](#at-koh-007-01) | pass | forscher1 export: CSV 35 rows, JSON 35 objects, only UKA/org-uka, pseudonyms only; no names/addresses/case numbers — JSON contains the exact birthDate (indirect identifier), as round 2 | [AT-KOH-007-01.jpg](manual-run/AT-KOH-007-01.jpg) |
| 141 | [AT-QUAL-009-01](#at-qual-009-01) | pass | t = 120 / t' = 365 → 54 UB / 184 AB / 7 active = reference; t → 200 saved → 53 / 184 / 8 = reference for 200; criterion shown in Settings and badge tooltip ('… – 289 Tage ohne Behandlung'); restored 120 | [AT-QUAL-009-01.jpg](manual-run/AT-QUAL-009-01.jpg) |
| 142 | [AT-QUAL-010-01](#at-qual-010-01) | pass | /quality Therapiestatus 'Therapieunterbrecher' → 54 (all UB), 'Therapieabbrecher' → 184 (all AB) = reference 54 / 184 (identical sets) | [AT-QUAL-010-01.jpg](manual-run/AT-QUAL-010-01.jpg) |
| 143 | [AT-USM-001-01](#at-usm-001-01) | pass | Admin created 'attest1' (Test Eins, Forscher/in, UKA) → row 'attest1 · Test Eins · Forscher/in · UKA · 10.12.2026', '8 Nutzer'; login as attest1 → 'Willkommen, Test Eins.', 1 site (UKA) | [AT-USM-001-01.jpg](manual-run/AT-USM-001-01.jpg) |
| 144 | [AT-USM-001-02](#at-usm-001-02) | pass | Created 'attest2' (UKA + UKC) → row 'Forscher/in UKA UKC'; 'Bearbeiten' highlights UKA and UKC; login as attest2 → Aachen + Chemnitz, 80 Fälle | [AT-USM-001-02.jpg](manual-run/AT-USM-001-02.jpg) |
| 145 | [AT-USM-001-03](#at-usm-001-03) | pass | Empty form → 'Pflichtfeld' at Benutzerkennung, Vorname, Nachname + 'Mindestens ein Standort muss zugewiesen werden'; without Benutzerkennung → 'Pflichtfeld'; nothing saved (7 Nutzer); Rolle has no empty option | [AT-USM-001-03.jpg](manual-run/AT-USM-001-03.jpg) |
| 146 | [AT-USM-004-01](#at-usm-004-01) | pass | forscher1: nav only Startseite/Kohortenbildung/Analyse/Datenqualität; /admin, /settings, /audit → '/'; GET /api/auth/users 403 | [AT-USM-004-01.jpg](manual-run/AT-USM-004-01.jpg) |
| 147 | [AT-USM-004-02](#at-usm-004-02) | fail | admin: Verwaltung/Einstellungen/Protokoll reachable; but data display not refused: /cohort 'Kohorte: 245 Fälle', /analysis 245 Fälle, /case/pat-ukc-0007 'EM-UKC-0007 · Alter: 85 Jahre' — as round 2 (T1: pass, role design) | [AT-USM-004-02.jpg](manual-run/AT-USM-004-02.jpg) |
| 148 | [AT-USM-004-03](#at-usm-004-03) | review | forscher1: landing 1 site (UKA, 35); GET /api/fhir/bundles returns only org-uka; /case/pat-ukc-0007 → 'Fall nicht gefunden.'; search 'EM-UKC-0' → 'Kein Fall gefunden'; direct API call of a foreign resource not executed — as round 2 (T1: pass) | [AT-USM-004-03.jpg](manual-run/AT-USM-004-03.jpg) |
| 149 | [AT-USM-005-01](#at-usm-005-01) | not testable | Needs an account with an enrolled second factor and an authenticator app; not executed — as round 2 | — |
| 150 | [AT-USM-005-02](#at-usm-005-02) | not testable | Needs TOTP enrolment / authenticator app; not executed — as round 2 (the wrong-OTP path was exercised in the registry run, UIR-AUTH-014) | — |
| 151 | [AT-USM-005-03](#at-usm-005-03) | pass | No session: /cohort, /admin, /analysis, /quality → /login (and /case/pat-uka-001 in USM-007-01); GET /api/fhir/bundles, /api/fhir/centers, /api/data/saved-searches, /api/settings without credentials → 401 | [AT-USM-005-03.jpg](manual-run/AT-USM-005-03.jpg) |
| 152 | [AT-USM-006-01](#at-usm-006-01) | pass | Wrong password → 'Falsches Passwort. Bitte versuchen Sie es erneut.' / 'Noch 4 Versuch(e) übrig.'; corrected → '/' as forscher1 | [AT-USM-006-01.jpg](manual-run/AT-USM-006-01.jpg) |
| 153 | [AT-USM-006-02](#at-usm-006-02) | pass | forscher2: attempts 1–4 'Noch 4/3/2/1 Versuch(e) übrig'; attempt 5 → 'Zu viele Fehlversuche. Bitte warten Sie.' / 'Konto gesperrt. Bitte warten Sie 00:31', 'Weiter' disabled; correct password not accepted during the lock; accepted after it expired | [AT-USM-006-02.jpg](manual-run/AT-USM-006-02.jpg) |
| 154 | [AT-USM-007-01](#at-usm-007-01) | pass | forscher1: 'Abmelden' on /, /cohort, /analysis, /quality, /account, /case/pat-uka-001; logout on the case page → /login, token removed; Back and direct URL → /login, no data | [AT-USM-007-01.jpg](manual-run/AT-USM-007-01.jpg) |
| 155 | [AT-USM-008-01](#at-usm-008-01) | not testable | Timer test (timeout + 1 min idle) started and aborted at the operator's request to review items in Chrome; configured inactivityTimeoutMs 600000 (repo settings.yaml) — as round 2 | — |
| 156 | [AT-USM-008-02](#at-usm-008-02) | not testable | Timer test (act at ~9 min, wait < 10 min) not executed — aborted with AT-USM-008-01 at the operator's request — as round 2 | — |
| 157 | [AT-USM-008-03](#at-usm-008-03) | not testable | /settings offers token lifetimes (Refresh 8 h, max. session 12 h), not the inactivity timeout (settings.yaml, host access) — as round 2 | [AT-USM-008-03.jpg](manual-run/AT-USM-008-03.jpg) |
<!-- SUMMARY:END -->

## Items

### Z0-P01/S1

**Result: pass**

Short: Min '70' typed → Max empty (value ''), no '120'

Steps: klinikleitung, Kohortenbildung; clicked 'Alter' Min and typed '70' (real keys).
Observed: Min '70', Max value '' (placeholder 'Max'); no '120'.

### Z0-P01/S2

**Result: pass**

Short: Min 70, Max empty → 147 rows, ages 70–95; no validation message

Steps: state of S1; switched to 'Detailansicht' and read the 'Alter' column.
Observed: 'Kohorte: 147 Fälle', 147 rows, ages 70–95; no alert/validation message at 'Alter'.

### Z0-P01/S3

**Result: pass**

Short: Min 70, typed 85 into Max without clearing → Max '85', 129 rows, ages 70–85

Steps: state of S2; clicked Max and typed '85' (no clearing).
Observed: Max '85', 'Kohorte: 129 Fälle', ages 70–85.

### Z0-P01/S4

**Result: pass**

Short: 'Zurücksetzen', Max 60 → Min empty, 33 rows, ages 51–60

Steps: 'Zurücksetzen'; clicked Max and typed '60'.
Observed: Min value '', Max '60', 'Kohorte: 33 Fälle', ages 51–60.

### Z0-P02/S1

**Result: pass**

Short: Hover 'Gespeicherte Suchen (3)' → tooltip 'Gespeicherte Kohorten anzeigen und laden'

Steps: Kohortenbildung; hovered the button 'Gespeicherte Suchen (3)' for 1 s.
Observed: role=tooltip 'Gespeicherte Kohorten anzeigen und laden' (visible in the screenshot).

### Z0-P02/S2

**Result: pass**

Short: Row Testkohorte: button aria-label 'Kohorte „Testkohorte“ laden', tooltip same; no 'Ausführen' button

Steps: opened 'Gespeicherte Suchen'; inspected the buttons of row 'Testkohorte'; hovered the load button.
Observed: buttons 'Kohorte aufteilen', 'Als Unterkohorte aufteilen', 'Outcomes anzeigen', 'Kohorte „Testkohorte“ laden' (aria-label), 'Löschen'; tooltip 'Kohorte „Testkohorte“ laden'; 0 buttons labelled 'Ausführen'.

### Z0-P02/S3

**Result: pass**

Short: Min '50' → load Testkohorte → Min '70', 'Geladene Kohorte: Testkohorte', 147 Fälle

Steps: typed '50' into Alter Min; opened 'Gespeicherte Suchen'; clicked 'Kohorte „Testkohorte“ laden'.
Observed: Min '70', Max ''; 'Geladene Kohorte: Testkohorte' above the filters; 'Kohorte: 147 Fälle'.

### Z0-P02/S4

**Result: pass**

Short: English: hover 'Saved Searches (3)' → tooltip 'Show and load saved cohorts'

Steps: sidebar 'English'; hovered 'Saved Searches (3)'.
Observed: tooltip 'Show and load saved cohorts'.

### Z0-P03/S1

**Result: pass**

Short: CRT, Δ (default): y title 'CRT-Veränderung zum Ausgangswert (µm)' in all 3 cards

Steps: Testkohorte → 'Kohorte analysieren' → tab 'Verläufe' → metric tab 'CRT' (default y setting Δ).
Observed: y-axis title 'CRT-Veränderung zum Ausgangswert (µm)' in OD, OS and OD+OS.

### Z0-P03/S2

**Result: pass**

Short: Δ % → 'CRT-Veränderung zum Ausgangswert (%)'

Steps: 'Diagramm-Anzeige' → Y-Metrik 'Δ % (prozentuale Änderung)'.
Observed: 'CRT-Veränderung zum Ausgangswert (%)'.

### Z0-P03/S3

**Result: pass**

Short: Absolut (µm) → 'Netzhautdicke (µm)'

Steps: Y-Metrik 'Absolut (µm)'.
Observed: 'Netzhautdicke (µm)'.

### Z0-P03/S4

**Result: pass**

Short: Back to Δ, metric tab Visus → 'Visus-Veränderung zum Ausgangswert (logMAR)'

Steps: Y-Metrik back to 'Δ (µm zur Baseline)'; clicked metric tab 'Visus'.
Observed: 'Visus-Veränderung zum Ausgangswert (logMAR)'.

### Z0-P03/S5

**Result: pass**

Short: Hover ⓘ 'Erläuterung der Y-Achse' → 'Ausgangswert = erste Messung der jeweiligen Kennzahl je Auge. …'

Steps: metric tab 'CRT'; hovered the info icon of the OD card.
Observed: tooltip 'Ausgangswert = erste Messung der jeweiligen Kennzahl je Auge. Δ zeigt die Differenz, Δ % die prozentuale Änderung zum Ausgangswert.'

### Z0-P03/S6

**Result: pass**

Short: English, CRT: 'CRT change from baseline (µm)'

Steps: sidebar 'English' (CRT tab open, Δ).
Observed: y-axis title 'CRT change from baseline (µm)' in all 3 cards.

### Z0-P03/S7

**Result: pass**

Short: 2 metrics × 3 y settings × 2 languages × 3 cards: icon top-left above title, no overlap with title/ticks/plot, title inside card with ')'

Steps: for Visus and CRT, Y-Metrik Absolut, Δ, Δ % (German, then English), a script measured in every card the bounding boxes of the button 'Erläuterung der Y-Achse', the y-axis title, the y tick labels and the plot grid.
Observed: all 36 card states ok — icon at the upper end (e.g. icon 285–299/496–510 px, plot top 504, title starts at 538), no overlap with title, ticks or plot; title fully inside the card and ending with ')'. Titles: 'Visus (logMAR)', 'Visus-Veränderung zum Ausgangswert (logMAR)/(%)', 'Netzhautdicke (µm)', 'CRT-Veränderung zum Ausgangswert (µm)/(%)'; EN 'Visual acuity (logMAR)', 'Visual acuity change from baseline (logMAR)/(%)', 'Retinal thickness (µm)', 'CRT change from baseline (µm)/(%)'. (Side note: the English metric tab still reads 'Visus' — known Z0-R3-D10.)

### Z0-P04/S1

**Result: pass**

Short: Min 70 → Analyse: header 'Gefilterte Kohorte · Alter ≥ 70', 147 Fälle; Verläufe heading same, '147 Patient:innen · 147 Fälle'; no 'Keine Patient:innen…'

Steps: Kohortenbildung 'Zurücksetzen', typed '70' into Alter Min, 'Kohorte analysieren'; tab 'Verläufe'.
Observed: header 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70', '147 Fälle in der aktuellen Kohorte · 147 Patient:innen'; Verläufe heading 'Gefilterte Kohorte · Alter ≥ 70', sub '147 Patient:innen · 147 Fälle'; 'Keine Patient:innen in dieser Kohorte' not shown.

### Z0-P04/S2

**Result: pass**

Short: 'Kohorte wählen' → Testkohorte: Verläufe heading 'Testkohorte', 147 Fälle = header 147

Steps: /analysis (Verläufe), 'Kohorte wählen' → 'Testkohorte'.
Observed: header 'Aktive Kohorte: Testkohorte', '147 Fälle in der aktuellen Kohorte'; Verläufe heading 'Testkohorte', '147 Patient:innen · 147 Fälle'. Also via Kohortenbildung → load → 'Kohorte analysieren' (S6).

### Z0-P04/S3

**Result: pass**

Short: Verläufe → Aggregiert → Verläufe: header still 'Gefilterte Kohorte · Alter ≥ 70', 147 = 147

Steps: state of S1; tab 'Aggregiert', then 'Verläufe' again (mouse).
Observed: header 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70', 147 Fälle; Verläufe '147 Patient:innen · 147 Fälle'.

### Z0-P04/S4

**Result: pass**

Short: Heading 'Testkohorte' = text after 'Aktive Kohorte: '; no 'Outcomes', 'Gespeicherte Kohorte', 'Ad-hoc-Filter'; EN heading 'Testkohorte'

Steps: state of S2; checked page text; sidebar 'English', re-read; back to Deutsch.
Observed: DE heading 'Testkohorte' = 'Aktive Kohorte: Testkohorte'; 'Outcomes' not in heading; 'Gespeicherte Kohorte' / 'Ad-hoc-Filter' not on the page. EN: 'Active cohort: Testkohorte', heading 'Testkohorte', '147 patients · 147 cases', no 'Saved cohort' / 'Ad-hoc filter'.

### Z0-P04/S5

**Result: pass**

Short: Filter cohort heading 'Gefilterte Kohorte · Alter ≥ 70' = header; nav 'Analyse' → Verläufe heading 'Alle Patienten'

Steps: state of S1 (Verläufe); then sidebar 'Analyse' (opened on Aggregiert), tab 'Verläufe' (in-page click).
Observed: heading 'Gefilterte Kohorte · Alter ≥ 70' identical to the header text; after the navigation 'Aktive Kohorte: Alle Patienten', Verläufe heading 'Alle Patienten', '245 Patient:innen · 245 Fälle'.

### Z0-P04/S6

**Result: pass**

Short: Loaded unchanged → 'Aktive Kohorte: Testkohorte', Verläufe 'Testkohorte'; loaded + 'Weiblich' → 'Aktive Kohorte: Gefilterte Kohorte · Geschlecht: female · Alter ≥ 70'

Steps: Kohortenbildung 'Zurücksetzen', 'Gespeicherte Suchen' → load Testkohorte, 'Kohorte analysieren', tab 'Verläufe'; again Kohortenbildung → load Testkohorte, ticked 'Weiblich', 'Kohorte analysieren'.
Observed: 'Aktive Kohorte: Testkohorte', Verläufe heading 'Testkohorte'; after the change 'Aktive Kohorte: Gefilterte Kohorte · Geschlecht: female · Alter ≥ 70' (84 Fälle).
Side observations (not part of the scenario): the German header shows the raw value 'female' ('Geschlecht: female'); on Aggregiert the Diagnoseverteilung pie labels overlap and the left label is clipped ('…kulaödem (DMÖ): 24').

### Z0-P05/S1

**Result: pass**

Short: Drawer options: 'Alle Patienten (N=245 Patient:innen)' first, then Alterskohorte, Testkohorte (Basis, fest), Vergleichskohorte

Steps: Testkohorte analysis, tab 'Verläufe', clicked 'Kohorten vergleichen'.
Observed: first option 'Alle Patienten (N=245 Patient:innen)' — 245 = all cases accessible to klinikleitung (all 6 sites, 'Alle Patienten' view 245); further 'Alterskohorte (N=245)', 'Testkohorte (N=147) · Basis-Kohorte (fest)', 'Vergleichskohorte (N=33)'.

### Z0-P05/S2

**Result: pass**

Short: First open: 'Alle Patienten' ticked, '2 Kohorten verglichen · Testkohorte, Alle Patienten', legend both

Steps: as S1 (first opening after page load).
Observed: 'Alle Patienten' checked; subtitle '2 Kohorten verglichen · Testkohorte, Alle Patienten'; legend of the OD card 'Testkohorte (N=147 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'.

### Z0-P05/S3

**Result: pass**

Short: Unticked 'Alle Patienten' → not selected, no '2 Kohorten verglichen'; view 'Testkohorte' 147

Steps: drawer open; clicked the checkbox 'Alle Patienten' (mouse).
Observed: 'Alle Patienten' unchecked, only Testkohorte (fixed) checked; '… Kohorten verglichen' not shown; heading 'Testkohorte', '147 Patient:innen · 147 Fälle'.

### Z0-P05/S4

**Result: pass**

Short: EN: 'Compare cohorts' → first option 'All patients (N=245 patients)'

Steps: sidebar 'English'; reloaded the Testkohorte Verläufe view; clicked 'Compare cohorts'.
Observed: options 'All patients (N=245 patients)' [checked], 'Alterskohorte', 'Testkohorte · Primary cohort (locked)', 'Vergleichskohorte'.

### Z0-P06/S1

**Result: pass**

Short: x 'Anzahl Behandlungen', IQR off → Kohortenbildung → 'Outcomes anzeigen' Testkohorte → still 'Anzahl Behandlungen', IQR off

Steps: Testkohorte Verläufe; drawer: X-Achse 'Anzahl Behandlungen', unticked 'Streuband (IQR)'; sidebar 'Kohortenbildung'; 'Gespeicherte Suchen' → 'Outcomes anzeigen' (Testkohorte); opened the drawer.
Observed: 'Aktive Kohorte: Testkohorte', Verläufe; X-Achse 'Anzahl Behandlungen' checked, 'Streuband (IQR)' unchecked; x-axis label 'Behandlung #'.

### Z0-P06/S2

**Result: pass**

Short: Kohortenbildung → 'Outcomes anzeigen' Vergleichskohorte → 'Anzahl Behandlungen', IQR off

Steps: settings as in S1; sidebar 'Kohortenbildung'; 'Gespeicherte Suchen' → 'Outcomes anzeigen' (Vergleichskohorte); opened the drawer.
Observed: 'Aktive Kohorte: Vergleichskohorte' (33 Fälle), tab Verläufe; X-Achse 'Anzahl Behandlungen', 'Streuband (IQR)' unchecked. ('Individuelle Kurven' is ticked automatically for this small cohort.)

### Z0-P06/S3

**Result: pass**

Short: Aggregiert → Verläufe: 'Anzahl Behandlungen', IQR off

Steps: settings as in S1 (Testkohorte); tab 'Aggregiert', then 'Verläufe' (mouse); opened the drawer.
Observed: X-Achse 'Anzahl Behandlungen', 'Streuband (IQR)' unchecked.

### Z0-P07/S1

**Result: pass**

Short: Compare Testkohorte + Vergleichskohorte, CRT, IQR on (2 bands) → untick → 0 bands in OD, OS, OD+OS

Steps: Testkohorte Verläufe, 'Auf Standard zurücksetzen'; 'Kohorten vergleichen': unticked 'Alle Patienten', ticked 'Vergleichskohorte' ('2 Kohorten verglichen · Testkohorte, Vergleichskohorte'); metric CRT; unticked 'Streuband (IQR)' (in-page click on the drawer checkbox); counted the non-empty recharts area paths per chart panel.
Observed: before: 2 bands per panel; after unticking: 0, 0, 0.

### Z0-P07/S2

**Result: pass**

Short: Tick IQR → 2 bands per panel, #047857 (Testkohorte) and #b45309 (Vergleichskohorte) = legend colours

Steps: state of S1; ticked 'Streuband (IQR)'.
Observed: each of the 3 panels has 2 bands, fills #047857 and #b45309 (opacity 0.15); legend swatches 'Testkohorte' #047857, 'Vergleichskohorte' #b45309; median lines same colours.

### Z0-P07/S3

**Result: pass**

Short: 'Einzelne Kohorte anzeigen' → 1 band; untick → 0; tick → 1 (#8b5cf6)

Steps: in the compare drawer clicked 'Einzelne Kohorte anzeigen' (mouse); unticked, then ticked 'Streuband (IQR)'.
Observed: single cohort Testkohorte, no compare subtitle; bands per panel 1 → 0 (unticked) → 1 (ticked), fill #8b5cf6.

### Z0-P08/S1

**Result: pass**

Short: x = Anzahl Behandlungen, hover Testkohorte median at x=5 → heading 'Anzahl Behandlungen: 5'

Steps: compare Testkohorte + Vergleichskohorte (URL with both cohorts), metric CRT, drawer X-Achse 'Anzahl Behandlungen' (in-page click); hovered (mouse) the Testkohorte median line at the x tick '5' of the OD panel.
Observed: tooltip heading 'Anzahl Behandlungen: 5'.

### Z0-P08/S2

**Result: pass**

Short: Rows 'Testkohorte · Median: 386,33 µm' (#047857 = legend) and 'Vergleichskohorte · Median: 357,33 µm' (#b45309)

Steps: as S1.
Observed: rows 'Testkohorte · Median: 386,33 µm' text colour #047857 (legend colour of Testkohorte) and 'Vergleichskohorte · Median: 357,33 µm' #b45309.

### Z0-P08/S3

**Result: pass**

Short: Active Testkohorte dot at exactly x tick 5 (cx 428 = tick 428); median vertices at integer treatment counts only

Steps: as S1; read the active dots and the vertices of the Testkohorte median path.
Observed: active dots #047857 and #b45309 at cx 428 px = centre of tick '5'; the median path's vertices map to treatment counts 0, 1, 2, 3, 4, 5, 6 … (±0.03 from tick-centre rounding) — no vertex between 4 and 5.

### Z0-P08/S4

**Result: pass**

Short: x = Tage seit Baseline → hover a median point → heading 'Tage seit Baseline: 345'

Steps: drawer X-Achse 'Tage seit Baseline'; hovered the Testkohorte median line (~30 % along).
Observed: tooltip heading 'Tage seit Baseline: 345' (row at this position: 'Vergleichskohorte · Median: 316,85 µm').

### Z0-P08/S5

**Result: pass**

Short: Active median point r=4, white stroke 2 — same as case view active point; tooltip same box classes (rounded-lg shadow-lg px-3 py-2 text-xs border, white)

Steps: hovered a median point in the comparison; then /case/pat-uka-001 and hovered a point in 'Visusverlauf und Netzhautdicke (CRT)'; compared active-dot attributes and tooltip box styles.
Observed: comparison: active dot r=4, stroke #fff, stroke-width 2 on a dot-less median line; tooltip 'rounded-lg shadow-lg px-3 py-2 text-xs border', radius 8 px, padding 8/12 px, white. Case view: active dots r=4, stroke #fff, width 2; tooltip identical classes and styles ('2.8.2024 / Visus (logMAR): 0,17 / CRT (µm): 416 µm').

### Z0-P09/S1

**Result: pass**

Short: '90 Fälle mit kritischen Werten (CRT > 400 µm)' is a <button>

Steps: Testkohorte analysis (Aggregiert); inspected the red count text in the header.
Observed: the text '90 Fälle mit kritischen Werten (CRT > 400 µm)' is the content of a BUTTON element.

### Z0-P09/S2

**Result: pass**

Short: Dialog 'Fälle mit kritischen Werten' (Testkohorte), 90 entries = 90; each pseudonym + 'Höchster CRT: … µm'

Steps: clicked the button (mouse).
Observed: dialog 'Fälle mit kritischen Werten' / 'Testkohorte'; 90 list entries (= 90 in the header); every entry has a pseudonym (EM-XXX-nnnn) and 'Höchster CRT: <n> µm' plus 'Vollständige Fallansicht' (e.g. 'EM-UKC-0007 Höchster CRT: 632 µm').
Side observation: the list is not strictly ordered by value (… 523, 523, 522, then EM-UKC-0012 571 µm, 512 …).

### Z0-P09/S3

**Result: pass**

Short: 'Vollständige Fallansicht' of EM-UKC-0007 → /case/pat-ukc-0007, 'Pseudonym' EM-UKC-0007

Steps: clicked 'Vollständige Fallansicht' in the first entry (mouse).
Observed: URL /case/pat-ukc-0007; header label 'Pseudonym' with h1 'EM-UKC-0007'.

### Z0-P09/S4

**Result: pass**

Short: 'Zurück' → /analysis 'Aktive Kohorte: Testkohorte', 147 Fälle

Steps: on the case page clicked 'Zurück'.
Observed: /analysis?cohort=<Testkohorte>, 'Aktive Kohorte: Testkohorte', '147 Fälle in der aktuellen Kohorte'.

### Z0-P10/S1

**Result: pass**

Short: Alter ≥ 70 cohort: Visus, CRT, Behandlungsintervall, Responder each '147 Patient:innen · 147 Fälle' = header 147; no 'Keine Patient:innen…'

Steps: filtered cohort (Alter Min 70) analysis via its URL /analysis?filters={ageRange:[70,null]}&tab=trajectories (the URL 'Kohorte analysieren' produced in Z0-P04); clicked the metric tabs Visus, CRT, Behandlungsintervall, Responder (mouse).
Observed: header '147 Fälle in der aktuellen Kohorte · 147 Patient:innen'; every tab shows '147 Patient:innen · 147 Fälle' under the heading 'Gefilterte Kohorte · Alter ≥ 70' (Visus tile 'Patient:innen 147'); 'Keine Patient:innen in dieser Kohorte' never shown.
Side observation: on Responder the x-axis label 'Auge' overlaps the legend ('Partial').

### Z0-P10/S2

**Result: pass**

Short: Rohdaten: 2282 rows, 147 pseudonyms, all aged ≥ 70 (min 70)

Steps: metric Visus, clicked 'Rohdaten anzeigen'; collected the pseudonyms; mapped them to ages from the Kohortenbildung Detailansicht (all 245 cases, no filter).
Observed: '2282 Messzeilen · identisch zum CSV-Export'; 147 distinct pseudonyms; 0 unknown, minimum age 70, 0 under 70.

### Z0-P11/S1

**Result: pass**

Short: Button aria-label 'Hilfe zu Verläufen' (text 'Hilfe') visible 8 px right of 'Diagramm-Anzeige'

Steps: Testkohorte Verläufe; inspected the toolbar.
Observed: visible button with accessible name 'Hilfe zu Verläufen', label 'Hilfe', same row, 8 px to the right of 'Diagramm-Anzeige'.

### Z0-P11/S2

**Result: pass**

Short: Dialog 'Hilfe zu Verläufen': 'Einzelfallansicht öffnen' (click curve/point or pseudonym), 'Kohorten vergleichen', 'Diagramm-Anzeige', 'Rohdaten anzeigen'

Steps: clicked 'Hilfe' (mouse).
Observed: role=dialog 'Hilfe zu Verläufen' with sections 'Einzelfallansicht öffnen' ('Klicken Sie im Diagramm auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu diesem Pseudonym zu öffnen …'), 'Kohorten vergleichen', 'Diagramm-Anzeige', 'Rohdaten anzeigen' — all four strings present.

### Z0-P11/S3

**Result: pass**

Short: Escape → dialog closed, focus on button 'Hilfe zu Verläufen'

Steps: dialog open; pressed Escape.
Observed: no role=dialog; document.activeElement = BUTTON 'Hilfe zu Verläufen' (focus ring visible in the screenshot).

### Z0-P11/S4

**Result: pass**

Short: EN: 'Help on trajectories' → dialog 'Help on trajectories'

Steps: sidebar 'English'; clicked 'Help' (accessible name 'Help on trajectories'); Escape; back to Deutsch.
Observed: dialog heading 'Help on trajectories' with sections 'Open the case view', 'Compare cohorts', 'Chart display', 'Show raw data'.

### Z0-P12/S1

**Result: pass**

Short: Drawer shows checkbox 'Fälle mit kritischen Werten hervorheben', unticked by default

Steps: Testkohorte Verläufe, metric CRT, opened 'Diagramm-Anzeige'.
Observed: checkbox 'Fälle mit kritischen Werten hervorheben' under ANZEIGEEBENEN, unchecked.

### Z0-P12/S2

**Result: pass**

Short: Ticked → red #dc2626 curves OD 65, OS 55, OD+OS 90 = '90 Fälle …'; legend 'Fälle mit kritischen Werten'

Steps: ticked the checkbox (mouse); counted red per-patient paths per panel after rendering finished (also under Y-Metrik Absolut, Δ and Δ %).
Observed: OD 65, OS 55, 'OD + OS kombiniert' 90 red (#dc2626, width 2.5) curves = '90 Fälle mit kritischen Werten (CRT > 400 µm)'; legend 'Kohorten-Median CRT', 'Fälle mit kritischen Werten'. Tooling note: a first count 2 s after ticking read 58/50/84 (render not finished); the recount was stable at 65/55/90 for all three y settings. The per-eye panels show only eyes with a critical value.

### Z0-P12/S3

**Result: pass**

Short: Click top red point (OD) → /case/pat-ukc-0043 EM-UKC-0043, CRT ~600 µm, 'Kritische Überschreitungen: 3× CRT > 400 µm'

Steps: highlighting on; clicked (mouse) the topmost red measurement point of the OD panel.
Observed: Einzelfallansicht /case/pat-ukc-0043, 'EM-UKC-0043'; CRT curve ~600 µm (right axis up to 800), banner 'Kritische Überschreitungen: 3× CRT > 400 µm'.

### Z0-P13/S1

**Result: pass**

Short: 'Individuelle Kurven' on → 'Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.' directly above the chart cards

Steps: Testkohorte Verläufe, 'Auf Standard zurücksetzen', ticked 'Individuelle Kurven' (in-page click).
Observed: hint 'Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.' as the line directly above the chart cards (29 px above the OD card heading), without any interaction.

### Z0-P13/S2

**Result: pass**

Short: Kurven + Streupunkte off → 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.'

Steps: default state after 'Auf Standard zurücksetzen' (Individuelle Kurven and Streupunkte unchecked).
Observed: hint 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.' (same position; also visible in the Z0-P11 screenshot).

### Z0-P13/S3

**Result: pass**

Short: EN, 'Per-patient curves' ticked → 'Click a curve or a measurement point to open the case view.' above the chart

Steps: state of S1; sidebar 'English'.
Observed: 'Per-patient curves' checked; hint 'Click a curve or a measurement point to open the case view.' directly above the chart cards. Back to Deutsch afterwards.

### Z0-P14/S1

**Result: pass**

Short: Case EM-UKA-0001: button 'Vollständige Fallansicht' next to the pseudonym heading (same row, 12 px right); tooltip 'Einzelfallansicht mit Verläufen und Vergleich mit einer Kohorte öffnen'

Steps: Datenqualität, clicked the first case 'EM-UKA-0001' in the list; hovered the button.
Observed: header row 'EM-UKA-0001' + button 'Vollständige Fallansicht' (12 px to the right, same row); role=tooltip 'Einzelfallansicht mit Verläufen und Vergleich mit einer Kohorte öffnen'.

### Z0-P14/S2

**Result: pass**

Short: Panel text 'In der vollständigen Fallansicht können Sie diesen Fall mit einer Kohorte vergleichen.'

Steps: as S1.
Observed: the case panel contains 'In der vollständigen Fallansicht können Sie diesen Fall mit einer Kohorte vergleichen.' (under the Therapieabbruch line).

### Z0-P14/S3

**Result: review**

Short: Opens /case/pat-uka-001 (EM-UKA-0001); 'Vergleichskohorte wählen' is the drawer opened by 'Kohorten vergleichen' — as round 2 (T1: pass)

Steps: clicked 'Vollständige Fallansicht'; then 'Kohorten vergleichen' in the case header.
Observed: Einzelfallansicht /case/pat-uka-001 'EM-UKA-0001' (the selected case). The page shows the button 'Kohorten vergleichen'; the selector 'Vergleichskohorte wählen' is the off-canvas drawer (aside aria-label 'Vergleichskohorte wählen', 'Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)': Alle Patienten, Alterskohorte, Testkohorte) that opens with that button.
Expected vs observed: 'it shows the selector "Vergleichskohorte wählen"' — reached with one click, not shown on arrival. Same observation as round 2; T1 decided pass ('selector reached via Kohorten vergleichen (Z0-P23/S11 drawer)').

### Z0-P15/S1

**Result: pass**

Short: EM-UKA-0001 (20 visus), no comparison: 2nd chart 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)'

Steps: /case/pat-uka-001 (20 visus measurements), no comparison cohort.
Observed: second chart heading 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)', complete.

### Z0-P15/S2

**Result: pass**

Short: 'Kohorten vergleichen' + 'Alle Patienten' → title unchanged

Steps: 'Kohorten vergleichen', ticked 'Alle Patienten (N=245)' (mouse), closed the drawer.
Observed: heading 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)'.

### Z0-P15/S3

**Result: pass**

Short: EN: 'Change in visual acuity and CRT from baseline (first measurement of each)'

Steps: sidebar 'English' (comparison still on); back to Deutsch afterwards.
Observed: heading 'Change in visual acuity and CRT from baseline (first measurement of each)'.

### Z0-P15/S4

**Result: review**

Short: Legend/axes before vs with comparison recorded; 'before the change' (pre-fix chart) not comparable here — as round 2 (T1: pass)

Steps: read legend and axis texts of the second chart without and with 'Alle Patienten'.
Observed: without comparison legend 'CRT %', 'Visus %', axis text '%', x ticks dates; with comparison legend 'CRT %', 'Kohorten-IQR CRT-Änderung (25.–75. Perz.)', 'Kohorten-IQR Visus-Änderung (25.–75. Perz.)', 'Kohorten-Median CRT-Änderung', 'Kohorten-Median Visus-Änderung', 'Visus %', axis '%', x title 'Monate seit Erstvisite'.
Expected vs observed: 'the same as before the change' refers to the chart before the Z0-P15 title fix, which this run cannot show (image 1.21.2 only). Identical to the round-2 observation; T1 decided pass.

### Z0-P16/S1

**Result: pass**

Short: SECTION role=region 'Filterkriterien' holds Zeitraum chips, search 'Pseudonym suchen...', filter toggle → Prüfstatus, Zentrum, Therapiestatus, CRT-Wert; only 'Kohorte' outside

Steps: Datenqualität; inspected the region labelled 'Filterkriterien'; opened its filter toggle (funnel button, inside the region).
Observed: the region contains 'Zeitraum:' (Letzte 3 Monate … Benutzerdefiniert), the search field 'Pseudonym suchen...', and after the toggle the selects 'Prüfstatus', 'Therapiestatus', 'CRT-Wert' plus 'Zentrum' chips and 'Ausgeschlossene anzeigen'. The only list-filter control outside the region is 'Kohorte' (covered by S2).

### Z0-P16/S2

**Result: pass**

Short: Exactly 1 control 'Kohorte' (select), directly left of the 'Filterkriterien' region

Steps: as S1.
Observed: one control labelled 'Kohorte' (label + select 'Alle Fälle'), placed in the same row immediately left of the region (region starts at x 495 px, label 264–317 px, select in between).

### Z0-P16/S3

**Result: pass**

Short: Kohorte Testkohorte + Therapiestatus Therapieunterbrecher → 24 cases, all badge 'UB'

Steps: 'Kohorte' → 'Testkohorte', 'Therapiestatus' → 'Therapieunterbrecher' (select inputs).
Observed: 'Grundgesamtheit: 147'; list '24 gefiltert / 147 Fälle'; all 24 entries carry badge 'UB'.

### Z0-P17/S1

**Result: pass**

Short: 'Aktive Kohorte: Testkohorte' on Aggregiert and after 'Verläufe'

Steps: Testkohorte analysis; read the header; opened tab 'Verläufe' (in-page click).
Observed: 'Aktive Kohorte: Testkohorte' before and after.

### Z0-P17/S2

**Result: pass**

Short: Min 70 → 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70'

Steps: executed together with Z0-P04/S1 (Kohortenbildung, Alter Min '70', 'Kohorte analysieren').
Observed: header 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70'.

### Z0-P17/S3

**Result: pass**

Short: Compare with Vergleichskohorte → 'Aktive Kohorte: Testkohorte · verglichen mit: Vergleichskohorte'

Steps: Testkohorte; 'Kohorten vergleichen': unticked 'Alle Patienten', ticked 'Vergleichskohorte' (in-page clicks).
Observed: header 'Aktive Kohorte: Testkohorte · verglichen mit: Vergleichskohorte'.

### Z0-P17/S4

**Result: pass**

Short: Sidebar 'Analyse' without cohort → 'Aktive Kohorte: Alle Patienten'

Steps: executed together with Z0-P04/S5 (sidebar 'Analyse' with no cohort chosen).
Observed: 'Aktive Kohorte: Alle Patienten'.

### Z0-P18/S1

**Result: pass**

Short: Startseite, Kohortenbildung, Analyse, Datenqualität: search field 'Fall öffnen (Pseudonym)' in the NAV on each

Steps: opened the four pages via the sidebar links (in-page clicks) and checked the navigation.
Observed: on /, /cohort, /analysis and /quality a visible input 'Fall öffnen (Pseudonym)' inside the NAV element.

### Z0-P18/S2

**Result: pass**

Short: On Analyse typed 'EM-UKG-0' → suggestions EM-UKG-0001 …; chose EM-UKG-0004 → /case/pat-ukg-0004

Steps: sidebar 'Analyse'; clicked the field, typed 'EM-UKG-0' (8 characters, real keys); clicked the suggestion 'EM-UKG-0004'.
Observed: suggestions 'EM-UKG-0001', '…0002', …; Einzelfallansicht /case/pat-ukg-0004, 'EM-UKG-0004'.

### Z0-P18/S3

**Result: pass**

Short: forscher1 (UKA) types 'EM-UKC-0' → suggestion list 'Kein Fall gefunden'

Steps: logged in as forscher1 (site UKA only); clicked 'Fall öffnen (Pseudonym)' and typed 'EM-UKC-0' (8 characters of a Chemnitz pseudonym, real keys). (Background 'klinikleitung' replaced by a site-restricted user — klinikleitung has all sites, so 'another site' does not exist for that role; as round 2.)
Observed: the only suggestion is 'Kein Fall gefunden'.

### Z0-P19/S1

**Result: pass**

Short: Rohdaten: 2282 rows, every 'Pseudonym' cell is an <a> (e.g. 'EM-UKA-0001' → /case/pat-uka-001)

Steps: Testkohorte Verläufe, 'Rohdaten anzeigen'.
Observed: '2282 Messzeilen · identisch zum CSV-Export'; all 2282 cells of column 'Pseudonym' contain a link (0 without); first row link 'EM-UKA-0001', href /case/pat-uka-001.

### Z0-P19/S2

**Result: pass**

Short: Click 'EM-UKA-0001' in row 1 → /case/pat-uka-001, header 'EM-UKA-0001'

Steps: clicked the pseudonym of the first row (mouse).
Observed: /case/pat-uka-001, h1 'EM-UKA-0001' (= column value).
Side observation: the case view opened scrolled down by 718 px (header off-screen) — the known 'opens scrolled down after drill-down' behaviour (registry run, UIR-TRAJ-028 side note); the screenshot was taken after scrolling to the top.

### Z0-P19/S3

**Result: pass**

Short: 'CSV exportieren' → outcomes-cohort-2026-12-10.csv, header 'Pseudonym',…; 2282 rows; values plain '"EM-UKA-0001"', 0 with http/href

Steps: clicked 'CSV exportieren' (mouse); read the Blob.
Observed: file name 'outcomes-cohort-2026-12-10.csv'; header '"Pseudonym","Auge","Datum","Tage seit Baseline","Behandlungsindex","Visus (logMAR)","Snellen Zähler","Snellen Nenner"' — column 'Pseudonym' first as in the table; 2282 data rows; pseudonym values plain text (e.g. '"EM-UKA-0001"'), 0 values containing 'http', '<a', 'href' or '/case/'.

### Z0-P20/S1

**Result: pass**

Short: Hover per-patient point → 'Tage seit Baseline: 764 / Patient: EM-UKM-0040 / Visus (logMAR): 0,96 / Klicken öffnet die Einzelfallansicht'

Steps: Testkohorte Verläufe ('Individuelle Kurven' ticked, Y Absolut); hovered (mouse) an isolated vertex of a grey per-patient curve in the OD panel.
Observed: tooltip 'Tage seit Baseline: 764' / 'Patient: EM-UKM-0040' / 'Visus (logMAR): 0,96' / last line 'Klicken öffnet die Einzelfallansicht'.
(Curves running above y = 1 are clipped at the plot edge — clip-path rect = grid rect, checked in Z0-P23/S15.)

### Z0-P20/S2

**Result: pass**

Short: Cursor over the per-patient point/curve: 'pointer'

Steps: as S1; read the computed cursor of the element under the mouse position.
Observed: element PATH (the curve), cursor 'pointer'.

### Z0-P20/S3

**Result: pass**

Short: EN: tooltip 'Days since baseline: 764 / Patient: EM-UKM-0040 / Visual acuity (logMAR): 0.96 / Click to open the case view'

Steps: sidebar 'English'; hovered the same vertex as in S1 (mouse); back to Deutsch.
Observed: tooltip lines 'Days since baseline: 764', 'Patient: EM-UKM-0040', 'Visual acuity (logMAR): 0.96', last line 'Click to open the case view'.

### Z0-P21/S1

**Result: pass**

Short: Click the EM-UKM-0040 curve halfway between two points (day ~782) → /case/pat-ukm-0040 'EM-UKM-0040' (= tooltip name)

Steps: computed the midpoint of a 30 px segment of the EM-UKM-0040 curve (vertices 764 d and 800 d); hovered it (tooltip 'Patient: EM-UKM-0040'), clicked it (mouse).
Observed: Einzelfallansicht /case/pat-ukm-0040, header 'EM-UKM-0040' = the pseudonym named after 'Patient'.

### Z0-P21/S2

**Result: pass**

Short: Hover between two points → that curve stroke-width 3.75 vs 1.5 for all other per-patient curves (+2.25 px); tooltip 'Patient: EM-UKM-0040'

Steps: moved the mouse away, then onto the segment midpoint.
Observed: exactly one grey curve with stroke-width 3.75, all others 1.5; tooltip 'Tage seit Baseline: 800 | Patient: EM-UKM-0040 | Visus (logMAR): 0,85 | Klicken öffnet die Einzelfallansicht'.

### Z0-P21/S3

**Result: pass**

Short: Click a measurement point (day 664, EM-UKM-0040) → /case/pat-ukm-0040

Steps: back to Verläufe; hovered a vertex (tooltip 'Tage seit Baseline: 664 | Patient: EM-UKM-0040 | Visus (logMAR): 0,96'), clicked it.
Observed: /case/pat-ukm-0040 'EM-UKM-0040'.
Side observation (unverified, for the tester): in Verläufe the OD curve of EM-UKM-0040 shows Visus (logMAR) 0,85–0,96 around day 664–800, while the case-view chart 'Visusverlauf und Netzhautdicke (CRT)' shows 'Visus (logMAR): 0,28' at 26,3 Monate; the header badge reads 'Rechtes Auge (OD)' and the banner '11× Visus < 0.1'. Whether the two charts show different eyes was not checked.

### Z0-P22/S1

**Result: pass**

Short: Sidebar 'Analyse' → selector 'Kohorte wählen' lists Alle Patienten, Alterskohorte, Testkohorte, Vergleichskohorte

Steps: sidebar 'Analyse'.
Observed: header select labelled 'Kohorte wählen' (value 'Alle Patienten') with options 'Alle Patienten', 'Alterskohorte', 'Testkohorte', 'Vergleichskohorte'.

### Z0-P22/S2

**Result: pass**

Short: Choose Testkohorte, tab Verläufe → heading 'Testkohorte', 147 Patient:innen = header 147

Steps: 'Kohorte wählen' → 'Testkohorte' (select input); tab 'Verläufe' (in-page click).
Observed: header 'Aktive Kohorte: Testkohorte', '147 Fälle in der aktuellen Kohorte · 147 Patient:innen'; Verläufe heading 'Testkohorte', '147 Patient:innen · 147 Fälle'.

### Z0-P22/S3

**Result: pass**

Short: In Verläufe choose Vergleichskohorte → Aggregiert: 'Aktive Kohorte: Vergleichskohorte', 33 Fälle = size in Kohortenbildung (33)

Steps: state of S2 (Verläufe); 'Kohorte wählen' → 'Vergleichskohorte'; tab 'Aggregiert'.
Observed: 'Aktive Kohorte: Vergleichskohorte', '33 Fälle in der aktuellen Kohorte · 33 Patient:innen' = 'Kohorte: 33 Fälle' when it was saved in Kohortenbildung (Alter Max 60) and 'Vergleichskohorte (N=33)' in the compare drawer.

### Z0-P22/S4

**Result: pass**

Short: Testkohorte vs Alle Patienten → choose Vergleichskohorte: legend 'Vergleichskohorte (N=33)', 'Alle Patienten (N=245)', no Testkohorte

Steps: Testkohorte Verläufe (fresh load); 'Kohorten vergleichen' ('2 Kohorten verglichen · Testkohorte, Alle Patienten'); closed the drawer; 'Kohorte wählen' → 'Vergleichskohorte'.
Observed: 'Aktive Kohorte: Vergleichskohorte · verglichen mit: Alle Patienten', '2 Kohorten verglichen · Vergleichskohorte, Alle Patienten'; OD legend 'Vergleichskohorte (N=33 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'; 'Testkohorte' not in the legend.

### Z0-P23/S1

**Result: pass**

Short: Aggregiert: 'Kohorten vergleichen' at the same position as on Verläufe (x 1619, y 352 px); drawer with 'Testkohorte … · Basis-Kohorte (fest)'

Steps: Testkohorte analysis, tab Aggregiert; measured the button rect on Aggregiert, Verläufe, Aggregiert; clicked it (mouse).
Observed: button 'Kohorten vergleichen' at left 1619, top 352, width 193 CSS px on both tabs; drawer 'Kohorten vergleichen' with 'Testkohorte (N=147 Patient:innen) · Basis-Kohorte (fest)' checked/disabled ('Alle Patienten' pre-ticked).

### Z0-P23/S2

**Result: pass**

Short: Testkohorte vs Vergleichskohorte on Aggregiert: legend 'Testkohorte (N=147 …)', 'Vergleichskohorte (N=33 …)'; 'Diagnoseverteilung nach Kohorte' 2 pies; 'Alter vs. Visus nach Kohorte' 2 series

Steps: in the drawer unticked 'Alle Patienten', ticked 'Vergleichskohorte' (mouse); closed the drawer.
Observed: '2 Kohorten verglichen'; legend 'Testkohorte (N=147 Patient:innen)', 'Vergleichskohorte (N=33 Patient:innen)'; 'Diagnoseverteilung nach Kohorte' with 2 pie charts headed 'Testkohorte' / 'Vergleichskohorte'; 'Alter vs. Visus nach Kohorte' with 2 scatter series, legend 'Testkohorte', 'Vergleichskohorte'.

### Z0-P23/S3

**Result: pass**

Short: 'Einzelne Kohorte anzeigen' → no Vergleichskohorte legend; single-cohort charts ('Diagnoseverteilung', 'Alter vs. Visus (letzter Messwert)')

Steps: comparison shown on Aggregiert; 'Kohorten vergleichen' → 'Einzelne Kohorte anzeigen' (mouse).
Observed: header 'Aktive Kohorte: Testkohorte', no '… Kohorten verglichen', no cohort legend; chart titles back to single-cohort versions; centre bars one colour.

### Z0-P23/S4

**Result: pass**

Short: Compare on Aggregiert → Verläufe shows '2 Kohorten verglichen · Testkohorte, Vergleichskohorte' → back on Aggregiert legend still 'Vergleichskohorte (N=33 …)'

Steps: comparison from S2; tab 'Verläufe', then 'Aggregiert' (in-page clicks).
Observed: Verläufe '2 Kohorten verglichen · Testkohorte, Vergleichskohorte'; Aggregiert legend still 'Vergleichskohorte (N=33 Patient:innen)'.

### Z0-P23/S5

**Result: pass**

Short: Legend colours: Testkohorte #047857, Vergleichskohorte #b45309 on both Aggregiert and Verläufe

Steps: comparison from S2; read the legend swatch colours on Aggregiert and on Verläufe.
Observed: Testkohorte #047857 and Vergleichskohorte #b45309 on both tabs.

### Z0-P23/S6

**Result: pass**

Short: Verläufe (Absolut): 'Visus (logMAR)' / 'Netzhautdicke (µm)'; case view EM-UKA-0001: left 'Visus (logMAR)', right 'Netzhautdicke (µm)'

Steps: Testkohorte Verläufe, metric Visus with Y-Metrik 'Absolut', then CRT 'Absolut' (drawer radios, in-page clicks); /case/pat-uka-001 (a Testkohorte case, age 70).
Observed: Verläufe y titles 'Visus (logMAR)' and 'Netzhautdicke (µm)'; case chart 'Visusverlauf und Netzhautdicke (CRT)' axis titles 'Visus (logMAR)' (left) and 'Netzhautdicke (µm)' (right).

### Z0-P23/S7

**Result: pass**

Short: Median named 'Kohorten-Median CRT' on Verläufe CRT and in the case view with Testkohorte ticked

Steps: Verläufe metric CRT, legend; case EM-UKA-0001, 'Kohorten vergleichen' → ticked 'Testkohorte' (mouse; chip 'Vergleichskohorte: Testkohorte (N=147)').
Observed: Verläufe legend 'Kohorten-Median CRT'; case-view legend 'CRT (µm)', 'Kohorten-IQR CRT (25.–75. Perz.)', 'Kohorten-IQR Visus (25.–75. Perz.)', 'Kohorten-Median CRT', 'Kohorten-Median Visus', 'Visus (logMAR, bestkorrigiert)'.

### Z0-P23/S8

**Result: pass**

Short: Tooltips: Aggregiert 'Alter: 75 J.' + 'Visus: 0,40'; Verläufe 'Tage seit Baseline: 410' + 'IQR: …', 'Kohorten-Median Visus: -0,08'; case '16,5 Monate seit Erstvisite' + 'Label: Wert' rows

Steps: hovered (mouse) a point in 'Alter vs. Visus (letzter Messwert)' on Aggregiert, the Visus median on Verläufe (Δ), and a visus point in the case view (EM-UKA-0001, Testkohorte reference).
Observed: Aggregiert heading 'Alter: 75 J.', row 'Visus: 0,40'; Verläufe heading 'Tage seit Baseline: 410', rows 'IQR: -0,16 – -0,03', 'Kohorten-Median Visus: -0,08'; case heading '16,5 Monate seit Erstvisite', rows 'Kohorten-Median Visus: 0,42', 'Kohorten-Median CRT: 335 µm', 'Visus (logMAR): 0,35', 'CRT (µm): 255 µm'. Each tooltip has one heading line with the x value and rows '<Bezeichnung>: <Wert>'.

### Z0-P23/S9

**Result: pass**

Short: Aggregiert, Verläufe, case view: button 'Kohorten vergleichen'; first option 'Alle Patienten (N=245 Patient:innen)'; '<Name> (N=<n> Patient:innen)'; same order

Steps: opened the comparison selection on Aggregiert (Z0-P23/S1), Verläufe (Z0-P05/S1) and in the case view of EM-UKA-0001 (Testkohorte case).
Observed: all three opened by a button 'Kohorten vergleichen'. Aggregiert/Verläufe: 'Alle Patienten (N=245 Patient:innen)', 'Alterskohorte (N=245 Patient:innen)', 'Testkohorte (N=147 Patient:innen) · Basis-Kohorte (fest)', 'Vergleichskohorte (N=33 Patient:innen)'; case view: 'Alle Patienten (N=245 Patient:innen)', 'Alterskohorte (N=245 Patient:innen)', 'Testkohorte (N=147 Patient:innen)' (Vergleichskohorte does not contain this case). Same alphabetical order after 'Alle Patienten'.

### Z0-P23/S10

**Result: pass**

Short: EM-UKA-0001: no 'Kohorten-Referenz anzeigen', no 'Kohorte…' legend; drawer 0 ticked, max 1, lists Alle Patienten + cohorts with the case; Testkohorte → 'Kohorten-Median Visus'; EM-UKA-0007 still ticked; untick → no 'Kohorte…' legend

Steps: cleared the persisted selection (unticked Testkohorte, in-page) and reloaded /case/pat-uka-001; clicked 'Kohorten vergleichen' (mouse); ticked 'Alterskohorte', then 'Testkohorte' (mouse); opened /case/pat-uka-007 (EM-UKA-0007, age 72, in Testkohorte); unticked 'Testkohorte'.
Observed: header without checkbox 'Kohorten-Referenz anzeigen'; no legend entry starting with 'Kohorte'; drawer 'Vergleichskohorte wählen' — 'Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)', 0 ticked, options Alle Patienten, Alterskohorte, Testkohorte (not Vergleichskohorte, max age 60); ticking Testkohorte replaced Alterskohorte (only one ticked); legend then 'Kohorten-Median Visus' etc., chip 'Vergleichskohorte: Testkohorte (N=147)'. On EM-UKA-0007 Testkohorte still ticked, reference legends shown; after unticking no legend entry starts with 'Kohorte'.
Note: the panel heading in the case view is 'Vergleichskohorte wählen' (Verläufe: 'Kohorten vergleichen') — accepted by T1 in round 2 (Z0-R1-F1 'different heading accepted').

### Z0-P23/S11

**Result: review**

Short: Panels alike (checkbox accent-blue-600, swatch dots, '<Name> (N=<n> Patient:innen)', same order); hints 'Bis zu 4 Kohorten auswählen' / 'Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)'; dark: all 3 panels dark, labels light — as round 2 (T1: pass)

Steps: opened the comparison panel on Aggregiert, Verläufe and in the case view (EM-UKA-0007), in Hell and in Dunkel (sidebar 'Design').
Observed: same right-hand drawer (width 384 px), checkboxes class accent-blue-600, colour dot per option, option text '<Name> (N=<n> Patient:innen)', same order; hint 'Bis zu 4 Kohorten auswählen' on Aggregiert and Verläufe, 'Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)' in the case view. Dunkel: panel background oklch(0.278 0.033 256.8) in all three views, option labels oklch(0.928 …) — readable (screenshots). Differences: the heading is 'Kohorten vergleichen' vs 'Vergleichskohorte wählen' in the case view, and only Aggregiert/Verläufe show 'Einzelne Kohorte anzeigen' and the fixed 'Basis-Kohorte' row.
Review reason: 'look the same' is a visual judgement; T1 accepted the different heading in round 2 (Z0-R1-F1/Z0-P23/S11 pass).
Correction to the registry run: the 'Kohorten vergleichen' drawer is dark in dark mode (also after a live theme switch and with ?compare=open); registry-run.md UIR-TRAJ-030/-035 and finding Z0-R3-D17 wrongly said it is white — only the 'Einstellungen' drawer is white.

### Z0-P23/S12

**Result: pass**

Short: Alle Patienten (245), Visus, Individuelle Kurven on: IQR off → 190 ms, on → 214 ms

Steps: sidebar-equivalent /analysis?tab=trajectories (no cohort → 'Aktive Kohorte: Alle Patienten'), metric Visus, 'Individuelle Kurven' ticked; unticked and re-ticked 'Streuband (IQR)' (in-page click), timing until the band paths disappeared/reappeared (requestAnimationFrame polling).
Observed: 3 bands → 0 after 190 ms; → 3 after 214 ms (≤ 2 s each).

### Z0-P23/S13

**Result: review**

Short: Dunkel: all chart cards radius 12 px, same border/background, titles 16 px/600, grid #374151, ticks #9ca3af 11 px; Visus #10b981, CRT #8b5cf6 in all views; median same colour in OD/OS/OD+OS — as round 2 (T1: pass)

Steps: in Dunkel read card frame, title style, grid and tick styles and series colours on Aggregiert, Verläufe (Visus, CRT) and in the case view (tooltip box style compared in Z0-P08/S5).
Observed: every card border-radius 12 px, border oklch(0.373 …), background oklch(0.278 …); h3 16 px / 600; grid #374151; tick #9ca3af 11 px; Visus #10b981 (Aggregiert mean line, Verläufe median, case view), CRT #8b5cf6 (Aggregiert bars, Verläufe median, case view); Verläufe median identical in OD, OS, OD+OS; tooltip box classes identical (Z0-P08/S5). Dunkel median clearly visible (screenshots; the case-view cohort median uses a lighter shade).
Review reason: 'look the same' is a visual judgement; T1 passed it in round 2 ('lighter shade of the cohort median in the case view accepted').

### Z0-P23/S14

**Result: pass**

Short: CRT Δ: x 0 200 … 800, y -50 0 50; Visus Δ: x 0 250 … 1000 / 0 200 … 800, y -1 -0,5 0 0,5 1; max 1 decimal

Steps: Verläufe metric CRT with Y 'Δ (µm zur Baseline)', then metric Visus; read all tick labels of the three panels.
Observed: x ticks of 'Tage seit Baseline' whole numbers on both tabs; y ticks CRT '-50 0 50', Visus '-1 -0,5 0 0,5 1' — all multiples of 1/2/2,5/5×10^n; at most 1 decimal place.

### Z0-P23/S15

**Result: pass**

Short: CRT, Individuelle Kurven on: every curve/point/band either inside the plot or clipped by a clip-path equal to the plot rect (Absolut, Δ, Δ %)

Steps: Verläufe metric CRT, 'Individuelle Kurven' ticked; for Y Absolut, Δ and Δ %, compared the bounding box of every path/circle in the 3 panels with the plot grid, and checked the clip-path of elements extending beyond it.
Observed: Absolut 0 elements beyond the grid; Δ 7/12/19 and Δ % 7/14/19 elements extend beyond the grid but all of them are clipped by a clip rect identical to the grid (x 68, y 8, 374 × 260) — nothing is drawn outside the plot area.

### Z0-P23/S16

**Result: pass**

Short: DE tooltips/ticks with decimal comma ('0,40', '-0,08', '16,5', '0,25'); EN with point ('0.40', '0.42', '16.5 Months', '0.25')

Steps: the three tooltips of S8 in Deutsch; then sidebar 'English': case view (same point) and Aggregiert age-vs-visus; back to Deutsch.
Observed: DE tooltips and tick labels use decimal commas ('Visus: 0,40', 'IQR: -0,16 – -0,03', '16,5 Monate seit Erstvisite', ticks '0,25', '0,5', '26,5'). EN: 'Visual Acuity: 0.40', '16.5 Months since first visit', 'Cohort median visual acuity: 0.42', ticks '0.25', '26.5'; Verläufe EN per-patient tooltip '0.96' (Z0-P20/S3).
Side observation (not tooltip/tick, as round 2 Z0-R1-F10): German reference-line labels keep the decimal point ('Median: 0.34' in Alter vs. Visus, 'Visus Ø 0.54' in the case view).

### Z0-P23/S17

**Result: pass**

Short: Alter ≥ 70 filter cohort, Aggregiert → drawer lists 'Gefilterte Kohorte · Alter ≥ 70 (N=147 Patient:innen) · Basis-Kohorte (fest)'

Steps: filtered cohort (Alter Min 70) analysis via its URL, tab Aggregiert ('Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70'); clicked 'Kohorten vergleichen' (mouse).
Observed: drawer entry 'Gefilterte Kohorte · Alter ≥ 70 (N=147 Patient:innen) · Basis-Kohorte (fest)' (checked, fixed) = the name after 'Aktive Kohorte: '.

### Z0-P23/S18

**Result: pass**

Short: Drawer and 'Kohorte wählen': Alle Patienten, Gefilterte Kohorte · Alter ≥ 70, Alterskohorte, Testkohorte, Vergleichskohorte; EN 'All patients', 'Filtered cohort · Age ≥ 70' …; Testkohorte → filter entry: header and legend as expected

Steps: as S17; read the drawer and the select; sidebar 'English', read both again, back to Deutsch; closed the drawer with 'Alle Patienten' ticked; 'Kohorte wählen' → 'Testkohorte', then → 'Gefilterte Kohorte · Alter ≥ 70' (select input).
Observed: drawer order 'Alle Patienten', 'Gefilterte Kohorte · Alter ≥ 70', 'Alterskohorte', 'Testkohorte', 'Vergleichskohorte'; select the same order; EN 'All patients', 'Filtered cohort · Age ≥ 70', … in both lists. After the select round trip: 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70 · verglichen mit: Alle Patienten', '2 Kohorten verglichen', legend 'Gefilterte Kohorte · Alter ≥ 70 (N=147 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'.
Side observations: after the round trip the bars of 'Alle Patienten' are drawn left of the filtered cohort (before: right); the pie labels of 'Diagnoseverteilung nach Kohorte' overlap and are clipped at the card edge ('…em (DMÖ): 87').

### Z0-P23/S19

**Result: pass**

Short: 'Tag' and 'Behandlung #' below the time-range slider in all 3 cards (title 1073–1087 px, slider bottom 1070, legend top 1102); no overlap; also with Testkohorte vs Alle Patienten

Steps: Verläufe Visus (Alle Patienten), measured the x-axis title, the slider (recharts-brush), tick labels and legend per card; again with X 'Anzahl Behandlungen'; again with Testkohorte compared with Alle Patienten (both x settings).
Observed: all 12 card states ok — title 'Tag'/'Behandlung #' top 1073 px ≥ slider bottom 1070 px, no overlap with slider, ticks or legend (legend top 1102), fully inside the card.

### Z0-P24/S1

**Result: pass**

Short: Hover first 'Bestätigen' → 'Markiert diesen Messwert als geprüft und korrekt. Die Markierung gilt nur für Ihr Benutzerkonto. Die Daten im Quellsystem werden nicht verändert.'

Steps: Datenqualität, first case EM-UKA-0001; hovered the first 'Bestätigen' (Visual acuity 2023-12-10).
Observed: visible tooltip with exactly that text (all three required parts).

### Z0-P24/S2

**Result: pass**

Short: Hover 'Von Analysen ausschließen' → '… nicht mehr berücksichtigt. Der Ausschluss gilt nur für Ihr Benutzerkonto und ist jederzeit rückgängig zu machen …'

Steps: hovered 'Von Analysen ausschließen'.
Observed: tooltip 'Dieser Fall wird in Ihren Kohortenanalysen nicht mehr berücksichtigt. Der Ausschluss gilt nur für Ihr Benutzerkonto und ist jederzeit rückgängig zu machen über „In Analysen einschließen“.'

### Z0-P24/S3

**Result: pass**

Short: Tab onto the button → tooltip shown; aria-describedby → same text ('gilt nur für Ihr Benutzerkonto')

Steps: focused the preceding control 'Vollständige Fallansicht' (script focus), pressed Tab (real key).
Observed: focus on 'Von Analysen ausschließen' (focus ring), tooltip visible, aria-describedby '_r_4_' resolving to the same text containing 'gilt nur für Ihr Benutzerkonto'.

### Z0-P24/S4

**Result: pass**

Short: EN: hover 'Exclude from analyses' → '… The exclusion applies to your user account only …'

Steps: sidebar 'English'; hovered 'Exclude from analyses'; back to Deutsch.
Observed: tooltip 'This case will no longer be included in your cohort analyses. The exclusion applies to your user account only and can be undone at any time via “Include in analyses”.'

### Z0-P25/S1

**Result: pass**

Short: AB oklch(0.929 0.013 255.5) slate, UB oklch(0.901 0.058 230.9) sky — differ from each other, from 'auffällig' amber oklch(0.987 0.022 95.3) and from the red 'Kritisch' family

Steps: Datenqualität case list (EM-UKA-0001 'UB', EM-UKA-0002 'AB'); read the badge colours and the 'auffällig' pill colour.
Observed: AB background oklch(0.929 0.013 255.5) / text oklch(0.279 …); UB background oklch(0.901 0.058 230.9) / text oklch(0.391 0.09 240.9); 'auffällig' oklch(0.987 0.022 95.3) / text oklch(0.666 0.179 58.3). No 'Kritisch' element exists on /quality; critical items use the red family elsewhere (e.g. 'Kritische Überschreitungen' in the case view). Hues 255 / 231 / 95 differ.

### Z0-P25/S2

**Result: pass**

Short: Badge 'AB' title 'Therapieabbrecher – 1034 Tage ohne Behandlung'; 'UB' title 'Therapieunterbrecher – 289 Tage ohne Behandlung'

Steps: read the title attributes of the badges.
Observed: 'AB' → 'Therapieabbrecher – 1034 Tage ohne Behandlung'; 'UB' → 'Therapieunterbrecher – 289 Tage ohne Behandlung'.

### Z0-P25/S3

**Result: pass**

Short: EM-UKA-0001 (UB, 5 auffällig values): 'Therapieunterbrecher (289d)' sky-blue badge vs amber 'auffällig' pills — clearly different

Steps: selected EM-UKA-0001 (badge UB, 'Nur auffällige 5').
Observed: case panel 'Therapieabbruch/-unterbrechung: Therapieunterbrecher (289d)' in the sky-blue UB colour; value rows 'auffällig' / 'auffällig: CRT > 400 µm' in amber (oklch(0.987 0.022 95.3) background, orange text).
Side observation: the annotation 'auffällig: Sprung > 0.3' uses a decimal point in the German UI.

### Z0-P26/S1

**Result: pass**

Short: Testkohorte, Aggregiert, 'Kohorten vergleichen' → first option 'Alle Patienten (N=245 Patient:innen)', ticked

Steps: Testkohorte analysis (fresh load), tab Aggregiert; clicked 'Kohorten vergleichen' (mouse).
Observed: first option 'Alle Patienten (N=245 Patient:innen)' checked; then Alterskohorte, 'Testkohorte … · Basis-Kohorte (fest)' (checked), Vergleichskohorte.

### Z0-P26/S2

**Result: pass**

Short: Close drawer → legend 'Testkohorte (N=147 …)', 'Alle Patienten (N=245 …)'; 'Diagnoseverteilung nach Kohorte' 2 pies

Steps: closed the drawer (×).
Observed: '2 Kohorten verglichen'; legend 'Testkohorte (N=147 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'; 'Diagnoseverteilung nach Kohorte' with 2 charts (Testkohorte, Alle Patienten).

### Z0-P26/S3

**Result: pass**

Short: 'Alle Patienten (N=245)' in the comparison = 'Alle Patienten (N=245 Patient:innen)' in the case-view selector 'Vergleichskohorte wählen'

Steps: comparison of S2; compared with the case-view drawer 'Vergleichskohorte wählen' (Z0-P23/S10, EM-UKA-0001).
Observed: 245 in both (all six sites accessible to klinikleitung).

### Z0-P26/S4

**Result: pass**

Short: 'Alter vs. Visus nach Kohorte': Testkohorte series (147, #047857) drawn after/on top of Alle Patienten (245, #b45309); green points visible = legend colour

Steps: comparison of S2; inspected the scatter series order and colours; scrolled to the chart (mouse wheel).
Observed: series order in the SVG Alle Patienten (245 points, fill #b45309, 15 px) then Testkohorte (147 points, fill #047857, 12 px) → Testkohorte on top; green points visible in the legend colour of Testkohorte (screenshot). (Round 2 failed this item — T1: 'must be visible when a point belongs to several cohorts' — now covered by the rings of S6.)

### Z0-P26/S5

**Result: pass**

Short: Testkohorte vs Vergleichskohorte → tick Alle Patienten → untick Vergleichskohorte: Testkohorte series on top of Alle Patienten

Steps: drawer: unticked Alle Patienten, ticked Vergleichskohorte ('verglichen mit: Vergleichskohorte'); ticked Alle Patienten; unticked Vergleichskohorte (in-page clicks); closed the drawer.
Observed: 'Aktive Kohorte: Testkohorte · verglichen mit: Alle Patienten'; 'Alter vs. Visus nach Kohorte' series order Alle Patienten (#b45309) then Testkohorte (#047857, on top).

### Z0-P26/S6

**Result: pass**

Short: All 147 Testkohorte points lie inside a larger (15 vs 12 px) Alle Patienten point at the same position; visible ring #b45309 = Alle Patienten legend

Steps: comparison Testkohorte vs Alle Patienten; matched every Testkohorte symbol with an Alle Patienten symbol at the same centre (±0.6 px).
Observed: 147 of 147 Testkohorte points (12 px) sit inside a 15 px Alle Patienten point; the visible ring is #b45309, the 'Alle Patienten' legend colour (screenshot).

### Z0-R2-F5

**Result: pass**

Short: Problem no longer occurs: Testkohorte points (#047857) on top, each inside a larger Alle Patienten point (#b45309 ring) — both cohorts visible where a point belongs to both

Steps: klinikleitung; Testkohorte analysis, tab Aggregiert; compared Testkohorte with Alle Patienten; chart 'Alter vs. Visus nach Kohorte'.
Observed: series order Alle Patienten (245, #b45309, 15 px) then Testkohorte (147, #047857, 12 px); every Testkohorte point lies inside a larger Alle Patienten point, so a point that belongs to both cohorts shows the green centre and the orange ring (screenshot). The round-2 problem (shared points only visible as Testkohorte) no longer occurs. Disposition is for the tester.

### AT-ANL-002-01

**Result: pass**

Short: Testkohorte Verläufe (Visus, Absolut): axes 'Tag' / 'Visus (logMAR)'; day-0 median OD 0,57 / OS 0,59 = reference 0.569 / 0.585 from the bundles

Steps: klinikleitung; Testkohorte analysis → Verläufe, metric Visus, Y 'Absolut', X 'Tage seit Baseline'; hovered the median at day 0 in OD and OS; reference: for the 147 patients aged ≥ 70 (age at 2026-12-10 from birthDate) the first visual-acuity observation per eye, logMAR = −log10(decimal), median per eye.
Observed: axis titles 'Tag' and 'Visus (logMAR)'; tooltip OD 'Tage seit Baseline: 0 / IQR: 0,43 – 0,76 / Kohorten-Median Visus: 0,57', OS '… 0 / IQR: 0,43 – 0,77 / … 0,59'. Reference OD 0.569 (n = 94 eyes, = '94 · 1152' in the card), OS 0.585 (n = 93).

### AT-ANL-002-02

**Result: pass**

Short: Verläufe Testkohorte vs Vergleichskohorte: per panel 2 medians + 2 IQR bands (#047857 / #b45309); legend 'Testkohorte (N=147 …)', 'Vergleichskohorte (N=33 …)'

Steps: Testkohorte compared with the saved sub-cohort Vergleichskohorte (Alter ≤ 60) in Verläufe, metric Visus.
Observed: '2 Kohorten verglichen · Testkohorte, Vergleichskohorte'; each of OD, OS, OD+OS shows one median line and one IQR band per cohort in distinct colours #047857 and #b45309; legend 'Testkohorte (N=147 Patient:innen)', 'Vergleichskohorte (N=33 Patient:innen)'.

### AT-DAT-001-01

**Result: pass**

Short: forscher1 login → '/' landing 'Willkommen, Anna Müller.' with data overview; via nav to /cohort and back with 'Startseite' → same landing page

Steps: logged in as forscher1 (after AT-USM-006-01); sidebar 'Kohortenbildung', then 'Startseite'.
Observed: after login '/' with 'Willkommen, Anna Müller.', 'Klinischer Demonstrator — Datenübersicht', cards 1 Zentrum / 35 Fälle / 2.117 Messwerte / 69 OCT, site list (UKA); '/cohort' → 'Startseite' → '/' same page.

### AT-DAT-002-01

**Result: pass**

Short: Landing lists UKA Aachen (NRW), UKC Chemnitz (SN), UKG Greifswald (MV), UKL Leipzig (SN), UKM Münster (NRW), UKT Tübingen (Baden-Württemberg) = the 6 Organization resources

Steps: klinikleitung (all sites); Startseite 'Angeschlossene Zentren und Standorte'; reference: Organization resources of the 6 bundles (name, address city/state).
Observed: 6 entries 'Universitätsklinikum Aachen / Aachen, NRW', 'Universitätsklinikum Chemnitz / Chemnitz, SN', 'Universitätsklinikum Greifswald / Greifswald, MV', 'Universitätsklinikum Leipzig / Leipzig, SN', 'Universitätsklinikum Münster / Münster, NRW', 'Universitätsklinikum Tübingen / Tübingen, Baden-Württemberg' — identical to the reference, no missing/extra entry; card '6 Angeschlossene Zentren / 6 online'. (Role note: run as klinikleitung, who sees all sites; forscher1 sees only UKA — round 2.)

### AT-DAT-003-01

**Result: pass**

Short: Per site Fälle/date = bundles: UKA 35/08.04.26, UKC 45/24.04.26, UKG 45/28.04.26, UKL 45/03.04.26, UKM 45/05.04.26, UKT 30/08.04.26; totals 245 Fälle, 8.171 Messwerte, 129 OCT, 245/1775

Steps: Startseite; reference per bundle: patients with observations, bundle meta.lastUpdated, observation count, ImagingStudy instances, Patient count.
Observed = reference: UKA 35 / 08.04.26, UKC 45 / 24.04.26, UKG 45 / 28.04.26, UKL 45 / 03.04.26, UKM 45 / 05.04.26, UKT 30 / 08.04.26 (lastUpdated 2026-04-08/-24/-28/-03/-05/-08); '245 Pseudonymisierte Fälle', '8.171 Messwerte gesamt' (= 2117+1000+1133+985+979+1957), '129 OCT-Aufnahmen' (= 129 ImagingStudy instances in 65 studies), 'Datenvollzähligkeit 14 % · 245 / 1775 Patienten' (1775 Patient resources).

### AT-DAT-003-02

**Result: not testable**

Short: Seed delivers a total (1775 Patient resources): '14 % · 245 / 1775 Patienten'; the 'no total delivered' variant needs other bundles in /data — as round 2

Steps: Startseite.
Observed: with the delivered total the card shows 'Datenvollzähligkeit 14 % · 245 / 1775 Patienten'. The variant without a delivered total requires replacing the bundles in the container volume (host access), not done. Same as round 2 (T1: not testable).

### AT-FALL-001-01

**Result: pass**

Short: Testkohorte Detailansicht row 'EM-UKA-0011' → /case/pat-uka-011, header 'Pseudonym EM-UKA-0011'

Steps: Kohortenbildung, loaded Testkohorte (147 Fälle), Detailansicht; clicked the row EM-UKA-0011 (mouse).
Observed: /case/pat-uka-011, header 'Pseudonym' / 'EM-UKA-0011' = the selected row.

### AT-FALL-002-01

**Result: pass**

Short: EM-UKA-0011: only the pseudonym; no birth date (only 'Alter: 86 Jahre'); URL /case/pat-uka-011; title 'emd-app'; FHIR Patient has no name/address (identifier = pseudonym)

Steps: checked page text, title attributes, URL and document title of the case view; FHIR Patient resource of pat-uka-011.
Observed: visible identifiers: 'EM-UKA-0011' only; birthDate 1940-09-06 not shown in any form (only 'Alter: 86 Jahre'); no title attribute with a date/name/case number; URL /case/pat-uka-011 (technical id); document.title 'emd-app'. The Patient resource has only gender, birthDate and identifier {system urn:eyematics:pseudonym, value EM-UKA-0011} — no name, address or KIS number. Downloads not offered in the case view.

### AT-FALL-003-01

**Result: pass**

Short: 17 IVI procedures 2024-03-05…2026-01-24 = UI 'Intravitreale Injektionen (17)' (identical dates, ascending); '86 Kontakte' = 68 observations + 17 procedures + 1 ImagingStudy

Steps: case EM-UKA-0011; compared the injection list and the Behandlungsverlauf with the FHIR resources of pat-uka-011.
Observed: list 'Intravitreale Injektionen (17)' — the 17 dates equal the 17 Procedure dates (2024-03-05 … 2026-01-24), ascending; observation charts start 21.2.2024 (first observation). Header '86 Kontakte' = 68 Observation + 17 Procedure + 1 ImagingStudy (2024-02-21) (round 2 noted '85 Kontakte' = 68 + 17 — the count now includes the imaging study).

### AT-FALL-004-01

**Result: review**

Short: Single values, Δ chart, summary cards present; Δ recomputed: 12.12.2024 'Visus %: 62,1%' / 'CRT %: -15,9%' = reference; but reference lines 'Visus Ø 0.51' / 'CRT Ø 360' ≠ this case (0.360 logMAR / 318.9 µm) — as round 2 (T1: pass, known Z0-R1-D8)

Steps: case EM-UKA-0011 (OD): single-value chart 'Visusverlauf und Netzhautdicke (CRT)', derived chart 'Veränderung von Visus und CRT zum Ausgangswert', summary cards (Visus-/CRT-Verteilung, Visus vs. CRT, IOD, Refraktion); hovered the 12.12.2024 point; recomputed from the OD observations.
Observed: tooltip '12.12.2024 / Visus %: 62,1% / CRT %: -15,9%'; reference: visus decimal 0.29 (21.2.2024) → 0.47 = +62.1 %, CRT 370 → 311 µm = −15.9 % — equal. Reference lines in the first chart 'Visus Ø 0.51' and 'CRT Ø 360' do not equal this eye's means (logMAR 0.360, CRT 318.9 µm) and are not explained; decimal point in German.
Review reason: same as round 2; T1 passed with 'reference lines covered by known defect Z0-R1-D8'. Side note: the Visus % change is computed on decimal values, the charts show logMAR; IOD x tick labels run into each other.

### AT-FALL-005-01

**Result: pass**

Short: FHIR: CRT > 400 = 1, IOD > 21 = 5 → header 'Kritische Überschreitungen: 1× CRT > 400 µm 5× IOD > 21 mmHg'; red dashed 'Kritisch' line; CRT-Verteilung '>400' bar red

Steps: case EM-UKA-0011; compared the markings with the FHIR observations.
Observed: header badge 'Kritische Überschreitungen: 1× CRT > 400 µm 5× IOD > 21 mmHg' = reference (CRT > 400: 1, IOD > 21: 5); red dashed 'Kritisch' line in the main chart and IOD chart; '>400' bar red in CRT-Verteilung; unremarkable values unmarked. This case has no adverse event (no 'Unerwünschte Ereignisse' badge; EM-UKA-0001 shows '1 Unerwünschte Ereignisse', see Z0-P14).

### AT-FALL-006-01

**Result: review**

Short: EM-UKA-0011 with 'Vergleichskohorte: Testkohorte (N=147)': case values plus 'Kohorten-Median …' and 'Kohorten-IQR … (25.–75. Perz.)' in all charts; method named (Median, IQR); aggregate values not recomputed — as round 2 (T1: pass)

Steps: case EM-UKA-0011; 'Kohorten vergleichen' → ticked 'Testkohorte' (the cohort the case was opened from).
Observed: chip 'Vergleichskohorte: Testkohorte (N=147)'; legends 'Kohorten-Median Visus/CRT', 'Kohorten-IQR Visus/CRT (25.–75. Perz.)', '…-Änderung' variants in the Δ chart, 'Kohorten-Median IOD' / 'Kohorten-IQR IOD (25.–75. Perz.)', scatter 'Kohorte'; the case's own values remain shown. Aggregation method stated (Median, IQR 25.–75. Perzentil).
Review reason: the aggregated cohort values (median per month since first visit) were not recomputed in this run; T1 passed the same observation in round 2.

### AT-KOH-001-01

**Result: not testable**

Short: Admin /settings has no cohort filter configuration (sections: 2FA, TOTP, Sitzungstoken, Therapieunterbrechung, Klinische Schwellenwerte, Plausibilitätsbereiche, Datenquelle, Issues exportieren) — as round 2

Steps: admin, /settings.
Observed: sections 'Zwei-Faktor-Authentisierung', 'Meine Authenticator-App (TOTP)' (with 'Sitzungstoken-Gültigkeiten'), 'Therapieunterbrechung', 'Klinische Schwellenwerte', 'Plausibilitätsbereiche', 'Datenquelle', 'Issues exportieren' — none configures the offered cohort filter parameters; configuration would need settings.yaml on the host. Same as round 2 (T1: not testable).

### AT-KOH-001-02

**Result: review**

Short: Offered filters: Diagnose, Geschlecht, Zentren, Alter, Visus, Netzhautdicke (+ Schnellauswahl); extended: Diagnose-Untertyp, Komorbiditäten, HbA1c, Wirkstoff/Medikament, Lateralität — each maps to data in the bundles; no Kerndatensatz feature list to compare — as round 2 (T1: pass, missing filters e.g. IOD = known Z0-R1-D9)

Steps: forscher2 (Forscher/in), Kohortenbildung; read the filter panel and 'Erweiterte Filter'.
Observed: base filters 'Diagnose', 'Geschlecht', 'Zentren', 'Alter (Jahre)', 'Visus (0.0 – 1.0)', 'Netzhautdicke (µm)', Schnellauswahl presets; extended 'Diagnose-Untertyp', 'Komorbiditäten', 'HbA1c (%)', 'Wirkstoff / Medikament', 'Lateralität'. All correspond to resources present in the bundles (Condition, Patient.gender, Organization, birthDate, Observation 79880-1 / LP267955-5 / 4548-4, MedicationStatement, bodySite).
Review reason: the EyeMatics Kerndatensatz feature list is not available in this run; whether only core-dataset features are offered is for the tester. Same as round 2 (T1: pass; missing filters such as IOD covered by known defect Z0-R1-D9).

### AT-KOH-002-01

**Result: fail**

Short: Visus 0,5–0,6 → 20 Fälle = reference 20 (identical set; boundaries 0,50 and 0,60 included); but no time-period/date range filter exists (0 date inputs, no 'Zeitraum')

Steps: Kohortenbildung, 'Zurücksetzen'; typed '0,5' / '0,6' into Visus Min/Max (real keys); Detailansicht; reference from the bundles: latest visual acuity (decimal) of the treated eye (eye of the IVI procedures) in [0.5, 0.6].
Observed: 'Kohorte: 20 Fälle', 20 pseudonyms = the 20 of the reference, Visus column 0.50 … 0.60 (inclusive bounds). Step 2 (range filter for a period/date) is impossible: Kohortenbildung has no date or 'Zeitraum' input (0 input[type=date]).
Expected vs observed: expected numeric and temporal range filters; the temporal one is missing. Same as rounds 1 and 2 (known defect Z0-R1-D10, T1 round 2: fail, AT defect track). Side observation: the table's Visus column uses a decimal point in the German UI ('0.50').

### AT-KOH-002-02

**Result: pass**

Short: AMD → 149; AMD + DR → 168; + Weiblich + UKA + UKC → 39 — all equal the reference sets from the bundle Conditions

Steps: ticked 'AMD (Altersbedingte Makuladegeneration)', then 'Diabetische Retinopathie', then 'Weiblich', 'Universitätsklinikum Aachen', 'Universitätsklinikum Chemnitz' (mouse); read the Detailansicht pseudonyms after each step; reference: cases with Condition 267718000 / 312898008, gender female, sites UKA/UKC.
Observed: 149, 168, 39 Fälle — each pseudonym set identical to the reference (multi-select within a criterion = OR, across criteria = AND).

### AT-KOH-002-03

**Result: fail**

Short: Alter 80–70 → 'Untergrenze darf die Obergrenze nicht überschreiten', no query (245); but 'abc' in Visus Min accepted silently (no message, no aria-invalid, 245 Fälle); no date fields to test

Steps: 'Zurücksetzen'; typed Alter Min '80', Max '70'; 'Zurücksetzen'; typed 'abc' into Visus Min, Tab.
Observed: Alter: red message 'Untergrenze darf die Obergrenze nicht überschreiten', result unchanged 'Kohorte: 245 Fälle'. Visus: field shows 'abc', no message, aria-invalid not set, filter ignored ('Kohorte: 245 Fälle'). No date fields exist (date-format case not testable).
Expected vs observed: expected validation with an understandable message for non-numeric input; none. Same as rounds 1 and 2 (known defect Z0-R1-D11, T1 round 2: fail).

### AT-KOH-003-01

**Result: pass**

Short: Cohorts match the bundle reference exactly: Visus 0,5–0,6 → 20 (same set); AMD+DR+W+UKA/UKC → 39 (same set); Testkohorte (Alter ≥ 70) → 147 = reference 147

Steps: the cohorts of AT-KOH-002-01/-02 and the saved Testkohorte; reference sets recomputed from the bundles (latest visus of the treated eye; Conditions/gender/site; age ≥ 70 at 2026-12-10).
Observed: case counts and pseudonym lists identical to the reference: 20 / 39 / 147.

### AT-KOH-003-02

**Result: fail**

Short: Level 1 'Testkohorte:W' saved (84 of 147, subset); level 2 filters to 9 (W, ≥ 70, Aachen) but 'Testkohorte:W:UKA' cannot be saved: 'Name darf nur einen Doppelpunkt enthalten', button disabled

Steps: loaded Testkohorte (147), 'Als Unterkohorte aufteilen' (name prefilled 'Testkohorte:'), ticked 'Weiblich', name 'Testkohorte:W', 'Kohorte speichern'; loaded 'Testkohorte:W', 'Als Unterkohorte aufteilen' (prefilled 'Testkohorte:W:'), ticked 'Universitätsklinikum Aachen', name 'Testkohorte:W:UKA'.
Observed: level 1: 84 Fälle, all W and ≥ 70 (subset of the 147), saved ('Gespeicherte Suchen (4)'). Level 2: 9 Fälle, all in Testkohorte:W and UKA, displayed — but saving is blocked: message 'Name darf nur einen Doppelpunkt enthalten', 'Kohorte speichern' disabled.
Expected vs observed: multi-level subdivision possible; the second level cannot be saved under the prefilled name. Same as rounds 1 and 2 (known defect Z0-R1-D12, T1 round 2: fail).
Side observation: 'Als Unterkohorte aufteilen' without loading the parent first only pre-fills the name and keeps the current (empty) filters (245 Fälle) — as UIR-COH-038 in the registry run.

### AT-KOH-003-03

**Result: pass**

Short: Alter Min 110 → 'Kohorte: 0 Fälle · von 245 Gesamtfällen', table header only, CSV/JSON/'Kohorte analysieren' disabled, no error

Steps: 'Zurücksetzen'; typed '110' into Alter Min.
Observed: 'Kohorte: 0 Fälle' / 'von 245 Gesamtfällen', table with header and 0 rows, CSV, JSON and 'Kohorte analysieren' disabled; no error message.
Side observation: 'Zurücksetzen' keeps the text in the save-name field ('Testkohorte:W:UKA') together with its error message.

### AT-KOH-004-01

**Result: pass**

Short: Saved 'Testkohorte:W' (W, Alter ≥ 70); logout + login; load → 'Geladene Kohorte: Testkohorte:W', Weiblich ticked, Alter Min 70, 84 Fälle

Steps: definition 'Testkohorte:W' saved in AT-KOH-003-02; sidebar 'Abmelden'; logged in as klinikleitung again; Kohortenbildung → 'Gespeicherte Suchen' → 'Kohorte „Testkohorte:W“ laden'.
Observed: 'Geladene Kohorte: Testkohorte:W', 'Weiblich' checked ('Männlich' not), Alter Min '70' / Max empty, 'Kohorte: 84 Fälle' — name and all criteria restored.

### AT-KOH-004-02

**Result: pass**

Short: Empty name → 'Kohorte speichern' disabled; existing name 'Testkohorte' → 'Dieser Name ist bereits vergeben', button disabled; nothing saved/overwritten (still 4)

Steps: cleared the name field (real keys); typed 'Testkohorte' (an existing name).
Observed: empty → button disabled; 'Testkohorte' → inline 'Dieser Name ist bereits vergeben', button disabled; 'Gespeicherte Suchen (4)' unchanged.

### AT-KOH-005-01

**Result: fail**

Short: 4 definitions listed; toggle alternates only 'Nach Datum' (newest first) and 'Nach Name' (A→Z) — no name descending / date ascending; loading works — as round 2 (T1: pass, toggle accepted)

Steps: 'Gespeicherte Suchen' with 4 definitions (Vergleichskohorte, Testkohorte, Alterskohorte, Testkohorte:W, saved at different times today); clicked the sort toggle 3 times; loading checked in AT-KOH-004-01.
Observed: 'Nach Datum': Testkohorte:W, Alterskohorte, Testkohorte, Vergleichskohorte (newest first); 'Nach Name': Alterskohorte, Testkohorte, Testkohorte:W, Vergleichskohorte (A→Z); the toggle only alternates between these two orders. All 4 shown; selecting one loads it.
Expected vs observed: expected ascending/descending by name and by date; descending name and ascending date are not offered. Same as round 2, where T1 accepted the toggle as sorting by name and date (pass) — the tester decides again.

### AT-KOH-006-01

**Result: not testable**

Short: Re-execution needs a data update with changed test data (replacing the bundles in the container volume, host access) — as round 2

Steps: none beyond observation.
Observed: saved definitions are re-evaluated on load against the current bundles (counts recomputed, e.g. Testkohorte:W 84 after re-login), but step 1 (loading changed test data) requires replacing /data bundles in the container (host access), not done. Same as round 2 (T1: not testable).

### AT-KOH-007-01

**Result: pass**

Short: forscher1 export: CSV 35 rows, JSON 35 objects, only UKA/org-uka, pseudonyms only; no names/addresses/case numbers — JSON contains the exact birthDate (indirect identifier), as round 2

Steps: forscher1 (UKA), Kohortenbildung (35 Fälle), 'CSV' and 'JSON' (content read from the in-page Blob, download suppressed).
Observed: 'cohort-export-2026-12-10.csv' header '"Pseudonym","Gender","Age","Diagnosis","Visus","CRT (µm)","Center"', 35 rows, all EM-UKA-…; 'cohort-export-2026-12-10.json' 35 objects with keys pseudonym, gender, birthDate, centerId, centerName, conditions, observations, procedures, medications — centerId only 'org-uka'; no person name, address or KIS/case number. The JSON carries the full birthDate (an indirect identifier; round 2 noted the same and T1 passed). Side note: the CSV header is English in the German UI.

### AT-QUAL-009-01

**Result: pass**

Short: t = 120 / t' = 365 → 54 UB / 184 AB / 7 active = reference; t → 200 saved → 53 / 184 / 8 = reference for 200; criterion shown in Settings and badge tooltip ('… – 289 Tage ohne Behandlung'); restored 120

Steps: admin /settings 'Therapieunterbrechung': t = 120, t' = 365 with explanations ('Behandlungspause > t Tage …'); /quality badges vs reference (AT-QUAL-010-01); set t to 200 (real keys), 'Speichern'; /quality again; recomputed the reference for t = 200; restored t = 120.
Observed: t = 120: 54 UB / 184 AB / 7 without badge = reference; t = 200: 53 UB / 184 AB / 8 = reference (identical sets); badge tooltips state the gap ('Therapieunterbrecher – 289 Tage ohne Behandlung'). Restored and re-read: 120 / 365.

### AT-QUAL-010-01

**Result: pass**

Short: /quality Therapiestatus 'Therapieunterbrecher' → 54 (all UB), 'Therapieabbrecher' → 184 (all AB) = reference 54 / 184 (identical sets)

Steps: klinikleitung, Datenqualität, filter toggle → 'Therapiestatus' = 'Therapieunterbrecher', then 'Therapieabbrecher' (select input); reference from the bundles with t = 120 / t' = 365 days.
Observed: '54 gefiltert / 245 Fälle', all badge UB, set = reference; '184 gefiltert / 245 Fälle', all badge AB, set = reference. (Afterwards 'Therapiestatus' left on 'Therapieabbrecher' — reset below.)

### AT-USM-001-01

**Result: pass**

Short: Admin created 'attest1' (Test Eins, Forscher/in, UKA) → row 'attest1 · Test Eins · Forscher/in · UKA · 10.12.2026', '8 Nutzer'; login as attest1 → 'Willkommen, Test Eins.', 1 site (UKA)

Steps: admin, Verwaltung, 'Nutzer anlegen': Benutzerkennung 'attest1', Vorname 'Test', Nachname 'Eins', Rolle 'Forscher/in', Zentrum UKA, 'Speichern'; logged out; logged in as attest1 with the generated password.
Observed: list row 'attest1 | Test Eins | Forscher/in | UKA | 10.12.2026', '8 Nutzer'; banner with the one-time password (not recorded); login → '/' 'Willkommen, Test Eins.', '1 Angeschlossene Zentren', 35 Fälle (UKA).

### AT-USM-001-02

**Result: pass**

Short: Created 'attest2' (UKA + UKC) → row 'Forscher/in UKA UKC'; 'Bearbeiten' highlights UKA and UKC; login as attest2 → Aachen + Chemnitz, 80 Fälle

Steps: 'Nutzer anlegen' 'attest2' / Test / Zwei / Forscher/in / UKA + UKC, 'Speichern'; 'Bearbeiten' on the attest2 row (then cancelled); logged in as attest2.
Observed: '9 Nutzer', row 'attest2 | Test Zwei | Forscher/in | UKA UKC'; edit row shows UKA and UKC selected; attest2 landing: '2 Angeschlossene Zentren', 'Universitätsklinikum Aachen', 'Universitätsklinikum Chemnitz', 80 Fälle.

### AT-USM-001-03

**Result: pass**

Short: Empty form → 'Pflichtfeld' at Benutzerkennung, Vorname, Nachname + 'Mindestens ein Standort muss zugewiesen werden'; without Benutzerkennung → 'Pflichtfeld'; nothing saved (7 Nutzer); Rolle has no empty option

Steps: 'Nutzer anlegen', 'Speichern' with an empty form; then filled Vorname 'Test', Nachname 'Eins', UKA, without Benutzerkennung, 'Speichern'.
Observed: empty: 3 × 'Pflichtfeld' (Benutzerkennung, Vorname, Nachname) and 'Mindestens ein Standort muss zugewiesen werden'; without Benutzerkennung: 'Pflichtfeld' at Benutzerkennung; list stays '7 Nutzer'. Rolle is a select with options Forscher/in, IT-Administrator, Epidemiolog/in, Kliniker/in, DIZ Data Manager, Klinikleitung — no empty option, so 'ohne Rolle' cannot be entered (default Forscher/in).

### AT-USM-004-01

**Result: pass**

Short: forscher1: nav only Startseite/Kohortenbildung/Analyse/Datenqualität; /admin, /settings, /audit → '/'; GET /api/auth/users 403

Steps: forscher1; read the navigation; direct URL /admin (address bar) and in-app URLs /settings, /audit; GET /api/auth/users with forscher1's session token.
Observed: navigation 'Startseite', 'Kohortenbildung', 'Analyse', 'Datenqualität' only; /admin, /settings and /audit all end on '/' without admin content; GET /api/auth/users → 403. Data display works (landing 35 Fälle).

### AT-USM-004-02

**Result: fail**

Short: admin: Verwaltung/Einstellungen/Protokoll reachable; but data display not refused: /cohort 'Kohorte: 245 Fälle', /analysis 245 Fälle, /case/pat-ukc-0007 'EM-UKC-0007 · Alter: 85 Jahre' — as round 2 (T1: pass, role design)

Steps: logged in as admin; sidebar Verwaltung, Einstellungen, Protokoll, Kohortenbildung, Analyse; direct URL /case/pat-ukc-0007.
Observed: /admin 'Nutzerverwaltung', /settings, /audit 'Zugriffsprotokoll' accessible; navigation also offers Kohortenbildung/Analyse/Datenqualität; /cohort 'Kohorte: 245 Fälle', /analysis '245 Fälle in der aktuellen Kohorte', the case EM-UKC-0007 is fully displayed.
Expected vs observed: expected data processing/display refused for the technical admin; it is not. Same as round 2, where T1 accepted admin data access as intended role design (pass) — the tester decides again.
Side observation: in EM-UKC-0007's main chart the visus and CRT lines stop around 07/22 and later measurements appear as unconnected points.

### AT-USM-004-03

**Result: review**

Short: forscher1: landing 1 site (UKA, 35); GET /api/fhir/bundles returns only org-uka; /case/pat-ukc-0007 → 'Fall nicht gefunden.'; search 'EM-UKC-0' → 'Kein Fall gefunden'; direct API call of a foreign resource not executed — as round 2 (T1: pass)

Steps: forscher1 (UKA); landing; GET /api/fhir/bundles with the own token; direct URL /case/pat-ukc-0007 (Chemnitz case); case search 'EM-UKC-0'.
Observed: landing 1 Zentrum, 35 Fälle; the bundles API returns one bundle (org-uka) — server-side site filtering for the own call; /case/pat-ukc-0007 → 'Fall nicht gefunden.' (no data of the case); search → 'Kein Fall gefunden'.
Review reason: an explicit API request for a foreign site's resource was not made (in round 2 such probes were refused by the agent's permission classifier); the tester runs that part. T1 passed the same observation in round 2.

### AT-USM-005-01

**Result: not testable**

Short: Needs an account with an enrolled second factor and an authenticator app; not executed — as round 2

Steps: none.
Observed: forscher1/2 have no TOTP enrolled; enrolment and code entry need an authenticator app (the global 'OTP-Prüfung bei Anmeldung' would affect all users of this container). Not executed. Same as round 2 (T1: not testable).

### AT-USM-005-02

**Result: not testable**

Short: Needs TOTP enrolment / authenticator app; not executed — as round 2 (the wrong-OTP path was exercised in the registry run, UIR-AUTH-014)

Steps: none.
Observed: see AT-USM-005-01. Same as round 2 (T1: not testable).

### AT-USM-005-03

**Result: pass**

Short: No session: /cohort, /admin, /analysis, /quality → /login (and /case/pat-uka-001 in USM-007-01); GET /api/fhir/bundles, /api/fhir/centers, /api/data/saved-searches, /api/settings without credentials → 401

Steps: after logout; opened protected routes; fetch of four API endpoints without credentials.
Observed: every route ends on '/login' without data; each API call → 401 '{"error":"Authentication required"}'.

### AT-USM-006-01

**Result: pass**

Short: Wrong password → 'Falsches Passwort. Bitte versuchen Sie es erneut.' / 'Noch 4 Versuch(e) übrig.'; corrected → '/' as forscher1

Steps: login form: forscher1 + wrong password, Enter; then the correct password in the same form, Enter.
Observed: message 'Falsches Passwort. Bitte versuchen Sie es erneut.' and 'Noch 4 Versuch(e) übrig.', fields editable; with the correct password → '/' 'Willkommen, Anna Müller.'.

### AT-USM-006-02

**Result: pass**

Short: forscher2: attempts 1–4 'Noch 4/3/2/1 Versuch(e) übrig'; attempt 5 → 'Zu viele Fehlversuche. Bitte warten Sie.' / 'Konto gesperrt. Bitte warten Sie 00:31', 'Weiter' disabled; correct password not accepted during the lock; accepted after it expired

Steps: login form forscher2 with 5 wrong passwords (real keys); then the correct password during the lock; waited ~30 s; correct password again.
Observed: attempts 1–4: 'Falsches Passwort …' with 'Noch 4/3/2/1 Versuch(e) übrig.'; attempt 5: 'Zu viele Fehlversuche. Bitte warten Sie.' and 'Konto gesperrt. Bitte warten Sie 00:31.', 'Weiter' disabled; correct password during the lock → still '/login' ('… 00:22'); after expiry the button is enabled and the correct password logs in ('Willkommen, Thomas Weber.'). Configured limit: 5 attempts (config/settings.yaml maxLoginAttempts: 5 — repo default; the image's settings.yaml was not inspected); configurability itself (changing the value) needs host access and was not tested — as round 2 (T1: pass).

### AT-USM-007-01

**Result: pass**

Short: forscher1: 'Abmelden' on /, /cohort, /analysis, /quality, /account, /case/pat-uka-001; logout on the case page → /login, token removed; Back and direct URL → /login, no data

Steps: forscher1; opened the six pages in-app and checked for the sidebar button 'Abmelden'; clicked it on /case/pat-uka-001; browser Back; loaded /case/pat-uka-001 in the address bar.
Observed: 'Abmelden' present on all six pages; after the click '/login', sessionStorage 'emd-token' removed; Back stays on '/login'; direct URL /case/pat-uka-001 → '/login', no case data.

### AT-USM-008-03

**Result: not testable**

Short: /settings offers token lifetimes (Refresh 8 h, max. session 12 h), not the inactivity timeout (settings.yaml, host access) — as round 2

Steps: admin /settings.
Observed: 'Sitzungstoken-Gültigkeiten': 'Refresh-Token-Gültigkeit (Stunden)' 8, 'Maximale Sitzungsdauer (Stunden)' 12; no inactivity-timeout field. Changing the timeout needs settings.yaml on the host. Same as round 2 (T1: not testable).

### AT-USM-008-01

**Result: not testable**

Short: Timer test (timeout + 1 min idle) started and aborted at the operator's request to review items in Chrome; configured inactivityTimeoutMs 600000 (repo settings.yaml) — as round 2

Steps: forscher2 logged in, last action 09:37:33; the idle wait was aborted after ~6 min (operator decision: walk through fails/reviews instead, record not testable).
Observed: no result. Configured value in the repo's config/settings.yaml: inactivityTimeoutMs 600000 (10 min). Same as round 2 (T1: not testable).

### AT-USM-008-02

**Result: not testable**

Short: Timer test (act at ~9 min, wait < 10 min) not executed — aborted with AT-USM-008-01 at the operator's request — as round 2

Steps: see AT-USM-008-01.
Observed: not executed. Same as round 2 (T1: not testable).
