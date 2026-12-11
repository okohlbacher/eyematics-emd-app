# Pre-existing defects found in acceptance round 4 (written by the team; read-only)

Class D (O-31 a): not caused by this cycle; no problem attributed; no effect on close, PL07 or PL09.
The test lead enters each in the AT Mängelliste (M-<nnn>) and writes acceptance/AT/AT-M-<nnn>.feature;
the fix runs as /useavibe-defect AT-M-<nnn> in a patch release before the next user test
(non-method change).

Draft from the registry run (registry-run.md), decisions of T1 on 2026-12-11. Findings from the manual run
(manual-run.md): repeats D10–D11 added (Claude, 2026-12-11); items still pending a T1 decision may add more.

## Z0-R4-D1 — Repeat of Z0-R3-D1 (not addressed in Z0): No lockout after five combined password + OTP failures

Checklist item: `UIR-AUTH-014`

Steps:
1. As admin switch on 'OTP-Prüfung bei Anmeldung'
2. Log in as forscher2 with the correct password, 'Weiter', OTP 000000, 'Anmelden'; repeat 6 times

Expected: After the 5th combined failure 'Zu viele Fehlversuche. Bitte warten Sie.' and no further OTP step

Observed: Unchanged in 1.21.3. Round 4: executed by Claude (registry-run.md, fail), confirmed as repeat by T1 (deferred, Testleitung 2026-12-10). Wrong OTP → 'Ungültiger OTP-Code. Bitte versuchen Sie es erneut.' above the credentials form — but 7 combined failures produced no lockout. Same as rounds 1–3.

## Z0-R4-D2 — Repeat of Z0-R3-D2 (not addressed in Z0): Wrong code when disabling TOTP logs the user out instead of showing 'Ungültiger Code.'

Checklist item: `UIR-SET-010`

Steps:
1. Log in as admin with TOTP enrolled; Einstellungen → TOTP 'Deaktivieren'
2. Enter 000000 and confirm

Expected: Message 'Ungültiger Code.'; the user stays logged in

Observed: Unchanged in 1.21.3. Round 4: executed by Claude (registry-run.md, fail), confirmed as repeat by T1 (deferred, Testleitung 2026-12-10). Empty → 'Bitte aktuellen Code eingeben.' (OK); '000000' → POST /api/auth/totp/disable 401, POST /api/auth/refresh 401, full redirect to /login without a message; after re-login (OTP step) the current code disables TOTP. Same as rounds 1–3.

## Z0-R4-D3 — Repeat of Z0-R3-D3 (not addressed in Z0): Protokoll lists user-management and session actions as unlabelled 'Sonstige Aktion'

Checklist item: `UIR-AUDIT-012`

Steps:
1. Log in as admin; edit user forscher1 and reset forscher1's TOTP in Verwaltung
2. Open Protokoll, Kategorie 'Administration' (and 'Authentifizierung')

Expected: Administration lists only Nutzer entfernt / Einstellungen / Einstellungen geändert; Authentifizierung only Anmeldung / Abmeldung / Token erneuert (+ Nutzer angelegt)

Observed: Unchanged in 1.21.3. Round 4: executed by Claude (registry-run.md, fail), confirmed as repeat by T1 (deferred, Testleitung 2026-12-10). Both categories also list unlabelled 'Sonstige Aktion' rows (user edit/reset actions; also case_search events, see UIR-NAV-015). Same as rounds 1–3.

## Z0-R4-D4 — Repeat of Z0-R3-D4 (not addressed in Z0): Sidebar 'Abmelden' does not end the server-side session; the session stays listed as active

Checklist item: `UIR-ADMIN-025`

Steps:
1. Log in as forscher2, then log out with the sidebar 'Abmelden'
2. As admin open Verwaltung → forscher2 → 'Sitzungen'

Expected: No active session for forscher2 after the logout

Observed: Unchanged in 1.21.3. Round 4: executed by Claude (registry-run.md, fail), confirmed as repeat by T1 (deferred, Testleitung 2026-12-10). Panel, key, timestamps, buttons as expected — but 'Aktive Sitzungen (2)': the forscher2 session logged out at 14:15 is still listed. Same as rounds 2–3.

## Z0-R4-D5 — Repeat of Z0-R3-D7 (not addressed in Z0): Issue export: screenshot field missing for reports from the case page

Checklist item: `UIR-FEEDBACK-010`

Steps:
1. As forscher1 open a case, 'Problem melden', description 'Exporttest', 'Absenden'
2. As admin open /settings, card 'Issues exportieren', click the button
3. Open emd-issues-<today>.json

Expected: File with { "issues": [ … ] }; last entry with page, user forscher1, ISO timestamp, description 'Exporttest', screenshot starting 'data:image/png;base64,', appVersion; button disabled when count is 0

Observed: Unchanged in 1.21.3. Round 4: executed by Claude (registry-run.md, fail), confirmed as repeat by T1 (deferred, Testleitung 2026-12-10). Last entry page 'Vollständige Fallansicht (pat-uka-003)', user forscher1, timestamp, 'Exporttest', appVersion 1.21.3 — no 'screenshot' field; the stored file has none either. Console '[FeedbackButton] Screenshot capture failed: Event' on case pages and on Verläufe. Same as rounds 1–3.

## Z0-R4-D6 — Repeat of Z0-R3-D14 (not addressed in Z0): Visus annotation keeps the old threshold text after the critical threshold is changed

Checklist item: `UIR-QUAL-003`

Steps:
1. As admin set Einstellungen → 'Visus kritischer Schwellenwert' 0.1 → 0.5 and save
2. Open Datenqualität, case EM-UKA-0001

Expected: The visus 0.38 row is 'auffällig' with the annotation 'Visus < 0.5'

Observed: Round 4: executed by Claude (registry-run.md, review), taken over by T1 as repeat (deferred, Testleitung 2026-12-10). Visus 0.5 → the 12 Visus rows between 0.1 and 0.5 of EM-UKA-0001 are 'auffällig'; the annotation text was not re-read separately (screenshot shows 'auffällig: Visus < 0.1'). Breaker 60 not savable ('Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.'). Same as rounds 2–3.

## Z0-R4-D7 — Repeat of Z0-R3-D15 (not addressed in Z0): 'Alle sichtbaren … als bestätigt' leaves value-less finding rows 'Offen'

Checklist item: `UIR-QUAL-028`

Steps:
1. Log in as admin; open /quality?crt=implausible and select a case with clean and amber rows
2. Click 'Alle sichtbaren (unbeurteilten, unauffälligen) als bestätigt'

Expected: All previously 'Offen' clean rows become 'bestätigt'; the 'auffällig' rows stay unchanged

Observed: Unchanged in 1.21.3. Round 4: executed by Claude (registry-run.md, review), confirmed as repeat by T1 (deferred, Testleitung 2026-12-10). EM-UKA-0012: 57 rows confirmed (incl. a 'Duplikat'-flagged row, annotation kept), 10 'auffällig' unchanged, Fortschritt 0 → 57 / 69 — but 'Anterior segment examination' and 'Posterior segment examination' 2026-03-02 (Wert '—') stay 'Offen'. Same as rounds 2–3.

## Z0-R4-D8 — Rejected token refresh does not redirect to /login until the next full page load

Checklist item: `UIR-AUTH-027`

Steps:
1. Browser A: log in as forscher1 and open /cohort
2. Browser B (independent profile): as admin, Verwaltung → 'Passwort zurücksetzen' for forscher1, confirm
3. Browser A: stay active until the access token has expired (10 min), then click 'Analyse' in the sidebar

Expected: Browser A's refresh is rejected (401) and A is redirected to /login

Observed: Round 4: executed by Claude (registry-run.md, fail; A = Browser pane, B = Claude in Chrome), confirmed by T1 and deferred (2026-12-11). After the reset at 14:54:51 and token expiry, clicking 'Analyse' at 15:04:35 rendered /analysis with data ('35 Fälle …'); only the next full page load (typing /cohort) went to /login. Possibly no API request on the Analyse view, so no refresh was attempted. First executed in round 4 (rounds 2–3: not testable, needed two independent browsers).

## Z0-R4-D9 — German 'Alter vs. Visus' chart labels its median reference line with a decimal point

Checklist item: `UIR-TRAJ-045`

Steps:
1. Log in as admin with language DE; Analyse → 'Aggregiert'
2. Look at the dashed reference line of 'Alter vs. Visus (letzte Messung)'

Expected: German number format with decimal comma in all analysis charts (e.g. '0,5')

Observed: Round 4: executed by Claude (registry-run.md, fail), confirmed by T1 as minor and deferred (2026-12-11). The reference label reads 'Median: 0.35' while the chart's ticks ('0,25', '0,5', '0,75') and tooltip ('Visus: 0,35') use decimal commas. Tick rounding, clipping and all other tooltips (Verläufe median, Aggregiert, case view) are correct in DE and EN. Not checked in rounds 2–3 (only the tooltips were read); round 1 Z0-P23 quoted the label as 'Median: 0.xx'.

## Z0-R4-D10 — Repeat of Z0-R3-D18 (not addressed in Z0): No range filter for a time period in Kohortenbildung; further parameters (e.g. IOD) not filterable

Checklist item: `AT-KOH-002-01`

Steps:
1. Set a numeric range filter (Visus 0,5–0,6) and compare with the reference set
2. Set a range filter for a time period

Expected: Range filters for numeric and temporal features work; boundaries handled as documented

Observed: Unchanged in 1.21.3. Round 4: executed by Claude (manual-run.md, fail), repeat of Z0-R3-D18 (deferred, Testleitung 2026-12-10: Nr. 18 Zeitraum-/IOD-Filter, Feature-Anforderung). Visus 0,5–0,6 → 20 Fälle = reference 20 (identical set; boundaries 0,50 and 0,60 included); but no time-period/date range filter exists (0 date inputs, no 'Zeitraum'). Screenshot: `acceptance-rounds/Z0/round-4/manual-run/AT-KOH-002-01.jpg`

## Z0-R4-D11 — Repeat of Z0-R3-D20 (not addressed in Z0): Second-level sub-cohort cannot be saved; no hierarchy exploration of saved cohorts

Checklist item: `AT-KOH-003-02`

Steps:
1. Load Testkohorte, add 'Weiblich', 'Als Unterkohorte aufteilen', save 'Testkohorte:W'
2. Load 'Testkohorte:W', add 'Universitätsklinikum Aachen', 'Als Unterkohorte aufteilen', save 'Testkohorte:W:UKA'

Expected: Sub-cohorts are subsets of the parent; multi-level subdivision possible; cases shown

Observed: Unchanged in 1.21.3. Round 4: executed by Claude (manual-run.md, fail), repeat of Z0-R3-D20 (deferred, Testleitung 2026-12-10: Nr. 20 Sub-Kohorten-Hierarchie, Feature-Anforderung). Level 1 'Testkohorte:W' saved (84 of 147, subset); level 2 filters to 9 (W, ≥ 70, Aachen) but 'Testkohorte:W:UKA' cannot be saved: 'Name darf nur einen Doppelpunkt enthalten', button disabled. Screenshot: `acceptance-rounds/Z0/round-4/manual-run/AT-KOH-003-02.jpg`
