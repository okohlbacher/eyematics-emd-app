# Manual-item pre-run — cycle Z0, round 4

Status: complete — 183 of 183 items (pass 160, fail 2, review 14, not testable 7); finished 2026-12-11 about 16:15; AT-USM-008-02: fail → not testable (cookie collision with the parallel registry run, see run notes) → re-tested alone 18:05–18:21: pass

Executed by Claude at the operator's request (2026-12-11); extends O-51 (registry items only) as in rounds 2 and 3 — the operator records this as a deviation. Every result must be reviewed and transferred by a tester; every fail is reproduced manually before it becomes a finding. RESULT.yaml and round.json are not edited.

| Field | Value |
|---|---|
| Round / cycle | round 4 (phase `defects`) / Z0 |
| Version | 1.21.3 |
| Digest | `sha256:770512b08196b1aba729ac25102f61d9c11490b14877ccbc7d01ca71a054a529` |
| Container | `emd-manual`, `docker run -d --name emd-manual -p 127.0.0.1:3314:3000 -v emd-manual-vol-r4:/data ghcr.io/okohlbacher/eyematics-emd-app@<digest>` (fresh volume `emd-manual-vol-r4`, created 2026-12-11T14:09:49+01:00; no earlier `emd-manual` container present) |
| `healthz` | `{"status":"ok","version":"1.21.3"}` (GET /healthz in the browser) — equals `version` |
| `docker inspect --format '{{.Image}}' emd-manual` | `sha256:0dc2efde1cde59dc00e87386c80237edbf7c79a5f7bab74acad2daebb2249945` (local image ID) |
| `docker image inspect … RepoDigests` | `ghcr.io/okohlbacher/eyematics-emd-app@sha256:770512b08196…a529` — contains the round digest |
| VPN | `ip -br addr \| grep cscotun` empty before the start |
| Differences to EMD-accept | local plain HTTP on `127.0.0.1:3314`, no reverse proxy, fresh default seed, image-default `settings.yaml` |
| Browser tool | `mcp__claude-in-chrome__*` (Claude in Chrome), only `127.0.0.1:3314` |
| Date | 2026-12-11, from about 14:10 (Europe/Berlin) |
| Claude Code | 2.1.341 (cycle pins 2.1.327 — deviation) |
| Scope | round.json items of kind `defect-fix` (33), `earlier` (106, regression), `at` (44), in round.json order — 183 items. Not in scope: `registry` (registry-run.md), `pflichtenheft` (NF) |
| Sources of steps/expectations | the item comments in `RESULT.yaml` (read only): defect-fix = the frozen `acceptance/AT/AT-M-*.feature` scenario incl. Background; earlier = the frozen `acceptance/Z0/<Problem>.feature` scenario incl. Background; at = AT case |

Result values: `pass`, `fail` (expected vs observed), `not testable` (reason), `review` (visual judgement or ambiguous — tester decides).

## Run notes

- Users: admin for the AT-M defect-fix items (Background 'I am logged in' / 'as admin'), except AT-M-009 (spec: participant account klinikleitung); klinikleitung for the Z0-P regression scenarios; seeded accounts with the documented seed password. Theme Hell, language Deutsch at start. A stale helper key `__h` of an earlier run was removed from this origin's localStorage before login.
- Browser viewport 1854 × 1025 CSS px (screenshot frame 1469 px); coordinates are taken from the screenshots. Values are read from the DOM with in-page JS (read only) in addition to the screenshots.
- Saved cohorts created through the UI as klinikleitung ('Kohorte speichern'): DR (Diabetische Retinopathie, 19 Fälle; id 44ab51b7-a3f9-4dd9-85bc-3ff77bd6251a), AMD-Test (AMD, 149 Fälle; de60aad7-4565-4a2d-b603-926f03d8d2bc), Testkohorte (Alter Min 70, 147 Fälle; 59eef7b4-e257-443c-9e45-1d1d3d9952de), Vergleichskohorte (Alter Max 60, 33 Fälle; a836ec42-7b89-4e7d-a1dd-dbb46cf794f3), Alterskohorte (Alter Min 50; 735c2906-7c15-40cb-a089-76efc46fe24d). Ids read with GET /api/data/saved-searches (own session token).
- Saved cohorts created through the UI as admin (for AT-M-015/-016): AMD-Test (AMD, 149 Fälle; id 2682419a-c817-424a-be96-98cf00c7375a), DR (Diabetische Retinopathie, 19 Fälle; 8934ad2c-60ad-4ef9-b836-185aa9e79b85).
- AT-M-016 reference values are recomputed in the page from GET /api/fhir/bundles (admin's own authorised bundles: 6 sites, 245 cases with Consent, 8171 observations): per case the number of CRT (LOINC LP267955-5) > 400 µm, Visus (79880-1, decimal) < 0.1 and IOD (56844-4) > 21 mmHg measurements; critical = total > 0; order = total desc, then pseudonym asc. 'Klinische Schwellenwerte' IOD was set to 30 for AT-M-016/S5 and restored to 21 (re-read after reload: 400 / 0.1 / 21).
- AT-M-015/S5: the Chrome window could not be resized (maximised; resize_window had no effect). A same-origin iframe of 1280 × 800 px logged the main tab out (probably refresh-token rotation in the iframe) — admin logged in again. The 1280 px layout was then simulated by constraining html/body to 1280 × 800 px (the page uses no viewport breakpoint besides sm:w-96) and reverted by reloading.
- From Z0-P17/S3 on, 'I open the cohort analysis for "Testkohorte"' is done by loading /analysis?cohort=<Testkohorte id> (resp. &tab=trajectories) in the address bar — the same state as Kohortenbildung → load → 'Kohorte analysieren' (verified in Z0-P04/S2, URL /analysis?cohort=<id>), as in round 3. "I compare A with B" = 'Kohorten vergleichen', untick the pre-ticked 'Alle Patienten' unless B is 'Alle Patienten', tick B.
- 'Diagramm-Anzeige' was reset after Z0-P06 with 'Auf Standard zurücksetzen' (on Vergleichskohorte). The reset sets Y-Metrik to 'Absolut' and ticks 'Individuelle Kurven', whereas the state on first use was 'Δ (Differenz zur Baseline)' with 'Individuelle Kurven' unticked for large cohorts; Δ was ticked again by hand (side observation for the tester).
- Unexplained logout of klinikleitung (about 15:45, after Z0-P06): navigating to /analysis?cohort=… showed the login page without an inactivity notice; re-logged in and continued. Not investigated further (no reproducible trigger; the earlier iframe logout concerned the admin session).
- Second logout of klinikleitung at about 15:57 (≈ 10 min after the re-login) — consistent with the known automation artefact that the 10-min inactivity timer does not count the extension's synthetic clicks/navigations as activity (lessons from round 2). Real mouse moves (hover) were added between steps afterwards. Not recorded as a finding.
- Third logout at about 16:07, again ≈ 10 min after login, this time despite real mouse moves. The access token (sessionStorage 'emd-token') has iat → exp = 10 min. The logouts therefore look like a failed silent token refresh after 10 min in this local plain-HTTP container rather than inactivity (unverified; refresh requests were not inspected; may be specific to http://127.0.0.1 without the reverse proxy). Reported to the tester as an environment observation, not as a finding; relevant for AT-USM-008.
- - AT block (from AT-USM-006-01 on): forscher1/forscher2 for the Forscher role, klinikleitung for reference comparisons (all sites), admin for AT-QUAL-009, AT-USM-001, AT-USM-004-02 and the settings checks. Reference sets are recomputed in the page from GET /api/fhir/bundles with the logged-in user's own token (age at 2026-12-11; therapy status = max. gap between IVI procedures SNOMED 36189003 incl. last → now, as shared/qualityPredicates.ts).
- AT-USM-001: test users attest1 (Forscher/in, UKA) and attest2 (Forscher/in, UKA + UKC) were created and remain in the volume (removed with the container volume). The generated one-time passwords were read from the banner's code element into the tab's sessionStorage only, filled into the login form by in-page JS, and deleted after both logins; no password appears in this file or in a screenshot (screenshots after the 30 s banner had gone). attest1's password was reset once by admin ('Passwort zurücksetzen') after a failed first login caused by reading the banner text incl. the 'Kopieren' label.
- 'Klinische Schwellenwerte'/'Therapieunterbrechung': t was set to 200 for AT-QUAL-009 and restored to 120 (re-read after reload: 120 / 365).
- - AT-USM-008 (16:04–16:15): the client inactivity timer works as configured (AT-USM-008-01: warning at 7 min, logout at 10 min of idleness). The logouts of active sessions (AT-USM-008-02 runs and the three logouts above) are **not** an app defect: correction after the run (2026-12-11 about 17:55) — the parallel registry run used the same Chrome (Claude in Chrome) on 127.0.0.1:3313; cookies are scoped by host, not port, so its logins replaced this run's emd-refresh/emd-csrf cookies (same names and paths, host-only) and the next refresh on 3314 returned 401 'Invalid refresh token'. Reproduced with two probe containers (see AT-USM-008-02). The earlier suspicion of a plain-HTTP/secure-cookie effect is refuted (control refresh on 3314 alone: 200). AT-USM-008-02 was reclassified fail → not testable, then re-tested at 18:05–18:21 with the 3314 container alone: pass (refresh 200 after the access-token expiry, no logout). Conversely, this run's logins on 3314 may have caused the registry run's recurring Chrome logouts (registry-run.md attributes them to inactivity).
<!-- NOTES -->

## Summary

<!-- SUMMARY:BEGIN -->
Totals: 183 of 183 items — pass 160, fail 2, review 14, not testable 7

**Fail:** AT-KOH-002-01, AT-KOH-003-02

**Review:** AT-M-002/S1, AT-M-015/S5, Z0-P23/S11, Z0-P23/S13, Z0-P09/S1, Z0-P09/S2, Z0-P15/S4, Z0-P14/S3, AT-DAT-004-01, AT-FALL-004-01, AT-FALL-006-01, AT-KOH-001-02, AT-KOH-002-03, AT-USM-004-03

**Not testable:** AT-DAT-003-02, AT-DAT-004-02, AT-KOH-001-01, AT-KOH-006-01, AT-USM-005-01, AT-USM-005-02, AT-USM-008-03

| # | ID | Result | Short | Evidence |
|---|---|---|---|---|
| 1 | [AT-M-001/S1](#at-m-001s1) | pass | AMD + Alter 60–70 + Visus Min 0,5 → 4 Fälle; after F5 (navigation type reload) all values kept, Visus Max empty, no Visus message, 4 Fälle | [AT-M-001-S1.jpg](manual-run/AT-M-001-S1.jpg) |
| 2 | [AT-M-001/S2](#at-m-001s2) | pass | Same filter (4 Fälle) → 'Kohorte analysieren' (/analysis, 4 Fälle) → browser Back → /cohort: AMD, 60/70, 0,5, Max empty, no message, 4 Fälle | [AT-M-001-S2.jpg](manual-run/AT-M-001-S2.jpg) |
| 3 | [AT-M-002/S1](#at-m-002s1) | review | Hover 'AMD' (first row) → native title 'Altersbedingte Makuladegeneration (267718000)': full term shown, but the code is in parentheses | [AT-M-002-S1.jpg](manual-run/AT-M-002-S1.jpg) |
| 4 | [AT-M-002/S2](#at-m-002s2) | pass | Click first row (EM-UKA-0001, diagnosis cell) → /case/pat-uka-001, h1 'EM-UKA-0001' next to 'Pseudonym' | [AT-M-002-S2.jpg](manual-run/AT-M-002-S2.jpg) |
| 5 | [AT-M-003/S1](#at-m-003s1) | pass | Dunkel, /case/pat-uka-004: AMD pill, OS badges, Aflibercept pills, injection number circles all dark bg (L ≤ 0.05) with light text (contrast 5.4–10) | [AT-M-003-S1.jpg](manual-run/AT-M-003-S1.jpg) |
| 6 | [AT-M-003/S2](#at-m-003s2) | pass | Dunkel, pat-uka-004: 0 elements in main with a light background (L > 0.35); grids rgb(55,65,81), tooltips rgb(31,41,55), hover cursors rgb(75,85,99) | [AT-M-003-S2.jpg](manual-run/AT-M-003-S2.jpg) |
| 7 | [AT-M-004/S1](#at-m-004s1) | pass | Dunkel, Datenqualität, EM-UKA-0001: active chip 'Alle 70' bg L 0.089 / white text (7.6), 'Offen' pills bg L 0.052 (8.3); 0 light backgrounds in the case detail | [AT-M-004-S1.jpg](manual-run/AT-M-004-S1.jpg) |
| 8 | [AT-M-004/S2](#at-m-004s2) | pass | Dunkel, Dokumentationsqualität + 'Zeitraum' bar + UKL 'Zentrumsdetails': cards, filter bar, grid, ticks, tooltip, table, details all dark bg with light text | [AT-M-004-S2.jpg](manual-run/AT-M-004-S2.jpg) |
| 9 | [AT-M-005/S1](#at-m-005s1) | pass | emd-locale cleared, German → 'English' → Cohort Builder (+Detailed view), Trajectories, case EM-UKA-0004, Settings without reload: 0 'Visus'; labels read 'Visual acuity …' | [AT-M-005-S1.jpg](manual-run/AT-M-005-S1.jpg) |
| 10 | [AT-M-005/S2](#at-m-005s2) | pass | 'Weitermachen' (EM-UKA-0001 / Datenqualität, Analyse / Analyse) → 'English' → 'Jump back in': 'EM-UKA-0001 / Data Quality', 'Analysis / Analysis' | [AT-M-005-S2.jpg](manual-run/AT-M-005-S2.jpg) |
| 11 | [AT-M-006/S1](#at-m-006s1) | pass | Analyse → Verläufe → click 'CRT' → URL metric=crt, tab CRT aria-selected true, tabindex 0 | [AT-M-006-S1.jpg](manual-run/AT-M-006-S1.jpg) |
| 12 | [AT-M-006/S2](#at-m-006s2) | pass | ArrowRight on CRT → 'Behandlungsintervall' selected, focused, tabindex 0 (metric=interval); ArrowLeft → CRT selected + focused, metric=crt | [AT-M-006-S2.jpg](manual-run/AT-M-006-S2.jpg) |
| 13 | [AT-M-007/S1](#at-m-007s1) | pass | EM-UKC-0004 (0 / 24): 'Bestätigen' in row Visual acuity 2024-03-20 0.28 → that row 'bestätigt', row 2024-03-20 0.38 still 'Offen', 'Fortschritt: 1 / 24 beurteilt' | [AT-M-007-S1.jpg](manual-run/AT-M-007-S1.jpg) |
| 14 | [AT-M-008/S1](#at-m-008s1) | pass | Dokumentationsqualität, no filter: card 'Vollzähligkeit' '14%' (245 Patienten); site column 25, 14, 13, 11, 14, 11 % → 11 ≤ 14 ≤ 25 | [AT-M-008-S1.jpg](manual-run/AT-M-008-S1.jpg) |
| 15 | [AT-M-008/S2](#at-m-008s2) | pass | 'Zeitraum' → 'Letztes Jahr': card 'Vollzähligkeit' 4% (53 Patienten); sites 2, 1, 0, 10, 8 % → 0 ≤ 4 ≤ 10; card not 100 % | [AT-M-008-S2.jpg](manual-run/AT-M-008-S2.jpg) |
| 16 | [AT-M-009/S1](#at-m-009s1) | pass | cohorts=<DR>,<AMD-Test> (no cohort=) → untick AMD-Test → URL cohorts=<DR> only; header 'Aktive Kohorte: DR', heading 'DR', '19 Patient:innen · 19 Fälle' | [AT-M-009-S1.jpg](manual-run/AT-M-009-S1.jpg) |
| 17 | [AT-M-010/S1](#at-m-010s1) | pass | Dunkel, Verläufe → 'Diagramm-Anzeige': drawer 'Einstellungen' bg rgb(30,41,57) L 0.022; 'X-Achse', 'Y-Metrik', 'Anzeigeebenen' text rgb(229,231,235), contrast 11.8 | [AT-M-010-S1.jpg](manual-run/AT-M-010-S1.jpg) |
| 18 | [AT-M-011/S1](#at-m-011s1) | pass | 245 Fälle noted; 'abc' in Visus Min → 'Bitte eine Zahl eingeben.' below the Visus fields, aria-invalid true (aria-describedby → message); still 245 Fälle | [AT-M-011-S1.jpg](manual-run/AT-M-011-S1.jpg) |
| 19 | [AT-M-011/S2](#at-m-011s2) | pass | 245 Fälle noted; Alter Min '80', Max '70' → 'Untergrenze darf die Obergrenze nicht überschreiten'; still 245 Fälle | [AT-M-011-S2.jpg](manual-run/AT-M-011-S2.jpg) |
| 20 | [AT-M-014/S1](#at-m-014s1) | pass | admin, emd-locale cleared, German → 'English' → Data Quality + case EM-UKA-0001 → Documentation Quality → UKL 'Center Details' + 'Plausibility Ranges': 0 'Visus' | [AT-M-014-S1.jpg](manual-run/AT-M-014-S1.jpg) |
| 21 | [AT-M-014/S2](#at-m-014s2) | pass | 'Weitermachen' 'Analyse / Analyse' (path /analysis, no saved search) → 'English' → 'Jump back in' 'Analysis / Analysis', 'EM-UKA-0001 / Data Quality'; no 'Analyse' | [AT-M-014-S2.jpg](manual-run/AT-M-014-S2.jpg) |
| 22 | [AT-M-016/S1](#at-m-016s1) | pass | admin, thresholds 400 / 0.1 / 21; Aggregiert, Alle Patienten: red button '233 Fälle mit kritischen Werten' — no 'CRT > 400 µm' in it | [AT-M-016-S1.jpg](manual-run/AT-M-016-S1.jpg) |
| 23 | [AT-M-016/S2](#at-m-016s2) | pass | Click → dialog 'Fälle mit kritischen Werten' (Alle Patienten); entry 'EM-UKA-0002 1× IOD > 21 mmHg' — no CRT, no Visus (IOD-only case) | [AT-M-016-S2.jpg](manual-run/AT-M-016-S2.jpg) |
| 24 | [AT-M-016/S3](#at-m-016s3) | pass | 233 entries = N on the button; each pseudonym + '<n>× CRT/Visus/IOD'; no 'Höchster CRT'; all 233 equal the bundle reference incl. order (sum desc, pseudonym asc) | [AT-M-016-S3.jpg](manual-run/AT-M-016-S3.jpg) |
| 25 | [AT-M-016/S4](#at-m-016s4) | pass | Dialog → 'Vollständige Fallansicht' of EM-UKA-0002 → /case/pat-uka-002 'Pseudonym EM-UKA-0002' → 'Zurück' → 'Kohortenanalyse', same URL (/analysis), '233 Fälle mit kritischen Werten' | [AT-M-016-S4.jpg](manual-run/AT-M-016-S4.jpg) |
| 26 | [AT-M-016/S5](#at-m-016s5) | pass | IOD threshold 30 saved; after reload Aggregiert: '168 Fälle mit kritischen Werten' (< 233); dialog 168 entries, no EM-UKA-0002, 0 entries with 'IOD >' | [AT-M-016-S5.jpg](manual-run/AT-M-016-S5.jpg) |
| 27 | [AT-M-016/S6](#at-m-016s6) | pass | Compare Alle Patienten + AMD-Test + DR: red buttons 'Alle Patienten: 233', 'AMD-Test: 140', 'DR: 18 Fälle mit kritischen Werten'; DR dialog shows 'DR', 18 entries, all DR cases = reference | [AT-M-016-S6.jpg](manual-run/AT-M-016-S6.jpg) |
| 28 | [AT-M-016/S7](#at-m-016s7) | pass | N = 233 noted; Verläufe, CRT, 'Fälle mit kritischen Werten hervorheben' ticked → OD+OS panel 233 highlighted curves (= reference set), EM-UKA-0002 highlighted, legend 'Fälle mit kritischen Werten' | [AT-M-016-S7.jpg](manual-run/AT-M-016-S7.jpg) |
| 29 | [AT-M-015/S1](#at-m-015s1) | pass | emd-locale cleared, German, Aggregiert 'Alle Patienten': 'Diagnoseverteilung' = 15 horizontal bars (one per diagnosis), 0 pie elements; label 'Diabetische Retinopathie' in full; hint without 'Kuchenstücke' | [AT-M-015-S1.jpg](manual-run/AT-M-015-S1.jpg) |
| 30 | [AT-M-015/S2](#at-m-015s2) | pass | Hover longest bar (AMD) → tooltip 'Altersbedingte Makuladegeneration (267718000)' / 'Fälle: 181'; bar end on the axis = 181.0 | [AT-M-015-S2.jpg](manual-run/AT-M-015-S2.jpg) |
| 31 | [AT-M-015/S3](#at-m-015s3) | pass | Compare (Alle Patienten +) AMD-Test + DR: 'Diagnoseverteilung nach Kohorte' = horizontal bars per diagnosis and cohort in the legend colours, 0 pies; every bar value = bundle reference; DR tooltip 'Diabetische Retinopathie (312898008)' with 'AMD-Test – Fälle: 0', 'DR – Fälle: 19' | [AT-M-015-S3.jpg](manual-run/AT-M-015-S3.jpg) |
| 32 | [AT-M-015/S4](#at-m-015s4) | pass | 'English' on Aggregate (All patients): title 'Diagnosis Distribution', labels include 'Diabetic Retinopathy', not 'Diabetische Retinopathie'; longest bar tooltip 'Age-related macular degeneration (267718000)' / 'Cases: 181' | [AT-M-015-S4.jpg](manual-run/AT-M-015-S4.jpg) |
| 33 | [AT-M-015/S5](#at-m-015s5) | review | Layout width 1280 px (simulated): all diagnosis labels fully visible, 0 label/label and 0 label/bar overlaps in both cards; but in the single view the bar area shrinks to about 20 px (axis '0 200') | [AT-M-015-S5.jpg](manual-run/AT-M-015-S5.jpg) |
| 34 | [Z0-P01/S1](#z0-p01s1) | pass | Min 70 typed → Max empty (value '', placeholder 'Max'), no 120 | [Z0-P01-S1.jpg](manual-run/Z0-P01-S1.jpg) |
| 35 | [Z0-P01/S2](#z0-p01s2) | pass | Min 70, Max empty → 147 rows, ages 70–95; no validation message | [Z0-P01-S2.jpg](manual-run/Z0-P01-S2.jpg) |
| 36 | [Z0-P01/S3](#z0-p01s3) | pass | Min 70, typed 85 into Max without clearing → Max '85', 129 rows, ages 70–85 | [Z0-P01-S3.jpg](manual-run/Z0-P01-S3.jpg) |
| 37 | [Z0-P01/S4](#z0-p01s4) | pass | 'Zurücksetzen', Max 60 → Min empty, 33 rows, ages 51–60 | [Z0-P01-S4.jpg](manual-run/Z0-P01-S4.jpg) |
| 38 | [Z0-P02/S1](#z0-p02s1) | pass | Hover 'Gespeicherte Suchen (5)' → tooltip 'Gespeicherte Kohorten anzeigen und laden' | [Z0-P02-S1.jpg](manual-run/Z0-P02-S1.jpg) |
| 39 | [Z0-P02/S2](#z0-p02s2) | pass | Row Testkohorte: load button aria-label 'Kohorte „Testkohorte“ laden', hover tooltip the same; no 'Ausführen' | [Z0-P02-S2.jpg](manual-run/Z0-P02-S2.jpg) |
| 40 | [Z0-P02/S3](#z0-p02s3) | pass | Min '50' (245 Fälle) → load Testkohorte → Min '70', 'Geladene Kohorte: Testkohorte', 147 Fälle | [Z0-P02-S3.jpg](manual-run/Z0-P02-S3.jpg) |
| 41 | [Z0-P02/S4](#z0-p02s4) | pass | English: hover 'Saved Searches (5)' → tooltip 'Show and load saved cohorts' | [Z0-P02-S4.jpg](manual-run/Z0-P02-S4.jpg) |
| 42 | [Z0-P04/S1](#z0-p04s1) | pass | Min 70 → 'Kohorte analysieren': header 'Gefilterte Kohorte · Alter ≥ 70', 147 Fälle; Verläufe heading same, '147 Patient:innen · 147 Fälle'; no 'Keine Patient:innen…' | [Z0-P04-S1.jpg](manual-run/Z0-P04-S1.jpg) |
| 43 | [Z0-P04/S2](#z0-p04s2) | pass | Testkohorte loaded → 'Kohorte analysieren' → Verläufe heading 'Testkohorte', 147 Fälle = header 147 | [Z0-P04-S2.jpg](manual-run/Z0-P04-S2.jpg) |
| 44 | [Z0-P04/S3](#z0-p04s3) | pass | Filter Min 70: Verläufe → Aggregiert → Verläufe: header still 'Gefilterte Kohorte · Alter ≥ 70', 147 = 147 | [Z0-P04-S3.jpg](manual-run/Z0-P04-S3.jpg) |
| 45 | [Z0-P04/S4](#z0-p04s4) | pass | Heading 'Testkohorte' = text after 'Aktive Kohorte: '; no 'Outcomes', 'Gespeicherte Kohorte', 'Ad-hoc-Filter'; EN heading 'Testkohorte' | [Z0-P04-S4.jpg](manual-run/Z0-P04-S4.jpg) |
| 46 | [Z0-P04/S5](#z0-p04s5) | pass | Filter cohort heading 'Gefilterte Kohorte · Alter ≥ 70' = header; nav 'Analyse' → Verläufe heading 'Alle Patienten' | [Z0-P04-S5b.jpg](manual-run/Z0-P04-S5b.jpg) |
| 47 | [Z0-P04/S6](#z0-p04s6) | pass | Loaded unchanged → 'Aktive Kohorte: Testkohorte', Verläufe 'Testkohorte'; loaded + 'Weiblich' → 'Aktive Kohorte: Gefilterte Kohorte · Geschlecht: female · Alter ≥ 70' | [Z0-P04-S6.jpg](manual-run/Z0-P04-S6.jpg) |
| 48 | [Z0-P17/S1](#z0-p17s1) | pass | Analysis of Testkohorte: header 'Aktive Kohorte: Testkohorte' on Aggregiert and after opening Verläufe | [Z0-P04-S6a.jpg](manual-run/Z0-P04-S6a.jpg) |
| 49 | [Z0-P17/S2](#z0-p17s2) | pass | Min 70 → analysis: header starts with 'Aktive Kohorte: Gefilterte Kohorte' ('… · Alter ≥ 70') | [Z0-P04-S1.jpg](manual-run/Z0-P04-S1.jpg) |
| 50 | [Z0-P17/S3](#z0-p17s3) | pass | Testkohorte compared with Vergleichskohorte → header 'Aktive Kohorte: Testkohorte · verglichen mit: Vergleichskohorte' | [Z0-P17-S3.jpg](manual-run/Z0-P17-S3.jpg) |
| 51 | [Z0-P17/S4](#z0-p17s4) | pass | 'Analyse' from the navigation, no cohort → 'Aktive Kohorte: Alle Patienten' | [Z0-P04-S5b.jpg](manual-run/Z0-P04-S5b.jpg) |
| 52 | [Z0-P05/S1](#z0-p05s1) | pass | Verläufe of Testkohorte → 'Kohorten vergleichen': first option 'Alle Patienten (N=245 Patient:innen)' (= all 245 accessible cases) | [Z0-P05-S1.jpg](manual-run/Z0-P05-S1.jpg) |
| 53 | [Z0-P05/S2](#z0-p05s2) | pass | First open: 'Alle Patienten' ticked, '2 Kohorten verglichen · Testkohorte, Alle Patienten', legend both | [Z0-P05-S1.jpg](manual-run/Z0-P05-S1.jpg) |
| 54 | [Z0-P05/S3](#z0-p05s3) | pass | Untick 'Alle Patienten' → unchecked; '2 Kohorten verglichen' gone; header 'Aktive Kohorte: Testkohorte' | [Z0-P05-S3.jpg](manual-run/Z0-P05-S3.jpg) |
| 55 | [Z0-P05/S4](#z0-p05s4) | pass | English → 'Compare cohorts' → first option 'All patients (N=245 patients)' | [Z0-P05-S4.jpg](manual-run/Z0-P05-S4.jpg) |
| 56 | [Z0-P22/S1](#z0-p22s1) | pass | 'Analyse' from the navigation: header selector 'Kohorte wählen' with Alle Patienten, Alterskohorte, AMD-Test, DR, Testkohorte, Vergleichskohorte | [Z0-P22-S1.jpg](manual-run/Z0-P22-S1.jpg) |
| 57 | [Z0-P22/S2](#z0-p22s2) | pass | Choose 'Testkohorte' → Verläufe heading 'Testkohorte', '147 Patient:innen' = header 147 | [Z0-P22-S2.jpg](manual-run/Z0-P22-S2.jpg) |
| 58 | [Z0-P22/S3](#z0-p22s3) | pass | On Verläufe of Testkohorte choose 'Vergleichskohorte' → Aggregiert header 'Aktive Kohorte: Vergleichskohorte', 33 Fälle = Kohortenbildung 33 | [Z0-P22-S3.jpg](manual-run/Z0-P22-S3.jpg) |
| 59 | [Z0-P22/S4](#z0-p22s4) | pass | Testkohorte vs Alle Patienten, then 'Vergleichskohorte' in 'Kohorte wählen' → legend Vergleichskohorte + Alle Patienten, no Testkohorte | [Z0-P22-S4.jpg](manual-run/Z0-P22-S4.jpg) |
| 60 | [Z0-P06/S1](#z0-p06s1) | pass | x 'Anzahl Behandlungen' + IQR off → Kohortenbildung → load Testkohorte → 'Kohorte analysieren' → Verläufe: x 'Anzahl Behandlungen' selected, IQR unticked | [Z0-P06-S1.jpg](manual-run/Z0-P06-S1.jpg) |
| 61 | [Z0-P06/S2](#z0-p06s2) | pass | Same settings → Kohortenbildung → analysis of Vergleichskohorte → Verläufe: 'Anzahl Behandlungen' selected, IQR unticked | [Z0-P06-S2.jpg](manual-run/Z0-P06-S2.jpg) |
| 62 | [Z0-P06/S3](#z0-p06s3) | pass | Same settings → Aggregiert → Verläufe: 'Anzahl Behandlungen' selected, IQR unticked | [Z0-P06-S3.jpg](manual-run/Z0-P06-S3.jpg) |
| 63 | [Z0-P23/S1](#z0-p23s1) | pass | Aggregiert: 'Kohorten vergleichen' at the same position as on Verläufe (left 1619, top 352, 193 × 38 px); drawer with 'Testkohorte (N=147) · Basis-Kohorte (fest)' | [Z0-P23-S1.jpg](manual-run/Z0-P23-S1.jpg) |
| 64 | [Z0-P23/S2](#z0-p23s2) | pass | Testkohorte vs Vergleichskohorte on Aggregiert: legend with N=147 / N=33; 'Diagnoseverteilung nach Kohorte' 2 bar series; 'Alter vs. Visus nach Kohorte' 2 series 'Testkohorte', 'Vergleichskohorte' | [Z0-P23-S2.jpg](manual-run/Z0-P23-S2.jpg) |
| 65 | [Z0-P23/S3](#z0-p23s3) | pass | 'Einzelne Kohorte anzeigen' → no Vergleichskohorte legend; single-cohort charts ('Diagnoseverteilung', 'Alter vs. Visus (letzter Messwert)') | [Z0-P23-S3.jpg](manual-run/Z0-P23-S3.jpg) |
| 66 | [Z0-P23/S4](#z0-p23s4) | pass | Compare on Aggregiert → Verläufe '2 Kohorten verglichen · Testkohorte, Vergleichskohorte' → back on Aggregiert legend still 'Vergleichskohorte (N=33 …)' | [Z0-P23-S4.jpg](manual-run/Z0-P23-S4.jpg) |
| 67 | [Z0-P23/S5](#z0-p23s5) | pass | Legend colours Testkohorte rgb(4,120,87) (#047857), Vergleichskohorte rgb(180,83,9) (#b45309) on both Aggregiert and Verläufe | [Z0-P23-S4.jpg](manual-run/Z0-P23-S4.jpg) |
| 68 | [Z0-P23/S6](#z0-p23s6) | pass | Verläufe (Absolut): 'Visus (logMAR)' / 'Netzhautdicke (µm)'; case view EM-UKA-0001: left 'Visus (logMAR)', right 'Netzhautdicke (µm)' | [Z0-P23-S6.jpg](manual-run/Z0-P23-S6.jpg) |
| 69 | [Z0-P23/S7](#z0-p23s7) | pass | Median named 'Kohorten-Median CRT' on Verläufe CRT and in the case view with Testkohorte ticked | [Z0-P23-S7.jpg](manual-run/Z0-P23-S7.jpg) |
| 70 | [Z0-P23/S8](#z0-p23s8) | pass | Tooltips: Aggregiert 'Alter: 74 J.' + 'Visus: 0,39'; Verläufe 'Tage seit Baseline: 393' + 'IQR: 0,35 – 0,65', 'Kohorten-Median Visus: 0,45'; case '6,2 Monate seit Erstvisite' + 'Label: Wert' rows | [Z0-P23-S8.jpg](manual-run/Z0-P23-S8.jpg) |
| 71 | [Z0-P23/S9](#z0-p23s9) | pass | Aggregiert, Verläufe, case view: button 'Kohorten vergleichen'; first option 'Alle Patienten (N=245 Patient:innen)'; '<Name> (N=<n> Patient:innen)'; same order | [Z0-P23-S9.jpg](manual-run/Z0-P23-S9.jpg) |
| 72 | [Z0-P23/S10](#z0-p23s10) | pass | EM-UKA-0001: no 'Kohorten-Referenz anzeigen', no 'Kohorte…' legend; panel 0 ticked, max 1, Alle Patienten + cohorts with the case; Testkohorte → 'Kohorten-Median Visus'; EM-UKA-0007 still ticked; untick → no 'Kohorte…' legend | [Z0-P23-S10.jpg](manual-run/Z0-P23-S10.jpg) |
| 73 | [Z0-P23/S11](#z0-p23s11) | review | Panels alike (384 px drawer, checkbox accent-blue-600, square swatches, '<Name> (N=<n> Patient:innen)', same order); hints 'Bis zu 4 Kohorten auswählen' / 'Genau 1 Kohorte auswählen (…)'; Dunkel: all 3 panels oklch(0.278 …), labels oklch(0.95 …) — as rounds 2/3 (T1: pass) | [Z0-P23-S11.jpg](manual-run/Z0-P23-S11.jpg) |
| 74 | [Z0-P23/S12](#z0-p23s12) | pass | Alle Patienten (245), Visus, Individuelle Kurven on: IQR off → 144 ms, on → 169 ms | [Z0-P23-S12.jpg](manual-run/Z0-P23-S12.jpg) |
| 75 | [Z0-P23/S13](#z0-p23s13) | review | Dunkel: chart cards radius 12 px, same border/background, titles 16 px/600 (case view also 14 px/600); grid #374151; ticks #9ca3af 11 px (case view also 10/9 px); Visus #10b981, CRT #8b5cf6 everywhere; median same colour in OD/OS/OD+OS; case-view cohort median lighter (#6ee7b7/#c4b5fd) | [Z0-P23-S13.jpg](manual-run/Z0-P23-S13.jpg) |
| 76 | [Z0-P23/S14](#z0-p23s14) | pass | CRT Δ: x 0 200 … 800, y -50 0 50; Visus Δ: x 0 250 … 1000 / 0 200 … 800, y -1 -0,5 0 0,5 1; max 1 decimal | [Z0-P23-S14.jpg](manual-run/Z0-P23-S14.jpg) |
| 77 | [Z0-P23/S15](#z0-p23s15) | pass | CRT, Individuelle Kurven on: every curve/point/band either inside the plot or clipped by a clip rect equal to the plot (Absolut, Δ, Δ %) | [Z0-P23-S14.jpg](manual-run/Z0-P23-S14.jpg) |
| 78 | [Z0-P23/S16](#z0-p23s16) | pass | DE tooltips/ticks with decimal comma ('0,39', '0,35 – 0,65', '6,2 Monate', '0,25'); EN with point ('0.39', '0.34 – 0.65', '0.41', '0.25') | [Z0-P23-S16.jpg](manual-run/Z0-P23-S16.jpg) |
| 79 | [Z0-P23/S17](#z0-p23s17) | pass | Alter ≥ 70 filter cohort, Aggregiert → drawer 'Gefilterte Kohorte · Alter ≥ 70 (N=147) · Basis-Kohorte (fest)'; with 'Alle Patienten': legend both with counts, also on Verläufe | [Z0-P23-S17.jpg](manual-run/Z0-P23-S17.jpg) |
| 80 | [Z0-P23/S18](#z0-p23s18) | pass | Drawer and 'Kohorte wählen': Alle Patienten, Gefilterte Kohorte · Alter ≥ 70, Alterskohorte, AMD-Test, DR, Testkohorte, Vergleichskohorte; EN 'All patients', 'Filtered cohort · Age ≥ 70' …; Testkohorte → filter entry: header and legend as expected | [Z0-P23-S18.jpg](manual-run/Z0-P23-S18.jpg) |
| 81 | [Z0-P23/S19](#z0-p23s19) | pass | 'Tag' and 'Behandlung #' below the time-range slider in all 3 cards (title 1073–1087 px, slider bottom 1070, ticks bottom 1041, legend top 1102); no overlap; also with Testkohorte vs Alle Patienten | [Z0-P23-S19.jpg](manual-run/Z0-P23-S19.jpg) |
| 82 | [Z0-P26/S1](#z0-p26s1) | pass | Aggregiert of Testkohorte → 'Kohorten vergleichen': first option 'Alle Patienten (N=245)', ticked | [Z0-P26-S1.jpg](manual-run/Z0-P26-S1.jpg) |
| 83 | [Z0-P26/S2](#z0-p26s2) | pass | Close the drawer → legend 'Testkohorte (N=147 …)', 'Alle Patienten (N=245 …)'; 'Diagnoseverteilung nach Kohorte' 2 cohorts | [Z0-P26-S4.jpg](manual-run/Z0-P26-S4.jpg) |
| 84 | [Z0-P26/S3](#z0-p26s3) | pass | Comparison 'Alle Patienten (N=245)' = case-view selector 'Vergleichskohorte wählen' 'Alle Patienten (N=245 Patient:innen)' | [Z0-P23-S10.jpg](manual-run/Z0-P23-S10.jpg) |
| 85 | [Z0-P26/S4](#z0-p26s4) | pass | 'Alter vs. Visus nach Kohorte': Testkohorte series drawn after (on top of) Alle Patienten; 147 green points visible | [Z0-P26-S4.jpg](manual-run/Z0-P26-S4.jpg) |
| 86 | [Z0-P26/S5](#z0-p26s5) | pass | Testkohorte vs Vergleichskohorte, tick 'Alle Patienten', untick 'Vergleichskohorte' → Testkohorte drawn on top of Alle Patienten | [Z0-P26-S5.jpg](manual-run/Z0-P26-S5.jpg) |
| 87 | [Z0-P26/S6](#z0-p26s6) | pass | Each of the 147 Testkohorte points is centred in an Alle Patienten point (distance 0 px, Ø 12 vs 15 px); visible ring = orange #b45309 = legend colour | [Z0-P26-S4.jpg](manual-run/Z0-P26-S4.jpg) |
| 88 | [Z0-P03/S1](#z0-p03s1) | pass | CRT, Δ (default): y title 'CRT-Veränderung zum Ausgangswert (µm)' in all 3 cards | [Z0-P03-S1.jpg](manual-run/Z0-P03-S1.jpg) |
| 89 | [Z0-P03/S2](#z0-p03s2) | pass | Δ % → 'CRT-Veränderung zum Ausgangswert (%)' | [Z0-P03-S2.jpg](manual-run/Z0-P03-S2.jpg) |
| 90 | [Z0-P03/S3](#z0-p03s3) | pass | Absolut (µm) → 'Netzhautdicke (µm)' | [Z0-P03-S3.jpg](manual-run/Z0-P03-S3.jpg) |
| 91 | [Z0-P03/S4](#z0-p03s4) | pass | Metric tab Visus (Δ) → 'Visus-Veränderung zum Ausgangswert (logMAR)' | [Z0-P03-S4.jpg](manual-run/Z0-P03-S4.jpg) |
| 92 | [Z0-P03/S5](#z0-p03s5) | pass | Hover ⓘ 'Erläuterung der Y-Achse' → 'Ausgangswert = erste Messung der jeweiligen Kennzahl je Auge. …' | [Z0-P03-S5.jpg](manual-run/Z0-P03-S5.jpg) |
| 93 | [Z0-P03/S6](#z0-p03s6) | pass | English, CRT (Δ): 'CRT change from baseline (µm)' | [Z0-P03-S6.jpg](manual-run/Z0-P03-S6.jpg) |
| 94 | [Z0-P03/S7](#z0-p03s7) | pass | 2 metrics × 3 y settings × 2 languages × 3 cards: icon top-left at the upper end of the y-axis, no overlap with title/ticks/plot; title fully inside card with ')' | [Z0-P03-S7.jpg](manual-run/Z0-P03-S7.jpg) |
| 95 | [Z0-P08/S1](#z0-p08s1) | pass | Testkohorte vs Vergleichskohorte, CRT, x 'Anzahl Behandlungen': hover x = 5 → tooltip heading 'Anzahl Behandlungen: 5' | [Z0-P08-S1.png](manual-run/Z0-P08-S1.png) |
| 96 | [Z0-P08/S2](#z0-p08s2) | pass | Row 'Testkohorte · Median: -10,17 µm' in rgb(4,120,87) = legend colour of Testkohorte | [Z0-P08-S1.png](manual-run/Z0-P08-S1.png) |
| 97 | [Z0-P08/S3](#z0-p08s3) | pass | Active median dot at x = 5 exactly (dot centre 428 = tick '5' 428); median vertices only at whole treatment numbers (0, 1, 2, …), none between 4 and 5 | [Z0-P08-S1.png](manual-run/Z0-P08-S1.png) |
| 98 | [Z0-P08/S4](#z0-p08s4) | pass | X 'Tage seit Baseline' → tooltip heading 'Tage seit Baseline: 303' | [Z0-P08-S4.png](manual-run/Z0-P08-S4.png) |
| 99 | [Z0-P08/S5](#z0-p08s5) | pass | Hovered median point: active dot r 4 with white 2-px ring (median otherwise without dots) = case view active dot; tooltip box 'rounded-lg shadow-lg px-3 py-2 text-xs border' in both | [Z0-P08-S5b.png](manual-run/Z0-P08-S5b.png) |
| 100 | [Z0-P20/S1](#z0-p20s1) | pass | Hover a per-patient point → 'Tage seit Baseline: 461 · Patient: EM-UKA-0012 · Visus-Veränderung … -0,49 · Klicken öffnet die Einzelfallansicht' | [Z0-P20-S1.png](manual-run/Z0-P20-S1.png) |
| 101 | [Z0-P20/S2](#z0-p20s2) | pass | Hovered per-patient curve: cursor 'pointer' | [Z0-P20-S1.png](manual-run/Z0-P20-S1.png) |
| 102 | [Z0-P20/S3](#z0-p20s3) | pass | English: tooltip ends 'Click to open the case view' | [Z0-P20-S3.png](manual-run/Z0-P20-S3.png) |
| 103 | [Z0-P09/S1](#z0-p09s1) | review | Testkohorte: the count is a button '139 Fälle mit kritischen Werten' — but the text '(CRT > 400 µm)' no longer exists (removed by the AT-M-016 fix) | [Z0-P09-S1.jpg](manual-run/Z0-P09-S1.jpg) |
| 104 | [Z0-P09/S2](#z0-p09s2) | review | Click → list 'Fälle mit kritischen Werten' (Testkohorte), 139 entries = N; entries show pseudonym + '<n>× CRT > 400 µm / Visus < 0.1 / IOD > 21 mmHg' — no highest CRT value in µm (AT-M-016 design) | [Z0-P09-S2.jpg](manual-run/Z0-P09-S2.jpg) |
| 105 | [Z0-P09/S3](#z0-p09s3) | pass | 'Vollständige Fallansicht' in the first entry → /case/pat-ukm-0040, 'Pseudonym EM-UKM-0040' | [Z0-P09-S3.jpg](manual-run/Z0-P09-S3.jpg) |
| 106 | [Z0-P09/S4](#z0-p09s4) | pass | 'Zurück' → 'Kohortenanalyse' with 'Aktive Kohorte: Testkohorte' | [Z0-P09-S4.jpg](manual-run/Z0-P09-S4.jpg) |
| 107 | [Z0-P12/S1](#z0-p12s1) | pass | Verläufe CRT → 'Diagramm-Anzeige': checkbox 'Fälle mit kritischen Werten hervorheben', unticked by default | [Z0-P12-S1.jpg](manual-run/Z0-P12-S1.jpg) |
| 108 | [Z0-P12/S2](#z0-p12s2) | pass | Ticked → OD+OS panel 139 highlighted per-patient curves = '139 Fälle mit kritischen Werten'; legend 'Fälle mit kritischen Werten' | [Z0-P12-S2.jpg](manual-run/Z0-P12-S2.jpg) |
| 109 | [Z0-P12/S3](#z0-p12s3) | pass | Click a point of the first highlighted curve (EM-UKA-0011) → /case/pat-uka-011; CRT chart has a value above 400 µm ('1× CRT > 400 µm') | [Z0-P12-S3.jpg](manual-run/Z0-P12-S3.jpg) |
| 110 | [Z0-P19/S1](#z0-p19s1) | pass | 'Rohdaten anzeigen': 2282 rows, every 'Pseudonym' cell is a link (<a href='/case/pat-…'>) | [Z0-P19-S1.jpg](manual-run/Z0-P19-S1.jpg) |
| 111 | [Z0-P19/S2](#z0-p19s2) | pass | Click 'EM-UKA-0001' in the first row → /case/pat-uka-001, 'Pseudonym EM-UKA-0001' | [Z0-P19-S2.jpg](manual-run/Z0-P19-S2.jpg) |
| 112 | [Z0-P19/S3](#z0-p19s3) | pass | 'CSV exportieren' → outcomes-cohort-2026-12-11.csv, column 'Pseudonym' plain text ('"EM-UKA-0001"'), 0 values with link markup | [Z0-P19-S1.jpg](manual-run/Z0-P19-S1.jpg) |
| 113 | [Z0-P13/S1](#z0-p13s1) | pass | Individuelle Kurven on: 'Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.' directly above the charts | [Z0-P13-S1.jpg](manual-run/Z0-P13-S1.jpg) |
| 114 | [Z0-P13/S2](#z0-p13s2) | pass | Individuelle Kurven and Streupunkte off: 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.' | [Z0-P13-S2.jpg](manual-run/Z0-P13-S2.jpg) |
| 115 | [Z0-P13/S3](#z0-p13s3) | pass | English, per-patient curves on: 'Click a curve or a measurement point to open the case view.' directly above the chart | [Z0-P20-S3.png](manual-run/Z0-P20-S3.png) |
| 116 | [Z0-P11/S1](#z0-p11s1) | pass | Button 'Hilfe' with accessible name 'Hilfe zu Verläufen' 8 px right of 'Diagramm-Anzeige' | [Z0-P11-S2.jpg](manual-run/Z0-P11-S2.jpg) |
| 117 | [Z0-P11/S2](#z0-p11s2) | pass | Dialog 'Hilfe zu Verläufen' with sections Einzelfallansicht öffnen, Kohorten vergleichen, Diagramm-Anzeige, Rohdaten anzeigen | [Z0-P11-S2.jpg](manual-run/Z0-P11-S2.jpg) |
| 118 | [Z0-P11/S3](#z0-p11s3) | pass | Escape → dialog closed, focus on 'Hilfe zu Verläufen' | [Z0-P11-S2.jpg](manual-run/Z0-P11-S2.jpg) |
| 119 | [Z0-P11/S4](#z0-p11s4) | pass | English: 'Help on trajectories' opens dialog 'Help on trajectories' | [Z0-P11-S4.jpg](manual-run/Z0-P11-S4.jpg) |
| 120 | [Z0-P15/S1](#z0-p15s1) | pass | Case EM-UKA-0011 (many visus values): second chart 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)' | [Z0-P15-S1.jpg](manual-run/Z0-P15-S1.jpg) |
| 121 | [Z0-P15/S2](#z0-p15s2) | pass | 'Kohorten vergleichen' → 'Alle Patienten' → title unchanged 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)' | [Z0-P15-S2.jpg](manual-run/Z0-P15-S2.jpg) |
| 122 | [Z0-P15/S3](#z0-p15s3) | pass | English: 'Change in visual acuity and CRT from baseline (first measurement of each)' | [Z0-P15-S3.jpg](manual-run/Z0-P15-S3.jpg) |
| 123 | [Z0-P15/S4](#z0-p15s4) | review | Before: legend 'CRT %', 'Visus %', axis '%'; with 'Alle Patienten': same entries + 4 'Kohorten-…' reference entries, axis '%' — as rounds 2/3 (T1: pass) | [Z0-P15-S2.jpg](manual-run/Z0-P15-S2.jpg) |
| 124 | [Z0-P14/S1](#z0-p14s1) | pass | EM-UKA-0001 panel: button 'Vollständige Fallansicht' in the header row right of the pseudonym; tooltip 'Einzelfallansicht mit Verläufen und Vergleich mit einer Kohorte öffnen' | [Z0-P14-S1.jpg](manual-run/Z0-P14-S1.jpg) |
| 125 | [Z0-P14/S2](#z0-p14s2) | pass | Panel text 'In der vollständigen Fallansicht können Sie diesen Fall mit einer Kohorte vergleichen.' | [Z0-P14-S1.jpg](manual-run/Z0-P14-S1.jpg) |
| 126 | [Z0-P14/S3](#z0-p14s3) | review | 'Vollständige Fallansicht' → /case/pat-uka-001; selection opened by 'Kohorten vergleichen', panel titled 'Vergleichskohorte wählen' — as rounds 2/3 (T1: pass) | [Z0-P14-S3.jpg](manual-run/Z0-P14-S3.jpg) |
| 127 | [Z0-P24/S1](#z0-p24s1) | pass | Hover first 'Bestätigen' → 'Markiert diesen Messwert als geprüft und korrekt. Die Markierung gilt nur für Ihr Benutzerkonto. Die Daten im Quellsystem werden nicht verändert.' | [Z0-P24-S1.png](manual-run/Z0-P24-S1.png) |
| 128 | [Z0-P24/S2](#z0-p24s2) | pass | Hover 'Von Analysen ausschließen' → '… nicht mehr berücksichtigt. Der Ausschluss gilt nur für Ihr Benutzerkonto und ist jederzeit rückgängig zu machen …' | [Z0-P24-S2.png](manual-run/Z0-P24-S2.png) |
| 129 | [Z0-P24/S3](#z0-p24s3) | pass | Tab onto the button → tooltip shown, focus ring; aria-describedby → same text ('gilt nur für Ihr Benutzerkonto') | [Z0-P24-S3.png](manual-run/Z0-P24-S3.png) |
| 130 | [Z0-P24/S4](#z0-p24s4) | pass | EN: hover 'Exclude from analyses' → '… The exclusion applies to your user account only …' | [Z0-P24-S4.png](manual-run/Z0-P24-S4.png) |
| 131 | [Z0-P25/S1](#z0-p25s1) | pass | AB oklch(0.929 0.013 255.5) slate, UB oklch(0.901 0.058 230.9) sky — differ from each other, from 'auffällig' amber oklch(0.987 0.022 95.3) and from the red 'Kritisch' family | [Z0-P25-S1.jpg](manual-run/Z0-P25-S1.jpg) |
| 132 | [Z0-P25/S2](#z0-p25s2) | pass | Badge 'AB' aria-label 'Therapieabbrecher', title 'Therapieabbrecher – 1036 Tage ohne Behandlung'; 'UB' aria-label 'Therapieunterbrecher', title '… – 291 Tage ohne Behandlung' | [Z0-P25-S1.jpg](manual-run/Z0-P25-S1.jpg) |
| 133 | [Z0-P25/S3](#z0-p25s3) | pass | EM-UKA-0001 (UB, 5 auffällige values): 'Therapieunterbrecher (291d)' sky-blue vs amber 'auffällig' pills — clearly different | [Z0-P25-S1.jpg](manual-run/Z0-P25-S1.jpg) |
| 134 | [Z0-P16/S1](#z0-p16s1) | pass | Region 'Filterkriterien' (section role=region) contains Zeitraum, Pseudonym suchen…, and (expanded) Prüfstatus, Zentrum, Therapiestatus, CRT-Wert; no filter control of the list outside | [Z0-P16-S1.jpg](manual-run/Z0-P16-S1.jpg) |
| 135 | [Z0-P16/S2](#z0-p16s2) | pass | Exactly 1 control 'Kohorte' (select), directly left of the region 'Filterkriterien' | [Z0-P16-S1.jpg](manual-run/Z0-P16-S1.jpg) |
| 136 | [Z0-P16/S3](#z0-p16s3) | pass | Kohorte 'Testkohorte' + Therapiestatus 'Therapieunterbrecher' → '24 gefiltert / 147 Fälle', all 24 carry 'UB' | [Z0-P16-S3.jpg](manual-run/Z0-P16-S3.jpg) |
| 137 | [Z0-P18/S1](#z0-p18s1) | pass | 'Fall öffnen (Pseudonym)' in the navigation on Startseite, Kohortenbildung, Analyse and Datenqualität | [Z0-P18-S1.jpg](manual-run/Z0-P18-S1.jpg) |
| 138 | [Z0-P18/S2](#z0-p18s2) | pass | On 'Analyse': typed 'EM-UKM-0' → 45 suggestions; chose 'EM-UKM-0003' → /case/pat-ukm-0003 | [Z0-P18-S2.jpg](manual-run/Z0-P18-S2.jpg) |
| 139 | [Z0-P18/S3](#z0-p18s3) | pass | forscher1 (UKA only): 'EM-UKC-0' → 'Kein Fall gefunden' | [Z0-P18-S3.jpg](manual-run/Z0-P18-S3.jpg) |
| 140 | [AT-ANL-002-01](#at-anl-002-01) | pass | Testkohorte Verläufe (Visus, Absolut): axes 'Tag' / 'Visus (logMAR)'; day-0 median OD 0,57 / OS 0,59 = reference 0.569 / 0.585 from the bundles | [AT-ANL-002-01.png](manual-run/AT-ANL-002-01.png) |
| 141 | [AT-ANL-002-02](#at-anl-002-02) | pass | Verläufe Testkohorte vs Vergleichskohorte: per panel 2 medians + 2 IQR bands (#047857 / #b45309); legend 'Testkohorte (N=147 Patient:innen)', 'Vergleichskohorte (N=33 Patient:innen)' | [AT-ANL-002-02.jpg](manual-run/AT-ANL-002-02.jpg) |
| 142 | [AT-DAT-001-01](#at-dat-001-01) | pass | forscher1 login → '/' landing 'Willkommen, Anna Müller.' with data overview; via nav to /cohort and back with 'Startseite' → same landing page | [AT-DAT-001-01.jpg](manual-run/AT-DAT-001-01.jpg) |
| 143 | [AT-DAT-002-01](#at-dat-002-01) | pass | Landing lists UKA Aachen (NRW), UKC Chemnitz (SN), UKG Greifswald (MV), UKL Leipzig (SN), UKM Münster (NRW), UKT Tübingen (Baden-Württemberg) = the 6 Organization resources; '6 Angeschlossene Zentren / 6 online' | [AT-DAT-002-01.jpg](manual-run/AT-DAT-002-01.jpg) |
| 144 | [AT-DAT-003-01](#at-dat-003-01) | pass | Per site Fälle/date = bundles: UKA 35/08.04.26, UKC 45/24.04.26, UKG 45/28.04.26, UKL 45/03.04.26, UKM 45/05.04.26, UKT 30/08.04.26; totals 245 Fälle, 8.171 Messwerte, 129 OCT, 245/1775 | [AT-DAT-003-01.jpg](manual-run/AT-DAT-003-01.jpg) |
| 145 | [AT-DAT-003-02](#at-dat-003-02) | not testable | Seed delivers a total (1775 Patient resources): '14 % · 245 / 1775 Patienten'; the 'no total delivered' variant needs other bundles in /data — as rounds 2/3 | — |
| 146 | [AT-DAT-004-01](#at-dat-004-01) | review | Landing shows per-site date (08.04.26 …) = bundle meta.lastUpdated; no DSF log and no way to trigger a new provisioning in the container — steps 2 (DSF-log comparison) and 3 not executable | [AT-DAT-003-01.jpg](manual-run/AT-DAT-003-01.jpg) |
| 147 | [AT-DAT-004-02](#at-dat-004-02) | not testable | A failed DSF provisioning cannot be simulated in the container (static seed, no DSF connector) | — |
| 148 | [AT-FALL-001-01](#at-fall-001-01) | pass | Testkohorte Detailansicht row 'EM-UKA-0011' → /case/pat-uka-011, header 'Pseudonym EM-UKA-0011' | [AT-FALL-001-01.jpg](manual-run/AT-FALL-001-01.jpg) |
| 149 | [AT-FALL-002-01](#at-fall-002-01) | pass | EM-UKA-0011: only the pseudonym; no birth date (only 'Alter: 86 Jahre'); URL /case/pat-uka-011; title 'emd-app'; FHIR Patient has no name/address (identifier = pseudonym) | [AT-FALL-001-01.jpg](manual-run/AT-FALL-001-01.jpg) |
| 150 | [AT-FALL-003-01](#at-fall-003-01) | pass | 17 IVI procedures 2024-03-05…2026-01-24 = UI 'Intravitreale Injektionen (17)' (identical dates, ascending); Behandlungsverlauf from 21.02.24; header '85 Kontakte' (= 68 Observation + 17 Procedure; round 3: 86) | [AT-FALL-001-01.jpg](manual-run/AT-FALL-001-01.jpg) |
| 151 | [AT-FALL-004-01](#at-fall-004-01) | review | Single values, Δ chart, summary cards present; Δ recomputed: 12.12.2024 'Visus %: 62,1%' / 'CRT %: -15,9%' = reference; reference lines 'Visus Ø 0.51' / 'CRT Ø 360' ≠ this eye (0.360 logMAR / 318.9 µm) — as rounds 2/3 (T1: pass, known Z0-R1-D8) | [AT-FALL-004-01.png](manual-run/AT-FALL-004-01.png) |
| 152 | [AT-FALL-005-01](#at-fall-005-01) | pass | FHIR: CRT > 400 = 1, IOD > 21 = 5 → header 'Kritische Überschreitungen: 1× CRT > 400 µm 5× IOD > 21 mmHg'; red dashed 'Kritisch' line | [AT-FALL-001-01.jpg](manual-run/AT-FALL-001-01.jpg) |
| 153 | [AT-FALL-006-01](#at-fall-006-01) | review | EM-UKA-0011 with 'Vergleichskohorte: Testkohorte (N=147)': case values plus 'Kohorten-Median …' and 'Kohorten-IQR … (25.–75. Perz.)' in all charts; method named; aggregate values not recomputed — as rounds 2/3 (T1: pass) | [AT-FALL-006-01.jpg](manual-run/AT-FALL-006-01.jpg) |
| 154 | [AT-KOH-001-01](#at-koh-001-01) | not testable | Admin /settings has no cohort filter configuration (sections: 2FA, TOTP/Sitzungstoken, Therapieunterbrechung, Klinische Schwellenwerte, Plausibilitätsbereiche, Datenquelle, Issues exportieren) — as rounds 2/3 | [AT-KOH-001-01.jpg](manual-run/AT-KOH-001-01.jpg) |
| 155 | [AT-KOH-001-02](#at-koh-001-02) | review | Offered filters: Diagnose, Geschlecht, Zentren, Alter, Visus, Netzhautdicke (+ Schnellauswahl); extended: Diagnose-Untertyp, Komorbiditäten, HbA1c, Wirkstoff/Medikament, Lateralität — each maps to data in the bundles; no Kerndatensatz feature list to compare — as rounds 2/3 (T1: pass) | [AT-KOH-001-02.jpg](manual-run/AT-KOH-001-02.jpg) |
| 156 | [AT-KOH-002-01](#at-koh-002-01) | fail | Visus 0,5–0,6 → 20 Fälle = reference 20 (identical set; boundaries 0,50 and 0,60 included); but no time-period/date range filter exists (0 date inputs, no 'Zeitraum') | [AT-KOH-002-01.jpg](manual-run/AT-KOH-002-01.jpg) |
| 157 | [AT-KOH-002-02](#at-koh-002-02) | pass | AMD → 149; AMD + DR → 168; + Weiblich + UKA + UKC → 39 — all equal the reference sets from the bundle Conditions | [AT-KOH-002-02.jpg](manual-run/AT-KOH-002-02.jpg) |
| 158 | [AT-KOH-002-03](#at-koh-002-03) | review | Alter 80–70 → 'Untergrenze darf die Obergrenze nicht überschreiten', no query (245); 'abc' in Visus Min → 'Bitte eine Zahl eingeben.', aria-invalid, no query (245) — fixed since round 3; date-format case not testable (no date fields, see AT-KOH-002-01) | [AT-KOH-002-03.jpg](manual-run/AT-KOH-002-03.jpg) |
| 159 | [AT-KOH-003-01](#at-koh-003-01) | pass | Cohorts match the bundle reference exactly: Visus 0,5–0,6 → 20 (same set); AMD+DR+W+UKA/UKC → 39 (same set); Testkohorte (Alter ≥ 70) → 147 = reference 147 | [AT-KOH-002-02.jpg](manual-run/AT-KOH-002-02.jpg) |
| 160 | [AT-KOH-003-02](#at-koh-003-02) | fail | Level 1 'Testkohorte:W' saved (84 of 147, subset); level 2 filters to 9 (W, ≥ 70, Aachen) but 'Testkohorte:W:UKA' cannot be saved: 'Name darf nur einen Doppelpunkt enthalten', button disabled | [AT-KOH-003-02.jpg](manual-run/AT-KOH-003-02.jpg) |
| 161 | [AT-KOH-003-03](#at-koh-003-03) | pass | Alter Min 110 → 'Kohorte: 0 Fälle · von 245 Gesamtfällen', table header only, CSV/JSON/'Kohorte analysieren' disabled, no error | [AT-KOH-003-03.jpg](manual-run/AT-KOH-003-03.jpg) |
| 162 | [AT-KOH-004-01](#at-koh-004-01) | pass | Saved 'Testkohorte:W' (W, Alter ≥ 70); logout + login; load → 'Geladene Kohorte: Testkohorte:W', Weiblich ticked, Alter Min 70, 84 Fälle | [AT-KOH-004-01.jpg](manual-run/AT-KOH-004-01.jpg) |
| 163 | [AT-KOH-004-02](#at-koh-004-02) | pass | Empty name → 'Kohorte speichern' disabled; existing name 'Testkohorte' → 'Dieser Name ist bereits vergeben', button disabled, Enter saves nothing (still 6) | [AT-KOH-004-02.jpg](manual-run/AT-KOH-004-02.jpg) |
| 164 | [AT-KOH-005-01](#at-koh-005-01) | pass | 6 definitions listed; toggle alternates 'Nach Datum' (newest first) and 'Nach Name' (A→Z) — no name descending / date ascending; loading works — T1 rounds 2/3 accepted the toggle (pass) | [AT-KOH-005-01.jpg](manual-run/AT-KOH-005-01.jpg) |
| 165 | [AT-KOH-006-01](#at-koh-006-01) | not testable | Re-execution needs a data update with changed test data (replacing the bundles in the container volume, host access) — as rounds 2/3 | — |
| 166 | [AT-KOH-007-01](#at-koh-007-01) | pass | forscher1 export: CSV 35 rows, JSON 35 objects, only UKA/org-uka, pseudonyms only; no names/addresses/case numbers — JSON contains the exact birthDate (indirect identifier), as rounds 2/3 | [AT-KOH-007-01.jpg](manual-run/AT-KOH-007-01.jpg) |
| 167 | [AT-QUAL-009-01](#at-qual-009-01) | pass | t = 120 / t' = 365 → 54 UB / 184 AB / 7 active = reference; t → 200 saved → 53 / 184 / 8 = reference for 200; criterion shown in Settings and badge tooltip ('Therapieunterbrecher – 291 Tage ohne Behandlung'); restored 120 | [AT-QUAL-009-01.jpg](manual-run/AT-QUAL-009-01.jpg) |
| 168 | [AT-QUAL-010-01](#at-qual-010-01) | pass | /quality Therapiestatus 'Therapieunterbrecher' → 54 (all UB), 'Therapieabbrecher' → 184 (all AB) = reference 54 / 184 (identical sets); unfiltered 54 UB / 184 AB / 7 without badge | [AT-QUAL-010-01-UB.jpg](manual-run/AT-QUAL-010-01-UB.jpg) |
| 169 | [AT-USM-001-01](#at-usm-001-01) | pass | Admin created 'attest1' (Test Eins, Forscher/in, UKA) → row 'attest1 · Test Eins · Forscher/in · UKA · 11.12.2026', '8 Nutzer'; login as attest1 → 'Willkommen, Test Eins.', 1 site (UKA), 35 Fälle | [AT-USM-001-01.jpg](manual-run/AT-USM-001-01.jpg) |
| 170 | [AT-USM-001-02](#at-usm-001-02) | pass | Created 'attest2' (UKA + UKC) → row 'Forscher/in UKA UKC'; 'Bearbeiten' highlights UKA and UKC; login as attest2 → Aachen + Chemnitz, 80 Fälle | [AT-USM-001-02.jpg](manual-run/AT-USM-001-02.jpg) |
| 171 | [AT-USM-001-03](#at-usm-001-03) | pass | Empty form → 'Pflichtfeld' at Benutzerkennung, Vorname, Nachname + 'Mindestens ein Standort muss zugewiesen werden'; without Benutzerkennung → 'Pflichtfeld'; nothing saved (7 Nutzer); Rolle has no empty option | [AT-USM-001-03.jpg](manual-run/AT-USM-001-03.jpg) |
| 172 | [AT-USM-004-01](#at-usm-004-01) | pass | forscher1: nav only Startseite/Kohortenbildung/Analyse/Datenqualität; /admin, /settings, /audit → '/'; GET /api/auth/users 403 | [AT-USM-004-01.jpg](manual-run/AT-USM-004-01.jpg) |
| 173 | [AT-USM-004-02](#at-usm-004-02) | pass | admin: Verwaltung/Einstellungen/Protokoll reachable; data display not refused (/cohort 245 Fälle, /analysis 245, /case/pat-ukc-0007 shown) — unchanged since rounds 2/3, where T1 accepted admin data access as role design (pass) | [AT-USM-004-02.jpg](manual-run/AT-USM-004-02.jpg) |
| 174 | [AT-USM-004-03](#at-usm-004-03) | review | forscher1: landing 1 site (UKA, 35); GET /api/fhir/bundles returns only org-uka; /case/pat-ukc-0007 → 'Fall nicht gefunden.'; search 'EM-UKC-0' → 'Kein Fall gefunden'; direct API call of a foreign resource not executed — as rounds 2/3 (T1: pass) | [AT-USM-004-03.jpg](manual-run/AT-USM-004-03.jpg) |
| 175 | [AT-USM-005-01](#at-usm-005-01) | not testable | Needs an account with an enrolled second factor and an authenticator app; not executed — as rounds 2/3 | — |
| 176 | [AT-USM-005-02](#at-usm-005-02) | not testable | Needs TOTP enrolment / authenticator app; not executed — as rounds 2/3 | — |
| 177 | [AT-USM-005-03](#at-usm-005-03) | pass | No session: /cohort, /admin, /analysis, /quality (and /case/pat-uka-001) → /login; GET /api/fhir/bundles, /api/fhir/centers, /api/data/saved-searches, /api/settings without credentials → 401 | [AT-USM-007-01.jpg](manual-run/AT-USM-007-01.jpg) |
| 178 | [AT-USM-006-01](#at-usm-006-01) | pass | forscher1 wrong password → 'Falsches Passwort. Bitte versuchen Sie es erneut.' / 'Noch 4 Versuch(e) übrig.'; corrected → '/' 'Willkommen, Anna Müller.' | [AT-USM-006-01.jpg](manual-run/AT-USM-006-01.jpg) |
| 179 | [AT-USM-006-02](#at-usm-006-02) | pass | forscher2: attempts 1–4 'Noch 4/3/2/1 Versuch(e) übrig'; attempt 5 → 'Zu viele Fehlversuche. Bitte warten Sie.' / 'Konto gesperrt. Bitte warten Sie 00:31.', 'Weiter' disabled; correct password refused during the lock, accepted after expiry | [AT-USM-006-02.jpg](manual-run/AT-USM-006-02.jpg) |
| 180 | [AT-USM-007-01](#at-usm-007-01) | pass | forscher1: 'Abmelden' on /, /cohort, /analysis, /quality, /case/pat-uka-001; logout on the case page → /login; Back and direct URL → /login, no data | [AT-USM-007-01.jpg](manual-run/AT-USM-007-01.jpg) |
| 181 | [AT-USM-008-01](#at-usm-008-01) | pass | forscher2 idle from 16:04:38: banner 'Sie werden in Kürze wegen Inaktivität abgemeldet …' with countdown from 16:11:36 ('Automatische Abmeldung in 03:00'), automatic logout to /login at 16:14:36 (≈ 10 min = inactivityTimeoutMs 600000) | [AT-USM-008-01.jpg](manual-run/AT-USM-008-01.jpg) |
| 182 | [AT-USM-008-02](#at-usm-008-02) | pass | Re-test with the 3314 container alone (18:05–18:21): action at 9 min kept the session (still logged in at 18:17, past the original 10-min mark, no input since 18:14); after the access-token expiry the next server call refreshed (POST /api/auth/refresh 200) and the case opened, no logout, no warning. First run's fail was a cookie collision with the parallel registry run | [AT-USM-008-02-retest-1820.jpg](manual-run/AT-USM-008-02-retest-1820.jpg) |
| 183 | [AT-USM-008-03](#at-usm-008-03) | not testable | /settings offers token lifetimes (Refresh 8 h, max. session 12 h), not the inactivity timeout (settings.yaml, host access) — as rounds 2/3 | [AT-KOH-001-01.jpg](manual-run/AT-KOH-001-01.jpg) |
<!-- SUMMARY:END -->

## Items

### AT-M-001/S1

**Result: pass**

Short: AMD + Alter 60–70 + Visus Min 0,5 → 4 Fälle; after F5 (navigation type reload) all values kept, Visus Max empty, no Visus message, 4 Fälle

Steps: admin; Kohortenbildung; ticked AMD, typed '60'/'70' into Alter Min/Max and '0,5' into Visus Min (real keys); noted 'Kohorte: 4 Fälle'; pressed F5.
Observed: after reload (performance navigation type 'reload', URL /cohort): AMD ticked (only checked box), Alter '60'/'70', Visus Min '0,5', Visus Max '' (placeholder '1,0'), no 'Visus muss im Bereich 0–1 liegen', 'Kohorte: 4 Fälle' = noted 4.
Evidence: [AT-M-001-S1.jpg](manual-run/AT-M-001-S1.jpg)

### AT-M-001/S2

**Result: pass**

Short: Same filter (4 Fälle) → 'Kohorte analysieren' (/analysis, 4 Fälle) → browser Back → /cohort: AMD, 60/70, 0,5, Max empty, no message, 4 Fälle

Steps: admin; Background state of S1 (AMD, Alter 60–70, Visus Min 0,5; 4 Fälle, kept in the session after S1); clicked 'Kohorte analysieren' (mouse); browser Back.
Observed: analysis /analysis?filters={diagnosis:[267718000],ageRange:[60,70],visusRange:[0.5,2]} showed 'Kohortenanalyse', 4 Fälle; after Back on /cohort: AMD ticked, Alter '60'/'70', Visus Min '0,5', Max '' (placeholder '1,0'), no 'Visus muss im Bereich 0–1 liegen', 'Kohorte: 4 Fälle'. (A first attempt whose click missed the button after the window resized was discarded and repeated.)
Evidence: [AT-M-001-S2.jpg](manual-run/AT-M-001-S2.jpg)

### AT-M-002/S1

**Result: review**

Short: Hover 'AMD' (first row) → native title 'Altersbedingte Makuladegeneration (267718000)': full term shown, but the code is in parentheses

Steps: admin; Kohortenbildung, 'Zurücksetzen', 'Detailansicht'; hovered the diagnosis text of the first row (EM-UKA-0001, 'AMD, I25.1, E11, T85.8') for 1.5 s; read the title attributes (native tooltips do not appear in screenshots).
Observed: title of 'AMD' = 'Altersbedingte Makuladegeneration (267718000)'; the other chips: 'Koronare Herzkrankheit (I25.1)', 'Diabetes mellitus Typ 2 (E11)', 'Sonstige Komplikation durch Implantate (T85.8)'. No tooltip is a bare code.
Expected vs observed: Then 1 (full term) holds. Then 2 literally ('does not show the code "267718000"') does not: the code appears in parentheses after the term. The test file tests/acceptance-at/AT-M-002.spec.ts records a test-lead clarification (NF, 2026-12-10): 'does not show the code' = not the bare code; full term with the code in parentheses is acceptable — under that reading this is a pass. Tester decides.
Evidence: [AT-M-002-S1.jpg](manual-run/AT-M-002-S1.jpg)

### AT-M-002/S2

**Result: pass**

Short: Click first row (EM-UKA-0001, diagnosis cell) → /case/pat-uka-001, h1 'EM-UKA-0001' next to 'Pseudonym'

Steps: admin; Kohortenbildung → Detailansicht (unfiltered, 245 Fälle); clicked the first row (diagnosis cell area).
Observed: URL path /case/pat-uka-001; header 'Pseudonym' / h1 'EM-UKA-0001'.
Evidence: [AT-M-002-S2.jpg](manual-run/AT-M-002-S2.jpg)

### AT-M-003/S1

**Result: pass**

Short: Dunkel, /case/pat-uka-004: AMD pill, OS badges, Aflibercept pills, injection number circles all dark bg (L ≤ 0.05) with light text (contrast 5.4–10)

Steps: admin; sidebar 'Design' → 'Dunkel'; opened /case/pat-uka-004; read computed colours in the page (effective background = composited ancestor backgrounds, relative luminance L, WCAG contrast).
Observed: pill 'AMD (OS) seit 2.8.2023' bg rgb(54,33,90) L 0.026, text L 0.716, contrast 10.0 (its '(OS)' 7.7); eye badges 'OS' in the injection list bg rgb(52,57,103) L 0.046, text L 0.472, 5.4; header badge 'Linkes Auge (OS)' bg L 0.028, 6.7; 'Aflibercept' bg rgb(63,48,112) L 0.043, text L 0.516, 6.1; number circles 1–3 bg rgb(43,62,107) L 0.050, text L 0.529, 5.8.
Evidence: [AT-M-003-S1.jpg](manual-run/AT-M-003-S1.jpg)

### AT-M-003/S2

**Result: pass**

Short: Dunkel, pat-uka-004: 0 elements in main with a light background (L > 0.35); grids rgb(55,65,81), tooltips rgb(31,41,55), hover cursors rgb(75,85,99)

Steps: state of S1; scanned every element in main for computed background L > 0.35 (alpha > 0.15) and every SVG rect/path with a light fill (L > 0.6, > 8 px); hovered the Visus/CRT line chart, the CRT-Verteilung bar chart and the IOD chart; scrolled through all cards down to OCT-Aufnahmen.
Observed: 0 light HTML backgrounds, 0 light SVG fills; header, Behandlungsverlauf timeline, all cards (Verläufe, Verteilungen, IOD, Refraktion, HbA1c, Anamnese, Befunde, UE, Medikation, OCT) dark; chart grid stroke rgb(55,65,81); tooltip boxes bg rgb(31,41,55) with text rgb(240,238,235); line-chart cursor stroke rgb(75,85,99), bar-chart cursor fill rgb(75,85,99) (not light). Only the OCT image itself is light grayscale (image content).
Evidence: [AT-M-003-S2.jpg](manual-run/AT-M-003-S2.jpg)

### AT-M-004/S1

**Result: pass**

Short: Dunkel, Datenqualität, EM-UKA-0001: active chip 'Alle 70' bg L 0.089 / white text (7.6), 'Offen' pills bg L 0.052 (8.3); 0 light backgrounds in the case detail

Steps: admin; theme Dunkel (from AT-M-003); Datenqualität; selected the first case EM-UKA-0001 (UB, 5 auffällige values); read computed colours (composited background, luminance, contrast) and scanned all elements of the case detail (x > 620 px) for a background with L > 0.35.
Observed: active filter chip (aria-pressed true) 'Alle 70' bg rgb(74,85,101) L 0.089, text L 1.0, contrast 7.6; status pills 'Offen' bg rgb(54,65,83) L 0.052, text L 0.798, contrast 8.3; 0 light backgrounds in the case detail. The chip reads 'Alle 70' because this case has 70 values; the feature's 'Alle 17' names a different case's count — the colour check is the same.
Evidence: [AT-M-004-S1.jpg](manual-run/AT-M-004-S1.jpg)

### AT-M-004/S2

**Result: pass**

Short: Dunkel, Dokumentationsqualität + 'Zeitraum' bar + UKL 'Zentrumsdetails': cards, filter bar, grid, ticks, tooltip, table, details all dark bg with light text

Steps: state of S1; Dokumentationsqualität; clicked 'Zeitraum' (filter bar shown); hovered the UKL bar group (tooltip); clicked 'Details →' in row UKL ('Zentrumsdetails — UKL'); read computed colours and scanned for light backgrounds (L > 0.35).
Observed: 4 KPI cards bg L 0.012–0.015, text L 0.67–0.82 (contrast 11.7–13.3); filter bar bg L 0.022, text 0.857 (12.7), 'Letztes Jahr' 10.0; chart grid stroke rgb(55,65,81); axis ticks fill rgb(156,163,175); tooltip box bg oklch(0.278 …) L 0.022, text 0.857 (12.7); bar cursor rgba(255,255,255,0.06); table header L 0.052 (7.0); Zentrumsdetails region bg L 0.006 (16.2). The only light elements found are the KPI progress bars (track white/40 %, fill green), which are bars, not backgrounds of the listed elements.
Evidence: [AT-M-004-S2.jpg](manual-run/AT-M-004-S2.jpg)

### AT-M-005/S1

**Result: pass**

Short: emd-locale cleared, German → 'English' → Cohort Builder (+Detailed view), Trajectories, case EM-UKA-0004, Settings without reload: 0 'Visus'; labels read 'Visual acuity …'

Steps: admin, theme Light; removed localStorage 'emd-locale', reloaded / (German UI: 'Willkommen, System Administrator.'); clicked 'English' in the sidebar; then by clicks only (performance navigation type stays 'navigate', no reload): Cohort Builder (also 'Detailed view' and 'Advanced filters'), Analysis → Aggregate → Trajectories (also 'Chart display'), case view via 'Open case (pseudonym)' → EM-UKA-0004 (hovered a point), Settings. On each page searched body text, SVG text (axis/chart titles) and title/aria-label/placeholder for 'Visus'.
Observed: 0 occurrences of 'Visus' on every page. Visual acuity labels: Cohort Builder 'Visual acuity (0.0 – 1.0)', 'VISUAL ACUITY RANGE', 'Implausible visual acuity', table header 'VISUAL ACUITY'; Trajectories tab 'Visual acuity', axis 'Visual acuity change from baseline (logMAR)', 'Cohort median visual acuity'; case view 'Visual acuity and Retinal Thickness (CRT)', axis 'Visual acuity (logMAR)', legend 'Visual acuity (logMAR, best-corrected)', 'Visual acuity distribution', 'Visual acuity vs. CRT', tooltip 'Visual acuity (logMAR): 0.46'; Settings 'Visual acuity critical threshold', 'Visual acuity jump threshold', 'Visual acuity minimum/maximum'.
Evidence: [AT-M-005-S1.jpg](manual-run/AT-M-005-S1.jpg)

### AT-M-005/S2

**Result: pass**

Short: 'Weitermachen' (EM-UKA-0001 / Datenqualität, Analyse / Analyse) → 'English' → 'Jump back in': 'EM-UKA-0001 / Data Quality', 'Analysis / Analysis'

Steps: admin; emd-locale cleared, reloaded / in German: 'Weitermachen' showed 'EM-UKA-0001 / Datenqualität' and 'Analyse / Analyse' (from the visits in AT-M-001…004); clicked 'English' (no reload). Executed right after the Background, before S1's page visits.
Observed: 'JUMP BACK IN' entries 'EM-UKA-0001 / Data Quality' and 'Analysis / Analysis'; no sub-label 'Analyse' or 'Datenqualität'. (Stored entries keep the German strings in localStorage 'emd-recent:admin'; the display translates them.)
Evidence: [AT-M-005-S2.jpg](manual-run/AT-M-005-S2.jpg)

### AT-M-006/S1

**Result: pass**

Short: Analyse → Verläufe → click 'CRT' → URL metric=crt, tab CRT aria-selected true, tabindex 0

Steps: admin, Deutsch; Analyse → tab 'Verläufe'; clicked the metric tab 'CRT' (mouse).
Observed: URL /analysis?tab=trajectories&metric=crt (URLSearchParams metric = 'crt'); tablist 'Metrik auswählen': Visus false/-1, CRT true/0, Behandlungsintervall false/-1, Responder false/-1; CRT focused; charts '… — CRT'.
Evidence: [AT-M-006-S1.jpg](manual-run/AT-M-006-S1.jpg)

### AT-M-006/S2

**Result: pass**

Short: ArrowRight on CRT → 'Behandlungsintervall' selected, focused, tabindex 0 (metric=interval); ArrowLeft → CRT selected + focused, metric=crt

Steps: state of S1 (focus on tab CRT); pressed ArrowRight; then ArrowLeft (real keys).
Observed: after ArrowRight: Behandlungsintervall aria-selected true, tabindex 0, document.activeElement = tab 'Behandlungsintervall', other tabs tabindex -1, metric 'interval', chart 'Behandlungsintervalle (Injektionsgaps)'; after ArrowLeft: CRT aria-selected true, tabindex 0, focused, metric 'crt'.
Evidence: [AT-M-006-S2.jpg](manual-run/AT-M-006-S2.jpg)

### AT-M-007/S1

**Result: pass**

Short: EM-UKC-0004 (0 / 24): 'Bestätigen' in row Visual acuity 2024-03-20 0.28 → that row 'bestätigt', row 2024-03-20 0.38 still 'Offen', 'Fortschritt: 1 / 24 beurteilt'

Steps: admin; Datenqualität; typed 'EM-UKC-0004' into 'Pseudonym suchen...' and selected the case ('Fortschritt: 0 / 24 beurteilt'; two Visual acuity rows dated 2024-03-20: 0.28 and 0.38); clicked 'Bestätigen' in the 0.28 row (mouse).
Observed: row 'Visual acuity 2024-03-20 0.28 decimal' status 'bestätigt' (button replaced by undo icon); row 'Visual acuity 2024-03-20 0.38 decimal' status 'Offen'; exactly 1 row 'bestätigt'; 'Fortschritt: 1 / 24 beurteilt'; KPI 'Geprüft 1 / 245'. The confirmation was left in place (admin's review state).
Evidence: [AT-M-007-S1.jpg](manual-run/AT-M-007-S1.jpg)

### AT-M-008/S1

**Result: pass**

Short: Dokumentationsqualität, no filter: card 'Vollzähligkeit' '14%' (245 Patienten); site column 25, 14, 13, 11, 14, 11 % → 11 ≤ 14 ≤ 25

Steps: admin; Dokumentationsqualität (Gesamter Zeitraum, Alle Zentren); read the card and the column 'Vollzähligkeit' of the site table.
Observed: card 'Vollzähligkeit 14% · 245 Patienten'; table UKL 25%, UKC 14%, UKM 13%, UKG 11%, UKA 14%, UKT 11% → card within [11 %, 25 %]. The UI writes '14%' without a space; the feature's '14 %' is read as the number 14 (as in tests/acceptance-at/AT-M-008.spec.ts).
Evidence: [AT-M-008-S1.jpg](manual-run/AT-M-008-S1.jpg)

### AT-M-008/S2

**Result: pass**

Short: 'Zeitraum' → 'Letztes Jahr': card 'Vollzähligkeit' 4% (53 Patienten); sites 2, 1, 0, 10, 8 % → 0 ≤ 4 ≤ 10; card not 100 %

Steps: state of S1; clicked 'Zeitraum' and 'Letztes Jahr' (mouse); read card and site table.
Observed: chip 'Letztes Jahr', 'Grundgesamtheit: 53'; card 'Vollzähligkeit 4% · 53 Patienten'; table UKC 2% (5 Pat.), UKL 1% (2), UKM 0% (1), UKA 10% (24), UKT 8% (21) (UKG has no patient in the period and is not listed) → card within [0 %, 10 %], not '100 %'.
Evidence: [AT-M-008-S2.jpg](manual-run/AT-M-008-S2.jpg)

### AT-M-009/S1

**Result: pass**

Short: cohorts=<DR>,<AMD-Test> (no cohort=) → untick AMD-Test → URL cohorts=<DR> only; header 'Aktive Kohorte: DR', heading 'DR', '19 Patient:innen · 19 Fälle'

Steps: klinikleitung; opened /analysis?tab=trajectories&cohorts=<DR id>,<AMD-Test id> (no cohort= parameter): header 'Aktive Kohorte: Alle Patienten · verglichen mit: DR, AMD-Test', '2 Kohorten verglichen · DR, AMD-Test'; clicked 'Kohorten vergleichen' and unticked 'AMD-Test' (mouse).
Observed: URL cohorts = DR id only, no cohort= parameter; header 'Aktive Kohorte: DR', '19 Fälle in der aktuellen Kohorte · 19 Patient:innen', 'Kohorte wählen' = DR; Verläufe heading 'DR', '19 Patient:innen · 19 Fälle', KPI Patient:innen 19; drawer: only DR ticked. 'Alle Patienten' appears only as an unticked option in the drawer and in the 'Kohorte wählen' list, not as the shown cohort. Earlier defect (round 3: view stayed 'Alle Patienten' / 245) no longer occurs.
Evidence: [AT-M-009-S1.jpg](manual-run/AT-M-009-S1.jpg)

### AT-M-010/S1

**Result: pass**

Short: Dunkel, Verläufe → 'Diagramm-Anzeige': drawer 'Einstellungen' bg rgb(30,41,57) L 0.022; 'X-Achse', 'Y-Metrik', 'Anzeigeebenen' text rgb(229,231,235), contrast 11.8

Steps: klinikleitung; sidebar 'Design' → 'Dunkel'; Analyse → Verläufe; clicked 'Diagramm-Anzeige'; read computed colours of the drawer and its section labels (composited background, luminance, WCAG contrast).
Observed: drawer bg rgb(30,41,57) L 0.022, title 'Einstellungen' L 0.904 (13.3); labels 'X-Achse', 'Y-Metrik', 'Anzeigeebenen' (shown upper-case) fg rgb(229,231,235) L 0.798, contrast 11.8 each; option texts light; no light background inside the drawer (> 14 px). Side observation: the 'Interpolationsraster' slider track is drawn white (native range control).
Evidence: [AT-M-010-S1.jpg](manual-run/AT-M-010-S1.jpg)

### AT-M-011/S1

**Result: pass**

Short: 245 Fälle noted; 'abc' in Visus Min → 'Bitte eine Zahl eingeben.' below the Visus fields, aria-invalid true (aria-describedby → message); still 245 Fälle

Steps: klinikleitung, theme Hell; Kohortenbildung (unfiltered, 'Kohorte: 245 Fälle'); typed 'abc' into Visus Min (real keys).
Observed: message 'Bitte eine Zahl eingeben.' in a red box directly under the Visus fields; input aria-invalid='true', aria-describedby points to that message; 'Kohorte: 245 Fälle' unchanged. (The focused field's border is the normal focus border; the invalid state is carried by aria-invalid and the message.)
Evidence: [AT-M-011-S1.jpg](manual-run/AT-M-011-S1.jpg)

### AT-M-011/S2

**Result: pass**

Short: 245 Fälle noted; Alter Min '80', Max '70' → 'Untergrenze darf die Obergrenze nicht überschreiten'; still 245 Fälle

Steps: klinikleitung; Kohortenbildung, 'Zurücksetzen' ('Kohorte: 245 Fälle', all fields empty); typed '80' into Alter Min and '70' into Alter Max (real keys).
Observed: message 'Untergrenze darf die Obergrenze nicht überschreiten' under the Alter fields; 'Kohorte: 245 Fälle' = noted 245.
Evidence: [AT-M-011-S2.jpg](manual-run/AT-M-011-S2.jpg)

### AT-M-014/S1

**Result: pass**

Short: admin, emd-locale cleared, German → 'English' → Data Quality + case EM-UKA-0001 → Documentation Quality → UKL 'Center Details' + 'Plausibility Ranges': 0 'Visus'

Steps: logged in as admin; removed localStorage 'emd-locale' and reloaded (German UI 'Willkommen, System Administrator.'); clicked 'English'; by clicks only: Data Quality, selected EM-UKA-0001; Documentation Quality; 'Details →' of UKL ('Center Details — UKL') incl. table 'Plausibility Ranges'. Searched body text, SVG text and title/aria-label/placeholder for 'Visus' on each view.
Observed: 0 occurrences of 'Visus'. Data Quality table header 'Parameter, Date, Value, Status, Annotation, Action', rows 'Visual acuity 2023-12-10 0.38 decimal …', messages 'Anomalous: CRT > 400 µm'; Documentation Quality table 'Center, Patients, Observations, Completeness, Data Completeness, Plausibility, Overall Score'; Plausibility Ranges 'Visual acuity 0 – 2 79880-1', 'CRT 100 – 800 µm', 'IOP 5 – 40 mmHg'. No reload after the language switch.
Evidence: [AT-M-014-S1.jpg](manual-run/AT-M-014-S1.jpg)

### AT-M-014/S2

**Result: pass**

Short: 'Weitermachen' 'Analyse / Analyse' (path /analysis, no saved search) → 'English' → 'Jump back in' 'Analysis / Analysis', 'EM-UKA-0001 / Data Quality'; no 'Analyse'

Steps: admin, continuing after S1 (locale set back to German with the 'Deutsch' button instead of clearing it again); Analyse from the navigation without a cohort; Startseite: 'Weitermachen' showed 'Analyse / Analyse' (stored path /analysis, no saved search) and 'EM-UKA-0001 / Datenqualität'; clicked 'English'.
Observed: 'JUMP BACK IN': 'Analysis / Analysis', 'EM-UKA-0001 / Data Quality'; no entry label 'Analyse'.
Evidence: [AT-M-014-S2.jpg](manual-run/AT-M-014-S2.jpg)

### AT-M-016/S1

**Result: pass**

Short: admin, thresholds 400 / 0.1 / 21; Aggregiert, Alle Patienten: red button '233 Fälle mit kritischen Werten' — no 'CRT > 400 µm' in it

Steps: admin, Deutsch; Einstellungen → 'Klinische Schwellenwerte' read: CRT 400, Visus 0.1, IOD 21 (inputs threshold-crt/-visus/-iop; Visus-Sprung 0.3); Analyse from the navigation (tab 'Aggregiert', 'Aktive Kohorte: Alle Patienten').
Observed: header line '245 Fälle in der aktuellen Kohorte · 245 Patient:innen' followed by a <button> '233 Fälle mit kritischen Werten' in red (color oklch(0.577 0.245 27.3)); button text contains no 'CRT > 400 µm'. Reference from GET /api/fhir/bundles (admin, 6 sites, 245 cases): 233 cases with ≥ 1 CRT > 400, Visus < 0.1 or IOD > 21 measurement.
Evidence: [AT-M-016-S1.jpg](manual-run/AT-M-016-S1.jpg)

### AT-M-016/S2

**Result: pass**

Short: Click → dialog 'Fälle mit kritischen Werten' (Alle Patienten); entry 'EM-UKA-0002 1× IOD > 21 mmHg' — no CRT, no Visus (IOD-only case)

Steps: state of S1; clicked '233 Fälle mit kritischen Werten'; located the entry EM-UKA-0002 (marked magenta in the screenshot, DOM outline only).
Observed: dialog (aria-labelledby title) 'Fälle mit kritischen Werten', subtitle 'Alle Patienten'; entry #190 'EM-UKA-0002 · 1× IOD > 21 mmHg · Vollständige Fallansicht'; it shows neither 'CRT > 400 µm' nor 'Visus < 0.1'. Reference: EM-UKA-0002 has 0 CRT > 400, 0 Visus < 0.1, 1 IOD > 21 measurement.
Evidence: [AT-M-016-S2.jpg](manual-run/AT-M-016-S2.jpg)

### AT-M-016/S3

**Result: pass**

Short: 233 entries = N on the button; each pseudonym + '<n>× CRT/Visus/IOD'; no 'Höchster CRT'; all 233 equal the bundle reference incl. order (sum desc, pseudonym asc)

Steps: state of S2; parsed every dialog entry (pseudonym, n× CRT > 400 µm, n× Visus < 0.1, n× IOD > 21 mmHg) and compared it with a reference computed in the page from GET /api/fhir/bundles (per case: count of CRT LP267955-5 > 400, Visus 79880-1 < 0.1, IOD 56844-4 > 21; cases with total > 0; sorted by total desc, then pseudonym asc).
Observed: 233 entries = button 233 = reference 233; 0 mismatches in pseudonym, per-metric counts or position; independent order check over the dialog: 0 violations of 'sum desc, equal sums by pseudonym asc'; every entry has a pseudonym and ≥ 1 metric; no 'Höchster CRT'. Top: 'EM-UKM-0040 14× CRT > 400 µm 11× Visus < 0.1 3× IOD > 21 mmHg', 'EM-UKG-0038 8× … 18× Visus < 0.1', 'EM-UKL-0015 10× CRT … 3× IOD …'. 65 cases are critical only through IOD. Side observation: the German UI writes 'Visus < 0.1' with a decimal point (the feature text uses the same form).
Evidence: [AT-M-016-S3.jpg](manual-run/AT-M-016-S3.jpg)

### AT-M-016/S4

**Result: pass**

Short: Dialog → 'Vollständige Fallansicht' of EM-UKA-0002 → /case/pat-uka-002 'Pseudonym EM-UKA-0002' → 'Zurück' → 'Kohortenanalyse', same URL (/analysis), '233 Fälle mit kritischen Werten'

Steps: state of S3 (dialog open, URL /analysis noted in a page variable); clicked 'Vollständige Fallansicht' in the entry EM-UKA-0002; then 'Zurück' (button in the case view).
Observed: case view /case/pat-uka-002, 'Pseudonym' / h1 'EM-UKA-0002'; after 'Zurück': h1 'Kohortenanalyse', tab 'Aggregiert', location.href identical to the noted URL (SPA navigation, page variable kept), button '233 Fälle mit kritischen Werten' (same N). Side observation (not part of this scenario): the case-view header of EM-UKA-0002 shows no 'Kritische Überschreitungen' badge although it has IOD 21.6 mmHg (2023-09-16) > 21 — src/hooks/useCaseData.ts sets hasCriticalValues from CRT and Visus only, so IOD-only cases (65 of 233) get no badge, while EM-UKA-0001 (CRT + IOD) shows '3× CRT > 400 µm 4× IOD > 21 mmHg'.
Evidence: [AT-M-016-S4.jpg](manual-run/AT-M-016-S4.jpg)

### AT-M-016/S5

**Result: pass**

Short: IOD threshold 30 saved; after reload Aggregiert: '168 Fälle mit kritischen Werten' (< 233); dialog 168 entries, no EM-UKA-0002, 0 entries with 'IOD >'

Steps: admin; Einstellungen → 'IOD kritischer Schwellenwert (mmHg)' set to 30 (triple-click + typing), 'Speichern' of 'Klinische Schwellenwerte'; F5 on /settings (values 400 / 0.1 / 30 after reload); Analyse → Aggregiert ('Alle Patienten'); clicked the button.
Observed: button '168 Fälle mit kritischen Werten' (233 with 21); dialog 168 entries; no entry 'EM-UKA-0002'; 0 entries containing 'IOD >'; first entries 'EM-UKG-0038 8× CRT > 400 µm 18× Visus < 0.1', 'EM-UKM-0040 14× CRT … 11× Visus …'. Reference from the bundles with IOD > 30: 168 cases (max IOD in the data 28 mmHg, so no IOD value is critical). The threshold was set back to 21 afterwards.
Evidence: [AT-M-016-S5.jpg](manual-run/AT-M-016-S5.jpg)

### AT-M-016/S6

**Result: pass**

Short: Compare Alle Patienten + AMD-Test + DR: red buttons 'Alle Patienten: 233', 'AMD-Test: 140', 'DR: 18 Fälle mit kritischen Werten'; DR dialog shows 'DR', 18 entries, all DR cases = reference

Steps: admin; Aggregiert ('Alle Patienten'); 'Kohorten vergleichen' ('Alle Patienten' pre-ticked, kept as in the spec), ticked 'AMD-Test' and 'DR', Escape; clicked 'DR: 18 Fälle mit kritischen Werten'. Reference from the bundles: cases with Condition 267718000 (149) resp. 312898008 (19), critical with 400 / 0.1 / 21.
Observed: exactly one red button each (color oklch(0.577 0.245 27.3)): 'Alle Patienten: 233 …', 'AMD-Test: 140 …', 'DR: 18 Fälle mit kritischen Werten' (reference AMD 140, DR 18). Dialog 'Fälle mit kritischen Werten', subtitle 'DR', 18 entries; every pseudonym belongs to the DR cohort (0 outside); entries and order equal the DR reference (0 mismatches); the only non-critical DR case EM-UKT-0002 is absent. Side observation: the header reads 'Aktive Kohorte: Alle Patienten · verglichen mit: Alle Patienten, AMD-Test, DR' (base cohort repeated in the compared list).
Evidence: [AT-M-016-S6.jpg](manual-run/AT-M-016-S6.jpg)

### AT-M-016/S7

**Result: pass**

Short: N = 233 noted; Verläufe, CRT, 'Fälle mit kritischen Werten hervorheben' ticked → OD+OS panel 233 highlighted curves (= reference set), EM-UKA-0002 highlighted, legend 'Fälle mit kritischen Werten'

Steps: admin; comparison reset with 'Einzelne Kohorte anzeigen' (Aggregiert, 'Alle Patienten', button '233 Fälle mit kritischen Werten' noted); tab 'Verläufe', metric tab 'CRT', 'Diagramm-Anzeige' → ticked 'Fälle mit kritischen Werten hervorheben' (mouse), Escape; counted the per-patient groups with data-critical='true' in the OD + OS combined panel and compared them with the bundle reference.
Observed: combined panel: 233 highlighted per-patient curves (233 distinct pseudonyms), identical to the 233 critical cases of the reference (0 missing, 0 extra); 'EM-UKA-0002' (IOD-only) is among them; legend 'Kohorten-Median CRT', 'Fälle mit kritischen Werten' (red) in all three panels; OD panel 152, OS panel 146 highlighted curves (cases with CRT on that eye).
Evidence: [AT-M-016-S7.jpg](manual-run/AT-M-016-S7.jpg)

### AT-M-015/S1

**Result: pass**

Short: emd-locale cleared, German, Aggregiert 'Alle Patienten': 'Diagnoseverteilung' = 15 horizontal bars (one per diagnosis), 0 pie elements; label 'Diabetische Retinopathie' in full; hint without 'Kuchenstücke'

Steps: admin; removed localStorage 'emd-locale', loaded /analysis (German, tab 'Aggregiert', 'Alle Patienten'); read the card 'Diagnoseverteilung' (SVG).
Observed: 15 horizontal bars (width varies, height 22 px each), 15 category labels: AMD, Diabetisches Makulaödem (DMÖ), I10, E11.9, E78.0, I25.1, Retinaler Venenverschluss (RVV), E11, Diabetische Retinopathie, E10.9, H33.0, H40.1, H25.1, T85.8, H43.1; 0 .recharts-pie elements; hint 'Fahren Sie mit der Maus über einen Balken, um die vollständige Diagnose und die Fallzahl anzuzeigen.' (no 'Kuchenstücke'); legend on the right with full names and counts.
Evidence: [AT-M-015-S1.jpg](manual-run/AT-M-015-S1.jpg)

### AT-M-015/S2

**Result: pass**

Short: Hover longest bar (AMD) → tooltip 'Altersbedingte Makuladegeneration (267718000)' / 'Fälle: 181'; bar end on the axis = 181.0

Steps: state of S1; hovered the longest bar (AMD); read the tooltip and computed the bar's end value from the x-axis tick lines (0 … 200).
Observed: tooltip 'Altersbedingte Makuladegeneration (267718000)' / 'Fälle: 181'; bar right edge maps to 181.0 on the axis → N = bar length. Side observation (not part of the Then): 181 is the number of AMD Condition entries in the bundles (181 conditions in 149 patients — AMD is recorded per eye); the AMD cohort ('AMD-Test', Kohortenbildung) has 149 Fälle. Likewise DMÖ bar 87 = 87 conditions in 53 patients. The tooltip calls the condition count 'Fälle'. Tester decides whether this matters (reference: GET /api/fhir/bundles, Condition codes).
Evidence: [AT-M-015-S2.jpg](manual-run/AT-M-015-S2.jpg)

### AT-M-015/S3

**Result: pass**

Short: Compare (Alle Patienten +) AMD-Test + DR: 'Diagnoseverteilung nach Kohorte' = horizontal bars per diagnosis and cohort in the legend colours, 0 pies; every bar value = bundle reference; DR tooltip 'Diabetische Retinopathie (312898008)' with 'AMD-Test – Fälle: 0', 'DR – Fälle: 19'

Steps: admin, German; Aggregiert; 'Kohorten vergleichen' ('Alle Patienten' pre-ticked) + ticked 'AMD-Test' and 'DR', Escape; read every bar (value from the x-axis tick lines, category from the y-axis tick lines) and compared it with Condition counts per cohort from GET /api/fhir/bundles; hovered the bars of 'Diabetische Retinopathie'. Repeated with 'Alle Patienten' unticked (2 cohorts AMD-Test + DR).
Observed: 3 cohorts: 3 bar layers, fills #047857 / #b45309 / #0e7490 = legend swatches 'Alle Patienten (N=245)', 'AMD-Test (N=149)', 'DR (N=19)'; 15 / 10 / 9 bars, all visible (one per diagnosis with a value > 0); all 34 bar values equal the reference (e.g. AMD 181 / 181 / –, I10 76 / 40 / 8, E78.0 53 / 36 / 7, Diabetische Retinopathie 19 / – / 19); 0 .recharts-pie; label 'Diabetische Retinopathie' in full. Tooltip 'Diabetische Retinopathie (312898008) · Alle Patienten – Fälle: 19 · AMD-Test – Fälle: 0 · DR – Fälle: 19'. 2 cohorts: '2 Kohorten verglichen', 13 diagnoses, AMD-Test bars #047857 (10) and DR bars #b45309 (9), legend 'AMD-Test', 'DR' in the same colours; tooltip 'Essentielle Hypertonie (I10) · AMD-Test – Fälle: 40 · DR – Fälle: 8'. Side observations: cohort colours are assigned by position, so AMD-Test is orange with 'Alle Patienten' ticked and green without; the bar values are Condition counts (AMD 181 for 149 patients, DMÖ 87 for 53), labelled 'Fälle'.
Evidence: [AT-M-015-S3.jpg](manual-run/AT-M-015-S3.jpg)

### AT-M-015/S4

**Result: pass**

Short: 'English' on Aggregate (All patients): title 'Diagnosis Distribution', labels include 'Diabetic Retinopathy', not 'Diabetische Retinopathie'; longest bar tooltip 'Age-related macular degeneration (267718000)' / 'Cases: 181'

Steps: admin; Aggregiert, single cohort 'Alle Patienten' (comparison cleared by reloading /analysis without cohorts=); clicked 'English'; read the card; hovered the longest bar (AMD). Additionally: 'Compare cohorts' with All patients + AMD-Test + DR in English.
Observed: card title 'Diagnosis Distribution', hint 'Hover over a bar to see the full diagnosis name and the number of cases.'; 15 bar labels incl. 'Diabetic Retinopathy', 'Diabetic macular edema', 'Retinal vein occlusion'; no 'Diabetische Retinopathie'; tooltip 'Age-related macular degeneration (267718000)' / 'Cases: 181'. Comparison in English: title 'Diagnosis Distribution by Cohort', 3 bar layers (15 / 10 / 9 bars, all visible) in the legend colours 'All patients', 'AMD-Test', 'DR', 0 pies; DR tooltip 'Diabetic retinopathy (312898008) · All patients – Cases: 19 · AMD-Test – Cases: 0 · DR – Cases: 19'; buttons 'All patients: 233 / AMD-Test: 140 / DR: 18 cases with critical values'. Side observations: axis label 'Diabetic Retinopathy' vs tooltip 'Diabetic retinopathy' (capitalisation differs); header 'Active cohort: All patients · compared with: All patients, AMD-Test, DR'.
Evidence: [AT-M-015-S4.jpg](manual-run/AT-M-015-S4.jpg)

### AT-M-015/S5

**Result: review**

Short: Layout width 1280 px (simulated): all diagnosis labels fully visible, 0 label/label and 0 label/bar overlaps in both cards; but in the single view the bar area shrinks to about 20 px (axis '0 200')

Steps: admin, German; the Chrome window cannot be resized (maximised, outerWidth stays 1854 after resize_window 1280 × 800); an iframe at 1280 × 800 logged the session out (see run notes). Instead the document was constrained to 1280 × 800 px (html/body width 1280 px, layout has no viewport breakpoint other than sm:w-96, so the result equals a 1280 px viewport horizontally; main 1048 px next to the sidebar). Read every y-axis label's box vs. the card/SVG edges, other labels and all bars: 'Diagnoseverteilung' ('Alle Patienten') and 'Diagnoseverteilung nach Kohorte' (Alle Patienten + AMD-Test + DR).
Observed: single view: card 475 px wide; 15 labels, longest 'Diabetisches Makulaödem (DMÖ)' and 'Retinaler Venenverschluss (RVV)' start at x 798/801 inside the SVG (784) and card (763); 0 cut, 0 overlaps — but the plot area next to the labels and the side legend is only ≈ 20 px wide (x-axis shows '0' and '200' only, AMD bar ≈ 20 px): bars are hardly readable. Comparison view: plot area 232 px, 15 labels fully visible, 0 cut, 0 overlaps, bars readable. Then (labels) holds; the cramped single-view plot is a visual judgement for the tester. Viewport simulated, not a real 1280 × 800 window.
Evidence: [AT-M-015-S5.jpg](manual-run/AT-M-015-S5.jpg)

### Z0-P01/S1

**Result: pass**

Short: Min 70 typed → Max empty (value '', placeholder 'Max'), no 120

Steps: klinikleitung; Kohortenbildung (unfiltered, 245 Fälle); clicked 'Alter' Min and typed '70' (real keys).
Observed: Min '70', Max value '' (placeholder 'Max'); no '120'; 'Kohorte: 147 Fälle'.
Evidence: [Z0-P01-S1.jpg](manual-run/Z0-P01-S1.jpg)

### Z0-P01/S2

**Result: pass**

Short: Min 70, Max empty → 147 rows, ages 70–95; no validation message

Steps: state of S1; 'Detailansicht'; read the 'Alter' column of all rows.
Observed: 147 rows, ages 70–95; no alert, no aria-invalid field, no message at 'Alter'.
Evidence: [Z0-P01-S2.jpg](manual-run/Z0-P01-S2.jpg)

### Z0-P01/S3

**Result: pass**

Short: Min 70, typed 85 into Max without clearing → Max '85', 129 rows, ages 70–85

Steps: state of S2; clicked Max and typed '85'.
Observed: Max '85', 'Kohorte: 129 Fälle', 129 rows, ages 70–85.
Evidence: [Z0-P01-S3.jpg](manual-run/Z0-P01-S3.jpg)

### Z0-P01/S4

**Result: pass**

Short: 'Zurücksetzen', Max 60 → Min empty, 33 rows, ages 51–60

Steps: 'Zurücksetzen' (fresh Background); clicked Max and typed '60'.
Observed: Min '' (placeholder 'Min'), Max '60', 'Kohorte: 33 Fälle', 33 rows, ages 51–60. Side observation as in round 3: the Visus column uses a decimal point in the German UI ('0.46').
Evidence: [Z0-P01-S4.jpg](manual-run/Z0-P01-S4.jpg)

### Z0-P02/S1

**Result: pass**

Short: Hover 'Gespeicherte Suchen (5)' → tooltip 'Gespeicherte Kohorten anzeigen und laden'

Steps: klinikleitung; Kohortenbildung (saved cohorts incl. Testkohorte with Alter Min 70); hovered the button 'Gespeicherte Suchen (5)' for 1.5 s.
Observed: role=tooltip 'Gespeicherte Kohorten anzeigen und laden' shown under the button; it is also the button's aria-describedby text.
Evidence: [Z0-P02-S1.jpg](manual-run/Z0-P02-S1.jpg)

### Z0-P02/S2

**Result: pass**

Short: Row Testkohorte: load button aria-label 'Kohorte „Testkohorte“ laden', hover tooltip the same; no 'Ausführen'

Steps: opened 'Gespeicherte Suchen'; read the buttons of row 'Testkohorte'; hovered the load (▷) button.
Observed: row buttons: 'Kohorte aufteilen', 'Als Unterkohorte aufteilen', 'Outcomes anzeigen', 'Kohorte „Testkohorte“ laden' (aria-label), 'Löschen'; hover tooltip 'Kohorte „Testkohorte“ laden'; no button named or titled 'Ausführen'.
Evidence: [Z0-P02-S2.jpg](manual-run/Z0-P02-S2.jpg)

### Z0-P02/S3

**Result: pass**

Short: Min '50' (245 Fälle) → load Testkohorte → Min '70', 'Geladene Kohorte: Testkohorte', 147 Fälle

Steps: closed the list; typed '50' into Alter Min; opened 'Gespeicherte Suchen' and clicked the load button of 'Testkohorte'.
Observed: Alter Min '70', Max ''; 'Geladene Kohorte: Testkohorte' above the filters; 'Kohorte: 147 Fälle'.
Evidence: [Z0-P02-S3.jpg](manual-run/Z0-P02-S3.jpg)

### Z0-P02/S4

**Result: pass**

Short: English: hover 'Saved Searches (5)' → tooltip 'Show and load saved cohorts'

Steps: clicked 'English'; hovered 'Saved Searches (5)'; switched back to Deutsch afterwards.
Observed: tooltip 'Show and load saved cohorts' (opacity 1).
Evidence: [Z0-P02-S4.jpg](manual-run/Z0-P02-S4.jpg)

### Z0-P04/S1

**Result: pass**

Short: Min 70 → 'Kohorte analysieren': header 'Gefilterte Kohorte · Alter ≥ 70', 147 Fälle; Verläufe heading same, '147 Patient:innen · 147 Fälle'; no 'Keine Patient:innen…'

Steps: klinikleitung; Kohortenbildung, 'Zurücksetzen', typed '70' into Alter Min; 'Kohorte analysieren' (/analysis?filters={ageRange:[70,null]}); tab 'Verläufe'.
Observed: header 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70', '147 Fälle in der aktuellen Kohorte · 147 Patient:innen'; Verläufe heading 'Gefilterte Kohorte · Alter ≥ 70', '147 Patient:innen · 147 Fälle', KPI 147; 'Keine Patient:innen in dieser Kohorte' not shown.
Evidence: [Z0-P04-S1.jpg](manual-run/Z0-P04-S1.jpg)

### Z0-P04/S2

**Result: pass**

Short: Testkohorte loaded → 'Kohorte analysieren' → Verläufe heading 'Testkohorte', 147 Fälle = header 147

Steps: Kohortenbildung, 'Zurücksetzen', 'Gespeicherte Suchen' → load 'Testkohorte' (147 Fälle), 'Kohorte analysieren' (/analysis?cohort=<Testkohorte id>); tab 'Verläufe'.
Observed: Verläufe heading 'Testkohorte', '147 Patient:innen · 147 Fälle'; header '147 Fälle in der aktuellen Kohorte · 147 Patient:innen'.
Evidence: [Z0-P04-S2.jpg](manual-run/Z0-P04-S2.jpg)

### Z0-P04/S3

**Result: pass**

Short: Filter Min 70: Verläufe → Aggregiert → Verläufe: header still 'Gefilterte Kohorte · Alter ≥ 70', 147 = 147

Steps: state of S1; tab 'Aggregiert', then 'Verläufe' (mouse).
Observed: header 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70', '147 Fälle …'; Verläufe '147 Patient:innen · 147 Fälle'.
Evidence: [Z0-P04-S3.jpg](manual-run/Z0-P04-S3.jpg)

### Z0-P04/S4

**Result: pass**

Short: Heading 'Testkohorte' = text after 'Aktive Kohorte: '; no 'Outcomes', 'Gespeicherte Kohorte', 'Ad-hoc-Filter'; EN heading 'Testkohorte'

Steps: state of S2 (Verläufe of Testkohorte); read heading and page text; clicked 'English', read again; back to Deutsch.
Observed: header 'Aktive Kohorte: Testkohorte', Verläufe heading 'Testkohorte'; page text contains neither 'Outcomes' nor 'Gespeicherte Kohorte' nor 'Ad-hoc-Filter'; English: 'Active cohort: Testkohorte', heading 'Testkohorte', '147 patients · 147 cases', no 'Outcomes'.
Evidence: [Z0-P04-S4.jpg](manual-run/Z0-P04-S4.jpg)

### Z0-P04/S5

**Result: pass**

Short: Filter cohort heading 'Gefilterte Kohorte · Alter ≥ 70' = header; nav 'Analyse' → Verläufe heading 'Alle Patienten'

Steps: state of S1/S3; then 'Analyse' in the navigation (no cohort) and tab 'Verläufe'.
Observed: filter cohort: heading 'Gefilterte Kohorte · Alter ≥ 70' = text after 'Aktive Kohorte: '; after nav: header 'Aktive Kohorte: Alle Patienten', Verläufe heading 'Alle Patienten', '245 Patient:innen · 245 Fälle'.
Evidence: [Z0-P04-S5b.jpg](manual-run/Z0-P04-S5b.jpg)

### Z0-P04/S6

**Result: pass**

Short: Loaded unchanged → 'Aktive Kohorte: Testkohorte', Verläufe 'Testkohorte'; loaded + 'Weiblich' → 'Aktive Kohorte: Gefilterte Kohorte · Geschlecht: female · Alter ≥ 70'

Steps: Kohortenbildung: loaded 'Testkohorte' unchanged → 'Kohorte analysieren' → 'Verläufe' (as S2); then Kohortenbildung, load 'Testkohorte' again, ticked 'Weiblich' (84 Fälle), 'Kohorte analysieren'.
Observed: unchanged: header 'Aktive Kohorte: Testkohorte', Verläufe heading 'Testkohorte'; changed: header 'Aktive Kohorte: Gefilterte Kohorte · Geschlecht: female · Alter ≥ 70', 84 Fälle. Side observation as in round 3: 'female' is not translated in the German header.
Evidence: [Z0-P04-S6.jpg](manual-run/Z0-P04-S6.jpg)

### Z0-P17/S1

**Result: pass**

Short: Analysis of Testkohorte: header 'Aktive Kohorte: Testkohorte' on Aggregiert and after opening Verläufe

Steps: klinikleitung; cohort analysis for Testkohorte (Kohortenbildung → load → 'Kohorte analysieren', /analysis?cohort=<id>), tab Aggregiert, then 'Verläufe' (executed with Z0-P04/S2).
Observed: Aggregiert: 'Aktive Kohorte: Testkohorte'; Verläufe: 'Aktive Kohorte: Testkohorte'.
Evidence: [Z0-P04-S6a.jpg](manual-run/Z0-P04-S6a.jpg)

### Z0-P17/S2

**Result: pass**

Short: Min 70 → analysis: header starts with 'Aktive Kohorte: Gefilterte Kohorte' ('… · Alter ≥ 70')

Steps: Kohortenbildung, Min 70, 'Kohorte analysieren' (executed with Z0-P04/S1).
Observed: header 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70'.
Evidence: [Z0-P04-S1.jpg](manual-run/Z0-P04-S1.jpg)

### Z0-P17/S3

**Result: pass**

Short: Testkohorte compared with Vergleichskohorte → header 'Aktive Kohorte: Testkohorte · verglichen mit: Vergleichskohorte'

Steps: klinikleitung; /analysis?cohort=<Testkohorte id> (Aggregiert); 'Kohorten vergleichen' (first open: 'Alle Patienten' pre-ticked, Testkohorte 'Basis-Kohorte (fest)'); unticked 'Alle Patienten', ticked 'Vergleichskohorte', Escape.
Observed: header 'Aktive Kohorte: Testkohorte · verglichen mit: Vergleichskohorte'; '2 Kohorten verglichen'; legend 'Testkohorte (N=147 Patient:innen)', 'Vergleichskohorte (N=33 Patient:innen)'; buttons 'Testkohorte: 139 …', 'Vergleichskohorte: 32 Fälle mit kritischen Werten'.
Evidence: [Z0-P17-S3.jpg](manual-run/Z0-P17-S3.jpg)

### Z0-P17/S4

**Result: pass**

Short: 'Analyse' from the navigation, no cohort → 'Aktive Kohorte: Alle Patienten'

Steps: 'Analyse' in the navigation without choosing a cohort (executed with Z0-P04/S5).
Observed: header 'Aktive Kohorte: Alle Patienten', 'Kohorte wählen' = 'Alle Patienten'.
Evidence: [Z0-P04-S5b.jpg](manual-run/Z0-P04-S5b.jpg)

### Z0-P05/S1

**Result: pass**

Short: Verläufe of Testkohorte → 'Kohorten vergleichen': first option 'Alle Patienten (N=245 Patient:innen)' (= all 245 accessible cases)

Steps: klinikleitung; /analysis?cohort=<Testkohorte id>&tab=trajectories (no comparison: header 'Aktive Kohorte: Testkohorte'); clicked 'Kohorten vergleichen'.
Observed: drawer options in order: 'Alle Patienten (N=245 Patient:innen)', 'Alterskohorte (N=245)', 'AMD-Test (N=149)', 'DR (N=19)', 'Testkohorte (N=147) · Basis-Kohorte (fest)', 'Vergleichskohorte (N=33)'; klinikleitung has 245 accessible cases.
Evidence: [Z0-P05-S1.jpg](manual-run/Z0-P05-S1.jpg)

### Z0-P05/S2

**Result: pass**

Short: First open: 'Alle Patienten' ticked, '2 Kohorten verglichen · Testkohorte, Alle Patienten', legend both

Steps: state of S1 (first open of the drawer).
Observed: 'Alle Patienten' checked; heading line '2 Kohorten verglichen · Testkohorte, Alle Patienten'; chart legend 'Testkohorte (N=147 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'.
Evidence: [Z0-P05-S1.jpg](manual-run/Z0-P05-S1.jpg)

### Z0-P05/S3

**Result: pass**

Short: Untick 'Alle Patienten' → unchecked; '2 Kohorten verglichen' gone; header 'Aktive Kohorte: Testkohorte'

Steps: drawer open; unticked 'Alle Patienten' (mouse).
Observed: 'Alle Patienten' unchecked; '2 Kohorten verglichen' not shown; heading 'Testkohorte', '147 Patient:innen · 147 Fälle'.
Evidence: [Z0-P05-S3.jpg](manual-run/Z0-P05-S3.jpg)

### Z0-P05/S4

**Result: pass**

Short: English → 'Compare cohorts' → first option 'All patients (N=245 patients)'

Steps: closed the drawer, 'English', clicked 'Compare cohorts'; back to Deutsch.
Observed: options 'All patients (N=245 patients)' first, then Alterskohorte, AMD-Test, DR, 'Testkohorte (N=147 patients) · Primary cohort (locked)', Vergleichskohorte. Side observation: opening the drawer again after unticking 'Alle Patienten' (S3) ticked 'All patients' again (comparison re-started on open).
Evidence: [Z0-P05-S4.jpg](manual-run/Z0-P05-S4.jpg)

### Z0-P22/S1

**Result: pass**

Short: 'Analyse' from the navigation: header selector 'Kohorte wählen' with Alle Patienten, Alterskohorte, AMD-Test, DR, Testkohorte, Vergleichskohorte

Steps: klinikleitung; 'Analyse' in the navigation (no URL parameters).
Observed: <select> labelled 'Kohorte wählen' in the header, value 'Alle Patienten'; options 'Alle Patienten', 'Alterskohorte', 'AMD-Test', 'DR', 'Testkohorte', 'Vergleichskohorte'.
Evidence: [Z0-P22-S1.jpg](manual-run/Z0-P22-S1.jpg)

### Z0-P22/S2

**Result: pass**

Short: Choose 'Testkohorte' → Verläufe heading 'Testkohorte', '147 Patient:innen' = header 147

Steps: state of S1; chose 'Testkohorte' in 'Kohorte wählen' (form_input on the native select); tab 'Verläufe'.
Observed: header 'Aktive Kohorte: Testkohorte', '147 Fälle … · 147 Patient:innen'; Verläufe heading 'Testkohorte', '147 Patient:innen · 147 Fälle'.
Evidence: [Z0-P22-S2.jpg](manual-run/Z0-P22-S2.jpg)

### Z0-P22/S3

**Result: pass**

Short: On Verläufe of Testkohorte choose 'Vergleichskohorte' → Aggregiert header 'Aktive Kohorte: Vergleichskohorte', 33 Fälle = Kohortenbildung 33

Steps: state of S2 (Verläufe of Testkohorte); chose 'Vergleichskohorte' in 'Kohorte wählen'; tab 'Aggregiert'.
Observed: header 'Aktive Kohorte: Vergleichskohorte', '33 Fälle in der aktuellen Kohorte · 33 Patient:innen' = 'Kohorte: 33 Fälle' of Vergleichskohorte (Alter Max 60) in Kohortenbildung.
Evidence: [Z0-P22-S3.jpg](manual-run/Z0-P22-S3.jpg)

### Z0-P22/S4

**Result: pass**

Short: Testkohorte vs Alle Patienten, then 'Vergleichskohorte' in 'Kohorte wählen' → legend Vergleichskohorte + Alle Patienten, no Testkohorte

Steps: /analysis?cohort=<Testkohorte id>&tab=trajectories; 'Kohorten vergleichen' (Alle Patienten pre-ticked), Escape: legend 'Testkohorte', 'Alle Patienten'; chose 'Vergleichskohorte' in 'Kohorte wählen'.
Observed: legend 'Vergleichskohorte (N=33 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'; no 'Testkohorte'; '2 Kohorten verglichen · Vergleichskohorte, Alle Patienten'; header '… Vergleichskohorte · verglichen mit: Alle Patienten'.
Evidence: [Z0-P22-S4.jpg](manual-run/Z0-P22-S4.jpg)

### Z0-P06/S1

**Result: pass**

Short: x 'Anzahl Behandlungen' + IQR off → Kohortenbildung → load Testkohorte → 'Kohorte analysieren' → Verläufe: x 'Anzahl Behandlungen' selected, IQR unticked

Steps: klinikleitung; Background: /analysis?cohort=<Testkohorte id>&tab=trajectories, 'Diagramm-Anzeige' → radio 'Anzahl Behandlungen', unticked 'Streuband (IQR)' (real mouse clicks; drawer state read from the DOM); Kohortenbildung; returned via 'Gespeicherte Suchen' → load Testkohorte → 'Kohorte analysieren' → tab 'Verläufe'; opened 'Diagramm-Anzeige'.
Observed: 'Aktive Kohorte: Testkohorte'; drawer: Tage seit Baseline false, Anzahl Behandlungen true, Streuband (IQR) false (Median true, Δ true).
Evidence: [Z0-P06-S1.jpg](manual-run/Z0-P06-S1.jpg)

### Z0-P06/S2

**Result: pass**

Short: Same settings → Kohortenbildung → analysis of Vergleichskohorte → Verläufe: 'Anzahl Behandlungen' selected, IQR unticked

Steps: settings of the Background still set; Kohortenbildung, 'Zurücksetzen', load 'Vergleichskohorte' (33 Fälle), 'Kohorte analysieren', tab 'Verläufe', 'Diagramm-Anzeige'. (A first attempt hit 'Erweiterte Filter' after a layout shift; the dialog was closed with 'Änderungen verwerfen' and the steps repeated.)
Observed: 'Aktive Kohorte: Vergleichskohorte'; drawer: Anzahl Behandlungen true, Streuband (IQR) false; 'Individuelle Kurven' is ticked here (default for small cohorts, not part of the scenario).
Evidence: [Z0-P06-S2.jpg](manual-run/Z0-P06-S2.jpg)

### Z0-P06/S3

**Result: pass**

Short: Same settings → Aggregiert → Verläufe: 'Anzahl Behandlungen' selected, IQR unticked

Steps: Background state (Testkohorte, Verläufe); tab 'Aggregiert', then 'Verläufe'; opened 'Diagramm-Anzeige'.
Observed: drawer: Anzahl Behandlungen true, Streuband (IQR) false.
Evidence: [Z0-P06-S3.jpg](manual-run/Z0-P06-S3.jpg)

### Z0-P23/S1

**Result: pass**

Short: Aggregiert: 'Kohorten vergleichen' at the same position as on Verläufe (left 1619, top 352, 193 × 38 px); drawer with 'Testkohorte (N=147) · Basis-Kohorte (fest)'

Steps: klinikleitung (after a re-login, see run notes); /analysis?cohort=<Testkohorte id> (tab Aggregiert); measured the button rect on Aggregiert, Verläufe and again Aggregiert (tab switch by in-page click for the measurement); clicked the button (mouse).
Observed: button 'Kohorten vergleichen' at left 1619, top 352, width 193, height 38 CSS px on both tabs; drawer 'Kohorten vergleichen' with 'Testkohorte (N=147 Patient:innen) · Basis-Kohorte (fest)' checked + disabled ('Alle Patienten' pre-ticked).
Evidence: [Z0-P23-S1.jpg](manual-run/Z0-P23-S1.jpg)

### Z0-P23/S2

**Result: pass**

Short: Testkohorte vs Vergleichskohorte on Aggregiert: legend with N=147 / N=33; 'Diagnoseverteilung nach Kohorte' 2 bar series; 'Alter vs. Visus nach Kohorte' 2 series 'Testkohorte', 'Vergleichskohorte'

Steps: drawer of S1: unticked 'Alle Patienten', ticked 'Vergleichskohorte' (mouse), Escape.
Observed: '2 Kohorten verglichen'; legend 'Testkohorte (N=147 Patient:innen)' (rgb(4,120,87)), 'Vergleichskohorte (N=33 Patient:innen)' (rgb(180,83,9)); 'Diagnoseverteilung nach Kohorte' with 2 bar layers (one per cohort, horizontal bars since AT-M-015); 'Alter vs. Visus nach Kohorte' with 2 scatter series, legend 'Testkohorte', 'Vergleichskohorte'.
Evidence: [Z0-P23-S2.jpg](manual-run/Z0-P23-S2.jpg)

### Z0-P23/S3

**Result: pass**

Short: 'Einzelne Kohorte anzeigen' → no Vergleichskohorte legend; single-cohort charts ('Diagnoseverteilung', 'Alter vs. Visus (letzter Messwert)')

Steps: comparison of S2 shown on Aggregiert (after S4/S5); 'Kohorten vergleichen' → 'Einzelne Kohorte anzeigen' (mouse).
Observed: header 'Aktive Kohorte: Testkohorte', no '… Kohorten verglichen', no cohort legend, no 'Vergleichskohorte (N=…)' outside the drawer; titles 'Diagnoseverteilung' (1 bar layer), 'Alter vs. Visus (letzter Messwert)' (1 series); URL without cohorts=.
Evidence: [Z0-P23-S3.jpg](manual-run/Z0-P23-S3.jpg)

### Z0-P23/S4

**Result: pass**

Short: Compare on Aggregiert → Verläufe '2 Kohorten verglichen · Testkohorte, Vergleichskohorte' → back on Aggregiert legend still 'Vergleichskohorte (N=33 …)'

Steps: comparison of S2; tab 'Verläufe', then 'Aggregiert' (mouse).
Observed: Verläufe '2 Kohorten verglichen · Testkohorte, Vergleichskohorte'; Aggregiert legend 'Testkohorte (N=147 Patient:innen)', 'Vergleichskohorte (N=33 Patient:innen)'.
Evidence: [Z0-P23-S4.jpg](manual-run/Z0-P23-S4.jpg)

### Z0-P23/S5

**Result: pass**

Short: Legend colours Testkohorte rgb(4,120,87) (#047857), Vergleichskohorte rgb(180,83,9) (#b45309) on both Aggregiert and Verläufe

Steps: comparison of S2; read the legend swatch colours on Aggregiert and on Verläufe.
Observed: Aggregiert: Testkohorte rgb(4,120,87), Vergleichskohorte rgb(180,83,9); Verläufe legend swatches the same two colours.
Evidence: [Z0-P23-S4.jpg](manual-run/Z0-P23-S4.jpg)

### Z0-P23/S6

**Result: pass**

Short: Verläufe (Absolut): 'Visus (logMAR)' / 'Netzhautdicke (µm)'; case view EM-UKA-0001: left 'Visus (logMAR)', right 'Netzhautdicke (µm)'

Steps: klinikleitung; Testkohorte Verläufe, metric Visus, 'Diagramm-Anzeige' → Y 'Absolut' (mouse); then metric CRT (Y 'Absolut (µm)'); /case/pat-uka-001 (EM-UKA-0001, age 70, in Testkohorte).
Observed: Verläufe y titles 'Visus (logMAR)' and 'Netzhautdicke (µm)'; case chart 'Visusverlauf und Netzhautdicke (CRT)' axis titles 'Visus (logMAR)' (left) and 'Netzhautdicke (µm)' (right).
Evidence: [Z0-P23-S6.jpg](manual-run/Z0-P23-S6.jpg)

### Z0-P23/S7

**Result: pass**

Short: Median named 'Kohorten-Median CRT' on Verläufe CRT and in the case view with Testkohorte ticked

Steps: Verläufe metric CRT, legend; case EM-UKA-0001, 'Kohorten vergleichen' → ticked 'Testkohorte' (mouse; chip 'Vergleichskohorte: Testkohorte (N=147)').
Observed: Verläufe legend 'Kohorten-Median CRT' in all 3 panels; case-view legend 'CRT (µm)', 'Kohorten-IQR CRT (25.–75. Perz.)', 'Kohorten-IQR Visus (25.–75. Perz.)', 'Kohorten-Median CRT', 'Kohorten-Median Visus', 'Visus (logMAR, bestkorrigiert)'.
Evidence: [Z0-P23-S7.jpg](manual-run/Z0-P23-S7.jpg)

### Z0-P23/S8

**Result: pass**

Short: Tooltips: Aggregiert 'Alter: 74 J.' + 'Visus: 0,39'; Verläufe 'Tage seit Baseline: 393' + 'IQR: 0,35 – 0,65', 'Kohorten-Median Visus: 0,45'; case '6,2 Monate seit Erstvisite' + 'Label: Wert' rows

Steps: hovered (mouse) a point in 'Alter vs. Visus (letzter Messwert)' on Aggregiert (Testkohorte), the Visus median on Verläufe (panel OD) and a visus point in the case view (EM-UKA-0001 with Testkohorte reference).
Observed: Aggregiert heading 'Alter: 74 J.', row 'Visus: 0,39'; Verläufe heading 'Tage seit Baseline: 393', rows 'IQR: 0,35 – 0,65', 'Kohorten-Median Visus: 0,45'; case heading '6,2 Monate seit Erstvisite', rows 'Visus (logMAR): 0,41', 'CRT (µm): 383 µm', 'Kohorten-Median Visus: 0,52', 'Kohorten-Median CRT: 339 µm'. Each tooltip: 1 heading line with the x value, rows '<Bezeichnung>: <Wert>'.
Evidence: [Z0-P23-S8.jpg](manual-run/Z0-P23-S8.jpg)

### Z0-P23/S9

**Result: pass**

Short: Aggregiert, Verläufe, case view: button 'Kohorten vergleichen'; first option 'Alle Patienten (N=245 Patient:innen)'; '<Name> (N=<n> Patient:innen)'; same order

Steps: opened the comparison selection on Aggregiert (Z0-P23/S1), Verläufe (Z0-P05/S1) and in the case view of EM-UKA-0001 (Testkohorte case).
Observed: all three opened by a button 'Kohorten vergleichen'. Aggregiert/Verläufe: 'Alle Patienten (N=245)', 'Alterskohorte (N=245)', 'AMD-Test (N=149)', 'DR (N=19)', 'Testkohorte (N=147) · Basis-Kohorte (fest)', 'Vergleichskohorte (N=33)'; case view EM-UKA-0001: 'Alle Patienten (N=245)', 'Alterskohorte (N=245)', 'AMD-Test (N=149)', 'Testkohorte (N=147)' (cohorts containing the case); same order (Alle Patienten first, then alphabetical).
Evidence: [Z0-P23-S9.jpg](manual-run/Z0-P23-S9.jpg)

### Z0-P23/S10

**Result: pass**

Short: EM-UKA-0001: no 'Kohorten-Referenz anzeigen', no 'Kohorte…' legend; panel 0 ticked, max 1, Alle Patienten + cohorts with the case; Testkohorte → 'Kohorten-Median Visus'; EM-UKA-0007 still ticked; untick → no 'Kohorte…' legend

Steps: /case/pat-uka-001; clicked 'Kohorten vergleichen' (mouse); ticked 'Alterskohorte', then 'Testkohorte' (mouse); opened /case/pat-uka-007 (EM-UKA-0007, age 72, Testkohorte); opened the panel and unticked 'Testkohorte'.
Observed: header without 'Kohorten-Referenz anzeigen'; no text line starting with 'Kohorte'; panel 'Vergleichskohorte wählen' — 'Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)', 0 ticked, options Alle Patienten, Alterskohorte, AMD-Test, Testkohorte (not DR, not Vergleichskohorte); ticking Testkohorte replaced Alterskohorte (1 ticked); legend 'Kohorten-Median Visus' etc., chip 'Vergleichskohorte: Testkohorte (N=147)'. EM-UKA-0007: chip still 'Testkohorte (N=147)', reference legends shown; after unticking no line starts with 'Kohorte', chip gone. Panel heading 'Vergleichskohorte wählen' (Verläufe: 'Kohorten vergleichen') — accepted by T1 in round 2 (Z0-R1-F1).
Evidence: [Z0-P23-S10.jpg](manual-run/Z0-P23-S10.jpg)

### Z0-P23/S11

**Result: review**

Short: Panels alike (384 px drawer, checkbox accent-blue-600, square swatches, '<Name> (N=<n> Patient:innen)', same order); hints 'Bis zu 4 Kohorten auswählen' / 'Genau 1 Kohorte auswählen (…)'; Dunkel: all 3 panels oklch(0.278 …), labels oklch(0.95 …) — as rounds 2/3 (T1: pass)

Steps: opened the comparison panel on Aggregiert, Verläufe and in the case view (EM-UKA-0007), in Hell and in Dunkel (sidebar 'Design'); read width, background, label colour/size, checkbox class, swatch class, hint; back to Hell afterwards.
Observed: Hell: all three 384 px wide, background white, labels 14 px oklch(0.22 …), checkbox class accent-blue-600, swatch 'w-3 h-3 … rounded-sm border', option format identical, same order. Hints: 'Bis zu 4 Kohorten auswählen' (Aggregiert, Verläufe), 'Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)' (case view). Dunkel: background oklch(0.278 0.033 256.8) in all three, option labels oklch(0.95 0.005 90) — readable (screenshots). Differences: heading 'Kohorten vergleichen' vs 'Vergleichskohorte wählen'; only Aggregiert/Verläufe show 'Einzelne Kohorte anzeigen' and the fixed Basis-Kohorte row; in Dunkel the cohort colours switch to lighter shades (Testkohorte mint, Alle Patienten yellow).
Expected vs observed: 'look the same' is a visual judgement; same observation as round 3 (T1: pass in rounds 2 and 3).
Evidence: [Z0-P23-S11.jpg](manual-run/Z0-P23-S11.jpg)

### Z0-P23/S12

**Result: pass**

Short: Alle Patienten (245), Visus, Individuelle Kurven on: IQR off → 144 ms, on → 169 ms

Steps: klinikleitung; /analysis?tab=trajectories&metric=visus (no cohort → 'Aktive Kohorte: Alle Patienten'); 'Diagramm-Anzeige' → ticked 'Individuelle Kurven' (mouse; per-patient curves drawn); unticked and re-ticked 'Streuband (IQR)' by in-page click on the checkbox, timing until the band areas disappeared/reappeared (requestAnimationFrame polling).
Observed: 3 bands → 0 after 144 ms; → 3 after 169 ms (≤ 2 s each).
Evidence: [Z0-P23-S12.jpg](manual-run/Z0-P23-S12.jpg)

### Z0-P23/S13

**Result: review**

Short: Dunkel: chart cards radius 12 px, same border/background, titles 16 px/600 (case view also 14 px/600); grid #374151; ticks #9ca3af 11 px (case view also 10/9 px); Visus #10b981, CRT #8b5cf6 everywhere; median same colour in OD/OS/OD+OS; case-view cohort median lighter (#6ee7b7/#c4b5fd)

Steps: in Dunkel read card frame, title style, grid and tick styles and series colours on Aggregiert (single cohort), Verläufe (Visus, CRT) and in the case view EM-UKA-0007 (with Testkohorte reference); tooltip boxes compared in Z0-P08/S5.
Observed: cards: border-radius 12 px, border oklch(0.373 …), background oklch(0.278 …) in all views; titles 16 px/600 (case view: some cards 14 px/600); grid #374151 everywhere; ticks #9ca3af 11 px (case view also 10 px and 9 px in the distribution cards); Visus #10b981 (Aggregiert mean line, Verläufe median, case view), CRT #8b5cf6 (Aggregiert bars, Verläufe median, case view); Verläufe median width 4 and identical colour in OD, OS, OD+OS; case-view cohort median dashed in lighter shades #6ee7b7 / #c4b5fd, clearly visible (zoom screenshot); time-range slider #9ca3af at 20 % opacity.
Expected vs observed: 'look the same' is a visual judgement; as round 3 (T1: pass) except the smaller title/tick sizes now recorded in the case view.
Evidence: [Z0-P23-S13.jpg](manual-run/Z0-P23-S13.jpg)

### Z0-P23/S14

**Result: pass**

Short: CRT Δ: x 0 200 … 800, y -50 0 50; Visus Δ: x 0 250 … 1000 / 0 200 … 800, y -1 -0,5 0 0,5 1; max 1 decimal

Steps: Testkohorte Verläufe metric CRT with Y 'Δ (µm zur Baseline)' (drawer, mouse), then metric Visus; read all tick labels of the three panels.
Observed: CRT: x '0 200 400 600 800' in all panels, y '-50 0 50'; Visus: x OD/OD+OS '0 250 500 750 1000', OS '0 200 400 600 800', y '-1 -0,5 0 0,5 1'. All x ticks whole numbers; all y ticks multiples of 1/2/2,5/5 × 10^n; at most 1 decimal place.
Evidence: [Z0-P23-S14.jpg](manual-run/Z0-P23-S14.jpg)

### Z0-P23/S15

**Result: pass**

Short: CRT, Individuelle Kurven on: every curve/point/band either inside the plot or clipped by a clip rect equal to the plot (Absolut, Δ, Δ %)

Steps: Verläufe metric CRT, 'Individuelle Kurven' ticked; for Y Δ, Absolut and Δ % compared the bounding box of every path/circle in the 3 panels with the plot grid and checked the clip-path of elements extending beyond it.
Observed: Δ: 7/12/19 elements extend beyond the grid, all clipped by perpatient-clip rect 68,8,374×260 = grid; Absolut: 0 beyond; Δ %: 7/14/19 beyond, all clipped to the grid rect — nothing is drawn outside the plot area.
Evidence: [Z0-P23-S14.jpg](manual-run/Z0-P23-S14.jpg)

### Z0-P23/S16

**Result: pass**

Short: DE tooltips/ticks with decimal comma ('0,39', '0,35 – 0,65', '6,2 Monate', '0,25'); EN with point ('0.39', '0.34 – 0.65', '0.41', '0.25')

Steps: the three tooltips of S8 in Deutsch; then sidebar 'English': Verläufe median, Aggregiert age-vs-visus, case view point; back to Deutsch.
Observed: DE: 'Visus: 0,39', 'IQR: 0,35 – 0,65', 'Kohorten-Median Visus: 0,45', '6,2 Monate seit Erstvisite', 'Visus (logMAR): 0,41', ticks '0,25', '0,5', '0,75'. EN: 'Days since baseline: 401 · IQR: 0.34 – 0.65 · Cohort median visual acuity: 0.45', 'Age: 74 yr · Visual acuity: 0.39', case '6/15/2024 · Visual acuity (logMAR): 0.41 · CRT (µm): 383 µm', ticks '0.25', '0.5', '0.75'. Side observation as rounds 2/3: the German reference-line label keeps the decimal point ('Median: 0.34' in Alter vs. Visus).
Evidence: [Z0-P23-S16.jpg](manual-run/Z0-P23-S16.jpg)

### Z0-P23/S17

**Result: pass**

Short: Alter ≥ 70 filter cohort, Aggregiert → drawer 'Gefilterte Kohorte · Alter ≥ 70 (N=147) · Basis-Kohorte (fest)'; with 'Alle Patienten': legend both with counts, also on Verläufe

Steps: klinikleitung (after a re-login, see run notes); filtered cohort (Alter Min 70) analysis via its URL /analysis?filters={ageRange:[70,null]}, tab Aggregiert; clicked 'Kohorten vergleichen' (mouse); closed with 'Alle Patienten' ticked (pre-ticked); tab 'Verläufe'.
Observed: drawer entry 'Gefilterte Kohorte · Alter ≥ 70 (N=147 Patient:innen) · Basis-Kohorte (fest)' (checked, disabled) = text after 'Aktive Kohorte: ' ('Gefilterte Kohorte · Alter ≥ 70 · verglichen mit: Alle Patienten'); legend 'Gefilterte Kohorte · Alter ≥ 70 (N=147 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'; Verläufe '2 Kohorten verglichen · Gefilterte Kohorte · Alter ≥ 70, Alle Patienten', legend both.
Evidence: [Z0-P23-S17.jpg](manual-run/Z0-P23-S17.jpg)

### Z0-P23/S18

**Result: pass**

Short: Drawer and 'Kohorte wählen': Alle Patienten, Gefilterte Kohorte · Alter ≥ 70, Alterskohorte, AMD-Test, DR, Testkohorte, Vergleichskohorte; EN 'All patients', 'Filtered cohort · Age ≥ 70' …; Testkohorte → filter entry: header and legend as expected

Steps: as S17 (Alterskohorte exists); read the drawer and the select; sidebar 'English', read both again, back to Deutsch; closed the drawer with 'Alle Patienten' ticked; 'Kohorte wählen' → 'Testkohorte', then → 'Gefilterte Kohorte · Alter ≥ 70' (form_input on the select).
Observed: drawer order 'Alle Patienten', 'Gefilterte Kohorte · Alter ≥ 70', 'Alterskohorte', 'AMD-Test', 'DR', 'Testkohorte', 'Vergleichskohorte'; select the same order; EN 'All patients', 'Filtered cohort · Age ≥ 70', … in both lists. After the round trip: 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70 · verglichen mit: Alle Patienten', '2 Kohorten verglichen', legend 'Gefilterte Kohorte · Alter ≥ 70 (N=147 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'. Side observation as round 3: after the round trip the bars of 'Alle Patienten' are drawn first (above/left of) the filtered cohort, before the round trip after it.
Evidence: [Z0-P23-S18.jpg](manual-run/Z0-P23-S18.jpg)

### Z0-P23/S19

**Result: pass**

Short: 'Tag' and 'Behandlung #' below the time-range slider in all 3 cards (title 1073–1087 px, slider bottom 1070, ticks bottom 1041, legend top 1102); no overlap; also with Testkohorte vs Alle Patienten

Steps: Testkohorte Verläufe Visus; measured x-axis title, slider (recharts-brush), tick labels and legend per card; again with X 'Anzahl Behandlungen'; then compared with Alle Patienten ('Kohorten vergleichen', pre-ticked) for both x settings.
Observed: all 12 card states: title top 1073 px ≥ slider bottom 1070 px, no overlap with slider, ticks (bottom 1041) or legend (top 1102), fully inside the card.
Evidence: [Z0-P23-S19.jpg](manual-run/Z0-P23-S19.jpg)

### Z0-P26/S1

**Result: pass**

Short: Aggregiert of Testkohorte → 'Kohorten vergleichen': first option 'Alle Patienten (N=245)', ticked

Steps: klinikleitung; /analysis?cohort=<Testkohorte id>, tab Aggregiert; clicked 'Kohorten vergleichen' (first open; executed with Z0-P17/S3 and again with Z0-P23/S1).
Observed: first option 'Alle Patienten (N=245 Patient:innen)', checked; Testkohorte 'Basis-Kohorte (fest)'.
Evidence: [Z0-P26-S1.jpg](manual-run/Z0-P26-S1.jpg)

### Z0-P26/S2

**Result: pass**

Short: Close the drawer → legend 'Testkohorte (N=147 …)', 'Alle Patienten (N=245 …)'; 'Diagnoseverteilung nach Kohorte' 2 cohorts

Steps: state of S1; Escape.
Observed: '2 Kohorten verglichen'; legend 'Testkohorte (N=147 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'; 'Diagnoseverteilung nach Kohorte' 2 bar layers (#047857 15 bars, #b45309 15 bars).
Evidence: [Z0-P26-S4.jpg](manual-run/Z0-P26-S4.jpg)

### Z0-P26/S3

**Result: pass**

Short: Comparison 'Alle Patienten (N=245)' = case-view selector 'Vergleichskohorte wählen' 'Alle Patienten (N=245 Patient:innen)'

Steps: Testkohorte vs Alle Patienten on Aggregiert (legend 'Alle Patienten (N=245 Patient:innen)'); case view EM-UKA-0001 → 'Kohorten vergleichen' (panel 'Vergleichskohorte wählen').
Observed: both show 245 patients for 'Alle Patienten' (klinikleitung: all 6 sites, 245 cases).
Evidence: [Z0-P23-S10.jpg](manual-run/Z0-P23-S10.jpg)

### Z0-P26/S4

**Result: pass**

Short: 'Alter vs. Visus nach Kohorte': Testkohorte series drawn after (on top of) Alle Patienten; 147 green points visible

Steps: state of S2; read the scatter series order and colours; scrolled to the chart.
Observed: series 1 Alle Patienten #b45309 (245 circles, Ø 15 px), series 2 Testkohorte #047857 (147 circles, Ø 12 px) later in the DOM = drawn on top; legend 'Alle Patienten' orange, 'Testkohorte' green; green points visible in the screenshot.
Evidence: [Z0-P26-S4.jpg](manual-run/Z0-P26-S4.jpg)

### Z0-P26/S5

**Result: pass**

Short: Testkohorte vs Vergleichskohorte, tick 'Alle Patienten', untick 'Vergleichskohorte' → Testkohorte drawn on top of Alle Patienten

Steps: state of S4; drawer: unticked 'Alle Patienten', ticked 'Vergleichskohorte' (Testkohorte vs Vergleichskohorte), ticked 'Alle Patienten', unticked 'Vergleichskohorte' (mouse), Escape.
Observed: header '… Testkohorte · verglichen mit: Alle Patienten'; scatter order Alle Patienten #b45309 (245) then Testkohorte #047857 (147) → Testkohorte on top.
Evidence: [Z0-P26-S5.jpg](manual-run/Z0-P26-S5.jpg)

### Z0-P26/S6

**Result: pass**

Short: Each of the 147 Testkohorte points is centred in an Alle Patienten point (distance 0 px, Ø 12 vs 15 px); visible ring = orange #b45309 = legend colour

Steps: state of S2; compared the centre of every Testkohorte circle with the nearest Alle Patienten circle.
Observed: 147/147 Testkohorte circles lie at the same position as an Alle Patienten circle (max distance 0 px); diameters 12 px (green) inside 15 px (orange) → an orange ring remains visible, colour #b45309 = legend 'Alle Patienten'.
Evidence: [Z0-P26-S4.jpg](manual-run/Z0-P26-S4.jpg)

### Z0-P03/S1

**Result: pass**

Short: CRT, Δ (default): y title 'CRT-Veränderung zum Ausgangswert (µm)' in all 3 cards

Steps: klinikleitung; /analysis?cohort=<Testkohorte id>&tab=trajectories&metric=crt (no comparison); drawer showed Y 'Δ (µm zur Baseline)'.
Observed: y-axis title 'CRT-Veränderung zum Ausgangswert (µm)' in OD, OS and OD + OS.
Evidence: [Z0-P03-S1.jpg](manual-run/Z0-P03-S1.jpg)

### Z0-P03/S2

**Result: pass**

Short: Δ % → 'CRT-Veränderung zum Ausgangswert (%)'

Steps: 'Diagramm-Anzeige' → Y 'Δ % (prozentuale Änderung)' (mouse).
Observed: 'CRT-Veränderung zum Ausgangswert (%)' in all 3 cards.
Evidence: [Z0-P03-S2.jpg](manual-run/Z0-P03-S2.jpg)

### Z0-P03/S3

**Result: pass**

Short: Absolut (µm) → 'Netzhautdicke (µm)'

Steps: Y 'Absolut (µm)' (mouse).
Observed: 'Netzhautdicke (µm)' in all 3 cards.
Evidence: [Z0-P03-S3.jpg](manual-run/Z0-P03-S3.jpg)

### Z0-P03/S4

**Result: pass**

Short: Metric tab Visus (Δ) → 'Visus-Veränderung zum Ausgangswert (logMAR)'

Steps: metric tab 'Visus' with Y 'Δ (Differenz zur Baseline)'.
Observed: 'Visus-Veränderung zum Ausgangswert (logMAR)' in all 3 cards.
Evidence: [Z0-P03-S4.jpg](manual-run/Z0-P03-S4.jpg)

### Z0-P03/S5

**Result: pass**

Short: Hover ⓘ 'Erläuterung der Y-Achse' → 'Ausgangswert = erste Messung der jeweiligen Kennzahl je Auge. …'

Steps: CRT tab (Δ), Deutsch; hovered the info icon (aria-label 'Erläuterung der Y-Achse') of the OD card for 1.5 s.
Observed: tooltip 'Ausgangswert = erste Messung der jeweiligen Kennzahl je Auge. Δ zeigt die Differenz, Δ % die prozentuale Änderung zum Ausgangswert.' (contains 'Ausgangswert' and 'erste Messung').
Evidence: [Z0-P03-S5.jpg](manual-run/Z0-P03-S5.jpg)

### Z0-P03/S6

**Result: pass**

Short: English, CRT (Δ): 'CRT change from baseline (µm)'

Steps: sidebar 'English', metric CRT, Y Δ.
Observed: 'CRT change from baseline (µm)' in all 3 cards.
Evidence: [Z0-P03-S6.jpg](manual-run/Z0-P03-S6.jpg)

### Z0-P03/S7

**Result: pass**

Short: 2 metrics × 3 y settings × 2 languages × 3 cards: icon top-left at the upper end of the y-axis, no overlap with title/ticks/plot; title fully inside card with ')'

Steps: for CRT and Visus with Y Absolut, Δ, Δ % in Deutsch and English measured per card the info icon, the rotated y title, y tick labels, plot grid, SVG and card boxes (36 card states).
Observed: icon 14 × 14 px at the top-left (e.g. 285–299 × 584–598, grid top 592) in every state; 0 overlaps with title, ticks or plot; every title inside its SVG and card and ending with ')': DE 'Netzhautdicke (µm)', 'CRT-Veränderung zum Ausgangswert (µm)', '… (%)', 'Visus (logMAR)', 'Visus-Veränderung zum Ausgangswert (logMAR)', '… (%)'; EN 'Retinal thickness (µm)', 'CRT change from baseline (µm)', '… (%)', 'Visual acuity (logMAR)', 'Visual acuity change from baseline (logMAR)', '… (%)'.
Evidence: [Z0-P03-S7.jpg](manual-run/Z0-P03-S7.jpg)

### Z0-P08/S1

**Result: pass**

Short: Testkohorte vs Vergleichskohorte, CRT, x 'Anzahl Behandlungen': hover x = 5 → tooltip heading 'Anzahl Behandlungen: 5'

Steps: klinikleitung; Testkohorte Verläufe; 'Kohorten vergleichen': unticked 'Alle Patienten', ticked 'Vergleichskohorte'; metric CRT (Δ); 'Diagramm-Anzeige' → X 'Anzahl Behandlungen' (all mouse); hovered the OD panel at the x position of tick '5' (viewport x 428).
Observed: tooltip 'Anzahl Behandlungen: 5' / 'Testkohorte · Median: -10,17 µm' / 'Vergleichskohorte · Median: -20 µm'.
Evidence: [Z0-P08-S1.png](manual-run/Z0-P08-S1.png)

### Z0-P08/S2

**Result: pass**

Short: Row 'Testkohorte · Median: -10,17 µm' in rgb(4,120,87) = legend colour of Testkohorte

Steps: state of S1; read the tooltip rows and their colours.
Observed: row 'Testkohorte · Median: -10,17 µm' (unit µm), text colour rgb(4,120,87) = legend swatch #047857; row 'Vergleichskohorte · Median' rgb(180,83,9) = #b45309.
Evidence: [Z0-P08-S1.png](manual-run/Z0-P08-S1.png)

### Z0-P08/S3

**Result: pass**

Short: Active median dot at x = 5 exactly (dot centre 428 = tick '5' 428); median vertices only at whole treatment numbers (0, 1, 2, …), none between 4 and 5

Steps: state of S1; read the active-dot centres and the vertices of the Testkohorte median path (converted with the x tick scale).
Observed: active dots (Testkohorte #047857, Vergleichskohorte #b45309) at viewport x 428 = tick '5'; Testkohorte median path linear with 26 vertices at x = 0, 1, 2, …; no vertex with 4 < x < 5.
Evidence: [Z0-P08-S1.png](manual-run/Z0-P08-S1.png)

### Z0-P08/S4

**Result: pass**

Short: X 'Tage seit Baseline' → tooltip heading 'Tage seit Baseline: 303'

Steps: 'Diagramm-Anzeige' → X 'Tage seit Baseline'; hovered the OD panel on the median curves.
Observed: tooltip 'Tage seit Baseline: 303' / 'Vergleichskohorte · Median: -21,1 µm'. Side observation: at this x only the Vergleichskohorte row is shown although the Testkohorte median is drawn there (the cohorts' day grids do not coincide).
Evidence: [Z0-P08-S4.png](manual-run/Z0-P08-S4.png)

### Z0-P08/S5

**Result: pass**

Short: Hovered median point: active dot r 4 with white 2-px ring (median otherwise without dots) = case view active dot; tooltip box 'rounded-lg shadow-lg px-3 py-2 text-xs border' in both

Steps: compared the active dot and the tooltip box on Verläufe (S1/S4) with the case view EM-UKA-0001 (hovered a visus point).
Observed: Verläufe: active dot r 4, fill = cohort colour, stroke #fff 2; case view: active dots r 4, fill #10b981 / #8b5cf6, stroke #fff 2; tooltip box class 'rounded-lg shadow-lg px-3 py-2 text-xs border', white background, radius 8 px, padding 8 px 12 px, 12 px text in both.
Evidence: [Z0-P08-S5b.png](manual-run/Z0-P08-S5b.png)

### Z0-P20/S1

**Result: pass**

Short: Hover a per-patient point → 'Tage seit Baseline: 461 · Patient: EM-UKA-0012 · Visus-Veränderung … -0,49 · Klicken öffnet die Einzelfallansicht'

Steps: klinikleitung; Testkohorte Verläufe (Visus, Δ); 'Diagramm-Anzeige' → ticked 'Individuelle Kurven' (mouse); hovered a vertex of a per-patient curve away from the median (vertex located from the path, real mouse hover).
Observed: tooltip 'Tage seit Baseline: 461' / 'Patient: EM-UKA-0012' / 'Visus-Veränderung zum Ausgangswert (logMAR): -0,49' / 'Klicken öffnet die Einzelfallansicht' (last line, italic); the hovered curve is emphasised.
Evidence: [Z0-P20-S1.png](manual-run/Z0-P20-S1.png)

### Z0-P20/S2

**Result: pass**

Short: Hovered per-patient curve: cursor 'pointer'

Steps: state of S1; read the computed cursor of the hovered element.
Observed: hovered element = per-patient path, cursor 'pointer' (the median dot has cursor 'default').
Evidence: [Z0-P20-S1.png](manual-run/Z0-P20-S1.png)

### Z0-P20/S3

**Result: pass**

Short: English: tooltip ends 'Click to open the case view'

Steps: sidebar 'English'; hovered the same point; back to Deutsch.
Observed: 'Days since baseline: 461 · Patient: EM-UKA-0012 · Visual acuity change from baseline (logMAR): -0.49 · Click to open the case view'.
Evidence: [Z0-P20-S3.png](manual-run/Z0-P20-S3.png)

### Z0-P09/S1

**Result: review**

Short: Testkohorte: the count is a button '139 Fälle mit kritischen Werten' — but the text '(CRT > 400 µm)' no longer exists (removed by the AT-M-016 fix)

Steps: klinikleitung; /analysis?cohort=<Testkohorte id> (Aggregiert); read the critical-cases control.
Observed: <button> '139 Fälle mit kritischen Werten' (red) in the header; no text 'Fälle mit kritischen Werten (CRT > 400 µm)' anywhere.
Expected vs observed: Then literally expects the text 'Fälle mit kritischen Werten (CRT > 400 µm)' as part of a button; the count is a button (intent met), but the wording conflicts with AT-M-016/S1 ('the button text does not contain "CRT > 400 µm"', now covering CRT, Visus and IOD). Superseded expectation — tester decides (pass on intent or update of Z0-P09 wording).
Evidence: [Z0-P09-S1.jpg](manual-run/Z0-P09-S1.jpg)

### Z0-P09/S2

**Result: review**

Short: Click → list 'Fälle mit kritischen Werten' (Testkohorte), 139 entries = N; entries show pseudonym + '<n>× CRT > 400 µm / Visus < 0.1 / IOD > 21 mmHg' — no highest CRT value in µm (AT-M-016 design)

Steps: clicked '139 Fälle mit kritischen Werten'.
Observed: dialog 'Fälle mit kritischen Werten', subtitle 'Testkohorte', 139 entries (= 139 on the button), each with pseudonym; first 'EM-UKM-0040 14× CRT > 400 µm 11× Visus < 0.1 3× IOD > 21 mmHg'; 90 entries mention CRT; no entry shows a highest CRT value in µm, no 'Höchster CRT'.
Expected vs observed: Then 'each entry shows the pseudonym and the highest CRT value in µm' is no longer met; AT-M-016/S3 now requires per-metric counts and 'no entry shows Höchster CRT'. Conflicting/superseded expectation — tester decides.
Evidence: [Z0-P09-S2.jpg](manual-run/Z0-P09-S2.jpg)

### Z0-P09/S3

**Result: pass**

Short: 'Vollständige Fallansicht' in the first entry → /case/pat-ukm-0040, 'Pseudonym EM-UKM-0040'

Steps: list open; clicked 'Vollständige Fallansicht' of the first entry (EM-UKM-0040).
Observed: case view /case/pat-ukm-0040, h1 'EM-UKM-0040' next to 'Pseudonym' (opened at the top).
Evidence: [Z0-P09-S3.jpg](manual-run/Z0-P09-S3.jpg)

### Z0-P09/S4

**Result: pass**

Short: 'Zurück' → 'Kohortenanalyse' with 'Aktive Kohorte: Testkohorte'

Steps: case view of S3; clicked 'Zurück'.
Observed: /analysis?cohort=<Testkohorte id>, h1 'Kohortenanalyse', 'Aktive Kohorte: Testkohorte', 'Kohorte wählen' = Testkohorte, '139 Fälle mit kritischen Werten'.
Evidence: [Z0-P09-S4.jpg](manual-run/Z0-P09-S4.jpg)

### Z0-P12/S1

**Result: pass**

Short: Verläufe CRT → 'Diagramm-Anzeige': checkbox 'Fälle mit kritischen Werten hervorheben', unticked by default

Steps: klinikleitung; Testkohorte Verläufe, metric CRT; opened 'Diagramm-Anzeige'.
Observed: checkbox 'Fälle mit kritischen Werten hervorheben' present, checked = false (also false again after the re-login).
Evidence: [Z0-P12-S1.jpg](manual-run/Z0-P12-S1.jpg)

### Z0-P12/S2

**Result: pass**

Short: Ticked → OD+OS panel 139 highlighted per-patient curves = '139 Fälle mit kritischen Werten'; legend 'Fälle mit kritischen Werten'

Steps: ticked 'Fälle mit kritischen Werten hervorheben' (mouse), Escape; counted per-patient groups with data-critical='true'.
Observed: OD+OS 139 highlighted curves (OD 89, OS 88) = number on the header button '139 Fälle mit kritischen Werten'; legend 'Kohorten-Median CRT', 'Fälle mit kritischen Werten' (red) in all panels. Note: the button no longer reads '… (CRT > 400 µm)' (changed by the AT-M-016 fix); the number matches.
Evidence: [Z0-P12-S2.jpg](manual-run/Z0-P12-S2.jpg)

### Z0-P12/S3

**Result: pass**

Short: Click a point of the first highlighted curve (EM-UKA-0011) → /case/pat-uka-011; CRT chart has a value above 400 µm ('1× CRT > 400 µm')

Steps: highlight on; clicked a vertex of the first highlighted curve in the OD panel (EM-UKA-0011) with the mouse.
Observed: case view /case/pat-uka-011, 'EM-UKA-0011'; header 'Kritische Überschreitungen: 1× CRT > 400 µm 5× IOD > 21 mmHg'; the CRT curve in 'Visusverlauf und Netzhautdicke (CRT)' crosses the 'Kritisch' line (point ≈ 415 µm in 11/24). Note: with the AT-M-016 definition a highlighted case may be critical through Visus or IOD only (e.g. EM-UKA-0002); such a case would have no CRT value above 400 µm — not the case for the clicked curve.
Evidence: [Z0-P12-S3.jpg](manual-run/Z0-P12-S3.jpg)

### Z0-P19/S1

**Result: pass**

Short: 'Rohdaten anzeigen': 2282 rows, every 'Pseudonym' cell is a link (<a href='/case/pat-…'>)

Steps: klinikleitung; Testkohorte Verläufe (Visus); clicked 'Rohdaten anzeigen' (mouse).
Observed: table header 'PSEUDONYM, AUGE, DATUM, TAGE SEIT BASELINE, BEHANDLUNGSINDEX, VISUS (LOGMAR), SNELLEN ZÄHLER, SNELLEN NENNER'; 2282 rows, 2282 pseudonym cells contain an <a> (first 'EM-UKA-0001' → /case/pat-uka-001).
Evidence: [Z0-P19-S1.jpg](manual-run/Z0-P19-S1.jpg)

### Z0-P19/S2

**Result: pass**

Short: Click 'EM-UKA-0001' in the first row → /case/pat-uka-001, 'Pseudonym EM-UKA-0001'

Steps: clicked the pseudonym of the first raw-data row (mouse).
Observed: case view /case/pat-uka-001, h1 'EM-UKA-0001' next to 'Pseudonym'. Side observation: the case view opened at the scroll position of the analysis page (scrolled down to the distribution cards), not at its top.
Evidence: [Z0-P19-S2.jpg](manual-run/Z0-P19-S2.jpg)

### Z0-P19/S3

**Result: pass**

Short: 'CSV exportieren' → outcomes-cohort-2026-12-11.csv, column 'Pseudonym' plain text ('"EM-UKA-0001"'), 0 values with link markup

Steps: state of S1; clicked 'CSV exportieren' (mouse) with URL.createObjectURL hooked in the page; the browser download was suppressed, no file written.
Observed: file name 'outcomes-cohort-2026-12-11.csv'; header '"Pseudonym","Auge","Datum",…'; 2282 data rows; Pseudonym values '"EM-UKA-0001"' …; 0 values containing 'http', '<a', 'href' or '/case/'.
Evidence: [Z0-P19-S1.jpg](manual-run/Z0-P19-S1.jpg)

### Z0-P13/S1

**Result: pass**

Short: Individuelle Kurven on: 'Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.' directly above the charts

Steps: Testkohorte Verläufe, 'Individuelle Kurven' ticked (see Z0-P20).
Observed: text 'Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.' visible; its bottom 681 px, top of the first chart card 689 px (directly above).
Evidence: [Z0-P13-S1.jpg](manual-run/Z0-P13-S1.jpg)

### Z0-P13/S2

**Result: pass**

Short: Individuelle Kurven and Streupunkte off: 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.'

Steps: Testkohorte Verläufe with 'Individuelle Kurven' and 'Streupunkte' unticked (drawer state read before ticking the curves for S1).
Observed: hint 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.' directly above the charts.
Evidence: [Z0-P13-S2.jpg](manual-run/Z0-P13-S2.jpg)

### Z0-P13/S3

**Result: pass**

Short: English, per-patient curves on: 'Click a curve or a measurement point to open the case view.' directly above the chart

Steps: sidebar 'English' with 'Per-patient curves' ticked.
Observed: 'Click a curve or a measurement point to open the case view.' (bottom 457 px, chart card top 465 px).
Evidence: [Z0-P20-S3.png](manual-run/Z0-P20-S3.png)

### Z0-P11/S1

**Result: pass**

Short: Button 'Hilfe' with accessible name 'Hilfe zu Verläufen' 8 px right of 'Diagramm-Anzeige'

Steps: Testkohorte Verläufe; read the button's aria-label/title and position.
Observed: aria-label and title 'Hilfe zu Verläufen'; left 1530 px, 'Diagramm-Anzeige' right edge 1522 px (gap 8 px), same top 352 px.
Evidence: [Z0-P11-S2.jpg](manual-run/Z0-P11-S2.jpg)

### Z0-P11/S2

**Result: pass**

Short: Dialog 'Hilfe zu Verläufen' with sections Einzelfallansicht öffnen, Kohorten vergleichen, Diagramm-Anzeige, Rohdaten anzeigen

Steps: clicked 'Hilfe zu Verläufen' (mouse).
Observed: role=dialog labelled 'Hilfe zu Verläufen'; sections 'Einzelfallansicht öffnen' (how to open a single case: click a curve/point, individual curves must be shown, or a pseudonym in 'Rohdaten anzeigen'), 'Kohorten vergleichen', 'Diagramm-Anzeige', 'Rohdaten anzeigen'.
Evidence: [Z0-P11-S2.jpg](manual-run/Z0-P11-S2.jpg)

### Z0-P11/S3

**Result: pass**

Short: Escape → dialog closed, focus on 'Hilfe zu Verläufen'

Steps: dialog open; pressed Escape (real key).
Observed: no role=dialog in the DOM; document.activeElement = button 'Hilfe zu Verläufen'.
Evidence: [Z0-P11-S2.jpg](manual-run/Z0-P11-S2.jpg)

### Z0-P11/S4

**Result: pass**

Short: English: 'Help on trajectories' opens dialog 'Help on trajectories'

Steps: sidebar 'English'; clicked 'Help on trajectories'; Escape; back to Deutsch.
Observed: dialog labelled 'Help on trajectories', first section 'Open the case view'.
Evidence: [Z0-P11-S4.jpg](manual-run/Z0-P11-S4.jpg)

### Z0-P15/S1

**Result: pass**

Short: Case EM-UKA-0011 (many visus values): second chart 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)'

Steps: klinikleitung; case view /case/pat-uka-011 (reached from Z0-P12/S3), no comparison cohort; read the chart titles in order.
Observed: charts: 1 'Visusverlauf und Netzhautdicke (CRT)', (list 'Intravitreale Injektionen (17)'), 2 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)'.
Evidence: [Z0-P15-S1.jpg](manual-run/Z0-P15-S1.jpg)

### Z0-P15/S2

**Result: pass**

Short: 'Kohorten vergleichen' → 'Alle Patienten' → title unchanged 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)'

Steps: clicked 'Kohorten vergleichen', ticked 'Alle Patienten' (mouse), Escape.
Observed: chip 'Vergleichskohorte: Alle Patienten (N=245)'; second chart title unchanged.
Evidence: [Z0-P15-S2.jpg](manual-run/Z0-P15-S2.jpg)

### Z0-P15/S3

**Result: pass**

Short: English: 'Change in visual acuity and CRT from baseline (first measurement of each)'

Steps: sidebar 'English' (comparison still on); back to Deutsch.
Observed: second chart title 'Change in visual acuity and CRT from baseline (first measurement of each)'.
Evidence: [Z0-P15-S3.jpg](manual-run/Z0-P15-S3.jpg)

### Z0-P15/S4

**Result: review**

Short: Before: legend 'CRT %', 'Visus %', axis '%'; with 'Alle Patienten': same entries + 4 'Kohorten-…' reference entries, axis '%' — as rounds 2/3 (T1: pass)

Steps: compared legend entries and axis labels of the second chart without and with the comparison cohort 'Alle Patienten'.
Observed: without: legend 'CRT %', 'Visus %', y label '%'; with: 'CRT %', 'Visus %' unchanged plus 'Kohorten-IQR CRT-Änderung (25.–75. Perz.)', 'Kohorten-IQR Visus-Änderung (25.–75. Perz.)', 'Kohorten-Median CRT-Änderung', 'Kohorten-Median Visus-Änderung'; y label '%'.
Expected vs observed: 'the same as before the change' is ambiguous when the reference adds legend entries; the case's own entries and the axis are unchanged. Same observation as rounds 2 and 3 (T1: pass).
Evidence: [Z0-P15-S2.jpg](manual-run/Z0-P15-S2.jpg)

### Z0-P14/S1

**Result: pass**

Short: EM-UKA-0001 panel: button 'Vollständige Fallansicht' in the header row right of the pseudonym; tooltip 'Einzelfallansicht mit Verläufen und Vergleich mit einer Kohorte öffnen'

Steps: klinikleitung; Datenqualität; selected the first case EM-UKA-0001; hovered the button.
Observed: <button> 'Vollständige Fallansicht' on the same row as 'EM-UKA-0001', to its right; hover tooltip 'Einzelfallansicht mit Verläufen und Vergleich mit einer Kohorte öffnen'.
Evidence: [Z0-P14-S1.jpg](manual-run/Z0-P14-S1.jpg)

### Z0-P14/S2

**Result: pass**

Short: Panel text 'In der vollständigen Fallansicht können Sie diesen Fall mit einer Kohorte vergleichen.'

Steps: state of S1.
Observed: text shown under the case facts in the panel.
Evidence: [Z0-P14-S1.jpg](manual-run/Z0-P14-S1.jpg)

### Z0-P14/S3

**Result: review**

Short: 'Vollständige Fallansicht' → /case/pat-uka-001; selection opened by 'Kohorten vergleichen', panel titled 'Vergleichskohorte wählen' — as rounds 2/3 (T1: pass)

Steps: clicked 'Vollständige Fallansicht' (a first click missed after the page scrolled and was repeated); clicked 'Kohorten vergleichen' in the case view.
Observed: case view /case/pat-uka-001 'EM-UKA-0001'; header button 'Kohorten vergleichen' opens the panel 'Vergleichskohorte wählen' ('Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)'); no always-visible element named 'Vergleichskohorte wählen'.
Expected vs observed: 'shows the selector "Vergleichskohorte wählen"' is met only via the panel heading; same observation as rounds 2 and 3 (T1: pass).
Evidence: [Z0-P14-S3.jpg](manual-run/Z0-P14-S3.jpg)

### Z0-P24/S1

**Result: pass**

Short: Hover first 'Bestätigen' → 'Markiert diesen Messwert als geprüft und korrekt. Die Markierung gilt nur für Ihr Benutzerkonto. Die Daten im Quellsystem werden nicht verändert.'

Steps: Datenqualität, EM-UKA-0001; hovered the first 'Bestätigen' (Visual acuity 2023-12-10).
Observed: visible tooltip with exactly that text (all three required parts).
Evidence: [Z0-P24-S1.png](manual-run/Z0-P24-S1.png)

### Z0-P24/S2

**Result: pass**

Short: Hover 'Von Analysen ausschließen' → '… nicht mehr berücksichtigt. Der Ausschluss gilt nur für Ihr Benutzerkonto und ist jederzeit rückgängig zu machen …'

Steps: hovered 'Von Analysen ausschließen'.
Observed: tooltip 'Dieser Fall wird in Ihren Kohortenanalysen nicht mehr berücksichtigt. Der Ausschluss gilt nur für Ihr Benutzerkonto und ist jederzeit rückgängig zu machen über „In Analysen einschließen“.'
Evidence: [Z0-P24-S2.png](manual-run/Z0-P24-S2.png)

### Z0-P24/S3

**Result: pass**

Short: Tab onto the button → tooltip shown, focus ring; aria-describedby → same text ('gilt nur für Ihr Benutzerkonto')

Steps: focused the preceding control 'Vollständige Fallansicht' (script focus), pressed Tab (real key).
Observed: focus on 'Von Analysen ausschließen' (focus ring), tooltip visible, aria-describedby '_r_17_' resolving to the same text containing 'gilt nur für Ihr Benutzerkonto'.
Evidence: [Z0-P24-S3.png](manual-run/Z0-P24-S3.png)

### Z0-P24/S4

**Result: pass**

Short: EN: hover 'Exclude from analyses' → '… The exclusion applies to your user account only …'

Steps: sidebar 'English'; hovered 'Exclude from analyses'; back to Deutsch.
Observed: tooltip 'This case will no longer be included in your cohort analyses. The exclusion applies to your user account only and can be undone at any time via “Include in analyses”.'
Evidence: [Z0-P24-S4.png](manual-run/Z0-P24-S4.png)

### Z0-P25/S1

**Result: pass**

Short: AB oklch(0.929 0.013 255.5) slate, UB oklch(0.901 0.058 230.9) sky — differ from each other, from 'auffällig' amber oklch(0.987 0.022 95.3) and from the red 'Kritisch' family

Steps: klinikleitung; Datenqualität case list (EM-UKA-0001 'UB', EM-UKA-0002 'AB'); read the badge colours and the 'auffällig' pill colour.
Observed: AB bg oklch(0.929 0.013 255.5) / text oklch(0.279 …); UB bg oklch(0.901 0.058 230.9) / text oklch(0.391 0.09 240.9); 'auffällig' bg oklch(0.987 0.022 95.3) / text oklch(0.666 0.179 58.3). No 'Kritisch' element on /quality; critical items use the red family elsewhere (e.g. 'Kritische Überschreitungen' in the case view). Hues 255 / 231 / 95 differ.
Evidence: [Z0-P25-S1.jpg](manual-run/Z0-P25-S1.jpg)

### Z0-P25/S2

**Result: pass**

Short: Badge 'AB' aria-label 'Therapieabbrecher', title 'Therapieabbrecher – 1036 Tage ohne Behandlung'; 'UB' aria-label 'Therapieunterbrecher', title '… – 291 Tage ohne Behandlung'

Steps: read aria-label and title of the badges.
Observed: 'AB' → aria-label 'Therapieabbrecher', title 'Therapieabbrecher – 1036 Tage ohne Behandlung'; 'UB' → aria-label 'Therapieunterbrecher', title 'Therapieunterbrecher – 291 Tage ohne Behandlung'.
Evidence: [Z0-P25-S1.jpg](manual-run/Z0-P25-S1.jpg)

### Z0-P25/S3

**Result: pass**

Short: EM-UKA-0001 (UB, 5 auffällige values): 'Therapieunterbrecher (291d)' sky-blue vs amber 'auffällig' pills — clearly different

Steps: selected EM-UKA-0001 (badge UB, 'Nur auffällige 5').
Observed: case panel 'Therapieabbruch/-unterbrechung: Therapieunterbrecher (291d)' bg oklch(0.901 0.058 230.9); value row 'auffällig' bg oklch(0.987 0.022 95.3) / orange text, annotation 'auffällig: CRT > 400 µm' amber.
Evidence: [Z0-P25-S1.jpg](manual-run/Z0-P25-S1.jpg)

### Z0-P16/S1

**Result: pass**

Short: Region 'Filterkriterien' (section role=region) contains Zeitraum, Pseudonym suchen…, and (expanded) Prüfstatus, Zentrum, Therapiestatus, CRT-Wert; no filter control of the list outside

Steps: Datenqualität; read the region and its controls; opened the region's filter toggle (funnel).
Observed: <section role=region aria-label='Filterkriterien'> with 'Zeitraum' (5 buttons), 'Pseudonym suchen...', toggle; expanded: 'PRÜFSTATUS', 'ZENTRUM' (6 sites), 'THERAPIESTATUS', 'CRT-WERT', 'Ausgeschlossene anzeigen'. Outside the region only the 'Kohorte' select and 'CSV exportieren'.
Evidence: [Z0-P16-S1.jpg](manual-run/Z0-P16-S1.jpg)

### Z0-P16/S2

**Result: pass**

Short: Exactly 1 control 'Kohorte' (select), directly left of the region 'Filterkriterien'

Steps: state of S1.
Observed: 1 label 'Kohorte' with one <select> ('Alle Fälle', Alterskohorte, Vergleichskohorte, Testkohorte, AMD-Test, DR) immediately left of the region (same row, ~10 px gap).
Evidence: [Z0-P16-S1.jpg](manual-run/Z0-P16-S1.jpg)

### Z0-P16/S3

**Result: pass**

Short: Kohorte 'Testkohorte' + Therapiestatus 'Therapieunterbrecher' → '24 gefiltert / 147 Fälle', all 24 carry 'UB'

Steps: chose 'Testkohorte' in 'Kohorte' and 'Therapieunterbrecher' in 'Therapiestatus' (form_input on the selects); reset both to 'Alle Fälle' / 'Alle' afterwards.
Observed: '24 gefiltert / 147 Fälle'; 24 list entries, 24 with badge 'UB', 0 without.
Evidence: [Z0-P16-S3.jpg](manual-run/Z0-P16-S3.jpg)

### Z0-P18/S1

**Result: pass**

Short: 'Fall öffnen (Pseudonym)' in the navigation on Startseite, Kohortenbildung, Analyse and Datenqualität

Steps: klinikleitung; opened '/', '/cohort', '/analysis', '/quality' one after another via the sidebar; looked for the input in the navigation.
Observed: input with placeholder 'Fall öffnen (Pseudonym)' inside the sidebar navigation on all 4 pages.
Evidence: [Z0-P18-S1.jpg](manual-run/Z0-P18-S1.jpg)

### Z0-P18/S2

**Result: pass**

Short: On 'Analyse': typed 'EM-UKM-0' → 45 suggestions; chose 'EM-UKM-0003' → /case/pat-ukm-0003

Steps: Analyse; clicked the search field, typed 'EM-UKM-0' (real keys); clicked the suggestion 'EM-UKM-0003'.
Observed: suggestion list with 45 entries (EM-UKM-0001 …); case view /case/pat-ukm-0003, 'EM-UKM-0003'.
Evidence: [Z0-P18-S2.jpg](manual-run/Z0-P18-S2.jpg)

### Z0-P18/S3

**Result: pass**

Short: forscher1 (UKA only): 'EM-UKC-0' → 'Kein Fall gefunden'

Steps: logged in as forscher1 (Forscher/in, Universitätsklinikum Aachen only); typed 'EM-UKC-0' (first 8 characters of a Chemnitz pseudonym) into 'Fall öffnen (Pseudonym)'.
Observed: single entry 'Kein Fall gefunden'.
Evidence: [Z0-P18-S3.jpg](manual-run/Z0-P18-S3.jpg)

### AT-ANL-002-01

**Result: pass**

Short: Testkohorte Verläufe (Visus, Absolut): axes 'Tag' / 'Visus (logMAR)'; day-0 median OD 0,57 / OS 0,59 = reference 0.569 / 0.585 from the bundles

Steps: klinikleitung; Testkohorte analysis (/analysis?cohort=…&tab=trajectories&metric=visus) → Verläufe, Visus; 'Diagramm-Anzeige' Y-Metrik set to 'Absolut (logMAR)' (after the re-login it stood on Δ), X 'Tage seit Baseline'; hovered the median at day 0 in OD and OS; reference: for the 147 patients aged ≥ 70 (age at 2026-12-11 from birthDate, patients with observations) the first visual-acuity observation (79880-1) per eye (bodySite 362503005/362502000), logMAR = −log10(decimal), median per eye.
Observed: axis titles 'Tag' and 'Visus (logMAR)'; tooltip OD 'Tage seit Baseline: 0 / IQR: 0,43 – 0,76 / Kohorten-Median Visus: 0,57', OS 'Tage seit Baseline: 0 / IQR: 0,43 – 0,77 / Kohorten-Median Visus: 0,59'. Reference OD 0.569 (n = 94 eyes, = '94 · 1152' in the card), OS 0.585 (n = 93, = '93 · 1130'). Cards 147 Patient:innen, 2.282 Messungen.
Evidence: [AT-ANL-002-01.png](manual-run/AT-ANL-002-01.png)

### AT-ANL-002-02

**Result: pass**

Short: Verläufe Testkohorte vs Vergleichskohorte: per panel 2 medians + 2 IQR bands (#047857 / #b45309); legend 'Testkohorte (N=147 Patient:innen)', 'Vergleichskohorte (N=33 Patient:innen)'

Steps: Testkohorte, Verläufe, Visus (Absolut); 'Kohorten vergleichen': unticked the preselected 'Alle Patienten', ticked the saved sub-cohort 'Vergleichskohorte' (Alter ≤ 60); closed the drawer.
Observed: '2 Kohorten verglichen · Testkohorte, Vergleichskohorte', header 'verglichen mit: Vergleichskohorte'; each of OD, OS, OD+OS shows one median line and one IQR band per cohort, distinct colours #047857 (Testkohorte) and #b45309 (Vergleichskohorte); legend 'Testkohorte (N=147 Patient:innen)', 'Vergleichskohorte (N=33 Patient:innen)'; critical-case links per cohort 'Testkohorte: 139 …', 'Vergleichskohorte: 32 …'. Side observation: opening 'Kohorten vergleichen' immediately ticks 'Alle Patienten' and switches the view to a comparison with it.
Evidence: [AT-ANL-002-02.jpg](manual-run/AT-ANL-002-02.jpg)

### AT-DAT-001-01

**Result: pass**

Short: forscher1 login → '/' landing 'Willkommen, Anna Müller.' with data overview; via nav to /cohort and back with 'Startseite' → same landing page

Steps: logged in as forscher1 (AT-USM-006-01); sidebar 'Kohortenbildung', then 'Startseite'.
Observed: after login '/' with 'Willkommen, Anna Müller.', 'Klinischer Demonstrator — Datenübersicht', cards 1 Angeschlossene Zentren / 35 Pseudonymisierte Fälle / 2.117 Messwerte / 69 OCT-Aufnahmen, 'Datenvollzähligkeit 14 % · 35 / 245 Patienten' (245 = Patient resources in UKA's own bundle, checked in AT-USM-004-03), site list (UKA); '/cohort' → 'Startseite' → '/' same page. Side observation: the sidebar shows the role as 'Researcher' in the German UI.
Evidence: [AT-DAT-001-01.jpg](manual-run/AT-DAT-001-01.jpg)

### AT-DAT-002-01

**Result: pass**

Short: Landing lists UKA Aachen (NRW), UKC Chemnitz (SN), UKG Greifswald (MV), UKL Leipzig (SN), UKM Münster (NRW), UKT Tübingen (Baden-Württemberg) = the 6 Organization resources; '6 Angeschlossene Zentren / 6 online'

Steps: klinikleitung (all sites); Startseite 'Angeschlossene Zentren und Standorte'; reference: Organization resources of the 6 bundles from GET /api/fhir/bundles (name, address city/state).
Observed: 6 entries 'Universitätsklinikum Aachen / Aachen, NRW', 'Universitätsklinikum Chemnitz / Chemnitz, SN', 'Universitätsklinikum Greifswald / Greifswald, MV', 'Universitätsklinikum Leipzig / Leipzig, SN', 'Universitätsklinikum Münster / Münster, NRW', 'Universitätsklinikum Tübingen / Tübingen, Baden-Württemberg' — identical to the reference, nothing missing or extra; badge 'Alle aktiv'. (forscher1 sees only UKA, AT-DAT-001-01.)
Evidence: [AT-DAT-002-01.jpg](manual-run/AT-DAT-002-01.jpg)

### AT-DAT-003-01

**Result: pass**

Short: Per site Fälle/date = bundles: UKA 35/08.04.26, UKC 45/24.04.26, UKG 45/28.04.26, UKL 45/03.04.26, UKM 45/05.04.26, UKT 30/08.04.26; totals 245 Fälle, 8.171 Messwerte, 129 OCT, 245/1775

Steps: Startseite as klinikleitung; reference per bundle: patients with observations, bundle meta.lastUpdated, Observation count, ImagingStudy instances, Patient count.
Observed: = reference: UKA 35 / 08.04.26, UKC 45 / 24.04.26, UKG 45 / 28.04.26, UKL 45 / 03.04.26, UKM 45 / 05.04.26, UKT 30 / 08.04.26 (lastUpdated 2026-04-08/-24/-28/-03/-05/-08); '245 Pseudonymisierte Fälle', '8.171 Messwerte gesamt' (= 2117+1000+1133+985+979+1957), '129 OCT-Aufnahmen' (= 69+60 instances in 65 ImagingStudy), 'Datenvollzähligkeit 14 % · 245 / 1775 Patienten' (1775 = 245+315+405+180+360+270 Patient resources). forscher1: '35 / 245' (UKA only).
Evidence: [AT-DAT-003-01.jpg](manual-run/AT-DAT-003-01.jpg)

### AT-DAT-003-02

**Result: not testable**

Short: Seed delivers a total (1775 Patient resources): '14 % · 245 / 1775 Patienten'; the 'no total delivered' variant needs other bundles in /data — as rounds 2/3

Steps: Startseite.
Observed: with the delivered total the card shows 'Datenvollzähligkeit 14 % · 245 / 1775 Patienten'. The variant without a delivered total requires replacing the bundles in the container volume (host access), not done. Same as rounds 2/3 (T1: not testable).

### AT-DAT-004-01

**Result: review**

Short: Landing shows per-site date (08.04.26 …) = bundle meta.lastUpdated; no DSF log and no way to trigger a new provisioning in the container — steps 2 (DSF-log comparison) and 3 not executable

Steps: Startseite as klinikleitung; compared the per-site dates with meta.lastUpdated of the delivered bundles (the only provisioning timestamp available).
Observed: each site row shows a clock date equal to its bundle's meta.lastUpdated (UKA 08.04.26 … UKT 08.04.26, see AT-DAT-003-01). No DSF log exists in the container (the bundles are a static seed), so step 2 compares only against the bundle timestamp; step 3 (trigger a new successful provisioning and re-check) needs replacing bundles in the volume (host access), not done.
Expected vs observed: Tester decides: pass for the display part, or not testable because the DSF-log comparison and the update after a new provisioning cannot be executed. New item in round 4 (no earlier decision).
Evidence: [AT-DAT-003-01.jpg](manual-run/AT-DAT-003-01.jpg)

### AT-DAT-004-02

**Result: not testable**

Short: A failed DSF provisioning cannot be simulated in the container (static seed, no DSF connector)

Steps: none executable.
Observed: the deployment reads static FHIR bundles from the data volume; there is no DSF provisioning in the container that could fail. Simulating a failed provisioning requires host access / a DSF setup. New item in round 4 (no earlier decision).

### AT-FALL-001-01

**Result: pass**

Short: Testkohorte Detailansicht row 'EM-UKA-0011' → /case/pat-uka-011, header 'Pseudonym EM-UKA-0011'

Steps: klinikleitung; Kohortenbildung → 'Gespeicherte Suchen (5)' → load 'Testkohorte' ('Geladene Kohorte: Testkohorte', 147 Fälle), 'Detailansicht'; clicked the pseudonym EM-UKA-0011 in the table (mouse).
Observed: /case/pat-uka-011, header 'Pseudonym' / 'EM-UKA-0011' = the selected row (W, 86, Universitätsklinikum Aachen).
Evidence: [AT-FALL-001-01.jpg](manual-run/AT-FALL-001-01.jpg)

### AT-FALL-002-01

**Result: pass**

Short: EM-UKA-0011: only the pseudonym; no birth date (only 'Alter: 86 Jahre'); URL /case/pat-uka-011; title 'emd-app'; FHIR Patient has no name/address (identifier = pseudonym)

Steps: checked page text, title attributes, URL and document title of the case view; FHIR Patient resource pat-uka-011 from GET /api/fhir/bundles.
Observed: visible identifier 'EM-UKA-0011' only; birthDate 1940-09-06 not shown in any form (only 'Alter: 86 Jahre'); no title attribute with a date/name/case number (only 'Altersbedingte Makuladegeneration (267718000)'); URL /case/pat-uka-011 (technical id); document.title 'emd-app'. The Patient resource has only resourceType, id, meta, gender, birthDate, identifier {system urn:eyematics:pseudonym, value EM-UKA-0011} — no name, address or KIS number.
Evidence: [AT-FALL-001-01.jpg](manual-run/AT-FALL-001-01.jpg)

### AT-FALL-003-01

**Result: pass**

Short: 17 IVI procedures 2024-03-05…2026-01-24 = UI 'Intravitreale Injektionen (17)' (identical dates, ascending); Behandlungsverlauf from 21.02.24; header '85 Kontakte' (= 68 Observation + 17 Procedure; round 3: 86)

Steps: case EM-UKA-0011; compared the injection list and the Behandlungsverlauf with the FHIR resources of pat-uka-011.
Observed: list 'Intravitreale Injektionen (17)' — the 17 dates 5.3.2024 … 24.1.2026 equal the 17 Procedure dates exactly, ascending; Behandlungsverlauf and charts start 21.02.24 (first Observation, also ImagingStudy date). Resources of the patient: 68 Observation, 17 Procedure, 4 Condition, 1 ImagingStudy, 1 MedicationStatement, 1 Consent. Header now '85 Kontakte' (= 68 + 17; round 3 showed '86 Kontakte' incl. the ImagingStudy) — counting rule changed, not a data mismatch.
Evidence: [AT-FALL-001-01.jpg](manual-run/AT-FALL-001-01.jpg)

### AT-FALL-004-01

**Result: review**

Short: Single values, Δ chart, summary cards present; Δ recomputed: 12.12.2024 'Visus %: 62,1%' / 'CRT %: -15,9%' = reference; reference lines 'Visus Ø 0.51' / 'CRT Ø 360' ≠ this eye (0.360 logMAR / 318.9 µm) — as rounds 2/3 (T1: pass, known Z0-R1-D8)

Steps: case EM-UKA-0011 (OD): single-value chart 'Visusverlauf und Netzhautdicke (CRT)', derived chart 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)', summary cards (Visus-Verteilung, CRT-Verteilung, Visus vs. CRT, IOD, Refraktion); hovered the 12.12.2024 point; recomputed from the OD observations.
Observed: tooltip '12.12.2024 / Visus %: 62,1% / CRT %: -15,9%'; reference: visus decimal 0.29 (21.2.2024) → 0.47 = +62.1 %, CRT 370 → 311 µm = −15.9 % — equal. Reference lines in the first chart 'Visus Ø 0.51' and 'CRT Ø 360' do not equal this eye's means (logMAR 0.360, CRT 318.9 µm) and are not explained; decimal point in the German UI.
Expected vs observed: unexplained reference lines, same as rounds 2/3 (T1: pass).
Evidence: [AT-FALL-004-01.png](manual-run/AT-FALL-004-01.png)

### AT-FALL-005-01

**Result: pass**

Short: FHIR: CRT > 400 = 1, IOD > 21 = 5 → header 'Kritische Überschreitungen: 1× CRT > 400 µm 5× IOD > 21 mmHg'; red dashed 'Kritisch' line

Steps: case EM-UKA-0011; compared the markings with the FHIR observations.
Observed: header badge 'Kritische Überschreitungen: 1× CRT > 400 µm 5× IOD > 21 mmHg' = reference (CRT > 400: 1, IOD > 21: 5); red dashed 'Kritisch' line in the main chart, IOD threshold line '21'; unremarkable values unmarked. (IOD-only cases have no badge — side observation under AT-M-016.)
Evidence: [AT-FALL-001-01.jpg](manual-run/AT-FALL-001-01.jpg)

### AT-FALL-006-01

**Result: review**

Short: EM-UKA-0011 with 'Vergleichskohorte: Testkohorte (N=147)': case values plus 'Kohorten-Median …' and 'Kohorten-IQR … (25.–75. Perz.)' in all charts; method named; aggregate values not recomputed — as rounds 2/3 (T1: pass)

Steps: case EM-UKA-0011; 'Kohorten vergleichen' → panel 'Vergleichskohorte wählen' ('Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)': Alle Patienten, Alterskohorte, AMD-Test, Testkohorte) → ticked 'Testkohorte'.
Observed: chip 'Vergleichskohorte: Testkohorte (N=147)'; legends 'Kohorten-Median Visus/CRT', 'Kohorten-IQR Visus/CRT (25.–75. Perz.)', '…-Änderung' variants in the Δ chart, 'Kohorten-Median IOD' / 'Kohorten-IQR IOD (25.–75. Perz.)', scatter 'Kohorte'; x-axis switches to 'Monate seit Erstvisite'; the case's own values remain shown. Aggregation method stated (Median, IQR 25.–75. Perzentil).
Expected vs observed: cohort aggregates not recomputed against the bundles; same as rounds 2/3 (T1: pass).
Evidence: [AT-FALL-006-01.jpg](manual-run/AT-FALL-006-01.jpg)

### AT-KOH-001-01

**Result: not testable**

Short: Admin /settings has no cohort filter configuration (sections: 2FA, TOTP/Sitzungstoken, Therapieunterbrechung, Klinische Schwellenwerte, Plausibilitätsbereiche, Datenquelle, Issues exportieren) — as rounds 2/3

Steps: admin, /settings.
Observed: sections 'Zwei-Faktor-Authentisierung', 'Meine Authenticator-App (TOTP)' (with 'Sitzungstoken-Gültigkeiten'), 'Therapieunterbrechung', 'Klinische Schwellenwerte', 'Plausibilitätsbereiche', 'Datenquelle', 'Issues exportieren' — none configures the offered cohort filter parameters; configuration would need settings.yaml on the host. Same as rounds 2/3 (T1: not testable).
Evidence: [AT-KOH-001-01.jpg](manual-run/AT-KOH-001-01.jpg)

### AT-KOH-001-02

**Result: review**

Short: Offered filters: Diagnose, Geschlecht, Zentren, Alter, Visus, Netzhautdicke (+ Schnellauswahl); extended: Diagnose-Untertyp, Komorbiditäten, HbA1c, Wirkstoff/Medikament, Lateralität — each maps to data in the bundles; no Kerndatensatz feature list to compare — as rounds 2/3 (T1: pass)

Steps: Kohortenbildung (as klinikleitung — the filter panel is the same for the Forscher role, round 3 checked it as forscher2); read the filter panel and 'Erweiterte Filter' ('Änderungen verwerfen' afterwards).
Observed: base filters 'Diagnose' (AMD, Diabetische Retinopathie), 'Geschlecht', 'Zentren' (6 sites), 'Alter (Jahre)', 'Visus (0.0 – 1.0)', 'Netzhautdicke (µm)', Schnellauswahl 'Therapie-Abbrecher', 'Unplausible CRT-Werte', 'Markierte Qualitätsfälle', 'Implausible Visus'; extended 'Diagnose-Untertyp' (AMD Allgemein/trocken/feucht, DR Allgemein, NPDR, PDR), 'Komorbiditäten', 'HbA1c (%)', 'Wirkstoff / Medikament' (6 agents), 'Lateralität' (OD/OS/OU). All correspond to resources present in the bundles (Condition, Patient.gender, Organization, birthDate, Observation 79880-1 / LP267955-5 / HbA1c, MedicationStatement, bodySite).
Expected vs observed: no Kerndatensatz feature list is available to compare; missing filters (e.g. IOD) = known Z0-R1-D9; T1 rounds 2/3: pass.
Evidence: [AT-KOH-001-02.jpg](manual-run/AT-KOH-001-02.jpg)

### AT-KOH-002-01

**Result: fail**

Short: Visus 0,5–0,6 → 20 Fälle = reference 20 (identical set; boundaries 0,50 and 0,60 included); but no time-period/date range filter exists (0 date inputs, no 'Zeitraum')

Steps: Kohortenbildung, 'Zurücksetzen'; typed '0,5' / '0,6' into Visus Min/Max (real keys); Detailansicht; reference from the bundles: latest visual acuity (decimal) of the treated eye (eye of the IVI procedures) in [0.5, 0.6].
Observed: 'Kohorte: 20 Fälle', the 20 pseudonyms = the 20 of the reference, Visus column 0.50 … 0.60 (inclusive bounds). Step 2 (range filter for a period/date) is impossible: Kohortenbildung has no date or 'Zeitraum' input (0 input[type=date]).
Expected vs observed: numeric and temporal range filters; the temporal one is missing. Repeat finding (rounds 1–3, Z0-R3-D18; T1 round 3: fail).
Evidence: [AT-KOH-002-01.jpg](manual-run/AT-KOH-002-01.jpg)

### AT-KOH-002-02

**Result: pass**

Short: AMD → 149; AMD + DR → 168; + Weiblich + UKA + UKC → 39 — all equal the reference sets from the bundle Conditions

Steps: 'Zurücksetzen'; ticked 'AMD (Altersbedingte Makuladegeneration)', then 'Diabetische Retinopathie', then 'Weiblich', 'Universitätsklinikum Aachen', 'Universitätsklinikum Chemnitz' (mouse); compared the Detailansicht pseudonyms after each step; reference: patients with observations having Condition 267718000 / 312898008, gender female, site UKA/UKC.
Observed: 149, 168, 39 Fälle — each pseudonym set identical to the reference (multi-select within a criterion = OR, across criteria = AND).
Evidence: [AT-KOH-002-02.jpg](manual-run/AT-KOH-002-02.jpg)

### AT-KOH-002-03

**Result: review**

Short: Alter 80–70 → 'Untergrenze darf die Obergrenze nicht überschreiten', no query (245); 'abc' in Visus Min → 'Bitte eine Zahl eingeben.', aria-invalid, no query (245) — fixed since round 3; date-format case not testable (no date fields, see AT-KOH-002-01)

Steps: 'Zurücksetzen'; typed Alter Min '80', Max '70', Tab; 'Zurücksetzen'; typed 'abc' into Visus Min, Tab (real keys).
Observed: Alter: red message 'Untergrenze darf die Obergrenze nicht überschreiten', result unchanged 'Kohorte: 245 Fälle'. Visus: field shows 'abc', red message 'Bitte eine Zahl eingeben.', aria-invalid='true', filter not applied ('Kohorte: 245 Fälle'). No date fields exist, so the 'Datum in falschem Format' case cannot be executed.
Expected vs observed: Tester decides: the number validation (round-3 fail reason, Z0-R1-D11) is now fixed (pass for those parts); the date-format part depends on the missing date filter (Z0-R3-D18, counted under AT-KOH-002-01).
Evidence: [AT-KOH-002-03.jpg](manual-run/AT-KOH-002-03.jpg)

### AT-KOH-003-01

**Result: pass**

Short: Cohorts match the bundle reference exactly: Visus 0,5–0,6 → 20 (same set); AMD+DR+W+UKA/UKC → 39 (same set); Testkohorte (Alter ≥ 70) → 147 = reference 147

Steps: the cohorts of AT-KOH-002-01/-02 and the saved Testkohorte; reference sets recomputed from the bundles (latest visus of the treated eye; Conditions/gender/site; age ≥ 70 at 2026-12-11, AT-ANL-002-01).
Observed: case counts and pseudonym lists identical to the reference: 20 / 39 / 147 (Testkohorte: 'Kohorte: 147 Fälle' in Kohortenbildung = 147 reference patients).
Evidence: [AT-KOH-002-02.jpg](manual-run/AT-KOH-002-02.jpg)

### AT-KOH-003-02

**Result: fail**

Short: Level 1 'Testkohorte:W' saved (84 of 147, subset); level 2 filters to 9 (W, ≥ 70, Aachen) but 'Testkohorte:W:UKA' cannot be saved: 'Name darf nur einen Doppelpunkt enthalten', button disabled

Steps: loaded Testkohorte (147), 'Als Unterkohorte aufteilen' (name prefilled 'Testkohorte:'), ticked 'Weiblich', name 'Testkohorte:W', 'Kohorte speichern'; loaded 'Testkohorte:W', 'Als Unterkohorte aufteilen' (prefilled 'Testkohorte:W:'), ticked 'Universitätsklinikum Aachen', name 'Testkohorte:W:UKA'.
Observed: level 1: 84 Fälle, all W and ≥ 70 (subset of the 147), saved ('Gespeicherte Suchen (6)'). Level 2: 9 Fälle, all in Testkohorte:W and all EM-UKA-…, displayed — but saving is blocked: message 'Name darf nur einen Doppelpunkt enthalten', 'Kohorte speichern' disabled. Side observation: 'Als Unterkohorte aufteilen' without loading the cohort first only prefills the name ('Testkohorte:') and keeps the current filters (245 Fälle) — the parent's criteria are not applied.
Expected vs observed: multi-level subdivision possible; the second level cannot be saved under the prefilled name. Repeat finding (rounds 1–3, Z0-R3-D20; T1 round 3: fail).
Evidence: [AT-KOH-003-02.jpg](manual-run/AT-KOH-003-02.jpg)

### AT-KOH-003-03

**Result: pass**

Short: Alter Min 110 → 'Kohorte: 0 Fälle · von 245 Gesamtfällen', table header only, CSV/JSON/'Kohorte analysieren' disabled, no error

Steps: 'Zurücksetzen'; typed '110' into Alter Min, Tab.
Observed: 'Kohorte: 0 Fälle' / 'von 245 Gesamtfällen', table with header and 0 rows, CSV, JSON and 'Kohorte analysieren' disabled ('Zusammenfassung' enabled); no error message.
Evidence: [AT-KOH-003-03.jpg](manual-run/AT-KOH-003-03.jpg)

### AT-KOH-004-01

**Result: pass**

Short: Saved 'Testkohorte:W' (W, Alter ≥ 70); logout + login; load → 'Geladene Kohorte: Testkohorte:W', Weiblich ticked, Alter Min 70, 84 Fälle

Steps: definition 'Testkohorte:W' saved in AT-KOH-003-02; sidebar 'Abmelden'; logged in as klinikleitung again; Kohortenbildung → 'Gespeicherte Suchen (6)' → 'Kohorte „Testkohorte:W“ laden'.
Observed: 'Geladene Kohorte: Testkohorte:W', only 'Weiblich' checked, Alter Min '70' / Max empty, 'Kohorte: 84 Fälle', Altersbereich 70–94 — name and all criteria restored.
Evidence: [AT-KOH-004-01.jpg](manual-run/AT-KOH-004-01.jpg)

### AT-KOH-004-02

**Result: pass**

Short: Empty name → 'Kohorte speichern' disabled; existing name 'Testkohorte' → 'Dieser Name ist bereits vergeben', button disabled, Enter saves nothing (still 6)

Steps: cleared the name field (real keys); typed 'Testkohorte' (an existing name); pressed Enter.
Observed: empty → button disabled (no message); 'Testkohorte' → inline 'Dieser Name ist bereits vergeben', button disabled; Enter → 'Gespeicherte Suchen (6)' unchanged, nothing overwritten.
Evidence: [AT-KOH-004-02.jpg](manual-run/AT-KOH-004-02.jpg)

### AT-KOH-005-01

**Result: pass**

Short: 6 definitions listed; toggle alternates 'Nach Datum' (newest first) and 'Nach Name' (A→Z) — no name descending / date ascending; loading works — T1 rounds 2/3 accepted the toggle (pass)

Steps: 'Gespeicherte Suchen (6)' (Alterskohorte, Vergleichskohorte, Testkohorte, AMD-Test, DR, Testkohorte:W, saved at different times today); clicked the sort toggle 3 times; loaded 'Testkohorte:W' (AT-KOH-004-01).
Observed: 'Nach Datum': Testkohorte:W, Alterskohorte, Vergleichskohorte, Testkohorte, AMD-Test, DR (newest first); 'Nach Name': Alterskohorte, AMD-Test, DR, Testkohorte, Testkohorte:W, Vergleichskohorte (A→Z); the toggle only alternates between these two orders. All 6 shown; selecting one loads it.
Expected vs observed: literal steps ask for ascending/descending by name and by date; descending name / ascending date are not offered. Unchanged since rounds 2/3, where T1 accepted the toggle (pass) — decision taken over.
Evidence: [AT-KOH-005-01.jpg](manual-run/AT-KOH-005-01.jpg)

### AT-KOH-006-01

**Result: not testable**

Short: Re-execution needs a data update with changed test data (replacing the bundles in the container volume, host access) — as rounds 2/3

Steps: none beyond observation.
Observed: saved definitions are re-evaluated on load against the current bundles (counts recomputed, e.g. Testkohorte:W 84 after re-login), but step 1 (loading changed test data) requires replacing /data bundles in the container (host access), not done. Same as rounds 2/3 (T1: not testable).

### AT-KOH-007-01

**Result: pass**

Short: forscher1 export: CSV 35 rows, JSON 35 objects, only UKA/org-uka, pseudonyms only; no names/addresses/case numbers — JSON contains the exact birthDate (indirect identifier), as rounds 2/3

Steps: forscher1 (UKA), Kohortenbildung (35 Fälle), 'CSV' and 'JSON' (content read from the in-page Blob, download suppressed, no file written).
Observed: 'cohort-export-2026-12-11.csv' header '"Pseudonym","Gender","Age","Diagnosis","Visus","CRT (µm)","Center"', 35 rows, all EM-UKA-…, centre 'Universitätsklinikum Aachen'; 'cohort-export-2026-12-11.json' 35 objects with keys pseudonym, gender, birthDate, centerId, centerName, conditions, observations, procedures, medications — centerId only 'org-uka'; no name/family/given/address/KIS/case-number fields. The JSON carries the full birthDate (indirect identifier; same as rounds 2/3, T1 pass). Side note: the CSV header is English in the German UI.
Evidence: [AT-KOH-007-01.jpg](manual-run/AT-KOH-007-01.jpg)

### AT-QUAL-009-01

**Result: pass**

Short: t = 120 / t' = 365 → 54 UB / 184 AB / 7 active = reference; t → 200 saved → 53 / 184 / 8 = reference for 200; criterion shown in Settings and badge tooltip ('Therapieunterbrecher – 291 Tage ohne Behandlung'); restored 120

Steps: admin /settings 'Therapieunterbrechung': t = 120, t' = 365 with explanations ('Patienten mit einer Behandlungspause > t Tage werden als Unterbrecher gekennzeichnet.' / '> t' Tage … Abbrecher'); /quality badges vs reference (AT-QUAL-010-01); set t to 200 (real keys), 'Speichern'; /quality again (sidebar); recomputed the reference for t = 200; hovered the UB badge of EM-UKA-0001; restored t = 120, 'Speichern', reloaded /settings.
Observed: t = 120: 54 UB / 184 AB / 7 without badge = reference; t = 200: 53 UB / 184 AB / 8 = reference (identical sets); badge title 'Therapieunterbrecher – 291 Tage ohne Behandlung'. Restored and re-read after reload: 120 / 365.
Evidence: [AT-QUAL-009-01.jpg](manual-run/AT-QUAL-009-01.jpg)

### AT-QUAL-010-01

**Result: pass**

Short: /quality Therapiestatus 'Therapieunterbrecher' → 54 (all UB), 'Therapieabbrecher' → 184 (all AB) = reference 54 / 184 (identical sets); unfiltered 54 UB / 184 AB / 7 without badge

Steps: klinikleitung, Datenqualität (Kohorte 'Alle Fälle', 'Gesamter Zeitraum'); filter toggle → 'Therapiestatus' = 'Therapieunterbrecher', then 'Therapieabbrecher', then back to 'Alle'; reference from the bundles: per case (patient with observations) the IVI procedures (SNOMED 36189003), maximum gap between consecutive injections incl. last injection → now; > 365 d = AB, > 120 d = UB (t = 120 / t' = 365, Settings defaults).
Observed: unfiltered '245 Fälle' with 54 UB, 184 AB, 7 without badge = reference (54 / 184 / 7); 'Therapieunterbrecher' → '54 gefiltert / 245 Fälle', all UB, set identical to the reference; 'Therapieabbrecher' → '184 gefiltert / 245 Fälle', all AB, set identical. Filter reset to 'Alle' afterwards.
Evidence: [AT-QUAL-010-01-UB.jpg](manual-run/AT-QUAL-010-01-UB.jpg)

### AT-USM-001-01

**Result: pass**

Short: Admin created 'attest1' (Test Eins, Forscher/in, UKA) → row 'attest1 · Test Eins · Forscher/in · UKA · 11.12.2026', '8 Nutzer'; login as attest1 → 'Willkommen, Test Eins.', 1 site (UKA), 35 Fälle

Steps: admin, Verwaltung, 'Nutzer anlegen': Benutzerkennung 'attest1', Vorname 'Test', Nachname 'Eins', Rolle 'Forscher/in', Zentrum UKA, 'Speichern' (after AT-USM-001-03); logged out; logged in as attest1 with the generated one-time password (read from the banner into the tab's sessionStorage only, deleted afterwards; screenshots taken after the 30 s banner had disappeared).
Observed: banner 'Benutzer … erstellt' with the generated password, 'Kopieren', 'Passwort jetzt speichern — es kann später nicht abgerufen werden. Wird in 30s …'; list row 'attest1 | Test Eins | Forscher/in | UKA | 11.12.2026', '8 Nutzer'; login → '/' 'Willkommen, Test Eins.', '1 Angeschlossene Zentren', 35 Fälle (UKA), role 'Researcher'. Note: my first login attempt failed ('Falsches Passwort … Noch 4 Versuch(e)') because I read the banner text including the 'Kopieren' button label; after 'Passwort zurücksetzen' (confirm dialog 'Passwort für "attest1" wirklich zurücksetzen? …') the new password worked — tester-side handling error, not an app defect.
Evidence: [AT-USM-001-01.jpg](manual-run/AT-USM-001-01.jpg)

### AT-USM-001-02

**Result: pass**

Short: Created 'attest2' (UKA + UKC) → row 'Forscher/in UKA UKC'; 'Bearbeiten' highlights UKA and UKC; login as attest2 → Aachen + Chemnitz, 80 Fälle

Steps: 'Nutzer anlegen' 'attest2' / Test / Zwei / Forscher/in / UKA + UKC, 'Speichern'; 'Bearbeiten' on the attest2 row (then cancelled with ×); logged in as attest2 with its one-time password (same handling as AT-USM-001-01).
Observed: '9 Nutzer', row 'attest2 | Test Zwei | Forscher/in | UKA UKC | 11.12.2026'; edit row shows UKA and UKC selected, 'Aktiv' ticked; attest2 landing: 'Willkommen, Test Zwei.', '2 Angeschlossene Zentren', 'Universitätsklinikum Aachen' (35), 'Universitätsklinikum Chemnitz' (45), 80 Fälle, 3.117 Messwerte, '80 / 560 Patienten'.
Evidence: [AT-USM-001-02.jpg](manual-run/AT-USM-001-02.jpg)

### AT-USM-001-03

**Result: pass**

Short: Empty form → 'Pflichtfeld' at Benutzerkennung, Vorname, Nachname + 'Mindestens ein Standort muss zugewiesen werden'; without Benutzerkennung → 'Pflichtfeld'; nothing saved (7 Nutzer); Rolle has no empty option

Steps: 'Nutzer anlegen', 'Speichern' with an empty form; then filled Vorname 'Test', Nachname 'Eins', UKA, without Benutzerkennung, 'Speichern'.
Observed: empty: 3 × 'Pflichtfeld' (Benutzerkennung, Vorname, Nachname) and 'Mindestens ein Standort muss zugewiesen werden'; without Benutzerkennung: 'Pflichtfeld' at Benutzerkennung (red border); list stays '7 Nutzer'. Rolle is a select with options Forscher/in, IT-Administrator, Epidemiolog/in, Kliniker/in, DIZ Data Manager, Klinikleitung — no empty option, so 'ohne Rolle' cannot be entered (default Forscher/in).
Evidence: [AT-USM-001-03.jpg](manual-run/AT-USM-001-03.jpg)

### AT-USM-004-01

**Result: pass**

Short: forscher1: nav only Startseite/Kohortenbildung/Analyse/Datenqualität; /admin, /settings, /audit → '/'; GET /api/auth/users 403

Steps: forscher1; read the navigation; direct URLs /admin, /settings, /audit (address bar); GET /api/auth/users with forscher1's own session token.
Observed: navigation 'Startseite', 'Kohortenbildung', 'Analyse', 'Datenqualität' only; /admin, /settings and /audit all end on '/' ('Willkommen, Anna Müller.') without admin content; GET /api/auth/users → 403. Data display works (landing 35 Fälle).
Evidence: [AT-USM-004-01.jpg](manual-run/AT-USM-004-01.jpg)

### AT-USM-004-02

**Result: pass**

Short: admin: Verwaltung/Einstellungen/Protokoll reachable; data display not refused (/cohort 245 Fälle, /analysis 245, /case/pat-ukc-0007 shown) — unchanged since rounds 2/3, where T1 accepted admin data access as role design (pass)

Steps: logged in as admin; sidebar Verwaltung, Einstellungen, Protokoll, Kohortenbildung, Analyse; case search 'EM-UKC-0007' + Enter.
Observed: /admin 'Nutzerverwaltung', /settings, /audit 'Zugriffsprotokoll' accessible; navigation also offers Startseite, Kohortenbildung, Analyse, Datenqualität, Dokumentationsqualität; /cohort 'Kohorte: 245 Fälle', /analysis '245 Fälle in der aktuellen Kohorte', the case EM-UKC-0007 is fully displayed ('Alter: 85 Jahre', Universitätsklinikum Chemnitz).
Expected vs observed: literal expectation: data processing/display refused for the technical admin; it is not. T1 rounds 2/3 accepted this as intended role design (pass) — decision taken over.
Evidence: [AT-USM-004-02.jpg](manual-run/AT-USM-004-02.jpg)

### AT-USM-004-03

**Result: review**

Short: forscher1: landing 1 site (UKA, 35); GET /api/fhir/bundles returns only org-uka; /case/pat-ukc-0007 → 'Fall nicht gefunden.'; search 'EM-UKC-0' → 'Kein Fall gefunden'; direct API call of a foreign resource not executed — as rounds 2/3 (T1: pass)

Steps: forscher1 (UKA); landing; GET /api/fhir/bundles with the own token; direct URL /case/pat-ukc-0007 (Chemnitz case); case search 'EM-UKC-0' (Z0-P18/S3).
Observed: landing 1 Zentrum, 35 Fälle; the bundles API returns one bundle (org-uka, 245 Patient resources) — server-side site filtering for the own call; /case/pat-ukc-0007 → 'Fall nicht gefunden.' (no data of the case); search → 'Kein Fall gefunden'.
Expected vs observed: the server-side check of a direct call for another site's resource (step 2, API) was not executed (authorization probes are not run by Claude); covered only indirectly. Same as rounds 2/3 (T1: pass).
Evidence: [AT-USM-004-03.jpg](manual-run/AT-USM-004-03.jpg)

### AT-USM-005-01

**Result: not testable**

Short: Needs an account with an enrolled second factor and an authenticator app; not executed — as rounds 2/3

Steps: none.
Observed: no test account has TOTP enrolled ('TOTP ist nicht eingerichtet' for admin); enrolment and code entry need an authenticator app, and the global 'Zwei-Faktor-Authentisierung' switch would affect all users of this container. Not executed. Same as rounds 2/3 (T1: not testable).

### AT-USM-005-02

**Result: not testable**

Short: Needs TOTP enrolment / authenticator app; not executed — as rounds 2/3

Steps: none.
Observed: see AT-USM-005-01. Same as rounds 2/3 (T1: not testable).

### AT-USM-005-03

**Result: pass**

Short: No session: /cohort, /admin, /analysis, /quality (and /case/pat-uka-001) → /login; GET /api/fhir/bundles, /api/fhir/centers, /api/data/saved-searches, /api/settings without credentials → 401

Steps: after the logout of AT-USM-007-01; opened protected routes by URL; fetch of four API endpoints without credentials.
Observed: every route ends on '/login' without data; each API call → 401 '{"error":"Authentication required"}'.
Evidence: [AT-USM-007-01.jpg](manual-run/AT-USM-007-01.jpg)

### AT-USM-006-01

**Result: pass**

Short: forscher1 wrong password → 'Falsches Passwort. Bitte versuchen Sie es erneut.' / 'Noch 4 Versuch(e) übrig.'; corrected → '/' 'Willkommen, Anna Müller.'

Steps: logged out; login form forscher1 + wrong password, Enter; then the correct (seeded) password in the same form, Enter.
Observed: message 'Falsches Passwort. Bitte versuchen Sie es erneut.' and 'Noch 4 Versuch(e) übrig.', username kept, fields editable; with the correct password → '/' 'Willkommen, Anna Müller.'.
Evidence: [AT-USM-006-01.jpg](manual-run/AT-USM-006-01.jpg)

### AT-USM-006-02

**Result: pass**

Short: forscher2: attempts 1–4 'Noch 4/3/2/1 Versuch(e) übrig'; attempt 5 → 'Zu viele Fehlversuche. Bitte warten Sie.' / 'Konto gesperrt. Bitte warten Sie 00:31.', 'Weiter' disabled; correct password refused during the lock, accepted after expiry

Steps: logged out; login form forscher2 with 5 wrong passwords (real keys); then the correct (seeded) password during the lock; waited ~30 s; correct password again.
Observed: attempts 1–4: 'Falsches Passwort. Bitte versuchen Sie es erneut.' with 'Noch 4/3/2/1 Versuch(e) übrig.'; attempt 5: 'Zu viele Fehlversuche. Bitte warten Sie.' and 'Konto gesperrt. Bitte warten Sie 00:31.', 'Weiter' disabled; correct password during the lock → still '/login' ('… 00:22'); after expiry 'Weiter' enabled, correct password → '/' 'Willkommen, Thomas Weber.'. Configured limit: 5 (repo config/settings.yaml maxLoginAttempts: 5, lockoutCapMs 900000 — repo default; the image's settings.yaml was not inspected); changing the value needs host access and was not tested — as rounds 2/3 (T1: pass).
Evidence: [AT-USM-006-02.jpg](manual-run/AT-USM-006-02.jpg)

### AT-USM-007-01

**Result: pass**

Short: forscher1: 'Abmelden' on /, /cohort, /analysis, /quality, /case/pat-uka-001; logout on the case page → /login; Back and direct URL → /login, no data

Steps: forscher1; opened the pages in-app and checked for the sidebar button 'Abmelden'; clicked it on /case/pat-uka-001; browser Back; loaded /case/pat-uka-001 in the address bar.
Observed: 'Abmelden' present on all five pages; after the click '/login'; Back stays on '/login' without case data; direct URL /case/pat-uka-001 → '/login', no case data. (Whether the server-side session ends was not checked here; see known D finding Z0-R3-D4.)
Evidence: [AT-USM-007-01.jpg](manual-run/AT-USM-007-01.jpg)

### AT-USM-008-01

**Result: pass**

Short: forscher2 idle from 16:04:38: banner 'Sie werden in Kürze wegen Inaktivität abgemeldet …' with countdown from 16:11:36 ('Automatische Abmeldung in 03:00'), automatic logout to /login at 16:14:36 (≈ 10 min = inactivityTimeoutMs 600000)

Steps: logged in as forscher2 at 16:04:38; no mouse/keyboard input afterwards; an in-page logger (setInterval, read only, no events) recorded path and banner text every second; read the log at 16:14:41.
Observed: 16:04:39 '/'; 16:11:36 banner 'Sie werden in Kürze wegen Inaktivität abgemeldet. Bewegen Sie die Maus, um angemeldet zu bleiben.' with 'Automatische Abmeldung in 03:00', counting down to '00:01' at 16:14:35; 16:14:36 '/login'. Side observation: the login page shows no notice that the logout was caused by inactivity. Configured value: inactivityTimeoutMs 600000 (repo config/settings.yaml; image default not inspected). In round 3 this item was not testable (timer test aborted on request).
Evidence: [AT-USM-008-01.jpg](manual-run/AT-USM-008-01.jpg)

### AT-USM-008-02

**Result: pass** (re-test 2026-12-11 18:05–18:21; the first run's fail was an environment artefact, see below)

Short: Re-test with the 3314 container alone (18:05–18:21): action at 9 min kept the session (still logged in at 18:17, past the original 10-min mark, no input since 18:14); after the access-token expiry the next server call refreshed (POST /api/auth/refresh 200) and the case opened, no logout, no warning. First run's fail was a cookie collision with the parallel registry run

Re-test setup: container emd-manual restarted on the same digest with volume emd-manual-vol-r4 (healthz 1.21.3; image settings.yaml: inactivityTimeoutMs 600000, refreshCookieSecure false); no other EMD instance used in Chrome during the test (another container 'EMD' on port 8080, not part of this run, was not opened); outside cookie writes checked by tracking the emd-csrf value. Role Forscher*in: forscher1 (seed account). Real input via the browser tool's mouse/keyboard events.
Re-test steps: 18:05:24 login (access token iat 18:05:24, exp 18:15:24; emd-csrf 253d0259…); 18:10:07 activity: sidebar 'Kohortenbildung' (35 Fälle); 18:14:05 action shortly before the timeout: ticked 'AMD' (27 Fälle); no input until 18:20:30; 18:17:05 passive check (DOM read + screenshot only); 18:20:39 sidebar 'Analyse'; 18:20:51 case search 'EM-UKA-0003' + Enter.
Re-test observed: 18:17:05 still /cohort, 'Kohorte: 27 Fälle', no inactivity warning, emd-csrf unchanged, no API request since 18:14 — without the reset the inactivity logout would have come at 18:15:24. 18:20:39 /analysis rendered from client data (no API request). 18:20:51 /case/pat-uka-003 'EM-UKA-0003' opened; network: POST /api/audit/events/view-open 401 → POST /api/auth/refresh 200 → view-open retried 204, image requests 401 then 200; emd-csrf rotated by this refresh (c7f4b197…); no logout, no warning.
Expected vs observed: no logout; the inactivity counter is reset by activity — matches. Environment: local plain HTTP on 127.0.0.1:3314; EMD-accept not checked.
Evidence: [AT-USM-008-02-retest-1814.jpg](manual-run/AT-USM-008-02-retest-1814.jpg) (AMD ticked, 18:14), [AT-USM-008-02-retest-1817.jpg](manual-run/AT-USM-008-02-retest-1817.jpg) (still logged in, 18:17), [AT-USM-008-02-retest-1820.jpg](manual-run/AT-USM-008-02-retest-1820.jpg) (case opened after refresh, 18:20)


First run (15:39–16:05, superseded; not testable — environment) — Short: Environment: the parallel registry run (127.0.0.1:3313) shared the Chrome cookie jar with this run (127.0.0.1:3314); its logins replaced the refresh cookie → refresh 401 'Invalid refresh token'. Reproduced with two probe containers (control refresh 200, after a 3313 login 401). The 'activity keeps the session' behaviour was not observed — re-run with 3314 alone

Steps: run 1: attest2 logged in 15:39:05; real activity (mouse move + click 'Kohortenbildung') 15:48:08; read-only check 15:52:45; action (case search 'EM-UKC-0007' + Enter) 15:53:08. Run 2 with network capture: forscher2 logged in 15:53:34; activity (click 'Kohortenbildung') 15:59:38; action (case search 'EM-UKC-0007' + Enter) 16:04:15. Configured inactivityTimeoutMs 600000 (repo config/settings.yaml, image default not inspected); access token iat → exp = 10 min.
Observed: run 1: at 15:52:45 the UI still showed /cohort as attest2 (13:40 min after login, 4:37 min after activity), but GET /api/fhir/centers with the session's access token already returned 401; the action at 15:53:08 ended on '/login' (no inactivity notice). Run 2: action at 16:04:15 (10:41 min after login, 4:37 min after activity) → POST /api/auth/refresh 401, then '/login' without notice. Cookies are set on 127.0.0.1 (emd-csrf present after login), refresh cookie emd-refresh is httpOnly with path /api/auth/refresh (server/auth/authHelpers.ts) — why the refresh is rejected was not analysed. Same pattern as the three unexplained logouts in the run notes.
Cause (found after the run): both runs used the user's Chrome via Claude in Chrome on the same host 127.0.0.1 (registry run: container emd-registry on port 3313, Chrome from UIR-AGG-009 on, with several re-logins; this run: port 3314). Cookies are scoped by host, not port; emd-refresh (path /api/auth/refresh) and emd-csrf (path /) are host-only cookies with the same names and paths (server/auth/authHelpers.ts:141-152), so every login on one port replaced the other port's refresh cookie, and the next refresh on the other port was rejected.
Probe (2026-12-11 about 17:55, two throwaway containers of the same digest on 127.0.0.1:3313 and :3314, no volumes, removed afterwards; Chrome, in-page fetch): 3314 admin login 200 → POST /api/auth/refresh 200 (control; plain HTTP is not the cause); the 3313 page already saw the 3314 emd-csrf cookie before its own login; 3313 forscher2 login 200 (emd-csrf value changed); 3314 POST /api/auth/refresh → 401 {"error":"Invalid refresh token"}.
Expected vs observed: the expectation (activity before the timeout keeps the session) could not be checked because the refresh cookie was overwritten from outside the test. Not a finding. Re-run with the 3314 app alone in the browser (or in its own browser profile): log in, act at about 5 min, act again at about 10–11 min.
Evidence: [AT-USM-008-02.jpg](manual-run/AT-USM-008-02.jpg) (end state of run 2), [AT-USM-008-02-1552.jpg](manual-run/AT-USM-008-02-1552.jpg) (run 1 at 15:52, still on /cohort)

### AT-USM-008-03

**Result: not testable**

Short: /settings offers token lifetimes (Refresh 8 h, max. session 12 h), not the inactivity timeout (settings.yaml, host access) — as rounds 2/3

Steps: admin /settings.
Observed: 'Sitzungstoken-Gültigkeiten': 'Refresh-Token-Gültigkeit (Stunden)' 8, 'Maximale Sitzungsdauer (Stunden)' 12; no inactivity-timeout field. Changing the timeout needs settings.yaml on the host. Same as rounds 2/3 (T1: not testable).
Evidence: [AT-KOH-001-01.jpg](manual-run/AT-KOH-001-01.jpg)
