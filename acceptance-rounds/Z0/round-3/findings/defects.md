# Pre-existing defects found in acceptance round 3 (written by the team; read-only)

Class D (O-31 a): not caused by this cycle; no problem attributed; no effect on close, PL07 or PL09.
The test lead enters each in the AT Mängelliste (M-<nnn>) and writes acceptance/AT/AT-M-<nnn>.feature;
the fix runs as /useavibe-defect AT-M-<nnn> in a patch release before the next user test
(non-method change).

## Z0-R3-D1 — Repeat of Z0-R2-D1 (not addressed in Z0): No lockout after five combined password + OTP failures

Checklist item: `UIR-AUTH-014`

Steps:
1. As admin switch on 'OTP-Prüfung bei Anmeldung'
2. Log in as forscher2 with the correct password, 'Weiter', OTP 000000, 'Anmelden'; repeat 6 times

Expected: After the 5th combined failure 'Zu viele Fehlversuche. Bitte warten Sie.' and no further OTP step

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, fail), confirmed as repeat by T1. Wrong OTP → 'Ungültiger OTP-Code…' above credentials form (OK) — but no lockout after 2 password + 7 OTP failures. Expected a lockout after the 5th combined password+OTP failure; none occurred. Same as rounds 1 and 2 (round 2: T1 confirmed fail).

## Z0-R3-D2 — Repeat of Z0-R2-D2 (not addressed in Z0): Wrong code when disabling TOTP logs the user out instead of showing 'Ungültiger Code.'

Checklist item: `UIR-SET-010`

Steps:
1. Log in as admin with TOTP enrolled; Einstellungen → TOTP 'Deaktivieren'
2. Enter 000000 and confirm

Expected: Message 'Ungültiger Code.'; the user stays logged in

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, fail), confirmed as repeat by T1. Empty → 'Bitte aktuellen Code eingeben.' (OK); '000000' → POST disable 401, refresh, 401, app on /login (forced logout) instead of 'Ungültiger Code.'; valid code → disabled. Expected 'Ungültiger Code.' for a wrong code; observed a forced logout. Same as rounds 1 and 2 (round 2: T1 confirmed fail).

## Z0-R3-D3 — Repeat of Z0-R2-D3 (not addressed in Z0): Protokoll lists user-management and session actions as unlabelled 'Sonstige Aktion'

Checklist item: `UIR-AUDIT-012`

Steps:
1. Log in as admin; edit user forscher1 and reset forscher1's TOTP in Verwaltung
2. Open Protokoll, Kategorie 'Administration' (and 'Authentifizierung')

Expected: Administration lists only Nutzer entfernt / Einstellungen / Einstellungen geändert; Authentifizierung only Anmeldung / Abmeldung / Token erneuert (+ Nutzer angelegt)

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, fail), confirmed as repeat by T1. Authentifizierung and Administration both also list 'Sonstige Aktion' rows (9 / 6). Expected step 3 only Anmeldung/Abmeldung/Token erneuert (+ Nutzer angelegt) and step 4 only Nutzer entfernt/Einstellungen/Einstellungen geändert; both lists additionally contain unlabelled 'Sonstige Aktion' rows. Same as rounds 1 and 2 (round 2: T1 confirmed fail).

## Z0-R3-D4 — Repeat of Z0-R2-D4 (not addressed in Z0): Sidebar 'Abmelden' does not end the server-side session; the session stays listed as active

Checklist item: `UIR-ADMIN-025`

Steps:
1. Log in as forscher2, then log out with the sidebar 'Abmelden'
2. As admin open Verwaltung → forscher2 → 'Sitzungen'

Expected: No active session for forscher2 after the logout

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, fail), confirmed as repeat by T1. Panel, Key, 3 timestamps, both buttons, blue chevron, aria-expanded true — but 'Aktive Sitzungen (3)': two ended forscher2 sessions still listed. Expected 'Aktive Sitzungen (1)' with one line (one forscher2 client is logged in). Observed (3): the 11:33:08 session was ended client-side by the wrong-code logout (UIR-ADMIN-024), the 11:33:20 session with the sidebar 'Abmelden' — both still count as active. Same behaviour as round 2 (UIR-ADMIN-025, T1: review → fail 'logout does not end the server-side session'); reproduce by hand.

## Z0-R3-D5 — Repeat of Z0-R2-D7 (not addressed in Z0): After reload the visus upper bound becomes 2 with a range error and the cohort changes

Checklist item: `UIR-COH-014`

Steps:
1. Open /cohort; tick AMD, enter 60/70 for age, 0,5 in the visus '0,0' field
2. Reload the page
3. Click 'Kohorte analysieren', then browser Back

Expected: After reload and after Back the same checkbox, age and visus values (0.5) are set and the count is unchanged

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, fail), confirmed as repeat by T1. Before reload AMD, 60/70, visus 0,5–(empty), 4 Fälle; after reload and after Analyse→Back: visus 0.5–2, red 'Visus muss im Bereich 0–1 liegen', 32 Fälle. Expected the same values and an unchanged count after reload and navigation; observed an injected upper bound 2, a range error and a different count. Same as rounds 1 and 2 (round 2: T1 confirmed fail, Z0-R1-F6).

## Z0-R3-D6 — Repeat of Z0-R2-D8 (not addressed in Z0): Diagnosis tooltip in the cohort table shows the raw SNOMED code instead of the full term

Checklist item: `UIR-COH-025`

Steps:
1. Open /cohort, click 'Detailansicht'
2. Hover the diagnosis text of the first row for about one second
3. Click the row and compare the pseudonym

Expected: Native tooltip with the full diagnosis term; row click opens /case/<id> with the same pseudonym

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, fail), confirmed as repeat by T1. Row click → /case/pat-uka-001 'EM-UKA-0001' (OK) — but diagnosis tooltip shows the raw code '267718000', not the term. Expected a native tooltip with the full diagnosis term; observed the raw SNOMED/ICD code as tooltip. Same as rounds 1 and 2 (round 2: T1 confirmed fail, Z0-R1-D2).

## Z0-R3-D7 — Repeat of Z0-R2-D9 (not addressed in Z0): Issue export: screenshot field missing / only one screenshot although two reports were made

Checklist item: `UIR-FEEDBACK-010`

Steps:
1. As forscher1 open a case, 'Problem melden', description 'Exporttest', 'Absenden'
2. As admin open /settings, card 'Issues exportieren', click the button
3. Open emd-issues-<today>.json

Expected: File with { "issues": [ … ] }; last entry with page, user forscher1, ISO timestamp, description 'Exporttest', screenshot starting 'data:image/png;base64,', appVersion; button disabled when count is 0

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, fail), confirmed as repeat by T1. Export {issues:[…]}, last 'Exporttest' with page/user/timestamp/appVersion 1.21.2 — but no screenshot (case-page dialog has no preview). Expected the case-page entry to carry a screenshot starting with 'data:image/png;base64,'; it has none. Same as rounds 1 and 2 (round 2: T1 confirmed fail, Z0-R1-D3). The 'disabled when 0' clause was not checked in this run.

## Z0-R3-D8 — Repeat of Z0-R2-D10 (not addressed in Z0): Dark mode: light pills and a light hover cursor remain in the case view

Checklist item: `UIR-THEME-008`

Steps:
1. Design → 'Dunkel'
2. Open any case (/case/<caseId>) and inspect header, timeline, charts, tooltips and cards

Expected: Header, timeline, chart grids/ticks, tooltip boxes and all cards dark; no white card or white tooltip remains

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, fail), confirmed as repeat by T1. Dunkel /case/pat-uka-004: tooltip, grids, cards dark; 40 light elements remain: 'AMD (OS) seit 2.8.2023' pill bg-purple-50, injection number circles bg-blue-100, 'OS' bg-indigo-50, 'Aflibercept' bg-violet-50. Expected header/cards dark with no white element; light pills/badges remain. Same as rounds 1 and 2 (Z0-R1-D4; round 2 T1 confirmed fail).

## Z0-R3-D9 — Repeat of Z0-R2-D11 (not addressed in Z0): Dark mode: status pills and the inactive filter chip on /quality keep light backgrounds

Checklist item: `UIR-THEME-009`

Steps:
1. Design → 'Dunkel'
2. Open /quality, inspect the case table and a flagged case
3. Open /doc-quality, reveal the filter bar, inspect cards, chart and table

Expected: Tables, cards, filter bar, chart grid/ticks/tooltip and the per-centre detail chart all dark with light text

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, fail), confirmed as repeat by T1. Dunkel: /quality list 0, OCT tab 0, /doc-quality (filter bar, cards, chart #374151, Zentrumsdetails) 0 light elements; case detail 21: active chip 'Alle 17' white, 'Offen' pills bg-gray-100. Expected no light-background table/chart/filter element; status pills and the active filter chip keep light backgrounds. Same as rounds 1 and 2 (Z0-R1-D5; round 2 T1 confirmed fail).

## Z0-R3-D10 — Repeat of Z0-R2-D12 (not addressed in Z0): English UI keeps the German term 'Visus'

Checklist item: `UIR-THEME-010`

Steps:
1. Clear localStorage 'emd-locale', reload, log in (German)
2. Click 'English' and visit all pages without reload

Expected: After 'English' every heading, button, nav label and chart title is English; switch without reload

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, fail), confirmed as repeat by T1. EN: nav/headings English, doc-quality cards 'Completeness'/'Data Completeness'/'Plausibility'/'Overall Score'; German leftovers 'Visus …' (cohort, Verläufe, case, settings), Weitermachen sub-labels 'Analyse'/'Datenqualität'; DE: no English label. Expected no German label in English; 'Visus' remains and the stored Weitermachen sub-labels are not translated. Same as rounds 1 and 2 (Z0-R1-D6; round 2 T1 confirmed fail).

## Z0-R3-D11 — Repeat of Z0-R2-D13 (not addressed in Z0): Metric tablist: arrow-key navigation skips 'CRT'

Checklist item: `UIR-TRAJ-001`

Steps:
1. Open Analyse → 'Verläufe'
2. Click 'CRT'
3. Focus the 'CRT' tab, press ArrowRight, then ArrowLeft

Expected: metric=crt after the click; ArrowRight activates and focuses 'Behandlungsintervall' (tabIndex 0); one ArrowLeft activates and focuses 'CRT' again

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, fail), confirmed as repeat by T1. Click CRT → metric=crt, y 'CRT-Veränderung zum Ausgangswert (µm)'; ArrowRight → metric=interval but focus stays on CRT (tabIndex -1); ArrowLeft → metric=visus (CRT skipped). Expected 'Behandlungsintervall' focused after ArrowRight and 'CRT' active again after one ArrowLeft; focus does not follow the selection. Same as rounds 1 and 2 (Z0-R1-D7; round 2 T1 confirmed fail).

## Z0-R3-D12 — Repeat of Z0-R2-D17 (not addressed in Z0): Confirming one row in the Datenqualität also confirms the other row with the same parameter and date

Checklist item: `UIR-QUAL-025`

Steps:
1. Log in as admin; open Datenqualität and select case EM-UKC-0004 ('Fortschritt: 0 / 24 beurteilt')
2. Click 'Bestätigen' in row 1 (Visual acuity 2024-03-20, 0.28)

Expected: Only row 1 becomes 'bestätigt'; Fortschritt 1 / 24

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, fail), confirmed as repeat by T1. 0 / 24 → two confirmations → 4 / 24 (twin rows same date also confirmed); Duplikat flag → still 4 / 24. Expected +2; observed +4 because each confirmation also judges a second row with the same parameter+date. Same as round 2 (T1 confirmed fail).

## Z0-R3-D13 — Repeat of Z0-R2-D19 (not addressed in Z0): Dokumentationsqualität: overview Vollzähligkeit disagrees with the per-site values under a time filter

Checklist item: `UIR-DOCQ-011`

Steps:
1. Log in as admin; open Dokumentationsqualität
2. Zeitraum → 'Letztes Jahr'; compare the Vollzähligkeit card with the Vollzähligkeit column of the site table

Expected: Overview and per-site Vollzähligkeit follow the same definition (without filter: 14 % overview, 11–25 % per site — consistent)

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, review), confirmed as repeat by T1. Landing 14 % / 245 of 1775 = card 14 % / 245; Letztes Jahr 100 % / 53 — but per-centre Vollzähligkeit 0–10 % in the same view

## Z0-R3-D14 — Repeat of Z0-R2-D5 (not addressed in Z0): Visus annotation keeps the old threshold text after the critical threshold is changed

Checklist item: `UIR-QUAL-003`

Steps:
1. As admin set Einstellungen → 'Visus kritischer Schwellenwert' 0.1 → 0.5 and save
2. Open Datenqualität, case EM-UKA-0001

Expected: The visus 0.38 row is 'auffällig' with the annotation 'Visus < 0.5'

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, review), confirmed as repeat by T1. Visus 0.5: 0.39 row 'auffällig' but annotation 'Visus < 0.1'; restore → Offen. Breaker 60 not savable ('Unterbrecher … kleiner als Abbrecher')

## Z0-R3-D15 — Repeat of Z0-R2-D18 (not addressed in Z0): 'Alle sichtbaren … als bestätigt' leaves value-less finding rows 'Offen'

Checklist item: `UIR-QUAL-028`

Steps:
1. Log in as admin; open /quality?crt=implausible and select case EM-UKA-0001
2. Click 'Alle sichtbaren (unbeurteilten, unauffälligen) als bestätigt'

Expected: All previously 'Offen' clean rows become 'bestätigt'; the 5 'auffällig' rows stay unchanged

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, review), confirmed as repeat by T1. Bulk: 61 confirmed, 5 auffällig kept, 4 value-less findings stay Offen; flag clause invalid (flag landed on a stale row of EM-UKC-0004 — see side finding)

## Z0-R3-D16 — Repeat of Z0-R2-D6 (not addressed in Z0): Verläufe shows 'Alle Patienten' after unticking down to one compared cohort

Checklist item: `UIR-TRAJ-032`

Steps:
1. Open /analysis?tab=trajectories&cohorts=<DR>,<AMD-Test> (no cohort=)
2. 'Kohorten vergleichen' → untick AMD-Test

Expected: Single-cohort layout of the remaining cohort DR (19 Patient:innen)

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (registry-run.md, review), confirmed as repeat by T1. cohorts=<DR>,<AMD-Test> → untick AMD-Test: 0 disabled, URL cohorts=<DR>, no compare subtitle, but view shows 'Alle Patienten' / 245 (OD 159) not DR (19); re-tick → 2 medians, + AMD Test:Jung → 3; drawer stays open

## Z0-R3-D17 — Dark mode: the 'Diagramm-Anzeige' settings drawer (Einstellungen) in Verläufe stays white with near-white labels

Checklist item: `UIR-THEME-007`

Steps:
1. Sidebar 'Design' → 'Dunkel'
2. Analyse → tab 'Verläufe'
3. Click 'Diagramm-Anzeige' to open the 'Einstellungen' drawer

Expected: Every analysis element has a dark background with light text; nothing keeps a white/light background

Observed: The drawer background is rgb(255,255,255) while its labels (X-Achse, Y-Metrik, Anzeigeebenen) are near-white (oklch 0.95), so they are barely readable. (Corrected 2026-12-10: the 'Kohorten vergleichen' drawer is dark in dark mode; the earlier statement that it is white as well was wrong.) Charts, tooltips and the Rohdaten table are dark. Shown to T1 interactively on 1.21.2 (2026-12-10); same white drawer on 1.21.1 (sha256:c62c07ab…) and on the cycle base 1.20.3 (sha256:06f1c856…), local, same day → pre-existing. Round 2 passed the item.

## Z0-R3-D18 — Repeat of Z0-R2-D14 (not addressed in Z0): No range filter for a time period in Kohortenbildung; further parameters (e.g. IOD) not filterable

Checklist item: `AT-KOH-002-01`

Steps:
1. Set a numeric range filter (Visus 0,5–0,6) and compare with the reference set
2. Set a range filter for a time period

Expected: Range filters for numeric and temporal features work; boundaries handled as documented

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (manual-run.md, fail), confirmed as repeat by T1. Visus 0,5–0,6 → 20 Fälle = reference 20 (identical set; boundaries 0,50 and 0,60 included); but no time-period/date range filter exists (0 date inputs, no 'Zeitraum')

## Z0-R3-D19 — Repeat of Z0-R2-D15 (not addressed in Z0): Non-numeric input in the Visus range field is accepted without a validation message

Checklist item: `AT-KOH-002-03`

Steps:
1. Enter Min > Max for Alter (80–70)
2. Enter 'abc' into the Visus Min field

Expected: Input validated; understandable error message; no faulty query

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (manual-run.md, fail), confirmed as repeat by T1. Alter 80–70 → 'Untergrenze darf die Obergrenze nicht überschreiten', no query (245); but 'abc' in Visus Min accepted silently (no message, no aria-invalid, 245 Fälle); no date fields to test

## Z0-R3-D20 — Repeat of Z0-R2-D16 (not addressed in Z0): Second-level sub-cohort cannot be saved; no hierarchy exploration of saved cohorts

Checklist item: `AT-KOH-003-02`

Steps:
1. Load Testkohorte, add 'Weiblich', 'Als Unterkohorte aufteilen', save 'Testkohorte:W'
2. Load 'Testkohorte:W', add 'Universitätsklinikum Aachen', 'Als Unterkohorte aufteilen', save 'Testkohorte:W:UKA'

Expected: Sub-cohorts are subsets of the parent; multi-level subdivision possible; cases shown

Observed: Unchanged in 1.21.2. Round 3: executed by Claude (manual-run.md, fail), confirmed as repeat by T1. Level 1 'Testkohorte:W' saved (84 of 147, subset); level 2 filters to 9 (W, ≥ 70, Aachen) but 'Testkohorte:W:UKA' cannot be saved: 'Name darf nur einen Doppelpunkt enthalten', button disabled
