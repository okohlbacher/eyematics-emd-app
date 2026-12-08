# Pre-existing defects found in acceptance round 1 (written by the team; read-only)

Class D (O-31 a): not caused by this cycle; no problem attributed; no effect on close, PL07 or PL09.
The test lead enters each in the AT Mängelliste (M-<nnn>) and writes acceptance/AT/AT-M-<nnn>.feature;
the fix runs as /useavibe-defect AT-M-<nnn> in a patch release before the next user test
(non-method change).

## Z0-R1-D1 — OTP step after correct password with 2FA enabled does not behave as specified

Checklist item: `UIR-AUTH-012`

Steps:
1. As admin ensure 'OTP-Prüfung bei Anmeldung' is OFF; log out; log in as forscher1
2. As admin turn 'OTP-Prüfung bei Anmeldung' ON; log out
3. Log in as forscher1 with the correct password and click 'Weiter'
4. Enter the demo OTP code (otpCode in settings.yaml) and click 'Anmelden'

Expected: Step 1 lands on / without OTP prompt; step 3 shows 'Zwei-Faktor-Authentisierung: Bitte geben Sie den OTP-Code ein.', label 'OTP-Code', centred input (maxlength 16, placeholder '123456 oder Recovery-Code'), blue 'Anmelden', grey 'Zurück'; step 4 lands on /

Observed: Tester: entering the documented demo OTP code is rejected; login with the demo code is not possible. (Registry run recorded 'pass'.)

## Z0-R1-D2 — Diagnosis tooltip in the cohort table shows the raw SNOMED code instead of the full term

Checklist item: `UIR-COH-025`

Steps:
1. Open /cohort, click 'Detailansicht'
2. Hover the diagnosis text of the first row for about one second
3. Click the row and compare the pseudonym

Expected: Native tooltip with the full diagnosis term; row click opens /case/<id> with the same pseudonym

Observed: Tooltip shows the raw code (e.g. '267718000'); row click works

## Z0-R1-D3 — Issue export: screenshot field missing / only one screenshot although two reports were made

Checklist item: `UIR-FEEDBACK-010`

Steps:
1. As forscher1 open a case, 'Problem melden', description 'Exporttest', 'Absenden'
2. As admin open /settings, card 'Issues exportieren', click the button
3. Open emd-issues-<today>.json

Expected: File with { "issues": [ … ] }; last entry with page, user forscher1, ISO timestamp, description 'Exporttest', screenshot starting 'data:image/png;base64,', appVersion; button disabled when count is 0

Observed: Tester: only one screenshot present although a second report was made as admin; the screenshot does not start as described (registry run: no 'screenshot' field in the entry of the case-page report)

## Z0-R1-D4 — Dark mode: light pills and a light hover cursor remain in the case view

Checklist item: `UIR-THEME-008`

Steps:
1. Design → 'Dunkel'
2. Open any case (/case/<caseId>) and inspect header, timeline, charts, tooltips and cards

Expected: Header, timeline, chart grids/ticks, tooltip boxes and all cards dark; no white card or white tooltip remains

Observed: Cards, charts and tooltips dark, but light pills remain (header 'AMD (OD) seit …' bg-purple-50, injection badges) and the bar hover cursor is light grey #ccc

## Z0-R1-D5 — Dark mode: status pills and the inactive filter chip on /quality keep light backgrounds

Checklist item: `UIR-THEME-009`

Steps:
1. Design → 'Dunkel'
2. Open /quality, inspect the case table and a flagged case
3. Open /doc-quality, reveal the filter bar, inspect cards, chart and table

Expected: Tables, cards, filter bar, chart grid/ticks/tooltip and the per-centre detail chart all dark with light text

Observed: /doc-quality fully dark; on /quality the status pills 'Offen'/'auffällig' and the inactive chip 'Alle' keep light backgrounds

## Z0-R1-D6 — English UI keeps the German term 'Visus'

Checklist item: `UIR-THEME-010`

Steps:
1. Clear localStorage 'emd-locale', reload, log in (German)
2. Click 'English' and visit all pages without reload

Expected: After 'English' every heading, button, nav label and chart title is English; switch without reload

Observed: Switch is instant on all pages, but 'Visus' remains untranslated in English (metric tab 'Visus', case charts 'Visus Distribution', 'Visus vs. CRT')

## Z0-R1-D7 — Metric tablist: arrow-key navigation skips 'CRT'

Checklist item: `UIR-TRAJ-001`

Steps:
1. Open Analyse → 'Verläufe'
2. Click 'CRT'
3. Focus the 'CRT' tab, press ArrowRight, then ArrowLeft

Expected: metric=crt after the click; ArrowRight activates and focuses 'Behandlungsintervall' (tabIndex 0); one ArrowLeft activates and focuses 'CRT' again

Observed: Tester: CRT is skipped — the arrow keys only switch between 'Behandlungsintervall' and 'Visus'. Registry run: ArrowRight activates 'Behandlungsintervall' but focus stays on 'CRT' (tabIndex -1); ArrowLeft then goes to 'Visus'

## Z0-R1-D8 — Case view reference values 'Visus Ø' / 'CRT Ø' are not the patient's values and Visus Ø is unexplained

Checklist item: `AT-FALL-004-01`

Steps:
1. Open a case (e.g. EM-UKA-0011) and check single values, derived values and summary display
2. Recalculate the derived values from the FHIR data

Expected: All three display types present; derived values match the reference calculation

Observed: Display types present, but the reference lines 'Visus Ø 0.51' / 'CRT Ø 360' are identical on EM-UKA-0001 and EM-UKA-0011 (not patient values), their definition is not stated, and Visus Ø 0.51 matches neither the patient mean (0,457) nor the all-patient mean (0,349); German UI shows a decimal point

## Z0-R1-D9 — Core-dataset features present in the data are missing as cohort filters

Checklist item: `AT-KOH-001-02`

Steps:
1. Compare the offered filter parameters in Kohortenbildung (incl. 'Erweiterte Filter') with the EyeMatics core dataset

Expected: Only features present and available in the core dataset are offered

Observed: All offered filters are core-dataset features, but core-dataset features present in the data are not offered as filters (e.g. IOD)

## Z0-R1-D10 — No range filter for a time period in Kohortenbildung; further parameters (e.g. IOD) not filterable

Checklist item: `AT-KOH-002-01`

Steps:
1. Set a numeric range filter (Visus 0,5–0,6) and compare with the reference set
2. Set a range filter for a time period

Expected: Range filters for numeric and temporal features work; boundaries handled as documented

Observed: Numeric filter correct (20 cases = reference, inclusive boundaries), but Kohortenbildung offers no time-period/date-range filter ('Zeitraum' exists only on /quality); further displayed parameters such as IOD have no filter

## Z0-R1-D11 — Non-numeric input in the Visus range field is accepted without a validation message

Checklist item: `AT-KOH-002-03`

Steps:
1. Enter Min > Max for Alter (80–70)
2. Enter 'abc' into the Visus Min field

Expected: Input validated; understandable error message; no faulty query

Observed: Min > Max: message 'Untergrenze darf die Obergrenze nicht überschreiten', not applied. 'abc' in Visus Min is accepted silently (no message, filter ignored). The Visus fields also lack the increment arrows the other numeric fields have (step e.g. 0,1). No date fields exist to test

## Z0-R1-D12 — Second-level sub-cohort cannot be saved; no hierarchy exploration of saved cohorts

Checklist item: `AT-KOH-003-02`

Steps:
1. Load Testkohorte, add 'Weiblich', 'Als Unterkohorte aufteilen', save 'Testkohorte:W'
2. Load 'Testkohorte:W', add 'Universitätsklinikum Aachen', 'Als Unterkohorte aufteilen', save 'Testkohorte:W:UKA'

Expected: Sub-cohorts are subsets of the parent; multi-level subdivision possible; cases shown

Observed: Level 1 saved (84 of 147); level 2 filters to 9 cases, but saving the prefilled name 'Testkohorte:W:UKA' is rejected: 'Name darf nur einen Doppelpunkt enthalten'. No direct split for second-level cohorts; the saved-searches view does not support exploring the cohort hierarchy
