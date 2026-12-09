# Pre-existing defects found in acceptance round 2 (written by the team; read-only)

Class D (O-31 a): not caused by this cycle; no problem attributed; no effect on close, PL07 or PL09.
The test lead enters each in the AT Mängelliste (M-<nnn>) and writes acceptance/AT/AT-M-<nnn>.feature;
the fix runs as /useavibe-defect AT-M-<nnn> in a patch release before the next user test
(non-method change).

## Z0-R2-D17 — Confirming one row in the Datenqualität also confirms the other row with the same parameter and date

Checklist item: `UIR-QUAL-025`

Steps:
1. Log in as admin; open Datenqualität and select case EM-UKC-0004 ('Fortschritt: 0 / 24 beurteilt')
2. Click 'Bestätigen' in row 1 (Visual acuity 2024-03-20, 0.28)

Expected: Only row 1 becomes 'bestätigt'; Fortschritt 1 / 24

Observed: Row 12 (Visual acuity 2024-03-20, 0.38, presumably the other eye) becomes 'bestätigt' as well; Fortschritt 2 / 24. Flags are mirrored the same way. Round 1 (1.21.0) passed: 2 confirmations → 2/19. Re-test on the cycle base 1.20.3 (sha256:06f1c856…, local, NF 2026-12-09): fails as well → pre-existing.

## Z0-R2-D18 — 'Alle sichtbaren … als bestätigt' leaves value-less finding rows 'Offen'

Checklist item: `UIR-QUAL-028`

Steps:
1. Log in as admin; open /quality?crt=implausible and select case EM-UKA-0001
2. Click 'Alle sichtbaren (unbeurteilten, unauffälligen) als bestätigt'

Expected: All previously 'Offen' clean rows become 'bestätigt'; the 5 'auffällig' rows stay unchanged

Observed: Value-less rows (e.g. 'Anterior/Posterior segment examination 2026-02-22 —') stay 'Offen' (63/70 after the bulk action; run: 62/70 with 3 Offen). Round 1 (1.21.0) passed with all 65 clean rows confirmed. Side note: a first scripted click right after opening the case confirmed only 14 rows; possibly script timing, not reproduced by hand. Re-test on the cycle base 1.20.3 (sha256:06f1c856…, local, NF 2026-12-09): fails as well → pre-existing.

## Z0-R2-D19 — Dokumentationsqualität: overview Vollzähligkeit disagrees with the per-site values under a time filter

Checklist item: `UIR-DOCQ-011`

Steps:
1. Log in as admin; open Dokumentationsqualität
2. Zeitraum → 'Letztes Jahr'; compare the Vollzähligkeit card with the Vollzähligkeit column of the site table

Expected: Overview and per-site Vollzähligkeit follow the same definition (without filter: 14 % overview, 11–25 % per site — consistent)

Observed: With 'Letztes Jahr' the card shows 100 % / 53 Patienten while the sites show 2 %, 1 %, 0 %, 10 %, 8 %. Round 1 (1.21.0) passed the item (card checked only). Re-test on the cycle base 1.20.3 (sha256:06f1c856…, local, NF 2026-12-09): fails as well → pre-existing.

## Z0-R2-D1 — No lockout after five combined password + OTP failures

Checklist item: `UIR-AUTH-014`

Steps:
1. As admin switch on 'OTP-Prüfung bei Anmeldung'
2. Log in as forscher2 with the correct password, 'Weiter', OTP 000000, 'Anmelden'; repeat 6 times

Expected: After the 5th combined failure 'Zu viele Fehlversuche. Bitte warten Sie.' and no further OTP step

Observed: Every cycle shows 'Ungültiger OTP-Code. Bitte versuchen Sie es erneut.'; the 7th password step is accepted again and shows the OTP field; no lockout. Already seen in the round-1 registry run of 1.21.0 (item not testable there).

## Z0-R2-D2 — Wrong code when disabling TOTP logs the user out instead of showing 'Ungültiger Code.'

Checklist item: `UIR-SET-010`

Steps:
1. Log in as admin with TOTP enrolled; Einstellungen → TOTP 'Deaktivieren'
2. Enter 000000 and confirm

Expected: Message 'Ungültiger Code.'; the user stays logged in

Observed: POST /api/auth/totp/disable 401, refresh, second 401, then redirect to /login (session ended); the message is not shown (reproduced twice). The round-1 tester note on 1.21.0 reports the same logout.

## Z0-R2-D3 — Protokoll lists user-management and session actions as unlabelled 'Sonstige Aktion'

Checklist item: `UIR-AUDIT-012`

Steps:
1. Log in as admin; edit user forscher1 and reset forscher1's TOTP in Verwaltung
2. Open Protokoll, Kategorie 'Administration' (and 'Authentifizierung')

Expected: Administration lists only Nutzer entfernt / Einstellungen / Einstellungen geändert; Authentifizierung only Anmeldung / Abmeldung / Token erneuert (+ Nutzer angelegt)

Observed: The edit and the TOTP reset appear as 'Sonstige Aktion' without detail; in the run also session revocations and TOTP enrolment. Round 1 passed only because no such action had occurred; judged pre-existing by T1.

## Z0-R2-D4 — Sidebar 'Abmelden' does not end the server-side session; the session stays listed as active

Checklist item: `UIR-ADMIN-025`

Steps:
1. Log in as forscher2, then log out with the sidebar 'Abmelden'
2. As admin open Verwaltung → forscher2 → 'Sitzungen'

Expected: No active session for forscher2 after the logout

Observed: 'Aktive Sitzungen (1)' with the session issued at login (20:17:14) although forscher2 logged out 4 s later; in the run a logged-out session made the count 2 instead of 1.

## Z0-R2-D5 — Visus annotation keeps the old threshold text after the critical threshold is changed

Checklist item: `UIR-QUAL-003`

Steps:
1. As admin set Einstellungen → 'Visus kritischer Schwellenwert' 0.1 → 0.5 and save
2. Open Datenqualität, case EM-UKA-0001

Expected: The visus 0.38 row is 'auffällig' with the annotation 'Visus < 0.5'

Observed: The row is 'auffällig' (threshold applied) but the annotation reads 'auffällig: Visus < 0.1'; the case-view badge shows the same stale label (UIR-CASE-027). Additionally the procedure's breaker value 60 is rejected by the app's validation (interrupter 120) — registry step needs amending.

## Z0-R2-D6 — Verläufe shows 'Alle Patienten' after unticking down to one compared cohort

Checklist item: `UIR-TRAJ-032`

Steps:
1. Open /analysis?tab=trajectories&cohorts=<DR>,<AMD-Test> (no cohort=)
2. 'Kohorten vergleichen' → untick AMD-Test

Expected: Single-cohort layout of the remaining cohort DR (19 Patient:innen)

Observed: URL keeps cohorts=<DR> and only DR is ticked, but the view shows 'Alle Patienten · 245 Patient:innen · 245 Fälle'. Already seen in the round-1 registry run of 1.21.0 (tester could not reproduce then).

## Z0-R2-D7 — Repeat of Z0-R1-F6 (not addressed in Z0): After reload the visus upper bound becomes 2 with a range error and the cohort changes

Checklist item: `UIR-COH-014`

Steps:
1. Open /cohort; tick AMD, enter 60/70 for age, 0,5 in the visus '0,0' field
2. Reload the page
3. Click 'Kohorte analysieren', then browser Back

Expected: After reload and after Back the same checkbox, age and visus values (0.5) are set and the count is unchanged

Observed: Unchanged in 1.21.1. Round 2: executed by Claude (registry-run.md, fail), reviewed T1 interactively: confirmed fail (Z0-R1-F6 repeated). Round 1 (Z0-R1-F6): After reload the visus upper field shows '2' (was empty) with the red message 'Visus muss im Bereich 0–1 liegen'; the count changes (registry run: 4 → 33); same after Analyse + Back

## Z0-R2-D8 — Repeat of Z0-R1-D2 (not addressed in Z0): Diagnosis tooltip in the cohort table shows the raw SNOMED code instead of the full term

Checklist item: `UIR-COH-025`

Steps:
1. Open /cohort, click 'Detailansicht'
2. Hover the diagnosis text of the first row for about one second
3. Click the row and compare the pseudonym

Expected: Native tooltip with the full diagnosis term; row click opens /case/<id> with the same pseudonym

Observed: Unchanged in 1.21.1. Round 2: executed by Claude (registry-run.md, fail), reviewed T1 interactively: confirmed fail (Z0-R1-D2 unaddressed). Round 1 (Z0-R1-D2): Tooltip shows the raw code (e.g. '267718000'); row click works

## Z0-R2-D9 — Repeat of Z0-R1-D3 (not addressed in Z0): Issue export: screenshot field missing / only one screenshot although two reports were made

Checklist item: `UIR-FEEDBACK-010`

Steps:
1. As forscher1 open a case, 'Problem melden', description 'Exporttest', 'Absenden'
2. As admin open /settings, card 'Issues exportieren', click the button
3. Open emd-issues-<today>.json

Expected: File with { "issues": [ … ] }; last entry with page, user forscher1, ISO timestamp, description 'Exporttest', screenshot starting 'data:image/png;base64,', appVersion; button disabled when count is 0

Observed: Unchanged in 1.21.1. Round 2: executed by Claude (registry-run.md, fail), reviewed T1 interactively: confirmed fail (Z0-R1-D3 unaddressed, per operator rule). Round 1 (Z0-R1-D3): Tester: only one screenshot present although a second report was made as admin; the screenshot does not start as described (registry run: no 'screenshot' field in the entry of the case-page report)

## Z0-R2-D10 — Repeat of Z0-R1-D4 (not addressed in Z0): Dark mode: light pills and a light hover cursor remain in the case view

Checklist item: `UIR-THEME-008`

Steps:
1. Design → 'Dunkel'
2. Open any case (/case/<caseId>) and inspect header, timeline, charts, tooltips and cards

Expected: Header, timeline, chart grids/ticks, tooltip boxes and all cards dark; no white card or white tooltip remains

Observed: Unchanged in 1.21.1. Round 2: executed by Claude (registry-run.md, fail), reviewed T1 interactively: confirmed fail (Z0-R1-D4 unaddressed, per operator rule). Round 1 (Z0-R1-D4): Cards, charts and tooltips dark, but light pills remain (header 'AMD (OD) seit …' bg-purple-50, injection badges) and the bar hover cursor is light grey #ccc

## Z0-R2-D11 — Repeat of Z0-R1-D5 (not addressed in Z0): Dark mode: status pills and the inactive filter chip on /quality keep light backgrounds

Checklist item: `UIR-THEME-009`

Steps:
1. Design → 'Dunkel'
2. Open /quality, inspect the case table and a flagged case
3. Open /doc-quality, reveal the filter bar, inspect cards, chart and table

Expected: Tables, cards, filter bar, chart grid/ticks/tooltip and the per-centre detail chart all dark with light text

Observed: Unchanged in 1.21.1. Round 2: executed by Claude (registry-run.md, fail), reviewed T1 interactively: confirmed fail (Z0-R1-D5 unaddressed, per operator rule). Round 1 (Z0-R1-D5): /doc-quality fully dark; on /quality the status pills 'Offen'/'auffällig' and the inactive chip 'Alle' keep light backgrounds

## Z0-R2-D12 — Repeat of Z0-R1-D6 (not addressed in Z0): English UI keeps the German term 'Visus'

Checklist item: `UIR-THEME-010`

Steps:
1. Clear localStorage 'emd-locale', reload, log in (German)
2. Click 'English' and visit all pages without reload

Expected: After 'English' every heading, button, nav label and chart title is English; switch without reload

Observed: Unchanged in 1.21.1. Round 2: executed by Claude (registry-run.md, fail), reviewed T1 interactively: confirmed fail (Z0-R1-D6 unaddressed, per operator rule). Round 1 (Z0-R1-D6): Switch is instant on all pages, but 'Visus' remains untranslated in English (metric tab 'Visus', case charts 'Visus Distribution', 'Visus vs. CRT')

## Z0-R2-D13 — Repeat of Z0-R1-D7 (not addressed in Z0): Metric tablist: arrow-key navigation skips 'CRT'

Checklist item: `UIR-TRAJ-001`

Steps:
1. Open Analyse → 'Verläufe'
2. Click 'CRT'
3. Focus the 'CRT' tab, press ArrowRight, then ArrowLeft

Expected: metric=crt after the click; ArrowRight activates and focuses 'Behandlungsintervall' (tabIndex 0); one ArrowLeft activates and focuses 'CRT' again

Observed: Unchanged in 1.21.1. Round 2: executed by Claude (registry-run.md, fail), reviewed T1 interactively: confirmed fail (Z0-R1-D7 unaddressed, per operator rule). Round 1 (Z0-R1-D7): Tester: CRT is skipped — the arrow keys only switch between 'Behandlungsintervall' and 'Visus'. Registry run: ArrowRight activates 'Behandlungsintervall' but focus stays on 'CRT' (tabIndex -1); ArrowLeft then goes to 'Visus'

## Z0-R2-D14 — Repeat of Z0-R1-D10 (not addressed in Z0): No range filter for a time period in Kohortenbildung; further parameters (e.g. IOD) not filterable

Checklist item: `AT-KOH-002-01`

Steps:
1. Set a numeric range filter (Visus 0,5–0,6) and compare with the reference set
2. Set a range filter for a time period

Expected: Range filters for numeric and temporal features work; boundaries handled as documented

Observed: Unchanged in 1.21.1. Round 2: executed by Claude (manual-run.md), reviewed T1; known defect Z0-R1-D10 (class D, AT defect track), no new finding. Round 1 (Z0-R1-D10): Numeric filter correct (20 cases = reference, inclusive boundaries), but Kohortenbildung offers no time-period/date-range filter ('Zeitraum' exists only on /quality); further displayed parameters such as IOD have no filter

## Z0-R2-D15 — Repeat of Z0-R1-D11 (not addressed in Z0): Non-numeric input in the Visus range field is accepted without a validation message

Checklist item: `AT-KOH-002-03`

Steps:
1. Enter Min > Max for Alter (80–70)
2. Enter 'abc' into the Visus Min field

Expected: Input validated; understandable error message; no faulty query

Observed: Unchanged in 1.21.1. Round 2: executed by Claude (manual-run.md), reviewed T1; known defect Z0-R1-D11 (class D, AT defect track), no new finding. Round 1 (Z0-R1-D11): Min > Max: message 'Untergrenze darf die Obergrenze nicht überschreiten', not applied. 'abc' in Visus Min is accepted silently (no message, filter ignored). The Visus fields also lack the increment arrows the other numeric fields have (step e.g. 0,1). No date fields exist to test

## Z0-R2-D16 — Repeat of Z0-R1-D12 (not addressed in Z0): Second-level sub-cohort cannot be saved; no hierarchy exploration of saved cohorts

Checklist item: `AT-KOH-003-02`

Steps:
1. Load Testkohorte, add 'Weiblich', 'Als Unterkohorte aufteilen', save 'Testkohorte:W'
2. Load 'Testkohorte:W', add 'Universitätsklinikum Aachen', 'Als Unterkohorte aufteilen', save 'Testkohorte:W:UKA'

Expected: Sub-cohorts are subsets of the parent; multi-level subdivision possible; cases shown

Observed: Unchanged in 1.21.1. Round 2: executed by Claude (manual-run.md), reviewed T1; known defect Z0-R1-D12 (class D, AT defect track), no new finding. Round 1 (Z0-R1-D12): Level 1 saved (84 of 147); level 2 filters to 9 cases, but saving the prefilled name 'Testkohorte:W:UKA' is rejected: 'Name darf nur einen Doppelpunkt enthalten'. No direct split for second-level cohorts; the saved-searches view does not support exploring the cohort hierarchy
