# Registry run — cycle Z0, round 4

Executed by Claude (O-51); every result must be reviewed and transferred by a tester; every fail is reproduced manually before it becomes a finding.

| Field | Value |
|---|---|
| Round / cycle | round 4 / Z0 (`round.json` opened 2026-12-11T12:53:50Z, phase `defects`) |
| Version | 1.21.3 |
| Digest | `sha256:770512b08196b1aba729ac25102f61d9c11490b14877ccbc7d01ca71a054a529` |
| Container | `emd-registry`, `docker run -d --name emd-registry -p 127.0.0.1:3313:3000 -v emd-registry-vol:/data ghcr.io/okohlbacher/eyematics-emd-app@<digest>` (run by Claude outside the sandbox) |
| `healthz` | `{"status":"ok","version":"1.21.3"}` — equals `version` (read with `node fetch` inside the container; `curl` is denied in auto mode) |
| `docker inspect .Image` | `sha256:0dc2efde1cde59dc00e87386c80237edbf7c79a5f7bab74acad2daebb2249945` |
| `RepoDigests` | `ghcr.io/okohlbacher/eyematics-emd-app@sha256:770512b08196b1aba729ac25102f61d9c11490b14877ccbc7d01ca71a054a529` — contains the round digest |
| Differences to EMD-accept | local plain HTTP on `127.0.0.1:3313`, no reverse proxy, fresh default seed of the image (7 standard users, documented seed password), image-default `settings.yaml` |
| Browser tool | Claude desktop Browser pane (`mcp__Claude_Browser__*`) for UIR-ADMIN-001…UIR-AGG-008 and the AUDIT/AUTH items marked so; **Claude in Chrome** (`mcp__claude-in-chrome__*`, the user's Chrome, window viewport 1854×1025, theme "Hell" at the start, later switched by single items — see State changes; scripted page interactions do not count as user activity, so the 10-min inactivity logout ended the Chrome session several times — re-login noted in the items) for everything with charts from UIR-AGG-009 on and as second browser for the session items. Reason: the Browser pane was hidden during the run and then runs no `requestAnimationFrame` (0 frames/s measured), so Recharts animations stall mid-way (bars far too short); Chrome ran 61 frames/s. The pane's tabs also share one cookie jar, so "a second browser/private window" needs Chrome. Pane screenshots of charts taken before the switch (UIR-AGG-001…008) show stalled bar heights; no result there rests on bar heights. |
| Screenshots | `registry-run/<ID>.jpg/.png`, copied from the browser tools' screenshot files (one per item, extra ones linked in the item). Pane screenshots use an emulated 1280×800 viewport (frame 800×500) |
| Date / time | 2026-12-11, start 14:09 CET — end 17:01 CET (Europe/Berlin) |
| Claude Code | 2.1.341 (cycle pins 2.1.327 — deviation flagged by the SessionStart hook; operator to record in `deviations.md`) |
| Operator rule (taken over from round 3) | Items whose expectation depends on HTTPS, reverse proxy, secure cookies or security headers of the production environment → `not testable (deployment)`; checked by a tester on EMD-accept |


> **Status: complete** — all 303 registry items of round.json have a section below.

## Summary

<!-- SUMMARY:BEGIN -->
Totals: 303 of 303 items — pass 261, fail 14, review 20, not testable 8

**Fail:** UIR-ADMIN-025, UIR-AUDIT-002, UIR-AUDIT-012, UIR-AUTH-014, UIR-AUTH-027, UIR-CASE-001, UIR-CASE-016, UIR-CASE-047, UIR-FEEDBACK-010, UIR-NAV-014, UIR-QUAL-032, UIR-SET-010, UIR-TRAJ-033, UIR-TRAJ-045

**Review:** UIR-ADMIN-026, UIR-ADMIN-027, UIR-AGG-010, UIR-AGG-012, UIR-AGG-018, UIR-CASE-006, UIR-COH-024, UIR-COH-030, UIR-DEPLOY-009, UIR-DOCQ-002, UIR-NAV-015, UIR-QUAL-003, UIR-QUAL-028, UIR-SET-008, UIR-SET-020, UIR-THEME-010, UIR-THEME-011, UIR-TRAJ-014, UIR-TRAJ-024, UIR-TRAJ-036

**Not testable:** UIR-ADMIN-014 (tooling), UIR-AUDIT-013, UIR-CASE-038, UIR-DEPLOY-005, UIR-QUAL-023, UIR-QUAL-030 (tooling), UIR-SET-022, UIR-TRAJ-017

| # | Item | Result | Observed (short) | Screenshot |
|---|---|---|---|---|
| 1 | [UIR-ADMIN-001](#uir-admin-001) | pass | forscher1 → /admin lands on /, no table, no Verwaltung | [UIR-ADMIN-001.jpg](registry-run/UIR-ADMIN-001.jpg) |
| 2 | [UIR-ADMIN-002](#uir-admin-002) | pass | 7 header columns as expected; admin today 11.12.26, 14:11; never-logged-in users show — | [UIR-ADMIN-002.jpg](registry-run/UIR-ADMIN-002.jpg) |
| 3 | [UIR-ADMIN-004](#uir-admin-004) | pass | UKT → admin, kliniker, klinikleitung (3 von 7); researcher → forscher1, forscher2 (2 von 7) | [UIR-ADMIN-004.jpg](registry-run/UIR-ADMIN-004.jpg) |
| 4 | [UIR-ADMIN-005](#uir-admin-005) | pass | Forscher/in → forscher1, forscher2 (2 von 7); Alle Rollen → 7 rows, '7 Nutzer' | [UIR-ADMIN-005.jpg](registry-run/UIR-ADMIN-005.jpg) |
| 5 | [UIR-ADMIN-006](#uir-admin-006) | pass | Options Alle Zentren, UKA…UKT; UKM → admin, diz_manager, klinikleitung (3 von 7) | [UIR-ADMIN-006.jpg](registry-run/UIR-ADMIN-006.jpg) |
| 6 | [UIR-ADMIN-008](#uir-admin-008) | pass | Form: Benutzerkennung*, Vorname*, Nachname*, Rolle* (Forscher/in), Zentren zuweisen* UKA…UKT, Speichern/Abbrechen | [UIR-ADMIN-008.jpg](registry-run/UIR-ADMIN-008.jpg) |
| 7 | [UIR-ADMIN-009](#uir-admin-009) | pass | Create + edit role selects: Forscher/in, IT-Administrator, Epidemiolog/in, Kliniker/in, DIZ Data Manager, Klinikleitung; saved label with icon | [UIR-ADMIN-009.jpg](registry-run/UIR-ADMIN-009.jpg) |
| 8 | [UIR-ADMIN-010](#uir-admin-010) | pass | 3× red 'Pflichtfeld' + centre error, red borders, still 7 rows, no banner | [UIR-ADMIN-010.jpg](registry-run/UIR-ADMIN-010.jpg) |
| 9 | [UIR-ADMIN-011](#uir-admin-011) | pass | Only centre error shown, form stays open, still 7 rows | [UIR-ADMIN-011.jpg](registry-run/UIR-ADMIN-011.jpg) |
| 10 | [UIR-ADMIN-013](#uir-admin-013) | pass | Green banner 'Benutzer erfolgreich erstellt', 16-char monospace password, 30s hint, Kopieren/Schließen | [UIR-ADMIN-013.jpg](registry-run/UIR-ADMIN-013.jpg) |
| 11 | [UIR-ADMIN-014](#uir-admin-014) | not testable (tooling) | Browser pane denies clipboard-write (NotAllowedError); label stayed 'Kopieren', paste empty | — |
| 12 | [UIR-ADMIN-018](#uir-admin-018) | pass | forscher2 saved as Epidemiolog/in with chips UKC UKG; Vorname/Nachname/Aktiv editable in row | [UIR-ADMIN-018.jpg](registry-run/UIR-ADMIN-018.jpg) |
| 13 | [UIR-ADMIN-020](#uir-admin-020) | pass | forscher2 listed with grey 'inaktiv' badge; login fails with generic 'Falsches Passwort. Bitte versuchen Sie es erneut.' | [UIR-ADMIN-020.jpg](registry-run/UIR-ADMIN-020.jpg) |
| 14 | [UIR-ADMIN-022](#uir-admin-022) | pass | Cancel → page unchanged; OK → green banner 'Generiertes Passwort:' + 16-char monospace | [UIR-ADMIN-022.jpg](registry-run/UIR-ADMIN-022.jpg) |
| 15 | [UIR-ADMIN-024](#uir-admin-024) | pass | TOTP enrolled (in-page code); admin reset with exact confirm text, no banner; forscher2 then logs in without OTP, 'TOTP aktivieren' offered | [UIR-ADMIN-024.jpg](registry-run/UIR-ADMIN-024.jpg) |
| 16 | [UIR-ADMIN-025](#uir-admin-025) | fail | Panel, Key, timestamps, both buttons, blue chevron, aria-expanded true — but 'Aktive Sitzungen (2)': the logged-out 14:15 forscher2 session is still listed | [UIR-ADMIN-025.jpg](registry-run/UIR-ADMIN-025.jpg) |
| 17 | [UIR-ADMIN-026](#uir-admin-026) | review | Ended session row disappears, client refresh 401 and client on /login after ≤10 min; panel showed (1) not 'Keine aktiven Sitzungen.' until the stale UIR-ADMIN-025 session was also ended | [UIR-ADMIN-026.jpg](registry-run/UIR-ADMIN-026.jpg) |
| 18 | [UIR-ADMIN-027](#uir-admin-027) | review | Admin side as expected ('Aktive Sitzungen (2)' → 'Abmeldung läuft…' → 'Keine aktiven Sitzungen.'); both clients' refresh → 401; client redirect seen only via the coinciding inactivity logout | [UIR-ADMIN-027.jpg](registry-run/UIR-ADMIN-027.jpg) |
| 19 | [UIR-ADMIN-029](#uir-admin-029) | pass | Own icon: span text-gray-300, cursor not-allowed, title as expected, click no effect; forscher1 icon red button | [UIR-ADMIN-029.png](registry-run/UIR-ADMIN-029.png) |
| 20 | [UIR-ADMIN-032](#uir-admin-032) | pass | After Abbrechen only the button remains; reopened form empty, Forscher/in, no centre highlighted, no red; no user 'abc' | [UIR-ADMIN-032.jpg](registry-run/UIR-ADMIN-032.jpg) |
| 21 | [UIR-AGG-001](#uir-agg-001) | pass | tablist 'Kohortenanalyse' with Aggregiert (selected, blue) + Verläufe; 5 chart cards; URL /analysis | [UIR-AGG-001.jpg](registry-run/UIR-AGG-001.jpg) |
| 22 | [UIR-AGG-002](#uir-agg-002) | pass | Verläufe → ?tab=trajectories; Aggregiert → /analysis; ?tab=bogus → Aggregiert selected | [UIR-AGG-002.jpg](registry-run/UIR-AGG-002.jpg) |
| 23 | [UIR-AGG-003](#uir-agg-003) | pass | Weiblich: 135 on Kohortenbildung = 135 on Analyse; ?filters with __proto__/foo → 135, no error | [UIR-AGG-003.jpg](registry-run/UIR-AGG-003.jpg) |
| 24 | [UIR-AGG-004](#uir-agg-004) | pass | 'Gefilterte Kohorte · Geschlecht: female · Alter 60–80'; 'Meine Kohorte'; 'Alle Patienten' | [UIR-AGG-004.jpg](registry-run/UIR-AGG-004.jpg) |
| 25 | [UIR-AGG-005](#uir-agg-005) | pass | URL ?tab=trajectories&cohort=15433bef…; 'AMD-Test'; 149 = 149; name persists on Aggregiert | [UIR-AGG-005.jpg](registry-run/UIR-AGG-005.jpg) |
| 26 | [UIR-AGG-006](#uir-agg-006) | pass | Grey line '149 Fälle in der aktuellen Kohorte' = Kohortenbildung count 149 | [UIR-AGG-006.jpg](registry-run/UIR-AGG-006.jpg) |
| 27 | [UIR-AGG-007](#uir-agg-007) | pass | Dialog 233 entries with breakdowns, sorted by count (first 28×), no 'Höchster CRT'; EM-UKA-0002 '1× IOD > 21 mmHg'; Zurück → /analysis; compare: 2 named counts | [UIR-AGG-007.jpg](registry-run/UIR-AGG-007.jpg) |
| 28 | [UIR-AGG-008](#uir-agg-008) | pass | CRT 250 → 245 (from 233), entries 'CRT > 250 µm', 245 red curves; IOD 30 → 168, EM-UKA-0002 gone, no 'IOD >' | [UIR-AGG-008.jpg](registry-run/UIR-AGG-008.jpg) |
| 29 | [UIR-AGG-009](#uir-agg-009) | pass | Aachen chip → 35 Fälle, badge '1', only UKA bar (y 0–36); Zurücksetzen → 245, 'Alle Zentren', 6 bars | [UIR-AGG-009.jpg](registry-run/UIR-AGG-009.jpg) |
| 30 | [UIR-AGG-010](#uir-agg-010) | review | epidemiologe sees 3 chips (Aachen, Chemnitz, Greifswald) = its seeded UKA/UKC/UKG, Expected names 2; toggle → 35 → back to 125 + 'Alle Zentren'; forscher1: no chip row, only UKA (35) | [UIR-AGG-010.jpg](registry-run/UIR-AGG-010.jpg) |
| 31 | [UIR-AGG-011](#uir-agg-011) | pass | 6 bars UKA…UKT; tooltips 'Fälle: 35/45/45/45/45/30', sum 245 = header | [UIR-AGG-011.jpg](registry-run/UIR-AGG-011.jpg) |
| 32 | [UIR-AGG-012](#uir-agg-012) | review | 15 horizontal bars, no pie, labels complete and non-overlapping, hint ok, tooltip 'Altersbedingte Makuladegeneration (267718000) / Fälle: 181', legend 250 px scrollable — but at 1280×800 the bar plot area is only 28 px wide | [UIR-AGG-012.png](registry-run/UIR-AGG-012.png) |
| 33 | [UIR-AGG-013](#uir-agg-013) | pass | Ticks 2022-Q1…2026-Q3; tooltip 'Quartal: 2023-Q1 / Mittlerer Visus: 0,272'; one green line #10b981, legend 'Mittlerer Visus' | [UIR-AGG-013.jpg](registry-run/UIR-AGG-013.jpg) |
| 34 | [UIR-AGG-014](#uir-agg-014) | pass | Bins '<200','200–250','250–300','300–350','350–400','>400'; violet bars for the 5 non-zero bins (43–189 px); tooltip '300–350 / Messungen: 477' | [UIR-AGG-014.jpg](registry-run/UIR-AGG-014.jpg) |
| 35 | [UIR-AGG-015](#uir-agg-015) | pass | 245 points in #10b981 (= Alle Patienten median colour on Verläufe); x '51 J., 66 J., 81 J., 95 J.' ascending; dashed red line 'Median: 0.35'; tooltip 'Alter: 53 J. / Visus: 0,78' | [UIR-AGG-015.jpg](registry-run/UIR-AGG-015.jpg) |
| 36 | [UIR-AGG-016](#uir-agg-016) | pass | Button rightmost on both tabs; legend AMD-Test (#047857) + DR (#b45309) with squares; all 5 charts one series per cohort in the Verläufe colours | [UIR-AGG-016.jpg](registry-run/UIR-AGG-016.jpg) |
| 37 | [UIR-AGG-018](#uir-agg-018) | review | Dark: grid #374151, ticks #9ca3af, tooltips bg #1f2937 + light text (light: #e5e7eb/#6b7280); legend 'Mittlerer Visus' stays series-green rgb(16,185,129) in both modes; no pie any more | [UIR-AGG-018.jpg](registry-run/UIR-AGG-018.jpg) |
| 38 | [UIR-AGG-019](#uir-agg-019) | pass | Weitermachen top row 'AMD-Test / Analyse'; click → /analysis?tab=trajectories&cohort=15433bef…, 'AMD-Test', 149 Fälle | [UIR-AGG-019.jpg](registry-run/UIR-AGG-019.jpg) |
| 39 | [UIR-AGG-020](#uir-agg-020) | pass | EN: title 'Diagnosis Distribution', labels/legend English ('Diabetic Retinopathy', 'Diabetic macular edema'…), tooltip 'Age-related macular degeneration (267718000) / Cases: 181' | [UIR-AGG-020.png](registry-run/UIR-AGG-020.png) |
| 40 | [UIR-AUDIT-002](#uir-audit-002) | fail | Heading + 5 columns ok, order newest-first; but the top row is 'Datenzugriff' (14:30:04), the login 'Anmeldung als admin' is 3rd in the same second | [UIR-AUDIT-002.jpg](registry-run/UIR-AUDIT-002.jpg) |
| 41 | [UIR-AUDIT-005](#uir-audit-005) | pass | No filter 'Einträge: 115 von 362'; Authentifizierung 'Einträge: 31 von 73' (server total shrinks; 42 auth rows are hidden routine rows) | [UIR-AUDIT-005.jpg](registry-run/UIR-AUDIT-005.jpg) |
| 42 | [UIR-AUDIT-006](#uir-audit-006) | pass | Authentifizierung top row: 14:30:04 admin Anmeldung 'Anmeldung als admin' 200 (green) | [UIR-AUDIT-006.jpg](registry-run/UIR-AUDIT-006.jpg) |
| 43 | [UIR-AUDIT-011](#uir-audit-011) | pass | Benutzer forscher1 → only forscher1 rows, 'Einträge: 6 von 18' (from 120 von 367); forscher1 /audit → /, no Protokoll item | [UIR-AUDIT-011.jpg](registry-run/UIR-AUDIT-011.jpg) |
| 44 | [UIR-AUDIT-012](#uir-audit-012) | fail | Authentifizierung also lists 'Sonstige Aktion' rows; Administration lists 'Sonstige Aktion' rows (user edit/reset actions) besides Einstellungen/…geändert | [UIR-AUDIT-012.jpg](registry-run/UIR-AUDIT-012.jpg) |
| 45 | [UIR-AUDIT-013](#uir-audit-013) | not testable | Fresh volume has only today's entries (step 3 count cannot drop); Von today → all rows 11.12.26; Von today + Bis yesterday → 'Keine Audit-Einträge entsprechen Ihren Filtern.' | [UIR-AUDIT-013.jpg](registry-run/UIR-AUDIT-013.jpg) |
| 46 | [UIR-AUDIT-014](#uir-audit-014) | pass | Outcomes 4 rows → hash 94ba6f0056d04d98 → 2 rows; field stops at 128 chars; 'ab%' → red card 'Server returned 400' | [UIR-AUDIT-014.jpg](registry-run/UIR-AUDIT-014.jpg) |
| 47 | [UIR-AUDIT-015](#uir-audit-015) | pass | Nur Fehler: 8 rows, only amber 400/401 badges, 'Einträge: 8' (from 139 von 398); untick → 141 von 400 | [UIR-AUDIT-015.jpg](registry-run/UIR-AUDIT-015.jpg) |
| 48 | [UIR-AUDIT-016](#uir-audit-016) | pass | audit-log-2026-12-11.csv, header Zeitpunkt…Status, 31 data rows = 31 table rows, same Aktion order; future Von → CSV disabled | [UIR-AUDIT-016.jpg](registry-run/UIR-AUDIT-016.jpg) |
| 49 | [UIR-AUDIT-017](#uir-audit-017) | pass | audit-export-2026-12-11.json with entries/total/truncated:false; 393 rows incl. 347 GETs and non-auth rows despite Kategorie Authentifizierung; non-admin /audit → / | [UIR-AUDIT-017.jpg](registry-run/UIR-AUDIT-017.jpg) |
| 50 | [UIR-AUDIT-018](#uir-audit-018) | pass | Only 'CSV exportieren'/'JSON exportieren'; 0 row controls, no context menu; DELETE /api/audit/<id> → 404 {"error":"Not found"}, entry still in export after reload | [UIR-AUDIT-018.jpg](registry-run/UIR-AUDIT-018.jpg) |
| 51 | [UIR-AUDIT-019](#uir-audit-019) | pass | Von 2027-01-15 → no table, grey 'Keine Audit-Einträge entsprechen Ihren Filtern.', 'Einträge: 0', CSV disabled | [UIR-AUDIT-019.jpg](registry-run/UIR-AUDIT-019.jpg) |
| 52 | [UIR-AUTH-002](#uir-auth-002) | pass | Labels Benutzerkennung/Passwort, username focused (placeholder 'Benutzername'), password input, full-width blue 'Weiter', no OTP field | [UIR-AUTH-002.jpg](registry-run/UIR-AUTH-002.jpg) |
| 53 | [UIR-AUTH-003](#uir-auth-003) | pass | Eye → text visible, aria-label 'Passwort verbergen', aria-pressed true, eye-off icon; again → masked, 'Passwort anzeigen', false | [UIR-AUTH-003.png](registry-run/UIR-AUTH-003.png) |
| 54 | [UIR-AUTH-004](#uir-auth-004) | pass | English → Username/Password/Continue, toggle 'Deutsch'; again → Benutzerkennung/Passwort/Weiter, 'English' | [UIR-AUTH-004.jpg](registry-run/UIR-AUTH-004.jpg) |
| 55 | [UIR-AUTH-008](#uir-auth-008) | pass | nobody_xyz and forscher1+wrong: identical red 'Falsches Passwort. Bitte versuchen Sie es erneut.' + 'Noch 4 Versuch(e) übrig.'; inputs enabled; correct → / | [UIR-AUTH-008.jpg](registry-run/UIR-AUTH-008.jpg) |
| 56 | [UIR-AUTH-009](#uir-auth-009) | pass | forscher2 wrong ×1 → 'Noch 4 Versuch(e) übrig.'; ×2 → 'Noch 3 Versuch(e) übrig.' | [UIR-AUTH-009.jpg](registry-run/UIR-AUTH-009.jpg) |
| 57 | [UIR-AUTH-010](#uir-auth-010) | pass | 5th failure: 'Zu viele Fehlversuche. Bitte warten Sie.' + 'Konto gesperrt. Bitte warten Sie 00:31.' ticking per second, Weiter disabled/not-allowed; at 00:00 box gone, enabled; login later succeeded | [UIR-AUTH-010.jpg](registry-run/UIR-AUTH-010.jpg) |
| 58 | [UIR-AUTH-012](#uir-auth-012) | pass | 2FA off: forscher1 → / directly; on: OTP step text, label 'OTP-Code', centred input maxlength 16 'placeholder 123456 oder Recovery-Code', blue Anmelden, grey Zurück; demo code 123456 → / | [UIR-AUTH-012.jpg](registry-run/UIR-AUTH-012.jpg) |
| 59 | [UIR-AUTH-013](#uir-auth-013) | pass | Zurück → credentials step with 'forscher1' and the password still filled; typed / → /login, no token | [UIR-AUTH-013.jpg](registry-run/UIR-AUTH-013.jpg) |
| 60 | [UIR-AUTH-014](#uir-auth-014) | fail | Wrong OTP → 'Ungültiger OTP-Code. Bitte versuchen Sie es erneut.' above the credentials form (OTP field gone) — but 7 combined failures produced no lockout | [UIR-AUTH-014.jpg](registry-run/UIR-AUTH-014.jpg) |
| 61 | [UIR-AUTH-015](#uir-auth-015) | pass | Footer 'DI' / 'diz_manager' / 'data_manager' (text-transform capitalize → 'Data_manager'); title 'Konto' → /account 'Konto'; Abmelden → /login, no sidebar | [UIR-AUTH-015.png](registry-run/UIR-AUTH-015.png) |
| 62 | [UIR-AUTH-016](#uir-auth-016) | pass | Abmelden → /login; Back → /login; typed /cohort → /login | [UIR-AUTH-016.jpg](registry-run/UIR-AUTH-016.jpg) |
| 63 | [UIR-AUTH-017](#uir-auth-017) | pass | Before logout: emd-token, emd-cohort-filters, emd-recent:forscher1; after: none (only emd-locale); re-login: Weitermachen empty, filters reset | [UIR-AUTH-017.jpg](registry-run/UIR-AUTH-017.jpg) |
| 64 | [UIR-AUTH-020](#uir-auth-020) | pass | After 61 s idle: fixed amber bar 'Sie werden in Kürze wegen Inaktivität abgemeldet. Bewegen Sie die Maus, um angemeldet zu bleiben.' + 'Automatische Abmeldung in 01:00', ticking 00:59, 00:58 … | [UIR-AUTH-020.jpg](registry-run/UIR-AUTH-020.jpg) |
| 65 | [UIR-AUTH-023](#uir-auth-023) | pass | 7 chars → 'Neues Passwort muss mindestens 8 Zeichen lang sein.'; mismatch → 'Die Passwörter stimmen nicht überein.'; valid → fields cleared + green box; new password logs in, old fails | [UIR-AUTH-023.jpg](registry-run/UIR-AUTH-023.jpg) |
| 66 | [UIR-AUTH-024](#uir-auth-024) | pass | Green box with check icon 'Passwort geändert. Andere offene Sitzungen wurden ungültig.'; gone after 30.3 s | [UIR-AUTH-024.jpg](registry-run/UIR-AUTH-024.jpg) |
| 67 | [UIR-AUTH-025](#uir-auth-025) | pass | Not active + 'TOTP aktivieren'; QR 200×200, 'Manueller Schlüssel' otpauth://, 10 recovery codes in 2 columns, input maxlength 6; confirm → 'TOTP ist aktiv. · … 10' + red 'TOTP deaktivieren'; disable → not active | [UIR-AUTH-025.jpg](registry-run/UIR-AUTH-025.jpg) |
| 68 | [UIR-AUTH-026](#uir-auth-026) | pass | Empty fields and empty password: 'Bitte Benutzerkennung und Passwort eingeben.', no /api/auth/login request; empty OTP: 'Bitte OTP eingeben.', stays on OTP step | [UIR-AUTH-026.jpg](registry-run/UIR-AUTH-026.jpg) |
| 69 | [UIR-AUTH-027](#uir-auth-027) | fail | After the admin reset and access-token expiry, clicking 'Analyse' still rendered /analysis with data (no redirect); only typing /cohort (reload) → /login | [UIR-AUTH-027.jpg](registry-run/UIR-AUTH-027.jpg) |
| 70 | [UIR-CASE-001](#uir-case-001) | fail | Row click → /case/pat-uka-008, h1 'EM-UKA-0008' (ok); Zurück → /cohort but the summary view, not the Detailansicht | [UIR-CASE-001.jpg](registry-run/UIR-CASE-001.jpg) |
| 71 | [UIR-CASE-002](#uir-case-002) | pass | Datenqualität: clicked EM-UKA-0003 → panel 'EM-UKA-0003' + 'Vollständige Fallansicht' → /case/pat-uka-003, h1 'EM-UKA-0003' | [UIR-CASE-002.jpg](registry-run/UIR-CASE-002.jpg) |
| 72 | [UIR-CASE-003](#uir-case-003) | pass | 'Fall nicht gefunden.' + 'Zurück'; Zurück → previous page /cohort | [UIR-CASE-003.jpg](registry-run/UIR-CASE-003.jpg) |
| 73 | [UIR-CASE-004](#uir-case-004) | pass | Zurück above card; 'Pseudonym' / 'EM-UKA-0003', 'Alter: 65 Jahre', 'Männlich', 'Universitätsklinikum Aachen', 'Rechtes Auge (OD)', '111 Kontakte' | [UIR-CASE-004.jpg](registry-run/UIR-CASE-004.jpg) |
| 74 | [UIR-CASE-005](#uir-case-005) | pass | Only 'EM-UKA-0003' identifies; 'Alter: 65 Jahre'; no name, no 'Geburt'; the only full dates are 2023-11-12 (OCT date) | [UIR-CASE-005.jpg](registry-run/UIR-CASE-005.jpg) |
| 75 | [UIR-CASE-006](#uir-case-006) | review | Pill reads 'AMD (OD) seit 12.11.2023' (eye marker between label and date); title 'Altersbedingte Makuladegeneration (267718000)'; no raw code in the text | [UIR-CASE-006.jpg](registry-run/UIR-CASE-006.jpg) |
| 76 | [UIR-CASE-007](#uir-case-007) | pass | Teal pill with stethoscope 'Behandlungsindikation: Altersbedingte Makuladegeneration' (EM-UKA-0003, EM-UKC-0008); the absent case was not found | [UIR-CASE-007.jpg](registry-run/UIR-CASE-007.jpg) |
| 77 | [UIR-CASE-008](#uir-case-008) | pass | EM-UKA-0004: badge '1 Unerwünschte Ereignisse' = section 'Unerwünschte Ereignisse (1)' = 1 row | [UIR-CASE-008.jpg](registry-run/UIR-CASE-008.jpg) |
| 78 | [UIR-CASE-009](#uir-case-009) | pass | EM-UKA-0003: 'Kritische Überschreitungen: 2× CRT > 400 µm 6× IOD > 21 mmHg', 2 CRT points above the red line; EM-UKC-0008 (not in the critical list): no red badge | [UIR-CASE-009.jpg](registry-run/UIR-CASE-009.jpg) |
| 79 | [UIR-CASE-012](#uir-case-012) | pass | No 'Kohorten-Referenz anzeigen'; 'Kohorten vergleichen' rightmost with badges left; no reference off; with 'Alle Patienten' medians/bands, % bars, grey cloud appear | [UIR-CASE-012.jpg](registry-run/UIR-CASE-012.jpg) |
| 80 | [UIR-CASE-013](#uir-case-013) | pass | Panel 'Vergleichskohorte wählen': 'Alle Patienten (N=245 Patient:innen)' first, 'AMD-Test (N=149 Patient:innen)', none ticked; ticking AMD-Test adds medians/bands, unticking removes them | [UIR-CASE-013.jpg](registry-run/UIR-CASE-013.jpg) |
| 81 | [UIR-CASE-014](#uir-case-014) | pass | 'Vergleichskohorte: Alle Patienten (N=245)'; with AMD-Test 'Vergleichskohorte: AMD-Test (N=149)' (indigo); unticked → hidden | [UIR-CASE-014.jpg](registry-run/UIR-CASE-014.jpg) |
| 82 | [UIR-CASE-015](#uir-case-015) | pass | 'BEHANDLUNGSVERLAUF' (uppercase), 45 tiles in ascending date order, first 12.11.23 with Visus/CRT/OCT icons; titles 'Visus: 0.34', 'CRT: 347 µm', 'OCT: OCT Macula', 'Intravitreale Injektion' | [UIR-CASE-015.jpg](registry-run/UIR-CASE-015.jpg) |
| 83 | [UIR-CASE-016](#uir-case-016) | fail | Tile turns amber, amber dashed line (#f59e0b, 4 2) in both charts, second click clears — but the line carries no date label | [UIR-CASE-016.png](registry-run/UIR-CASE-016.png) |
| 84 | [UIR-CASE-017](#uir-case-017) | pass | Syringe in strip → list row 1 amber + ring, IVI marker solid amber; again → cleared; focused list row + Space → aria-pressed true, same highlight | [UIR-CASE-017.jpg](registry-run/UIR-CASE-017.jpg) |
| 85 | [UIR-CASE-018](#uir-case-018) | pass | After back + other row (EM-UKA-0002): no amber line/tile; AMD-Test still ticked ('Vergleichskohorte: AMD-Test (N=149)'), reference shown | [UIR-CASE-018.jpg](registry-run/UIR-CASE-018.jpg) |
| 86 | [UIR-CASE-019](#uir-case-019) | pass | Camera icon on 12.11.23 → page scrolled to 'OCT-Aufnahmen (3)'; caption '12.11.2023 — CRT: 347 µm', blue-bordered thumbnail 2023-11-12 | [UIR-CASE-019.jpg](registry-run/UIR-CASE-019.jpg) |
| 87 | [UIR-CASE-020](#uir-case-020) | pass | Left 'Visus (logMAR)' green #10b981, right 'Netzhautdicke (µm)' violet #8b5cf6, green and violet lines; tooltip '5.9.2025 / Visus (logMAR): 0,38 / CRT (µm): 411 µm' | [UIR-CASE-020.jpg](registry-run/UIR-CASE-020.jpg) |
| 88 | [UIR-CASE-021](#uir-case-021) | pass | Click on the 4th blue dashed IVI line → solid amber line (width 2) + row '4 21.3.2024 …' highlighted; click again → both cleared | [UIR-CASE-021.png](registry-run/UIR-CASE-021.png) |
| 89 | [UIR-CASE-022](#uir-case-022) | pass | Legend 'CRT (µm)'; right title 'Netzhautdicke (µm)' rotate(-90) like the left title (bottom-to-top) | [UIR-CASE-022.jpg](registry-run/UIR-CASE-022.jpg) |
| 90 | [UIR-CASE-023](#uir-case-023) | pass | Left axis 'Visus (logMAR)'; legend 'Visus (logMAR, bestkorrigiert)' | [UIR-CASE-023.jpg](registry-run/UIR-CASE-023.jpg) |
| 91 | [UIR-CASE-024](#uir-case-024) | pass | EM-UKC-0001 (17 Visus dates, 6 CRT dates): all markers filled (fill = series colour, white stroke), each line one continuous path; no 'Offene Kreise'/'interpoliert' | [UIR-CASE-024.jpg](registry-run/UIR-CASE-024.jpg) |
| 92 | [UIR-CASE-025](#uir-case-025) | pass | Overlay off: legends only patient series ('CRT (µm)', 'Visus (logMAR, bestkorrigiert)', 'CRT %', 'Visus %'), no 'Kohorten-…'; overlay on: every 'Kohorten-…' entry has its band/median drawn | [UIR-CASE-025.jpg](registry-run/UIR-CASE-025.jpg) |
| 93 | [UIR-CASE-027](#uir-case-027) | pass | CRT threshold 350 → the red 'Kritisch' line sits at 350 on the CRT axis (y 598 px between 300@616 and 450@561); restored 400 | [UIR-CASE-027.jpg](registry-run/UIR-CASE-027.jpg) |
| 94 | [UIR-CASE-028](#uir-case-028) | pass | pat-uka-002 (overlay off): point/marker x positions proportional to time (visits 0/100/201/303 days ↔ x 346/627/911/1198 px; IVI 25.9/15.11/16.12/10.2 at the computed positions ±4 px); ticks MM/YY | [UIR-CASE-028.jpg](registry-run/UIR-CASE-028.jpg) |
| 95 | [UIR-CASE-029](#uir-case-029) | pass | Overlay: x ticks '0, 7, 14, 21, 27,6', title 'Monate seit Erstvisite'; IVI markers and amber line re-positioned (amber at month ≈3.3) | [UIR-CASE-029.jpg](registry-run/UIR-CASE-029.jpg) |
| 96 | [UIR-CASE-030](#uir-case-030) | pass | Overlay: light-green and light-violet dashed medians with translucent bands behind the patient lines; patient lines readable | [UIR-CASE-030.jpg](registry-run/UIR-CASE-030.jpg) |
| 97 | [UIR-CASE-031](#uir-case-031) | pass | Six legend entries: CRT (µm), Kohorten-IQR CRT/Visus (25.–75. Perz.) with boxes, Kohorten-Median CRT/Visus with line glyphs, Visus (logMAR, bestkorrigiert) | [UIR-CASE-031.jpg](registry-run/UIR-CASE-031.jpg) |
| 98 | [UIR-CASE-032](#uir-case-032) | pass | Band entries 'Kohorten-IQR … (25.–75. Perz.)'; no 'SD', 'Standardabweichung' or 'σ' on the page | [UIR-CASE-032.jpg](registry-run/UIR-CASE-032.jpg) |
| 99 | [UIR-CASE-033](#uir-case-033) | pass | ℹ next to the comparison: relative time since each patient's own first visit, not calendar date; median + IQR per relative month; current patient excluded; axis 'Monate seit Erstvisite' | [UIR-CASE-033.jpg](registry-run/UIR-CASE-033.jpg) |
| 100 | [UIR-CASE-034](#uir-case-034) | pass | Tooltips '9,4 Monate seit Erstvisite' with patient values + 'Kohorten-Median Visus/CRT', '… Kohorten-Median Änderung', '11 Monate … Kohorten-Median IOD'; no value pairs | [UIR-CASE-034.jpg](registry-run/UIR-CASE-034.jpg) |
| 101 | [UIR-CASE-035](#uir-case-035) | pass | Off: short explanations for Visus/CRT, baseline, IOD; on: texts add IQR band (25.–75. Perzentil) and 'Monate seit Erstvisite' (IOD: 'relative Zeit seit … erster Visite'); icons tabbable with 2-px teal ring | [UIR-CASE-035.png](registry-run/UIR-CASE-035.png) |
| 102 | [UIR-CASE-036](#uir-case-036) | pass | Heading 'Intravitreale Injektionen (22)', 22 rows numbered 1..22 with date, 'OD' tag and violet 'Aflibercept' badge; card scrolls at 380 px; no case without injections exists | [UIR-CASE-036.jpg](registry-run/UIR-CASE-036.jpg) |
| 103 | [UIR-CASE-037](#uir-case-037) | pass | Card title as expected; y '%', grey dashed zero line (#94a3b8, 3 3); green 'Visus %' and violet 'CRT %' start at 0 % (11/23); ℹ explains relative change per own baseline | [UIR-CASE-037.jpg](registry-run/UIR-CASE-037.jpg) |
| 104 | [UIR-CASE-038](#uir-case-038) | not testable | No case in this image has a first Visus-only tile with the first CRT on a later date (bundle data: every patient's first Visus and first CRT share the same date) | — |
| 105 | [UIR-CASE-039](#uir-case-039) | pass | Baseline chart in overlay: x 'Monate seit Erstvisite', green/violet bands + dashed medians, legend 'Kohorten-IQR Visus-/CRT-Änderung (25.–75. Perz.)', 'Kohorten-Median Visus-/CRT-Änderung'; amber line at the same month | [UIR-CASE-039.jpg](registry-run/UIR-CASE-039.jpg) |
| 106 | [UIR-CASE-040](#uir-case-040) | pass | Visus bins 0–0,2…0,8–1,0, CRT bins <200…>400 with >400 red; y 'Häufigkeit'; visible bars; tooltips '0,4–0,6 / Messungen: 14 (53,8%)', '>400 / Messungen: 3 (11,5%)' | [UIR-CASE-040.jpg](registry-run/UIR-CASE-040.jpg) |
| 107 | [UIR-CASE-041](#uir-case-041) | pass | Overlay: two bars per bin (colour + grey), 0–70 %/0–50 % axes, legend 'Patient (% der eigenen Messungen)' / 'Kohorten-Median (% pro Bin)', ℹ; tooltip '0,2–0,4 / Patient …: 62,5% (5 Messungen) / Kohorten-Median …: 47,2% (6 Messungen)'; untick → count bars | [UIR-CASE-041.jpg](registry-run/UIR-CASE-041.jpg) |
| 108 | [UIR-CASE-042](#uir-case-042) | pass | x 'Visus (dezimal)', y 'CRT (µm)'; amber points; tooltip '2024-05-26 / Visus: 0,49 / CRT: 372 µm' | [UIR-CASE-042.jpg](registry-run/UIR-CASE-042.jpg) |
| 109 | [UIR-CASE-043](#uir-case-043) | pass | Overlay: translucent grey cloud behind amber points, legend 'Kohorte' / 'Messungen'; unticking removes both | [UIR-CASE-043.jpg](registry-run/UIR-CASE-043.jpg) |
| 110 | [UIR-CASE-044](#uir-case-044) | pass | IOD card: 'Messmethode: —', '(OD)' in title, indigo line with filled points on 0–30; IOD 18 → red line at 18 with label '18'; every case has IOD (no 'Keine Daten verfügbar' case) | [UIR-CASE-044.jpg](registry-run/UIR-CASE-044.jpg) |
| 111 | [UIR-CASE-045](#uir-case-045) | pass | EM-UKT-0027 overlay: IOD x ticks '0, 10, 20', title 'Monate seit Erstvisite'; dashed light-indigo median (#a5b4fc) + indigo band (#6366f1, 0.15); legend 'Kohorten-Median IOD', 'Kohorten-IQR IOD (25.–75. Perz.)'; no bars | [UIR-CASE-045.jpg](registry-run/UIR-CASE-045.jpg) |
| 112 | [UIR-CASE-046](#uir-case-046) | pass | 'Refraktion (OD)': 2 grey blocks 12.11.2023 and 28.2.2026, Sphäre/Zylinder/Achse ('-0.03 dpt', '-0.12 dpt', '118°'; '+1.83 dpt', '-0.20 dpt', '142°') | [UIR-CASE-046.jpg](registry-run/UIR-CASE-046.jpg) |
| 113 | [UIR-CASE-047](#uir-case-047) | fail | Amber box 'Diabetes mellitus Typ 1 / Diabetes seit 18.10.2019', values >7.0 red, ≤7.0 green — but one row reads '6%' instead of 'x.x%'; pat-uka-003 'Keine Daten verfügbar' | [UIR-CASE-047.jpg](registry-run/UIR-CASE-047.jpg) |
| 114 | [UIR-CASE-048](#uir-case-048) | pass | pat-uka-003: 'NICHT-OPHTHALMOLOGISCH' / 'Koronare Herzkrankheit seit 9.10.2021'; pat-ukc-0001: 'Keine Anamnese dokumentiert' | [UIR-CASE-048.jpg](registry-run/UIR-CASE-048.jpg) |
| 115 | [UIR-CASE-049](#uir-case-049) | pass | pat-uka-003: 'VORDERER AUGENABSCHNITT' (2 rows) and 'HINTERER AUGENABSCHNITT' (2 rows) with date '(OD)'; pat-ukc-0001: 'Keine Befunde' | [UIR-CASE-049.jpg](registry-run/UIR-CASE-049.jpg) |
| 116 | [UIR-CASE-050](#uir-case-050) | pass | pat-uka-004: section 'Unerwünschte Ereignisse (1)', row 'Erhöhter IOD nach Injektion · OS · 10.1.2024' + green 'resolved'; pat-ukc-0001: no section | [UIR-CASE-050.jpg](registry-run/UIR-CASE-050.jpg) |
| 117 | [UIR-CASE-051](#uir-case-051) | pass | pat-uka-009: 'Aflibercept · Eylea (blue) · Beendet (grey) · seit 14.3.2024 — bis 9.11.2024', amber '⇄ Präparatwechsel', 'Faricimab · Vabysmo · Aktiv (green) · seit 9.11.2024'; pat-uka-003 'Medikation (1)' Aflibercept Aktiv | [UIR-CASE-051.jpg](registry-run/UIR-CASE-051.jpg) |
| 118 | [UIR-CASE-052](#uir-case-052) | pass | pat-uka-006: 3 thumbnails, caption 'OCT Macula / 10.11.2023 — CRT: 340 µm'; arrow and thumbnail change image and blue border; Vergleich: two images with selects, left select changes only the left image | [UIR-CASE-052.jpg](registry-run/UIR-CASE-052.jpg) |
| 119 | [UIR-CASE-053](#uir-case-053) | pass | 2× zoom-in → '150%' and enlarged; zoom-out stops at '50%', zoom-in stops at '300%'; Vollbild → dark overlay (black 90 %) with viewer at '100%'; X closes | [UIR-CASE-053.jpg](registry-run/UIR-CASE-053.jpg) |
| 120 | [UIR-CASE-054](#uir-case-054) | pass | Vergleich: two images with selects; right select → only right image/label changes (1/3, 3/3); Vergleich again → single view with thumbnails | [UIR-CASE-054.jpg](registry-run/UIR-CASE-054.jpg) |
| 121 | [UIR-CASE-055](#uir-case-055) | pass | OCT <img> src are blob: URLs; GET /api/fhir/images/amd-uka001-baseline.jpeg without session → 401 {"error":"Authentication required"} | [UIR-CASE-055.jpg](registry-run/UIR-CASE-055.jpg) |
| 122 | [UIR-CASE-056](#uir-case-056) | pass | 'Visus Ø 0.51' (grey #94a3b8, dashed, left) and 'CRT Ø 360' (lilac #c4b5fd, dashed, right) with overlay off; with AMD-Test 'CRT Ø 345', Visus Ø 0.51 | [UIR-CASE-056.jpg](registry-run/UIR-CASE-056.jpg) |
| 123 | [UIR-CASE-057](#uir-case-057) | pass | Line under the title: 'Best corrected visual acuity' + '(contact lens)' | [UIR-CASE-057.jpg](registry-run/UIR-CASE-057.jpg) |
| 124 | [UIR-COH-001](#uir-coh-001) | pass | forscher1: one centre checkbox 'Universitätsklinikum Aachen', 'Kohorte: 35 Fälle / von 35 Gesamtfällen' = UKA card 35 on Startseite; admin: six centre checkboxes | [UIR-COH-001.jpg](registry-run/UIR-COH-001.jpg) |
| 125 | [UIR-COH-002](#uir-coh-002) | pass | Below 'Schnellauswahl': Diagnose, Geschlecht, Zentren, Alter (Jahre), Visus (0.0 – 1.0), Netzhautdicke (µm) in this order | [UIR-COH-002.jpg](registry-run/UIR-COH-002.jpg) |
| 126 | [UIR-COH-003](#uir-coh-003) | pass | Detailansicht 245 → AMD 149 (every row has AMD) → AMD+DR 168 (every row AMD or Diabetische Retinopathie) | [UIR-COH-003.jpg](registry-run/UIR-COH-003.jpg) |
| 127 | [UIR-COH-004](#uir-coh-004) | pass | Weiblich → 135 Fälle (< 245), GESCHLECHT column only 'W' | [UIR-COH-004.jpg](registry-run/UIR-COH-004.jpg) |
| 128 | [UIR-COH-005](#uir-coh-005) | pass | Aachen → 35, + Chemnitz → 80; ZENTRUM only Aachen/Chemnitz; count changed on each tick | [UIR-COH-005.jpg](registry-run/UIR-COH-005.jpg) |
| 129 | [UIR-COH-006](#uir-coh-006) | pass | Age 60–70 → 80 Fälle (< 245), ages min 60 max 70 | [UIR-COH-006.jpg](registry-run/UIR-COH-006.jpg) |
| 130 | [UIR-COH-007](#uir-coh-007) | pass | Visus '0,5' → 39 Fälle, all Visus ≥ 0.50; then '0.3' as max → red 'Untergrenze darf die Obergrenze nicht überschreiten', count back to 245 | [UIR-COH-007.jpg](registry-run/UIR-COH-007.jpg) |
| 131 | [UIR-COH-008](#uir-coh-008) | pass | CRT Min 400 → 100 Fälle; every CRT ≥ 400, no '—' rows | [UIR-COH-008.jpg](registry-run/UIR-COH-008.jpg) |
| 132 | [UIR-COH-009](#uir-coh-009) | pass | No filter 245 = Startseite 'Pseudonymisierte Fälle' 245; AMD 149, Weiblich 135, Aachen 35; all three → 13 ≤ 35 | [UIR-COH-009.jpg](registry-run/UIR-COH-009.jpg) |
| 133 | [UIR-COH-010](#uir-coh-010) | pass | 'Kohorte: N Fälle' + 'von 245 Gesamtfällen' visible; count and rows change at once on a centre tick; no apply button in the panel | [UIR-COH-010.jpg](registry-run/UIR-COH-010.jpg) |
| 134 | [UIR-COH-011](#uir-coh-011) | pass | Age 80/20 → 'Untergrenze darf die Obergrenze nicht überschreiten', count 245; -5 → 'Ungültige Eingabe: nur Zahlen ≥ 0 erlaubt'; Visus 1,5 → 'Visus muss im Bereich 0–1 liegen'; save disabled while alerts show | [UIR-COH-011.jpg](registry-run/UIR-COH-011.jpg) |
| 135 | [UIR-COH-013](#uir-coh-013) | pass | Before: 87 Fälle, AMD ticked, Min 60, 'Erweiterte Filter 1' (teal); after Zurücksetzen: 0 ticked, inputs empty, no pressed preset, no badge, 245; after reload still empty | [UIR-COH-013.jpg](registry-run/UIR-COH-013.jpg) |
| 136 | [UIR-COH-014](#uir-coh-014) | pass | AMD + 60/70 + Visus 0,5 → 4 Fälle; after reload and after Kohorte analysieren → Back: same checkbox, '60', '70', '0,5', 4 Fälle | [UIR-COH-014.jpg](registry-run/UIR-COH-014.jpg) |
| 137 | [UIR-COH-015](#uir-coh-015) | pass | Therapie-Abbrecher: aria-pressed true, teal ring, 184 Fälle = 184 cases on /quality?therapy=breaker ('184 gefiltert / 245 Fälle'); 2nd click: false, 245 | [UIR-COH-015.jpg](registry-run/UIR-COH-015.jpg) |
| 138 | [UIR-COH-016](#uir-coh-016) | pass | 'Unplausible CRT-Werte' pressed (98 Fälle) → ticking AMD: aria-pressed false, no ring, only AMD applied (149 Fälle) | [UIR-COH-016.jpg](registry-run/UIR-COH-016.jpg) |
| 139 | [UIR-COH-017](#uir-coh-017) | pass | Flag 'Unplausibler Wert' on EM-UKA-0010 (open) → preset 'Markierte Qualitätsfälle' + Detailansicht: 1 row EM-UKA-0010 = 1 case with open flags | [UIR-COH-017.jpg](registry-run/UIR-COH-017.jpg) |
| 140 | [UIR-COH-018](#uir-coh-018) | pass | M 245 → 244 after excluding EM-UKA-0001 on /quality; EM-UKA-0001 no longer in the table | [UIR-COH-018.jpg](registry-run/UIR-COH-018.jpg) |
| 141 | [UIR-COH-019](#uir-coh-019) | pass | Modal (aria-modal true) 'Erweiterte Filterkriterien', focus on X 'Änderungen verwerfen'; Escape closes; 22 Tabs: all 22 focus events inside the dialog | [UIR-COH-019.jpg](registry-run/UIR-COH-019.jpg) |
| 142 | [UIR-COH-020](#uir-coh-020) | pass | Diagnose-Untertyp (6), Komorbiditäten ('Hat Komorbiditäten'), HbA1c (%) Min/Max + '%', Wirkstoff / Medikament (6 agents), Lateralität (OD/OS/OU radios) | [UIR-COH-020.jpg](registry-run/UIR-COH-020.jpg) |
| 143 | [UIR-COH-021](#uir-coh-021) | pass | Dry AMD + OD → dialog closed, 245 → 0 Fälle at once, 'Erweiterte Filter' teal (oklch(0.55 0.12 195)) with badge '2' | [UIR-COH-021.jpg](registry-run/UIR-COH-021.jpg) |
| 144 | [UIR-COH-023](#uir-coh-023) | pass | Cards Altersbereich/Visusbereich/Zentren + 'Detailansicht' → table + blue 'Zusammenfassung' → cards + 'Detailansicht' | [UIR-COH-023.jpg](registry-run/UIR-COH-023.jpg) |
| 145 | [UIR-COH-024](#uir-coh-024) | review | Headers PSEUDONYM, GESCHLECHT, ALTER, DIAGNOSE, VISUS, CRT (ΜM), ZENTRUM; rows = N (245/245); the uppercase transform turns 'µm' into 'ΜM' (reads 'CRT (MM)') | [UIR-COH-024.jpg](registry-run/UIR-COH-024.jpg) |
| 146 | [UIR-COH-025](#uir-coh-025) | pass | Diagnosis titles 'Altersbedingte Makuladegeneration (267718000)', 'Koronare Herzkrankheit (I25.1)' …; row click → /case/pat-uka-001, h1 'EM-UKA-0001' = row pseudonym | [UIR-COH-025.jpg](registry-run/UIR-COH-025.jpg) |
| 147 | [UIR-COH-026](#uir-coh-026) | pass | AMD (149) → cohort-export-2026-12-11.csv, 149 data rows, pseudonyms only; age Min 200 → 0 Fälle, CSV and JSON disabled (opacity 0.5) | [UIR-COH-026.jpg](registry-run/UIR-COH-026.jpg) |
| 148 | [UIR-COH-028](#uir-coh-028) | pass | AMD + 'AMD Test' saved: name field empty, 'Gespeicherte Suchen (3)', panel lists 'AMD Test 11.12.2026'; after reload still listed | [UIR-COH-028.jpg](registry-run/UIR-COH-028.jpg) |
| 149 | [UIR-COH-029](#uir-coh-029) | pass | 'amd test' → red 'Dieser Name ist bereits vergeben', disabled; 'A:B:C' → red 'Name darf nur einen Doppelpunkt enthalten', disabled; 'Unknown:sub' → amber 'Übergeordnete Kohorte nicht gefunden – Speichern trotzdem möglich', enabled | [UIR-COH-029.jpg](registry-run/UIR-COH-029.jpg) |
| 150 | [UIR-COH-030](#uir-coh-030) | review | Light: left-aligned, text oklch(0.21 …) on transparent/white; dark: white text on oklch(0.373 …) grey; caret at end; 'Als Unterkohorte aufteilen' → 'AMD Test:' with caret at 9 (after ':') | [UIR-COH-030.jpg](registry-run/UIR-COH-030.jpg) |
| 151 | [UIR-COH-032](#uir-coh-032) | pass | No quality-check list on Kohortenbildung; new cohort 'Checks Test' on /quality: all 6 checks ticked | [UIR-COH-032.jpg](registry-run/UIR-COH-032.jpg) |
| 152 | [UIR-COH-033](#uir-coh-033) | pass | Panel 'Gespeicherte Suchdefinitionen' with 3 rows (name + date) = '(3)'; second click closes it | [UIR-COH-033.jpg](registry-run/UIR-COH-033.jpg) |
| 153 | [UIR-COH-034](#uir-coh-034) | pass | 'Nach Datum' (newest first: AMD Test, DR, AMD-Test) → click → 'Nach Name' alphabetical (AMD Test, AMD-Test, DR) → click → 'Nach Datum' newest first | [UIR-COH-034.jpg](registry-run/UIR-COH-034.jpg) |
| 154 | [UIR-COH-036](#uir-coh-036) | pass | Red trash on 'AMD Test' → gone at once (12 → 11), still gone after reload ('Gespeicherte Suchen (11)'), absent from the Datenqualität 'Kohorte' dropdown | [UIR-COH-036.jpg](registry-run/UIR-COH-036.jpg) |
| 155 | [UIR-COH-037](#uir-coh-037) | pass | 'Outcomes anzeigen' → /analysis?tab=trajectories&cohort=<id>, Verläufe active, header 'Aktive Kohorte: AMD-Test' | [UIR-COH-037.jpg](registry-run/UIR-COH-037.jpg) |
| 156 | [UIR-COH-038](#uir-coh-038) | pass | Branch icon → 'AMD Test:' caret at end; 'Jung' + Weiblich → 'AMD Test:Jung' saved; compare drawer lists 'AMD Test:Jung (N=73)' indented (24 px) under 'AMD Test' | [UIR-COH-038.jpg](registry-run/UIR-COH-038.jpg) |
| 157 | [UIR-COH-039](#uir-coh-039) | pass | 'AMD Test:Jung' has no 'Kohorte aufteilen' icon; dialog 'Kohorte aufteilen' with parent select, 'Aufteilen nach' (6 options), 'Bereichsmodus' radios; Alter/Quantile/3 → preview '< 71' 48, '71–78' 46, '≥ 79' 55 | [UIR-COH-039.jpg](registry-run/UIR-COH-039.jpg) |
| 158 | [UIR-COH-041](#uir-coh-041) | pass | 'AMD Test:Männlich' / 'AMD Test:Weiblich' listed right after 'AMD Test' (Nach Name); load Weiblich → AMD + Weiblich, 73 Fälle (= preview 73); Löschen removes Männlich; <2 non-empty groups → button disabled | [UIR-COH-041.jpg](registry-run/UIR-COH-041.jpg) |
| 159 | [UIR-COH-042](#uir-coh-042) | pass | Gender split → /analysis?tab=trajectories&cohorts=<id1>,<id2>&compare=open, Verläufe active, drawer open with both subs ticked, P unticked; toggles all effective; Zentrum split (6) → only first 4 preselected | [UIR-COH-042.jpg](registry-run/UIR-COH-042.jpg) |
| 160 | [UIR-COH-043](#uir-coh-043) | pass | forscher1: Weiblich + Min 60 → 14 of 35; logout + login in the same tab → nothing ticked, inputs empty, 35 Fälle | [UIR-COH-043.jpg](registry-run/UIR-COH-043.jpg) |
| 161 | [UIR-DEPLOY-003](#uir-deploy-003) | pass | Fresh volume (this run): 7 users in Verwaltung, 6 centre cards on Startseite; /data holds users.json, centers.json, settings.yaml, jwt-secret.txt, audit.db, feedback/ | [UIR-DEPLOY-003.jpg](registry-run/UIR-DEPLOY-003.jpg) |
| 162 | [UIR-DEPLOY-005](#uir-deploy-005) | not testable | Needs a second machine against http://<host>:3000; locally only same-origin 127.0.0.1:3313 (login + /api calls, no CORS message) was seen | — |
| 163 | [UIR-DEPLOY-009](#uir-deploy-009) | review | theme-init.js is a blocking script in <head> before the module bundle (dark class set before first paint); the first painted frame itself cannot be observed with the browser tools | [UIR-DEPLOY-009.jpg](registry-run/UIR-DEPLOY-009.jpg) |
| 164 | [UIR-DEPLOY-013](#uir-deploy-013) | pass | Reload of /analysis?tab=trajectories → 200, Verläufe selected; reload of /case/pat-uka-003 → 200, 'EM-UKA-0003'; no 404 / 'No built frontend' | [UIR-DEPLOY-013.jpg](registry-run/UIR-DEPLOY-013.jpg) |
| 165 | [UIR-DEPLOY-014](#uir-deploy-014) | pass | Container build: individual curves + scatter drawn as SVG (OD 163 paths/1955 circles), 0 <canvas>, no Plotly script, no CSP/EvalError console message; CSP script-src 'self' without unsafe-eval | [UIR-DEPLOY-014.jpg](registry-run/UIR-DEPLOY-014.jpg) |
| 166 | [UIR-DEPLOY-018](#uir-deploy-018) | pass | CRT 410 saved → /data/settings.yaml 'criticalCrtUm: 410' at once; after 'docker restart emd-registry' Einstellungen still shows 410; restored 400 | [UIR-DEPLOY-018.jpg](registry-run/UIR-DEPLOY-018.jpg) |
| 167 | [UIR-DEPLOY-019](#uir-deploy-019) | pass | Report submitted → '1 gemeldete(s) Problem(e)', /data/feedback/issue-2026-12-11T14-32-16-078Z_….json; after restart still 1; export emd-issues-2026-12-11.json contains the report | [UIR-DEPLOY-019.jpg](registry-run/UIR-DEPLOY-019.jpg) |
| 168 | [UIR-DEPLOY-021](#uir-deploy-021) | pass | Dialog 'Version: v1.21.3'; image label org.opencontainers.image.version '1.21.3' | [UIR-DEPLOY-021.jpg](registry-run/UIR-DEPLOY-021.jpg) |
| 169 | [UIR-DOCQ-001](#uir-docq-001) | pass | No presets before; after 'Zeitraum' bar 'Zeitraum:' + 5 buttons, button blue (bg-blue-50/border-blue-300/text-blue-700); second click hides bar | [UIR-DOCQ-001.jpg](registry-run/UIR-DOCQ-001.jpg) |
| 170 | [UIR-DOCQ-002](#uir-docq-002) | review | Presets blue, Grundgesamtheit 1/2/53/245; custom 2024-12-11–2025-12-11: 99, Beobachtungen lower and shrink with earlier Bis; Bis max=today in picker, but keyboard entry 12/31/2027 accepted and applied | [UIR-DOCQ-002.jpg](registry-run/UIR-DOCQ-002.jpg) |
| 171 | [UIR-DOCQ-003](#uir-docq-003) | pass | Grundgesamtheit 245→53→2→1, card patients equal; table Patienten/Beobachtungen shrink or centres drop out; Vollständigkeit 97/87/100/100 %, Plausibilität 100 %; no NaN | [UIR-DOCQ-003.jpg](registry-run/UIR-DOCQ-003.jpg) |
| 172 | [UIR-DOCQ-004](#uir-docq-004) | pass | Badge 'Letzte 6 Monate' (rounded-full, bg-blue-100/text-blue-700) right of subtitle; Benutzerdefiniert → '2026-11-11 – 2026-12-11'; Gesamter Zeitraum → no badge | [UIR-DOCQ-004.png](registry-run/UIR-DOCQ-004.png) |
| 173 | [UIR-DOCQ-005](#uir-docq-005) | pass | Header select 'Alle Zentren' (no chip filter); UKT row 30/1957/11/91/100/62 % = UKT detail cards 11/91/100/62 %, chip '30 Patienten' | [UIR-DOCQ-005.jpg](registry-run/UIR-DOCQ-005.jpg) |
| 174 | [UIR-DOCQ-006](#uir-docq-006) | pass | Gesamter Zeitraum: 6 centres; 2025-09-01–2025-09-07: dropdown, table rows and chart X labels all 'UKT, UKA, UKC, UKM' (UKL, UKG absent) | [UIR-DOCQ-006.jpg](registry-run/UIR-DOCQ-006.jpg) |
| 175 | [UIR-DOCQ-007](#uir-docq-007) | pass | 'Grundgesamtheit: 245' above the cards; UKA detail has no Grundgesamtheit line; after '← Alle Zentren' line back (245), select 'Alle Zentren' | [UIR-DOCQ-007.png](registry-run/UIR-DOCQ-007.png) |
| 176 | [UIR-DOCQ-008](#uir-docq-008) | pass | Cards 'Vollzähligkeit', 'Vollständigkeit', 'Plausibilität', 'Gesamtbewertung'; each ℹ span has a native title starting with the metric name + definition (four different texts) | [UIR-DOCQ-008.png](registry-run/UIR-DOCQ-008.png) |
| 177 | [UIR-DOCQ-009](#uir-docq-009) | pass | Tooltip text exact; UKA 0.4×14 + 0.3×90 + 0.3×100 = 62.6 ≈ card '63%' | [UIR-DOCQ-009.png](registry-run/UIR-DOCQ-009.png) |
| 178 | [UIR-DOCQ-010](#uir-docq-010) | pass | Each card: % (24 px), '245 Patienten' (14 px), description (Vollzähligkeit / Vollständigkeit (Ø) / Plausibilität (Ø) / Gesamtbewertung (Ø)), one bar, 'Zielwert: 80%'; no 'Schwellenwert' | [UIR-DOCQ-010.png](registry-run/UIR-DOCQ-010.png) |
| 179 | [UIR-DOCQ-011](#uir-docq-011) | pass | Startseite '14 %' '245 / 1775 Patienten' = card 14 % (sites 11–25 %); Letztes Jahr card 4 % (sites 0–10 %); tooltip 'Nur der Zähler folgt dem Zeitfilter' | [UIR-DOCQ-011.jpg](registry-run/UIR-DOCQ-011.jpg) |
| 180 | [UIR-DOCQ-012](#uir-docq-012) | pass | Plausibilität 100 % → after CRT Maximum 300: card 80 %, site badges 100 % → 78–82 %; restored 800 | [UIR-DOCQ-012.jpg](registry-run/UIR-DOCQ-012.jpg) |
| 181 | [UIR-DOCQ-013](#uir-docq-013) | pass | Card 'Alle Zentren': 6 groups × 4 bars (24), X labels UKL…UKT = table order, Y 0 %–100 %, tooltip 'UKL Vollzähligkeit: 25% … Gesamtbewertung: 70%' | [UIR-DOCQ-013.jpg](registry-run/UIR-DOCQ-013.jpg) |
| 182 | [UIR-DOCQ-014](#uir-docq-014) | pass | Headers Zentrum…Gesamtbewertung (+ unlabelled Details column); 6 rows = 6 dropdown centres; metric cells rounded-full pills, red <60 / green >80 / amber 60–80, Gesamtbewertung bold | [UIR-DOCQ-014.png](registry-run/UIR-DOCQ-014.png) |
| 183 | [UIR-DOCQ-015](#uir-docq-015) | pass | Row click (last cell 'Details →') → '← Alle Zentren / UKL', 'Zentrumsdetails — UKL', select 'UKL'; back + select UKG → same panel for UKG | [UIR-DOCQ-015.png](registry-run/UIR-DOCQ-015.png) |
| 184 | [UIR-DOCQ-017](#uir-docq-017) | pass | From 'Zentrumsdetails — UKG' the blue '← Alle Zentren' link returns to Grundgesamtheit 245, four cards, chart 'Alle Zentren', 6-row table; select 'Alle Zentren' | [UIR-DOCQ-017.jpg](registry-run/UIR-DOCQ-017.jpg) |
| 185 | [UIR-DOCQ-018](#uir-docq-018) | pass | Collapsed 'Plausibilitätsbereiche' (chevron-right); expanded Visus '0 – 2', CRT '100 – 800 µm', IOP '5 – 40 mmHg' + LOINC; after CRT max 750 + reload 'CRT 100 – 750 µm'; centre detail table expanded, no chevron; restored 800 | [UIR-DOCQ-018.png](registry-run/UIR-DOCQ-018.png) |
| 186 | [UIR-DOCQ-019](#uir-docq-019) | pass | doc-quality-report-2026-12-11.csv; header line exact; 6 centre lines with integer % = table badges | [UIR-DOCQ-019.jpg](registry-run/UIR-DOCQ-019.jpg) |
| 187 | [UIR-FEEDBACK-001](#uir-feedback-001) | pass | Amber fixed tab 'Problem melden' with icon at right edge, mid-height on /, /cohort, /analysis, /case/pat-uka-001, /quality (forscher1) and /settings, /admin, /audit (admin); absent on /login | [UIR-FEEDBACK-001.jpg](registry-run/UIR-FEEDBACK-001.jpg) |
| 188 | [UIR-FEEDBACK-003](#uir-feedback-003) | pass | Dialog on /analysis 'Seite: Analyse', 'Version: v1.21.3' (deployed 1.21.3); on /analysis?tab=trajectories also 'Seite: Analyse' | [UIR-FEEDBACK-003.jpg](registry-run/UIR-FEEDBACK-003.jpg) |
| 189 | [UIR-FEEDBACK-004](#uir-feedback-004) | pass | Case 'Seite: Vollständige Fallansicht (pat-uka-001)' = URL id; /cohort 'Seite: Kohortenbildung'; /account 'Seite: /account' | [UIR-FEEDBACK-004.jpg](registry-run/UIR-FEEDBACK-004.jpg) |
| 190 | [UIR-FEEDBACK-005](#uir-feedback-005) | pass | Textarea focused on open, 'Absenden' disabled (opacity-50); after 'x' enabled; empty and ' ' → disabled again | [UIR-FEEDBACK-005.png](registry-run/UIR-FEEDBACK-005.png) |
| 191 | [UIR-FEEDBACK-008](#uir-feedback-008) | pass | Click → green check + 'Problem wurde gemeldet. Vielen Dank!' (~0.1 s); dialog and overlay gone 2.0 s later without interaction | [UIR-FEEDBACK-008.png](registry-run/UIR-FEEDBACK-008.png) |
| 192 | [UIR-FEEDBACK-010](#uir-feedback-010) | fail | emd-issues-2026-12-11.json {issues:[3]}; last entry page 'Vollständige Fallansicht (pat-uka-003)', user forscher1, ISO timestamp, 'Exporttest', appVersion 1.21.3 — but no 'screenshot' field (capture failed on the case page) | [UIR-FEEDBACK-010.jpg](registry-run/UIR-FEEDBACK-010.jpg) |
| 193 | [UIR-FEEDBACK-011](#uir-feedback-011) | pass | EN: tab 'Report Issue', dialog 'Report Issue', 'Page: Cohort Builder', 'Version: v1.21.3', 'Describe the issue:', 'Submit'; DE again: 'Problem melden', 'Seite: Kohortenbildung', 'Absenden' | [UIR-FEEDBACK-011.jpg](registry-run/UIR-FEEDBACK-011.jpg) |
| 194 | [UIR-LAND-002](#uir-land-002) | pass | With FHIR requests delayed: content area only 'Daten werden geladen...' (grey, centred), no tiles/centres/right rail, sidebar visible; full Startseite after the bundles arrive | [UIR-LAND-002.jpg](registry-run/UIR-LAND-002.jpg) |
| 195 | [UIR-LAND-003](#uir-land-003) | pass | forscher1: h1 'Willkommen, Anna Müller.', below 'Klinischer Demonstrator — Datenübersicht' | [UIR-LAND-003.png](registry-run/UIR-LAND-003.png) |
| 196 | [UIR-LAND-004](#uir-land-004) | pass | DE 'KLINISCHER DEMONSTRATOR · FREITAG, 11. DEZEMBER 2026'; EN 'CLINICAL DEMONSTRATOR · FRIDAY, DECEMBER 11, 2026' (today) | [UIR-LAND-004.png](registry-run/UIR-LAND-004.png) |
| 197 | [UIR-LAND-005](#uir-land-005) | pass | 4 tiles: Angeschlossene Zentren 6 ('6 online'), Pseudonymisierte Fälle 245 ('FHIR-Bundles'), Messwerte gesamt 8.171 ('LOINC-Beobachtungen'), OCT-Aufnahmen 129 ('modalitätenübergreifend'); EN 'Total Measurements' 8,171 | [UIR-LAND-005.png](registry-run/UIR-LAND-005.png) |
| 198 | [UIR-LAND-007](#uir-land-007) | pass | Card 'DATENVOLLZÄHLIGKEIT' '14 %' + '245 / 1775 Patienten'; progressbar aria-valuenow 14 (0–100); percentage and bar coral oklch(0.72 0.16 25) at <25 % | [UIR-LAND-007.png](registry-run/UIR-LAND-007.png) |
| 199 | [UIR-LAND-008](#uir-land-008) | pass | Hover ℹ → native title 'Vollzähligkeit: Anteil der Patient:innen mit Daten im System an allen registrierten Patient:innen (inkl. noch ohne Messwerte). …' | [UIR-LAND-008.png](registry-run/UIR-LAND-008.png) |
| 200 | [UIR-LAND-009](#uir-land-009) | pass | Header button 'Kohortenbildung' → URL /cohort, page 'Kohortenbildung' with 'Filterkriterien' panel | [UIR-LAND-009.jpg](registry-run/UIR-LAND-009.jpg) |
| 201 | [UIR-LAND-010](#uir-land-010) | pass | Export: disabled, opacity 0.5, cursor not-allowed, title 'Funktion noch nicht verfügbar'; click → URL stays /, no new console error | [UIR-LAND-010.png](registry-run/UIR-LAND-010.png) |
| 202 | [UIR-LAND-011](#uir-land-011) | pass | 6 rows: UKA Aachen 'Aachen, NRW', UKC 'Chemnitz, SN', UKG 'Greifswald, MV', UKL 'Leipzig, SN', UKM 'Münster, NRW', UKT 'Tübingen, Baden-Württemberg'; ids/names = /data/centers.json | [UIR-LAND-011.jpg](registry-run/UIR-LAND-011.jpg) |
| 203 | [UIR-LAND-012](#uir-land-012) | pass | forscher1 1 row (UKA), KPI 1; epidemiologe 3 (UKA, UKC, UKG), KPI 3; klinikleitung 6, KPI 6; admin 6, KPI 6 | [UIR-LAND-012.png](registry-run/UIR-LAND-012.png) |
| 204 | [UIR-LAND-014](#uir-land-014) | pass | DE UKA '08.04.26'; EN UKA '04/08/26' (all six rows converted); no DSF delivery column | [UIR-LAND-014.png](registry-run/UIR-LAND-014.png) |
| 205 | [UIR-LAND-016](#uir-land-016) | pass | Weitermachen: 'Analyse / Analyse', 'EM-UKA-0002 / Datenqualität' (2 entries); click on EM-UKA-0002 → /quality list, no case selected | [UIR-LAND-016.png](registry-run/UIR-LAND-016.png) |
| 206 | [UIR-LAND-017](#uir-land-017) | pass | forscher1 fresh login: 'Weitermachen' shows centred grey 'Noch keine kürzlichen Aktivitäten', no links/buttons | [UIR-LAND-017.jpg](registry-run/UIR-LAND-017.jpg) |
| 207 | [UIR-LAND-019](#uir-land-019) | pass | 'Therapie-Abbrecher' Prüfen → /quality?therapy=breaker, panel open, Therapiestatus 'Therapieabbrecher', '184 gefiltert / 245 Fälle'; 'Unplausible CRT-Werte' → /quality?crt=implausible, CRT-Wert 'Unplausibel (> 400 µm)', '98 gefiltert / 245 Fälle' | [UIR-LAND-019.jpg](registry-run/UIR-LAND-019.jpg) |
| 208 | [UIR-LAND-020](#uir-land-020) | pass | /cohort: Kohortenbildung aria-current=page, weight 600, Startseite 500; after sidebar 'Startseite': URL /, 'Willkommen, System Administrator.', Startseite teal 2-px bar (oklch 0.72 0.12 195) + 600, Kohortenbildung back to 500 | [UIR-LAND-020.png](registry-run/UIR-LAND-020.png) |
| 209 | [UIR-LAND-021](#uir-land-021) | pass | DE 'Angeschlossene Zentren und Standorte' / 'Übersicht der verfügbaren Datengrundlage je Zentrum' / green 'Alle aktiv'; EN 'Connected Centers and Locations' / 'Overview of available data basis per center' / 'All live' (headings rendered uppercase via CSS) | [UIR-LAND-021.png](registry-run/UIR-LAND-021.png) |
| 210 | [UIR-NAV-001](#uir-nav-001) | pass | Main (overflow-auto) scrolls 0→118 px, aside stays at top 0; logo IMG 'EyeMatics', 'EyeMatics', 'KLINISCHER DEMONSTRATOR' visible; aside 232 px wide | [UIR-NAV-001.jpg](registry-run/UIR-NAV-001.jpg) |
| 211 | [UIR-NAV-002](#uir-nav-002) | pass | FORSCHUNG = Startseite, Kohortenbildung, Analyse, Datenqualität for forscher1 and kliniker; admin (also diz_manager, klinikleitung) + 'Dokumentationsqualität' as fifth | [UIR-NAV-002.png](registry-run/UIR-NAV-002.png) |
| 212 | [UIR-NAV-004](#uir-nav-004) | pass | forscher1/kliniker: no 'Dokumentationsqualität'; diz_manager, klinikleitung, admin: fifth item, click → /doc-quality with Vollzähligkeit/Plausibilität cards | [UIR-NAV-004.jpg](registry-run/UIR-NAV-004.jpg) |
| 213 | [UIR-NAV-006](#uir-nav-006) | pass | admin: second group 'VERWALTUNG' = Protokoll, Verwaltung, Einstellungen; forscher1 and diz_manager: only 'FORSCHUNG', none of the three entries | [UIR-NAV-006.png](registry-run/UIR-NAV-006.png) |
| 214 | [UIR-NAV-009](#uir-nav-009) | pass | /case/unknown-id: grey 'Fall nicht gefunden.' + blue 'Zurück' button; click → back to / ('Willkommen, Anna Müller.') | [UIR-NAV-009.jpg](registry-run/UIR-NAV-009.jpg) |
| 215 | [UIR-NAV-010](#uir-nav-010) | pass | Globe button 'English'; click → Home / Cohort Builder / Analysis / Data Quality, 'CLINICAL DEMONSTRATOR', button 'Deutsch', no reload; second click → German, 'English' | [UIR-NAV-010.png](registry-run/UIR-NAV-010.png) |
| 216 | [UIR-NAV-014](#uir-nav-014) | fail | Row: teal circle 'FO', 'forscher1', 'Researcher' (capitalize), title 'Konto'; click → /account 'Konto' — but the line beneath reads 'Anna Müller · Researcher', not 'forscher1 · researcher' | [UIR-NAV-014.jpg](registry-run/UIR-NAV-014.jpg) |
| 217 | [UIR-NAV-015](#uir-nav-015) | review | Field on all 4 pages; 35-item scrollable list overlays nav, Enter opens highlighted case, field empty; forscher1 'EM-UKC-0' → 'Kein Fall gefunden'; dark legible; audit has case_search events without text, but the Protokoll UI shows them only as 'Sonstige Aktion' with empty Detail | [UIR-NAV-015.png](registry-run/UIR-NAV-015.png) |
| 218 | [UIR-QUAL-001](#uir-qual-001) | pass | Alle Fälle: Grundgesamtheit 245, '245 Fälle', tiles x/245; Kohorte 'DR': 19 / '19 Fälle' / tiles 19/19, 0/19, 0/19, list 19 pseudonyms; back to 'Alle Fälle' → 245 restored | [UIR-QUAL-001.jpg](registry-run/UIR-QUAL-001.jpg) |
| 219 | [UIR-QUAL-002](#uir-qual-002) | pass | Alle Fälle: only hint 'Wählen Sie oben eine Kohorte …', no boxes; 'AMD-Test': six boxes; CRT > 400 unticked → EM-UKA-0001 0 amber CRT rows (3 before); after reload + reselect still unticked, 0 rows; re-tick → 3 rows | [UIR-QUAL-002.jpg](registry-run/UIR-QUAL-002.jpg) |
| 220 | [UIR-QUAL-003](#uir-qual-003) | review | Visus 0.5 saved → EM-UKA-0001 (AMD-Test) 12 of 12 Visus rows 0.1–0.5 'auffällig'; restored 0.1 → 1 (Sprung). Breaker 60 not saveable: 'Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.' (interrupter 120), so the Therapieabbrecher part could not be run | [UIR-QUAL-003.jpg](registry-run/UIR-QUAL-003.jpg) |
| 221 | [UIR-QUAL-004](#uir-qual-004) | pass | Grundgesamtheit 245 (tiles x/245) → Letzte 3 Monate 1 (x/1) → custom 2025-03-01–31: 56 (x/56) → Gesamter Zeitraum 245 again | [UIR-QUAL-004.jpg](registry-run/UIR-QUAL-004.jpg) |
| 222 | [UIR-QUAL-012](#uir-qual-012) | pass | Direct loads open the panel: ?crt=implausible → CRT-Wert 'Unplausibel (> 400 µm)'; ?status=flagged → Prüfstatus 'In Bearbeitung'; ?therapy=breaker → Therapiestatus 'Therapieabbrecher' | [UIR-QUAL-012.jpg](registry-run/UIR-QUAL-012.jpg) |
| 223 | [UIR-QUAL-013](#uir-qual-013) | pass | EM-UKA-0003 excluded; unticked: gone from list, '244 gefiltert / 245 Fälle'; ticked: back with opacity-50 and red ban icon, '245 Fälle'; detail header badge 'Ausgeschlossen' (red) | [UIR-QUAL-013.jpg](registry-run/UIR-QUAL-013.jpg) |
| 224 | [UIR-QUAL-015](#uir-qual-015) | pass | Placeholder 'Fall auswählen, um Datenqualität zu prüfen'; click EM-UKA-0004 → header card 'EM-UKA-0004' + active tab 'Zu prüfende Messwerte', table columns Parameter, Datum, Wert, Status, Annotation, Aktion | [UIR-QUAL-015.jpg](registry-run/UIR-QUAL-015.jpg) |
| 225 | [UIR-QUAL-016](#uir-qual-016) | pass | After selecting EM-UKA-0004: Weitermachen entry 'EM-UKA-0004 / Datenqualität' (newest); click → /quality without query | [UIR-QUAL-016.png](registry-run/UIR-QUAL-016.png) |
| 226 | [UIR-QUAL-017](#uir-qual-017) | pass | Card EM-UKA-0004: 'Fortschritt: 0 / 30 beurteilt', '51 Alter', Diagnose, Zentrum, Therapieabbruch/-unterbrechung, 'Messwerte gesamt: 30', hint, 'Von Analysen ausschließen'; hover tooltip text exact; button → /case/pat-uka-004 'EM-UKA-0004' | [UIR-QUAL-017.png](registry-run/UIR-QUAL-017.png) |
| 227 | [UIR-QUAL-018](#uir-qual-018) | pass | Breaker list first case EM-UKA-0002: slate pill 'Therapieabbrecher (1036d)' (1036 > 365); unbadged EM-UKC-0029: green 'Aktiv' | [UIR-QUAL-018.jpg](registry-run/UIR-QUAL-018.jpg) |
| 228 | [UIR-QUAL-019](#uir-qual-019) | pass | Exclude EM-UKA-0005: red 'Ausgeschlossen' badge, button 'In Analysen einschließen', tile 1→2, Kohortenbildung 'von 244' → 243; include → tile 1, total 244 | [UIR-QUAL-019.jpg](registry-run/UIR-QUAL-019.jpg) |
| 229 | [UIR-QUAL-020](#uir-qual-020) | pass | EM-UKA-0004 tab 'OCT-Aufnahmen 1' → viewer 'OCT-Aufnahmen (1)' with 1 image 'OCT Macula' (2.8.2023); back to 'Zu prüfende Messwerte' → table (30 rows) | [UIR-QUAL-020.jpg](registry-run/UIR-QUAL-020.jpg) |
| 230 | [UIR-QUAL-021](#uir-qual-021) | pass | EM-UKA-0001 chips 'Alle 70', 'Nur auffällige 5', 'Offen 70': auffällige → 5 amber rows; Offen → 70 (superset); Alle → 70; active chip dark (light theme oklch 0.21 vs white) | [UIR-QUAL-021.jpg](registry-run/UIR-QUAL-021.jpg) |
| 231 | [UIR-QUAL-022](#uir-qual-022) | pass | Header Parameter, Datum, Wert, Status, Annotation, Aktion; after Bestätigen (row 1) and flag 'Sonstiger Fehler' (row 2) column widths 200/120/100/140/281/140 px unchanged, Aktion cells at x 1651, other Bestätigen buttons at x 1663 | [UIR-QUAL-022.jpg](registry-run/UIR-QUAL-022.jpg) |
| 232 | [UIR-QUAL-023](#uir-qual-023) | not testable (data) | CRT part holds: EM-UKA-0001 rows 412/416/404 µm amber with 'auffällig' + 'auffällig: CRT > 400 µm'. IVOM part not checkable: every one of the 245 seeded cases has intravitreal-injection procedures | [UIR-QUAL-023.jpg](registry-run/UIR-QUAL-023.jpg) |
| 233 | [UIR-QUAL-024](#uir-qual-024) | pass | Legend Offen / bestätigt / auffällig with ℹ titles 'Noch nicht geprüft.', 'Wert wurde als korrekt bestätigt.', 'Vom System als auffällig erkannt (…) – noch nicht beurteilt.'; rows show Offen, bestätigt, auffällig ('fehlt' not present in the data) | [UIR-QUAL-024.png](registry-run/UIR-QUAL-024.png) |
| 234 | [UIR-QUAL-025](#uir-qual-025) | pass | EM-UKA-0007 'Fortschritt: 0 / 69' → 2 / 69 after two Bestätigen → still 2 / 69 after flagging a third row 'Duplikat' | [UIR-QUAL-025.jpg](registry-run/UIR-QUAL-025.jpg) |
| 235 | [UIR-QUAL-026](#uir-qual-026) | pass | Bestätigen: title 'Bestätigen' + explanation box text exact; click → green 'bestätigt', Aktion only 'Zurücksetzen'; survives reload; reset → 'Offen' with Bestätigen + Fehler melden | [UIR-QUAL-026.png](registry-run/UIR-QUAL-026.png) |
| 236 | [UIR-QUAL-027](#uir-qual-027) | pass | EM-UKA-0006 (flagged list): 3 cards (header, 'Zu prüfende Messwerte', 'Fallstatus & Prüfprotokoll' collapsed); open/auffällig rows: green 'Bestätigen' + red 'Fehler melden'; judged row only 'Zurücksetzen'; no 'Behoben', no select | [UIR-QUAL-027.jpg](registry-run/UIR-QUAL-027.jpg) |
| 237 | [UIR-QUAL-028](#uir-qual-028) | review | EM-UKA-0012: bulk confirm → 57 rows 'bestätigt' incl. the 'Duplikat' row (annotation kept), 10 'auffällig' unchanged, Fortschritt 0 → 57 / 69; but 2 clean 'Offen' rows (Anterior/Posterior segment examination 2026-03-02, Wert '—') stay 'Offen' | [UIR-QUAL-028.jpg](registry-run/UIR-QUAL-028.jpg) |
| 238 | [UIR-QUAL-030](#uir-qual-030) | not testable (tooling) | Flagged row shows red badge 'Sonstiger Fehler', unflagged row '—', no overlap at 1854 px; narrowing to ~1100 px not possible (resize_window has no effect, innerWidth stays 1854), so the wrap clause was not checked | [UIR-QUAL-030.png](registry-run/UIR-QUAL-030.png) |
| 239 | [UIR-QUAL-031](#uir-qual-031) | pass | EM-UKA-0011: flagged 'Duplikat' + confirmed row → 'bestätigt / Duplikat'; second confirmed row 'bestätigt / —'; log 'Visual acuity (2024-02-21) — als korrekt bestätigt · Duplikat' | [UIR-QUAL-031.jpg](registry-run/UIR-QUAL-031.jpg) |
| 240 | [UIR-QUAL-032](#uir-qual-032) | fail | Two independent entries, '2 Einträge' — but reversed: 'als korrekt bestätigt · Formatfehler' and 'als Fehler markiert · Duplikat' (expected Duplikat confirmed, Formatfehler still marked) | [UIR-QUAL-032.jpg](registry-run/UIR-QUAL-032.jpg) |
| 241 | [UIR-QUAL-033](#uir-qual-033) | pass | After PUT of a resolved 'corrected' flag for EM-UKA-0014 'Visual acuity (2023-08-21)': Status blue 'Behoben', Wert '0.39 decimal' struck through, Annotation italic 'im Quellsystem korrigiert — Wert im Quell-EHR berichtigt' | [UIR-QUAL-033.jpg](registry-run/UIR-QUAL-033.jpg) |
| 242 | [UIR-QUAL-034](#uir-qual-034) | pass | EM-UKA-0015 log '2 Einträge': 'Central retinal thickness (2023-12-09) — als korrekt bestätigt', 'Visual acuity (2023-12-09) — als Fehler markiert · Fehlend', each 'gemeldet von admin · 11.12.2026'; footer 'Nur-Lese-Protokoll. …'; no edit/delete control | [UIR-QUAL-034.jpg](registry-run/UIR-QUAL-034.jpg) |
| 243 | [UIR-QUAL-035](#uir-qual-035) | pass | EM-UKA-0016 'Als geprüft markieren': Geprüft 3→4, Ungeprüft 236→235, green check icon, button 'Prüfung aufheben'; survives reload, listed under Prüfstatus 'Geprüft'; 'Prüfung aufheben' → 3 / 236, grey circle, 'Als geprüft markieren' | [UIR-QUAL-035.jpg](registry-run/UIR-QUAL-035.jpg) |
| 244 | [UIR-SET-002](#uir-set-002) | pass | 'YAML exportieren' (header, top right) → settings.yaml with twoFactorEnabled, therapyInterrupterDays, thresholds, plausibility, dataSource, auth = displayed values; footer 'Einstellungen werden in settings.yaml geladen und gespeichert.' | [UIR-SET-002.jpg](registry-run/UIR-SET-002.jpg) |
| 245 | [UIR-SET-003](#uir-set-003) | pass | Unterbrecher 120 → 121, 'Speichern': green 'Einstellungen gespeichert' below the header from ~50 ms, gone at ~3050 ms without action; restored 120 | [UIR-SET-003.jpg](registry-run/UIR-SET-003.jpg) |
| 246 | [UIR-SET-004](#uir-set-004) | pass | Blocked PUT /api/settings → red 'Einstellungen konnten nicht gespeichert werden: Failed to fetch' below the header; unblocked save → green 'Einstellungen gespeichert', red banner gone; restored 120 | [UIR-SET-004.jpg](registry-run/UIR-SET-004.jpg) |
| 247 | [UIR-SET-007](#uir-set-007) | pass | Switch (role=switch) saves without 'Speichern': on → aria-checked true, amber text gone, green banner; off → aria-checked false, '⚠ Zwei-Faktor-Authentisierung ist deaktiviert. …' (amber), green banner | [UIR-SET-007.png](registry-run/UIR-SET-007.png) |
| 248 | [UIR-SET-008](#uir-set-008) | review | Switch click logged as 'admin · Einstellungen geändert · (empty) · 200' and kept by search 'twoFactorEnabled', hidden by 'zzzz'; but the newest row is the 'Audit-Log' access of opening Protokoll (16:19:04), the settings row is second (16:19:03) | [UIR-SET-008.jpg](registry-run/UIR-SET-008.jpg) |
| 249 | [UIR-SET-009](#uir-set-009) | pass | Status 'TOTP ist nicht eingerichtet…'; 'TOTP einrichten' → QR (192 px), scan hint, 10 recovery codes in a two-column amber box; '12345' → 'Ungültiger Code.'; valid code → QR gone, 'TOTP ist aktiv. Login erfordert …', green banner | [UIR-SET-009.jpg](registry-run/UIR-SET-009.jpg) |
| 250 | [UIR-SET-010](#uir-set-010) | fail | Empty → 'Bitte aktuellen Code eingeben.' ok; wrong code 000000 → no 'Ungültiger Code.': POST /api/auth/totp/disable 401, refresh 401, user thrown to /login; after re-login with OTP the current code disables TOTP ('TOTP ist nicht eingerichtet…', banner, 'TOTP einrichten') | [UIR-SET-010.jpg](registry-run/UIR-SET-010.jpg) |
| 251 | [UIR-SET-011](#uir-set-011) | pass | 'Sitzungstoken-Gültigkeiten' in the TOTP card: two number fields 'Refresh-Token-Gültigkeit (Stunden)' 8 and 'Maximale Sitzungsdauer (Stunden)' 12 with hints, one 'Speichern'; no login-attempt/inactivity/warning field | [UIR-SET-011.jpg](registry-run/UIR-SET-011.jpg) |
| 252 | [UIR-SET-012](#uir-set-012) | pass | Cap 4 (Refresh 8): field border red, role=alert 'Absolute Grenze muss ≥ Refresh-TTL sein.', 'Speichern' disabled (opacity 0.5); cap 12 → alert gone, Save enabled | [UIR-SET-012.jpg](registry-run/UIR-SET-012.jpg) |
| 253 | [UIR-SET-013](#uir-set-013) | pass | Fields showed 120 / 365; 90 / 300 + 'Speichern' → green 'Einstellungen gespeichert'; after reload 90 / 300 | [UIR-SET-013.jpg](registry-run/UIR-SET-013.jpg) |
| 254 | [UIR-SET-014](#uir-set-014) | pass | t 400 / t′ 365 → both inputs red, 'Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.', no banner, no PUT; cleared field (0) → same error; reload shows the previous 90 / 300 | [UIR-SET-014.jpg](registry-run/UIR-SET-014.jpg) |
| 255 | [UIR-SET-015](#uir-set-015) | pass | After 90 / CRT 410 / CRT Max 900 saved, 'Auf Standardwerte zurücksetzen' → green banner, fields 120/365, 400/0.1/21/0.3, 0–2/100–800/5–40; same after reload; server (host 0.0.0.0, dataDir /data, serveFrontend true) and stubs (1) intact | [UIR-SET-015.jpg](registry-run/UIR-SET-015.jpg) |
| 256 | [UIR-SET-016](#uir-set-016) | pass | Defaults 400 / 0.1 / 21 / 0.3; CRT 410 + 'Speichern' → green banner; after reload 410; settings.yaml 'criticalCrtUm: 410' | [UIR-SET-016.jpg](registry-run/UIR-SET-016.jpg) |
| 257 | [UIR-SET-017](#uir-set-017) | pass | Cleared CRT (0) + Speichern → all four inputs red, role=alert 'Ungültige Schwellenwerte. Bitte Eingaben prüfen.', no banner, no PUT; 400 + Speichern → error gone, 'Einstellungen gespeichert' (one PUT) | [UIR-SET-017.jpg](registry-run/UIR-SET-017.jpg) |
| 258 | [UIR-SET-018](#uir-set-018) | pass | Defaults 0 / 2, 100 / 800, 5 / 40; CRT Maximum 900 + 'Speichern' → green banner; after reload 900 | [UIR-SET-018.jpg](registry-run/UIR-SET-018.jpg) |
| 259 | [UIR-SET-019](#uir-set-019) | pass | Visus Minimum 2.5 (> Max 2) + Speichern → all six inputs red, role=alert 'Ungültige Plausibilitätsbereiche. Bitte Eingaben prüfen.', no banner; 0 + Speichern → error gone, 'Einstellungen gespeichert' | [UIR-SET-019.jpg](registry-run/UIR-SET-019.jpg) |
| 260 | [UIR-SET-020](#uir-set-020) | review | CRT Maximum 600 saved → Doku-Qualität table 'CRT 100 – 600 µm' (overview and UKA detail); Plausibilität card stays '100%' (and all site badges 100 %) although the bundles contain 8 CRT values in (600, 800] µm (max 632) — a drop would be below rounding | [UIR-SET-020.jpg](registry-run/UIR-SET-020.jpg) |
| 261 | [UIR-SET-021](#uir-set-021) | pass | Blaze radio → 'FHIR-Server URL' + 'Verbindung testen'; http://localhost:9/fhir committed on blur (banner); test → red 'Verbindung fehlgeschlagen — Cannot reach FHIR server at http://localhost:9/fhir/metadata: fetch failed'; 'Lokale Dateien' hides the URL field. Step 5 (real Blaze) not run: no Blaze server available | [UIR-SET-021.jpg](registry-run/UIR-SET-021.jpg) |
| 262 | [UIR-SET-022](#uir-set-022) | not testable (no Blaze server) | No reachable Blaze with a second dataset in this setup. Unreachable branch only: Blaze at http://localhost:8080/fhir → Startseite without reload shows all KPIs 0, empty centre list, badge 'Alle aktiv', no error state; back to 'Lokale Dateien' → 6 / 245 without reload | [UIR-SET-022.jpg](registry-run/UIR-SET-022.jpg) |
| 263 | [UIR-SET-023](#uir-set-023) | pass | Empty feedback/: '0 gemeldete(s) Problem(e)', button disabled (opacity 0.5, not-allowed, click → no download); after a report + reload '1 gemeldete(s) Problem(e)', button enabled | [UIR-SET-023.jpg](registry-run/UIR-SET-023.jpg) |
| 264 | [UIR-THEME-001](#uir-theme-001) | pass | Design trigger 'Hell' (sun + chevron) → popover above with menuitemradio Hell/Dunkel/System (Hell checked); 'Dunkel' → dark at once, menu closed, trigger 'Dunkel' + moon; reopen: only Dunkel aria-checked=true with check icon | [UIR-THEME-001.png](registry-run/UIR-THEME-001.png) |
| 265 | [UIR-THEME-007](#uir-theme-007) | pass | Dunkel: all Analyse charts (5 Aggregiert, 3 panels Verläufe incl. IQR band, Behandlungsintervall, Responder) on dark cards oklch(0.278 …), grid #374151, ticks #9ca3af; tooltips bg rgb(31,41,55) with light text; Rohdaten table dark header/rows | [UIR-THEME-007.jpg](registry-run/UIR-THEME-007.jpg) |
| 266 | [UIR-THEME-008](#uir-theme-008) | pass | Dunkel, /case/pat-uka-001: header, timeline, 6 charts on dark cards (grid #374151, ticks #9ca3af), tooltip bg rgb(31,41,55) light text; Anamnese/Befunde/Medikation/OCT cards oklch(0.278 …), UE card dark red tint; no white element | [UIR-THEME-008.jpg](registry-run/UIR-THEME-008.jpg) |
| 267 | [UIR-THEME-009](#uir-theme-009) | pass | Dunkel: Datenqualität list, measurement table (thead oklch 0.373, text light) and OCT section dark; Doku-Qualität filter bar, cards (dark/tinted), centre chart (grid #374151, ticks #9ca3af), Plausibilitätsbereiche table and 'Zentrumsdetails — UKL' chart dark; no light-background element found | [UIR-THEME-009.jpg](registry-run/UIR-THEME-009.jpg) |
| 268 | [UIR-THEME-010](#uir-theme-010) | review | Default after clearing emd-locale: German. EN sweep (10 pages, no reload): no German UI text except the Export button tooltip on Startseite 'Funktion noch nicht verfügbar'; doc-quality cards 'Completeness', 'Data Completeness', 'Plausibility', 'Overall Score'. DE sweep: no English label; cards Vollzähligkeit, Vollständigkeit, Plausibilität, Gesamtbewertung | [UIR-THEME-010.jpg](registry-run/UIR-THEME-010.jpg) |
| 269 | [UIR-THEME-011](#uir-theme-011) | review | URL stays /doc-quality; 'Letztes Jahr' ↔ 'Last Year' stays active, centre UKC stays selected and detail open ('Zentrumsdetails — UKC' ↔ 'Center Details — UKC'); bar label 'Zeitraum:' ↔ 'Time Range:'. The centre select has no visible label in either language (no 'Center' label to check) | [UIR-THEME-011.png](registry-run/UIR-THEME-011.png) |
| 270 | [UIR-THEME-013](#uir-theme-013) | pass | body font-family 'Inter Variable', …; KPI .font-data '6' → 'JetBrains Mono Variable', …; countdown (.font-mono, 'Automatische Abmeldung in 00:27') → 'JetBrains Mono Variable'; both faces loaded (document.fonts) | [UIR-THEME-013.jpg](registry-run/UIR-THEME-013.jpg) |
| 271 | [UIR-TRAJ-001](#uir-traj-001) | pass | Tabs Visus (active), CRT, Behandlungsintervall, Responder; 'CRT' → metric=crt, OD y-title 'CRT-Veränderung zum Ausgangswert (µm)'; ArrowRight → Behandlungsintervall active/focused (metric=interval, tabIndex 0); ArrowLeft → CRT active/focused (metric=crt, tabIndex 0) | [UIR-TRAJ-001.jpg](registry-run/UIR-TRAJ-001.jpg) |
| 272 | [UIR-TRAJ-002](#uir-traj-002) | pass | 'Diagramm-Anzeige' title 'Anzeigeebenen & Achsen einstellen (Median, Einzelverläufe, Streupunkte, IQR-Band, Zeitachse)'; click → right drawer 'Einstellungen', aria-expanded true, aria-controls outcomes-settings-drawer; 'Kohorten vergleichen' → drawer 'Kohorten vergleichen' | [UIR-TRAJ-002.jpg](registry-run/UIR-TRAJ-002.jpg) |
| 273 | [UIR-TRAJ-003](#uir-traj-003) | pass | 4 cards Patient:innen 245, Messungen gesamt 3.565, Messungen OD 1.836 ('86 ausgeschlossen'), Messungen OS 1.729 ('92 ausgeschlossen'); panels 'Rechtes Auge (OD)' '159 · 1836', 'Linkes Auge (OS)' '153 · 1729', 'OD + OS kombiniert' '245 · 3565' (grey) | [UIR-TRAJ-003.jpg](registry-run/UIR-TRAJ-003.jpg) |
| 274 | [UIR-TRAJ-004](#uir-traj-004) | pass | 'Verläufe werden berechnet…' (role=status, italic) at 78 ms, panels from 262 ms, status gone at 537 ms; drawer opened during computation (182 ms) and 'Streuband (IQR)' unticked at once (click handler 80 ms) | [UIR-TRAJ-004.jpg](registry-run/UIR-TRAJ-004.jpg) |
| 275 | [UIR-TRAJ-006](#uir-traj-006) | pass | After deleting emd.outcomesView.v1.* and reload: OD y-title 'Visus-Veränderung zum Ausgangswert (logMAR)'; drawer 'Tage seit Baseline' and 'Δ (Differenz zur Baseline)' selected, '120 Stützstellen' | [UIR-TRAJ-006.jpg](registry-run/UIR-TRAJ-006.jpg) |
| 276 | [UIR-TRAJ-007](#uir-traj-007) | pass | Δ % → all 3 y 'Visus-Veränderung zum Ausgangswert (%)'; + Anzahl Behandlungen → x 'Behandlung #'; CRT keeps settings ('CRT-Veränderung zum Ausgangswert (%)' / 'Behandlung #'); Absolut (µm) + Tage → 'Netzhautdicke (µm)' / 'Tag'; data-ylabel = visible title; info text on Ausgangswert/Δ/Δ % | [UIR-TRAJ-007.jpg](registry-run/UIR-TRAJ-007.jpg) |
| 277 | [UIR-TRAJ-009](#uir-traj-009) | pass | Single cohort: OD panel role=img, aria-label 'Rechtes Auge (OD) — 159 Patient:innen — Datenpunkt anklicken, um den Fall zu öffnen' (subtitle '159 · 1836'); compare with 'DR': 'Rechtes Auge (OD) — 159 Patient:innen' without hint | [UIR-TRAJ-009.jpg](registry-run/UIR-TRAJ-009.jpg) |
| 278 | [UIR-TRAJ-010](#uir-traj-010) | pass | Drawer sections X-Achse (2 radios), Y-Metrik (3), Anzeigeebenen (Median, Individuelle Kurven, Streupunkte, Streuband (IQR) + 'Fälle mit kritischen Werten hervorheben'), Interpolationsraster slider 20–300; Δ % → y '(%)'; drag left '20 Stützstellen', right '300 Stützstellen' | [UIR-TRAJ-010.jpg](registry-run/UIR-TRAJ-010.jpg) |
| 279 | [UIR-TRAJ-011](#uir-traj-011) | pass | On open the 'Tage seit Baseline' radio is document.activeElement (ring visible); Space keeps it selected; Escape slides the drawer out (x = viewport width) and the button shows aria-expanded false | [UIR-TRAJ-011.png](registry-run/UIR-TRAJ-011.png) |
| 280 | [UIR-TRAJ-012](#uir-traj-012) | pass | metric=interval → drawer body only italic 'Keine Einstellungen für dieses Intervall-Diagramm.' (0 inputs); footer link 'Auf Standard zurücksetzen' present | [UIR-TRAJ-012.png](registry-run/UIR-TRAJ-012.png) |
| 281 | [UIR-TRAJ-013](#uir-traj-013) | pass | Drawer: 'Responder-Schwelle: Δvisus ≥ 5 Buchstaben @ 12 Monate' + number input (min 0); 15 → label '≥ 15'; OD + OS tooltip Non-Responder 11 / Partial 118 / Responder 73 → 1 / 189 / 12 | [UIR-TRAJ-013.jpg](registry-run/UIR-TRAJ-013.jpg) |
| 282 | [UIR-TRAJ-014](#uir-traj-014) | review | Reset → 'Tage seit Baseline' + 'Absolut (logMAR)', '120 Stützstellen', Streupunkte unticked, y 'Visus (logMAR)'; stored JSON has layers {}, axisMode days, yMetric absolute, gridPoints 120 — but under key 'emd.outcomesView.v1.session', not 'emd.outcomesView.v1.__adhoc__' (absent) | [UIR-TRAJ-014.jpg](registry-run/UIR-TRAJ-014.jpg) |
| 283 | [UIR-TRAJ-015](#uir-traj-015) | pass | Saved search 'DR' (19) via violet 'Outcomes anzeigen' → Verläufe with all four layers ticked; each untick removes exactly its element on all 3 panels (median line / IQR area / individual curves / dots), re-tick restores it; panels never missing | [UIR-TRAJ-015.jpg](registry-run/UIR-TRAJ-015.jpg) |
| 284 | [UIR-TRAJ-017](#uir-traj-017) | not testable (data) | Steps 1–2 hold: cohort=does-not-exist → card 'Keine Patient:innen in dieser Kohorte' with link 'Zur Kohortenbildung' → /cohort. Step 3 not executable: every one of the 245 seeded patients has CRT (and Visus) observations, so no cohort without CRT can be saved | [UIR-TRAJ-017.jpg](registry-run/UIR-TRAJ-017.jpg) |
| 285 | [UIR-TRAJ-018](#uir-traj-018) | pass | 245 cases, cleared session storage: 'Individuelle Kurven' and 'Streupunkte' unticked with notes 'Einzelverläufe bei großen Kohorten standardmäßig ausgeblendet' and 'Streupunkte bei Kohorten > 30 Patient:innen standardmäßig aus (Performance)'; ticking both draws curves and dots on all panels, the Einzelverläufe note disappears, the scatter advisory stays | [UIR-TRAJ-018.jpg](registry-run/UIR-TRAJ-018.jpg) |
| 286 | [UIR-TRAJ-019](#uir-traj-019) | pass | Streupunkte ticked: dots stay through CRT → Visus (OD 1837 → 1029 on CRT → 1837); compare (Alle Patienten + DR + AMD-Test:Greifswald) draws dots per cohort colour (1836 / 140 / 185); back to single cohort dots still drawn (1837), checkbox still ticked | [UIR-TRAJ-019.jpg](registry-run/UIR-TRAJ-019.jpg) |
| 287 | [UIR-TRAJ-023](#uir-traj-023) | pass | Stacked dots: 'Tage seit Baseline: 30 · Patient: EM-UKC-0015 · … -0,08 · Klicken öffnet die Einzelfallansicht', next dot 'Patient: EM-UKC-0026'; pointer cursor; tooltip gone off the plot; compare mode: closing line 'Einzelfallansicht nur ohne Kohortenvergleich' | [UIR-TRAJ-023.png](registry-run/UIR-TRAJ-023.png) |
| 288 | [UIR-TRAJ-024](#uir-traj-024) | review | One tooltip at a time; heading 'Tage seit Baseline: <n>'; hovered median point enlarged (r 4, white stroke 2); compare-mode median rows show only the hovered cohort ('DR · Median: -0,09 logMAR' or 'Alle Patienten · Median: -0,11 logMAR'), not one row per cohort | [UIR-TRAJ-024.png](registry-run/UIR-TRAJ-024.png) |
| 289 | [UIR-TRAJ-028](#uir-traj-028) | pass | Hovered dot tooltip 'Patient: EM-UKT-0024'; single click → /case/pat-ukt-024, header 'Pseudonym EM-UKT-0024' | [UIR-TRAJ-028.png](registry-run/UIR-TRAJ-028.png) |
| 290 | [UIR-TRAJ-031](#uir-traj-031) | pass | ?cohort=AMD-Test: first row 'Alle Patienten (N=245 Patient:innen)' ticked; 'AMD-Test (N=149 Patient:innen) · Basis-Kohorte (fest)' ticked+disabled; after DR + Checks Test (4 total) all unticked rows disabled; chevron hides the 6 sub-cohort rows; 'Einzelne Kohorte anzeigen' closes the drawer, cohorts= removed | [UIR-TRAJ-031.jpg](registry-run/UIR-TRAJ-031.jpg) |
| 291 | [UIR-TRAJ-032](#uir-traj-032) | pass | cohorts=DR,Checks Test: untick Checks Test → no checkbox disabled, URL cohorts=<DR> only, single-cohort layout (1 median); re-tick → 2 medians; + AMD-Test → 3 medians, drawer still usable | [UIR-TRAJ-032.jpg](registry-run/UIR-TRAJ-032.jpg) |
| 292 | [UIR-TRAJ-033](#uir-traj-033) | fail | Opening 'Kohorten vergleichen' from ?cohort=<AMD Test:Weiblich> auto-ticks 'Alle Patienten'; after ticking 'AMD Test:Jung' URL cohorts=<id1>,__all_patients__,<id2>, subtitle '3 Kohorten verglichen · AMD Test:Weiblich, Alle Patienten, AMD Test:Jung', 3 medians/legend rows (expected 2) | [UIR-TRAJ-033.jpg](registry-run/UIR-TRAJ-033.jpg) |
| 293 | [UIR-TRAJ-034](#uir-traj-034) | pass | Compare mode drawer note 'Streupunkte und Einzelkurven werden im Vergleichsmodus je Kohorte in ihrer Farbe angezeigt.'; Streupunkte → dots in cohort colours (emerald/amber/cyan), Individuelle Kurven → curves in the same colours (not grey); unticking removes both | [UIR-TRAJ-034.jpg](registry-run/UIR-TRAJ-034.jpg) |
| 294 | [UIR-TRAJ-035](#uir-traj-035) | pass | Direct load /analysis?tab=trajectories&compare=open: drawer 'Kohorten vergleichen' already open (x 1470–1854 of 1854) with hint 'Bis zu 4 Kohorten auswählen', no click | [UIR-TRAJ-035.jpg](registry-run/UIR-TRAJ-035.jpg) |
| 295 | [UIR-TRAJ-036](#uir-traj-036) | review | Group aria-label 'Auge' (OD, OS, OD + OS); clicked button violet (oklch 0.491 0.27 292.6) with aria-pressed true, others false; bar heights change slightly (OD+OS 18/272/7, OD 20/276/7, OS 16/268/8 px) but 'Median 43d' stays the same for all three | [UIR-TRAJ-036.jpg](registry-run/UIR-TRAJ-036.jpg) |
| 296 | [UIR-TRAJ-037](#uir-traj-037) | pass | metric=interval with cohorts DR + Checks Test: lines 'DR · Median 42 Tage', 'Checks Test · Median 44 Tage' with swatches (rgb(4,120,87) / rgb(180,83,9)); side-by-side bars per bin in the two colours; legend below lists 'Checks Test', 'DR' | [UIR-TRAJ-037.jpg](registry-run/UIR-TRAJ-037.jpg) |
| 297 | [UIR-TRAJ-038](#uir-traj-038) | pass | Single: grouped bars x OD / OS / OD + OS, legend Non-Responder #dc2626 / Partial #ca8a04 / Responder #16a34a, then 'Medianverlauf nach Bucket' with 3 lines (green/yellow/red); cohorts DR + Checks Test: one bordered small multiple each, header swatch + name in cohort colour + '(N=19)' / '(N=73)' (grey) | [UIR-TRAJ-038.jpg](registry-run/UIR-TRAJ-038.jpg) |
| 298 | [UIR-TRAJ-039](#uir-traj-039) | pass | ℹ in the 'Responder' tab label and next to 'Responder-Klassifikation' both carry the native title 'Responder: Visus-Verbesserung ≥ 5 Buchstaben ETDRS oder CRT-Reduktion ≥ 10 % gegenüber Baseline' | [UIR-TRAJ-039.jpg](registry-run/UIR-TRAJ-039.jpg) |
| 299 | [UIR-TRAJ-040](#uir-traj-040) | pass | CRT: columns Pseudonym/Auge/Datum/'CRT (µm)'/'Δ CRT (µm)', '1977 Messzeilen · identisch zum CSV-Export', outcomes-crt-2026-12-11.csv same header, 1977 rows; intervals/responder/cohort files with the listed headers and matching row counts; CSV without links; pseudonym → /case/pat-uka-001 'EM-UKA-0001', 'Zurück' → Verläufe (metric=crt) | [UIR-TRAJ-040.jpg](registry-run/UIR-TRAJ-040.jpg) |
| 300 | [UIR-TRAJ-042](#uir-traj-042) | pass | No cohort: 'Alle Patienten' / '245 Patient:innen · 245 Fälle'; ?cohort=<AMD-Test>: 'AMD-Test' / '149 Patient:innen · 149 Fälle' (no 'Outcomes' prefix) | [UIR-TRAJ-042.jpg](registry-run/UIR-TRAJ-042.jpg) |
| 301 | [UIR-TRAJ-043](#uir-traj-043) | pass | Hint above the charts: 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.' → with curves 'Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.' → compare 'Einzelfallansicht nur ohne Kohortenvergleich' → EN 'Click a curve or a measurement point to open the case view.'; 8 px above the charts in Visus and CRT | [UIR-TRAJ-043.jpg](registry-run/UIR-TRAJ-043.jpg) |
| 302 | [UIR-TRAJ-044](#uir-traj-044) | pass | 'Hilfe' → dialog 'Hilfe zu Verläufen' with sections 'Einzelfallansicht öffnen', 'Kohorten vergleichen', 'Diagramm-Anzeige', 'Rohdaten anzeigen' matching the observed behaviour; 6×Tab keeps focus inside (only 'Schließen'); Escape closes, focus back on the help button; EN 'Help on trajectories' | [UIR-TRAJ-044.jpg](registry-run/UIR-TRAJ-044.jpg) |
| 303 | [UIR-TRAJ-045](#uir-traj-045) | fail | Ticks round (CRT Δ: x 0…1000, y -100/0/100; Visus: x 0…1000, y -1…1 step 0,5); curves/dots clipped to the plot; tooltips DE '-0,06', '0,35', '0,17' / EN '-0.06', '0.35', '0.17' — but the German 'Alter vs. Visus' chart shows the reference label 'Median: 0.35' with a decimal point | [UIR-TRAJ-045.png](registry-run/UIR-TRAJ-045.png) |
<!-- SUMMARY:END -->

## State changes during the run (throwaway volume)

- After UIR-ADMIN-013/018: test user rrtest1 (Rita Registry, Forscher/in, UKA) exists with a generated password (never displayed); forscher2 is Epidemiolog/in with UKC+UKG.
- After UIR-AGG-005: admin saved search 'AMD-Test' (id 15433bef-b48e-40f9-8fa3-7ded526f6e85, AMD, 149 cases).
- UIR-AGG-008: thresholds changed (CRT 250, IOD 30) and restored to 400 / 0.1 / 21 (container settings.yaml checked). 'Fälle mit kritischen Werten hervorheben' (Verläufe) left ticked.
- UIR-ADMIN-026: forscher2 password changed to a test value via Konto (kept outside this report); all forscher2 sessions ended. Claude in Chrome (user's Chrome, separate cookie jar) used as the second browser from here on.
- UIR-AUTH-023: forscher2's password is 'Neu-Passwort-9' (as in the procedure).
- UIR-AUTH-024: kliniker's password changed to a test value (kept outside this report).
- After UIR-AGG-016: admin saved search 'DR' (id 578c2cb4-9e26-4d00-bf67-65278f18b3dd, Diabetische Retinopathie, 19 cases).
- From UIR-AGG-018 on: Chrome theme 'Dunkel' (the Chrome profile had 'Dunkel' stored from an earlier round; set to 'Hell' at UIR-AGG-009, then to 'Dunkel' here).
- UIR-AUTH-012…026: 2FA switch 'OTP-Prüfung bei Anmeldung' ON and OFF again (aria-checked false; settings.yaml twoFactorEnabled false). forscher2 had 7 failed OTP verifications (no lockout, UIR-AUTH-014). klinikleitung TOTP enrolled and disabled again.
- UIR-AUTH-020: settings.yaml inactivity 120000/60000 set via docker exec sed and restored to 600000/180000 (grep confirmed).
- UIR-AUTH-027: forscher1's password was reset by admin (generated, kept only in the Chrome tab's sessionStorage for restoring).
- After UIR-AUTH-027: forscher1's password set back to the seed value via 'Konto' (success box shown).
- CASE block (Chrome, admin): case pages opened with highlights and comparison cohorts ticked/unticked; no persistent data change.
- UIR-CASE-027/044: CRT 350 + IOD 18 saved, then restored to 400 / 21 (container settings.yaml checked). Chrome comparison 'Alle Patienten' ticked (carries over between cases).
- UIR-COH-017: open quality flag 'Unplausibler Wert' on EM-UKA-0010 (Visual acuity 2024-02-02).
- UIR-COH-018: EM-UKA-0001 excluded and re-included (Datenqualität).
- COH block: saved searches added 'AMD Test' (AMD), 'AMD Test:Jung' (AMD + Weiblich), 'Checks Test' (AMD + Weiblich).
- COH-041/042: sub-cohorts 'AMD Test:Weiblich', 'AMD Test:Männlich' and six 'AMD-Test:Universitätsklinikum …' created.
- DEPLOY block: CRT 410 → restored 400; one feedback report 'Registry-Run Testmeldung (Z0 R4)' exists; 'docker restart emd-registry' at 15:32 (healthz 1.21.3, image unchanged).
- UIR-FEEDBACK-008: feedback report 'Testmeldung' by admin (Kohortenbildung) added.
- UIR-FEEDBACK-010: feedback report 'Exporttest' by forscher1 (pat-uka-003, without screenshot) added — 3 reports total.
- UIR-NAV-002: kliniker's password reset again via Verwaltung → 'Passwort zurücksetzen' (generated value used once for login, not recorded).
- UIR-QUAL-021: theme switched back to 'Hell'.
- UIR-SET-009/010: admin TOTP enrolled, then disabled again (after the forced logout the admin login used an OTP computed from the container's stored test secret); admin ends without TOTP.
- Recurring Chrome logouts during the run were inactivity logouts (scripted interactions are not counted as activity; inactivityTimeoutMs 600000), confirmed in UIR-THEME-013.

## Items

### UIR-ADMIN-001

**Result: pass**

Short: forscher1 → /admin lands on /, no table, no Verwaltung

Steps: logged in as forscher1 (seed password), typed `/admin` into the address bar (navigate), observed.
Observed (DOM): `location.pathname` = `/`; sidebar links `Startseite, Kohortenbildung, Analyse, Datenqualität`; no `<table>`; no "Verwaltung" text; hint card not rendered (expected: only reachable in the component test).

### UIR-ADMIN-002

**Result: pass**

Short: 7 header columns as expected; admin today 11.12.26, 14:11; never-logged-in users show —

Steps: logged in as admin, clicked "Verwaltung" in the sidebar, read the "Registrierte Nutzer" table.
Observed (DOM): header `Benutzerkennung, Name, Rolle, Zugewiesene Zentren, Angelegt, Letzte Anmeldung, Sitzungen` + unlabelled action column; counter '7 Nutzer'; 7 rows (admin, diz_manager, epidemiologe, forscher1, forscher2, kliniker, klinikleitung); admin Letzte Anmeldung '11.12.26, 14:11' (today); forscher1 '11.12.26, 14:10' (logged in during UIR-ADMIN-001); the other five '—'.

### UIR-ADMIN-004

**Result: pass**

Short: UKT → admin, kliniker, klinikleitung (3 von 7); researcher → forscher1, forscher2 (2 von 7)

Steps: admin on "Verwaltung", clicked "Nutzer suchen…", typed `UKT`; selected all (Ctrl+A) and typed `researcher`.
Observed (DOM): 'UKT' → rows admin, kliniker, klinikleitung, counter '3 von 7'; 'researcher' → rows forscher1, forscher2, counter '2 von 7'. Screenshot shows the 'researcher' state.

### UIR-ADMIN-005

**Result: pass**

Short: Forscher/in → forscher1, forscher2 (2 von 7); Alle Rollen → 7 rows, '7 Nutzer'

Steps: admin on "Verwaltung" (search cleared), role dropdown "Alle Rollen" → "Forscher/in" (select set via the tool's form input), then back to "Alle Rollen".
Observed (DOM): role options 'Alle Rollen, IT-Administrator, Forscher/in, Epidemiolog/in, Kliniker/in, DIZ Data Manager, Klinikleitung'; Forscher/in → rows forscher1, forscher2, counter '2 von 7'; reset → 7 rows, counter '7 Nutzer'.

### UIR-ADMIN-006

**Result: pass**

Short: Options Alle Zentren, UKA…UKT; UKM → admin, diz_manager, klinikleitung (3 von 7)

Steps: admin on "Verwaltung", read the centre dropdown options, selected "UKM" (form input), then reset to "Alle Zentren".
Observed (DOM): options 'Alle Zentren, UKA, UKC, UKG, UKL, UKM, UKT'; UKM → rows admin, diz_manager, klinikleitung, counter '3 von 7'; reset → 7 rows.

### UIR-ADMIN-008

**Result: pass**

Short: Form: Benutzerkennung*, Vorname*, Nachname*, Rolle* (Forscher/in), Zentren zuweisen* UKA…UKT, Speichern/Abbrechen

Steps: admin on "Verwaltung", clicked "Nutzer anlegen", inspected the form.
Observed (DOM): labels 'Benutzerkennung *', 'Vorname *', 'Nachname *', 'Rolle *', 'Zentren zuweisen *'; Rolle select default 'Forscher/in'; six toggle buttons 'UKA UKC UKG UKL UKM UKT'; buttons 'Speichern', 'Abbrechen'.

### UIR-ADMIN-009

**Result: pass**

Short: Create + edit role selects: Forscher/in, IT-Administrator, Epidemiolog/in, Kliniker/in, DIZ Data Manager, Klinikleitung; saved label with icon

Steps: admin, "Nutzer anlegen", read the "Rolle" options (during UIR-ADMIN-008); clicked the pencil ("Bearbeiten") on forscher2's row and read its role select; saved a role change (see UIR-ADMIN-018).
Observed (DOM): create select options in order 'Forscher/in, IT-Administrator, Epidemiolog/in, Kliniker/in, DIZ Data Manager, Klinikleitung'; forscher2 edit select identical order. After saving Epidemiolog/in, the Rolle cell shows 'Epidemiolog/in' with an svg icon (green shield in the screenshot of UIR-ADMIN-018). Screenshot: forscher2 row in edit mode.

### UIR-ADMIN-010

**Result: pass**

Short: 3× red 'Pflichtfeld' + centre error, red borders, still 7 rows, no banner

Steps: admin, "Nutzer anlegen", all fields empty, clicked "Speichern".
Observed (DOM): three 'Pflichtfeld' texts (colour oklch(0.637 0.237 25.3), red) under Benutzerkennung, Vorname, Nachname; 'Mindestens ein Standort muss zugewiesen werden' under the centre row; Vorname/Nachname border colour oklch(0.704 0.191 22.2) (red; Benutzerkennung red in the screenshot); no error for Rolle; table still 7 rows; no 'erfolgreich' banner.

### UIR-ADMIN-011

**Result: pass**

Short: Only centre error shown, form stays open, still 7 rows

Steps: in the open form filled Benutzerkennung `rrtest1`, Vorname `Rita`, Nachname `Registry`, no centre selected, clicked "Speichern".
Observed (DOM): only 'Mindestens ein Standort muss zugewiesen werden' (red) under the centre buttons; Pflichtfeld errors gone; form still open; table rows unchanged (7).

### UIR-ADMIN-013

**Result: pass**

Short: Green banner 'Benutzer erfolgreich erstellt', 16-char monospace password, 30s hint, Kopieren/Schließen

Steps: in the form of UIR-ADMIN-011 (rrtest1 / Rita / Registry / Forscher/in) clicked "UKA", then "Speichern" (= creation as in UIR-ADMIN-012); read the banner above the "Nutzer anlegen" card.
Observed banner text: 'Benutzer erfolgreich erstellt' / 'Generiertes Passwort: <16 chars>' + 'Kopieren' / 'Passwort jetzt speichern — es kann später nicht abgerufen werden. Wird in 30s automatisch ausgeblendet.' / 'Schließen'. `<code>` length 16, font '"JetBrains Mono Variable", ui-monospace, "SF Mono", Menlo, monospace'; banner background oklch(0.982 0.018 155.8) (light green); table now 8 rows. The password was masked (•) in the page before the screenshot; it is not stored anywhere in this report.

### UIR-ADMIN-014

**Result: not testable (tooling)**

Short: Browser pane denies clipboard-write (NotAllowedError); label stayed 'Kopieren', paste empty

Steps: right after UIR-ADMIN-013 clicked "Kopieren" in the green banner; read the link text at once and after 2 s; clicked "Nutzer suchen…" and pressed Ctrl+V.
Observed: link text 'Kopieren' immediately and after 2 s (no 'Kopiert!'); pasted value empty (length 0).
Tooling check: in the page `navigator.permissions.query({name:'clipboard-write'})` = 'denied' and `navigator.clipboard.writeText('x-probe')` → 'NotAllowedError: … Write permission denied.' (secure context true). The Browser pane blocks clipboard writes, so the copy cannot succeed here; not retried further. Tester: run on EMD-accept in a normal browser. (Side note for the tester: on a failed clipboard write the app shows no feedback at all — whether that is acceptable is outside this item's Expected.)

### UIR-ADMIN-018

**Result: pass**

Short: forscher2 saved as Epidemiolog/in with chips UKC UKG; Vorname/Nachname/Aktiv editable in row

Steps: admin, "Verwaltung", pencil on forscher2; Rolle → Epidemiolog/in (form input), clicked "UKG", clicked "Speichern".
Observed (DOM): edit row had text inputs 'Thomas', 'Weber', checkbox 'Aktiv' (checked), role select, six centre toggles (UKC active), 'Speichern' and a close button. After saving: no inputs in the row (edit mode left); cells 'forscher2 / Thomas Weber / Epidemiolog/in (icon) / UKC UKG / 1.2.2025 / —'.

### UIR-ADMIN-020

**Result: pass**

Short: forscher2 listed with grey 'inaktiv' badge; login fails with generic 'Falsches Passwort. Bitte versuchen Sie es erneut.'

Steps: admin, "Verwaltung", pencil on forscher2, unticked "Aktiv" (real click; checkbox read back `false`), "Speichern". Then logged in as forscher2 with its seed password on /login (the Browser pane closed when a second tab was opened, so the login attempt ran in the re-opened pane tab without an admin session — equivalent to a private window: no shared session state).
Observed (DOM): forscher2 username cell 'forscher2' + badge 'inaktiv' (background oklch(0.928 0.006 264.5) light grey, text oklch(0.551 0.027 264.4) grey); row still listed. Login: stays on `/login` with alert 'Falsches Passwort. Bitte versuchen Sie es erneut.' (same text as for a wrong password). Screenshots: table (`UIR-ADMIN-020.jpg`, small pane scale) and login alert ([UIR-ADMIN-020-login.jpg](registry-run/UIR-ADMIN-020-login.jpg)).

### UIR-ADMIN-022

**Result: pass**

Short: Cancel → page unchanged; OK → green banner 'Generiertes Passwort:' + 16-char monospace

Steps: admin, "Verwaltung" (forscher2 re-activated first, see state), clicked the key icon "Passwort zurücksetzen" on forscher2; the native confirm was answered "Abbrechen", then the icon clicked again and answered "OK". Tooling: the Browser pane cannot operate native `confirm()` dialogs, so `window.confirm` was replaced in the page by a stub that records the message and returns the chosen answer.
Observed: confirm text 'Passwort für "forscher2" wirklich zurücksetzen? Es wird ein neues Passwort generiert; bestehende Sitzungen werden ungültig.' (both times). Cancel → `main` text unchanged. OK → green banner 'Benutzer erfolgreich erstellt / Generiertes Passwort: <16 chars> Kopieren / Passwort jetzt speichern — es kann später nicht abgerufen werden. Wird in 30s automatisch ausgeblendet. / Schließen'; `<code>` length 16, font "JetBrains Mono Variable", ui-monospace…. Password masked before the screenshot, kept only in the tab's sessionStorage for the forscher2 logins of the next items and deleted afterwards.
Side observation (not part of Expected): after a password *reset* the banner heading still reads 'Benutzer erfolgreich erstellt' (same as round 3).

### UIR-ADMIN-024

**Result: pass**

Short: TOTP enrolled (in-page code); admin reset with exact confirm text, no banner; forscher2 then logs in without OTP, 'TOTP aktivieren' offered

Steps: as forscher2 (password from UIR-ADMIN-022) "Konto" → "TOTP aktivieren"; the 6-digit code was computed in the page from the otpauth secret of "Manueller Schlüssel" (no authenticator app; value set into the code field in-page) and confirmed → 'TOTP ist aktiv. · Verbleibende Wiederherstellungscodes: 10'. Logged out. As admin "Verwaltung" → round-key icon "TOTP zurücksetzen" on forscher2 (native confirm answered OK via the page stub, see UIR-ADMIN-022). Logged out, logged in as forscher2 with password.
Observed: confirm text 'TOTP für "forscher2" wirklich zurücksetzen? Der Benutzer muss sich anschließend neu einrichten.'; no success banner, no `<code>` on the admin page (screenshot). forscher2 login went straight to `/` ('Willkommen, Thomas Weber.') with no OTP prompt (twoFactorEnabled default false); "Konto" shows 'TOTP ist nicht aktiv. … TOTP aktivieren' (re-enrolment possible). The twoFactorEnabled: true branch was not exercised here.
Side observation (not part of Expected): the sidebar and the account page show forscher2's role as the capitalised role key ('Epidemiologist', 'Thomas Weber · Epidemiologist') in the German UI — the sidebar part is the documented behaviour of UIR-AUTH-015 (role key, CSS-capitalised).

### UIR-ADMIN-025

**Result: fail**

Short: Panel, Key, timestamps, both buttons, blue chevron, aria-expanded true — but 'Aktive Sitzungen (2)': the logged-out 14:15 forscher2 session is still listed

Steps: forscher2 logged in in pane tab 1 (sessions are per tab: token in sessionStorage); admin logged in in pane tab 2, "Verwaltung", clicked "Sitzungen" on forscher2's row.
Observed: panel beneath forscher2: 'Aktive Sitzungen (2)', button 'Überall abmelden', header 'GERÄT / AUSGESTELLT / ZULETZT VERWENDET / LÄUFT AB', lines 'Key: c0465aab | 12/11/2026, 2:16:05 PM | 12/11/2026, 2:16:05 PM | 12/11/2026, 10:16:05 PM | Sitzung beenden' and the same for 2:15:10 PM. Chevron colour oklch(0.546 0.245 262.9) (blue), `aria-expanded`="true".
Expected vs observed: Expected 'Aktive Sitzungen (1)' with one line (exactly one forscher2 client is logged in, since 14:16:05). Observed (2): the 14:15:10 session was ended client-side with the sidebar "Abmelden" during UIR-ADMIN-024 and still counts as active. Same behaviour as rounds 2 and 3 (UIR-ADMIN-025 fail, 'logout does not end the server-side session'); reproduce by hand.
Side observations: timestamps in US format in the German UI (browser locale en-US); both lines show the same Key.

### UIR-ADMIN-026

**Result: review**

Short: Ended session row disappears, client refresh 401 and client on /login after ≤10 min; panel showed (1) not 'Keine aktiven Sitzungen.' until the stale UIR-ADMIN-025 session was also ended

Setup: the Browser pane's tabs share one cookie jar (a refresh from the forscher2 tab returned an *admin* token), so the "private window" was the user's Chrome via Claude in Chrome (separate cookie jar). forscher2's password was set to a test value via "Konto" → "Passwort ändern" for that login ('Passwort geändert. Andere offene Sitzungen wurden ungültig.').
Steps: forscher2 logged in in Chrome at 14:17:46; admin in pane tab: "Verwaltung" → "Sitzungen" on forscher2 → 'Aktive Sitzungen (2)' (14:17:46 and the stale 14:15:10 session of UIR-ADMIN-025, still listed after the password change); clicked "Sitzung beenden" on the 14:17:46 line. In Chrome: a refresh request (`POST /api/auth/refresh`) right after, then continued using the app until after the access-token expiry (14:27:46).
Observed: the 14:17:46 row disappeared at once; the panel then read 'Aktive Sitzungen (1)' with the stale 14:15:10 line (screenshot [UIR-ADMIN-026-before.jpg](registry-run/UIR-ADMIN-026-before.jpg)). Chrome client: refresh → HTTP 401; the app kept working on its still-valid access token until expiry; at 14:28:12 it was on `/login` with no token in sessionStorage ([UIR-ADMIN-026-client.jpg](registry-run/UIR-ADMIN-026-client.jpg)). Caveat: the redirect was caused by the inactivity logout, not by a token refresh — at 14:28:03 the inactivity warning ('Sie werden in Kürze wegen Inaktivität abgemeldet …') was showing, and the audit log has 'forscher2 / Abmeldung / 401' at 14:28:09 and no refresh at that time (the idle app made no API call after the access token expired at 14:27:46). Access-token lifetime and inactivity timeout are both 10 min, so without real user activity in between the two cannot be separated; the forced refresh (401) shows the server-side revocation. After also ending the stale 14:15:10 line: 'Aktive Sitzungen (0)' / 'Keine aktiven Sitzungen.' (main screenshot).
Expected vs observed (for the tester's judgement): Expected 'Keine aktiven Sitzungen.' right after ending the client's session; observed 'Aktive Sitzungen (1)' because the logged-out session of UIR-ADMIN-025 still counts (that defect, not 'Sitzung beenden', causes the difference). Revocation itself works.

### UIR-ADMIN-027

**Result: review**

Short: Admin side as expected ('Aktive Sitzungen (2)' → 'Abmeldung läuft…' → 'Keine aktiven Sitzungen.'); both clients' refresh → 401; client redirect seen only via the coinciding inactivity logout

Setup: two browsers with separate cookie jars — the user's Chrome (Claude in Chrome) and the Browser pane (pane tab 1); admin in pane tab 2 with a still-valid access token (the pane's refresh cookie then belonged to forscher2).
Steps: forscher2 logged in in Chrome (14:28:54) and in the pane (14:29:01); admin "Verwaltung" → "Sitzungen" on forscher2 → 'Aktive Sitzungen (2)'; clicked "Überall abmelden"; in both clients a refresh request right after; then waited for the access-token expiry (Chrome 14:38:54).
Observed: button text 'Abmeldung läuft…' while the panel still read 'Aktive Sitzungen (2)', then 'Überall abmelden' / 'Aktive Sitzungen (0)' / 'Keine aktiven Sitzungen.' (MutationObserver log). Refresh in both clients at 14:29:30 → HTTP 401. Chrome client at 14:38:56: `/login`, no token.
Expected vs observed (for the tester's judgement): the admin side matches. The client side is only partly shown: the 401 proves both sessions are revoked, but the Chrome client's move to /login coincides with the 10-min inactivity logout (no real user activity in between; see UIR-ADMIN-026), and the pane client was not followed further (its tab shares the cookie jar with the admin tab). Re-check on EMD-accept with two real browsers and mouse activity.

### UIR-ADMIN-029

**Result: pass**

Short: Own icon: span text-gray-300, cursor not-allowed, title as expected, click no effect; forscher1 icon red button

Steps: admin, "Verwaltung", hovered and clicked the trash icon on the admin row (real pointer), compared with forscher1's trash icon.
Observed (DOM): admin row: `<span class="text-gray-300 cursor-not-allowed" title="Eigenes Konto kann nicht gelöscht werden.">` (computed colour oklch(0.872 0.01 258.3) light grey, cursor not-allowed); click → no confirm, `main` text unchanged. forscher1 row: `<button class="text-red-500 hover:text-red-700" title="Löschen">`, enabled, colour oklch(0.637 0.237 25.3) red. The native title tooltip is not rendered in tool screenshots; the title attribute carries the expected text. Screenshot: zoom of the action column (admin row top, light grey trash).

### UIR-ADMIN-032

**Result: pass**

Short: After Abbrechen only the button remains; reopened form empty, Forscher/in, no centre highlighted, no red; no user 'abc'

Steps: admin, "Nutzer anlegen", typed `abc` into Benutzerkennung, clicked "UKA", "Speichern" (in-page click) → 2 'Pflichtfeld' errors (Vorname, Nachname); clicked "Abbrechen" (real click); reopened "Nutzer anlegen" (in-page click).
Observed (DOM): after Abbrechen no form inputs, "Nutzer anlegen" button present. Reopened form: Benutzerkennung/Vorname/Nachname values '', '', ''; Rolle 'Forscher/in'; all six centre buttons 'border-gray-200 bg-gray-50' (none highlighted); 0 'Pflichtfeld'/centre hints; no table row 'abc' (8 users).

### UIR-AGG-001

**Result: pass**

Short: tablist 'Kohortenanalyse' with Aggregiert (selected, blue) + Verläufe; 5 chart cards; URL /analysis

Steps: admin, clicked "Analyse" in the sidebar, read heading and tab bar, inspected the DOM (no tab clicked).
Observed (DOM): h1 'Kohortenanalyse'; `role=tablist` aria-label 'Kohortenanalyse' with tabs 'Aggregiert' (aria-selected true, text and bottom border oklch(0.546 0.245 262.9) blue) and 'Verläufe' (false, grey, transparent border); chart cards 'Verteilung über Zentren', 'Diagnoseverteilung', 'Visus im zeitlichen Verlauf (Mittelwert)', 'Netzhautdicke (CRT) Verteilung', 'Alter vs. Visus (letzter Messwert)' (+ the 'Kohorten vergleichen' button); URL `/analysis` (no ?tab=).

### UIR-AGG-002

**Result: pass**

Short: Verläufe → ?tab=trajectories; Aggregiert → /analysis; ?tab=bogus → Aggregiert selected

Steps: on /analysis clicked "Verläufe", read the URL; clicked "Aggregiert", read the URL; opened `/analysis?tab=bogus`.
Observed: after Verläufe URL `/analysis?tab=trajectories`, Verläufe aria-selected true, trajectory panels 'Rechtes Auge (OD)', 'Linkes Auge (OS)', 'OD + OS kombiniert' shown; after Aggregiert URL `/analysis`, the five aggregate cards back; `?tab=bogus` → 'Aggregiert:true', 'Verläufe:false' (URL keeps `?tab=bogus`).

### UIR-AGG-003

**Result: pass**

Short: Weiblich: 135 on Kohortenbildung = 135 on Analyse; ?filters with __proto__/foo → 135, no error

Steps: "Kohortenbildung", ticked "Weiblich" → header 'Kohorte: 135 Fälle von 245 Gesamtfällen'; clicked "Kohorte analysieren"; read URL and header; then opened `/analysis?filters={"gender":["female"],"__proto__":{"x":1},"foo":1}`.
Observed: URL `/analysis?filters=%7B%22gender%22%3A%5B%22female%22%5D%7D`; header '135 Fälle in der aktuellen Kohorte · 135 Patient:innen' (screenshot). Crafted URL: 'Aktive Kohorte: Gefilterte Kohorte · Geschlecht: female', '135 Fälle in der aktuellen Kohorte · 135 Patient:innen', no error text, no alert.

### UIR-AGG-004

**Result: pass**

Short: 'Gefilterte Kohorte · Geschlecht: female · Alter 60–80'; 'Meine Kohorte'; 'Alle Patienten'

Steps: opened the three routes of the procedure and read the blue line under the heading.
Observed: (1) 'Aktive Kohorte: Gefilterte Kohorte · Geschlecht: female · Alter 60–80' (96 Fälle); (2) `…&name=Meine%20Kohorte` → 'Aktive Kohorte: Meine Kohorte' (135 Fälle); (3) `/analysis` → 'Aktive Kohorte: Alle Patienten' (245 Fälle). The >80-character truncation was not exercised (no such summary in the procedure).

### UIR-AGG-005

**Result: pass**

Short: URL ?tab=trajectories&cohort=15433bef…; 'AMD-Test'; 149 = 149; name persists on Aggregiert

Steps: "Kohortenbildung", ticked AMD (Weiblich, still ticked from UIR-AGG-003, unticked) → 'Kohorte: 149 Fälle'; typed `AMD-Test` under 'Aktuelle Filter speichern', "Kohorte speichern"; opened "Gespeicherte Suchen (1)", clicked the violet line-chart icon "Outcomes anzeigen"; then "Aggregiert".
Observed: URL `/analysis?tab=trajectories&cohort=15433bef-b48e-40f9-8fa3-7ded526f6e85`; blue line 'Aktive Kohorte: AMD-Test'; '149 Fälle in der aktuellen Kohorte · 149 Patient:innen' (= 149); after "Aggregiert" URL `/analysis?cohort=15433bef-…`, line still 'Aktive Kohorte: AMD-Test', 149 Fälle.

### UIR-AGG-006

**Result: pass**

Short: Grey line '149 Fälle in der aktuellen Kohorte' = Kohortenbildung count 149

Steps: same flow as UIR-AGG-005 (filter AMD → 149 Fälle, saved, "Outcomes anzeigen", "Aggregiert"); read the grey line under the heading.
Observed: '149 Fälle in der aktuellen Kohorte · 149 Patient:innen' followed by the red '140 Fälle mit kritischen Werten'; N = 149 = Kohortenbildung count. Screenshot shared with UIR-AGG-005.

### UIR-AGG-007

**Result: pass**

Short: Dialog 233 entries with breakdowns, sorted by count (first 28×), no 'Höchster CRT'; EM-UKA-0002 '1× IOD > 21 mmHg'; Zurück → /analysis; compare: 2 named counts

Steps: admin, "Analyse" (all centres, no filter, default thresholds 400 µm / 0.1 / 21 mmHg); clicked the red '233 Fälle mit kritischen Werten'; Escape; reopened (Enter on the focused button), clicked "Vollständige Fallansicht" on EM-UKA-0002, then "Zurück"; opened "Kohorten vergleichen", ticked AMD-Test next to Alle Patienten, closed the drawer, read the header and opened the AMD-Test count.
Observed: dialog 'Fälle mit kritischen Werten' / subtitle 'Alle Patienten', 233 `li` entries = N; first 'EM-UKM-0040 14× CRT > 400 µm 11× Visus < 0.1 3× IOD > 21 mmHg' (28 measurements = maximum; the sums are non-increasing over the list); no 'Höchster CRT' text. Escape → dialog gone, `document.activeElement` = the '233 Fälle mit kritischen Werten' button. EM-UKA-0002 entry: '1× IOD > 21 mmHg' only. Case view `/case/pat-uka-002`: 'Pseudonym' above 'EM-UKA-0002'. 'Zurück' → `/analysis`, h1 'Kohortenanalyse'. Compare (`?cohorts=__all_patients__,15433bef-…`): two red buttons 'Alle Patienten: 233 Fälle mit kritischen Werten' and 'AMD-Test: 140 Fälle mit kritischen Werten'; the AMD-Test one opens a dialog with subtitle 'AMD-Test' and 140 entries. Screenshots: compare header (main) and the dialog ([UIR-AGG-007-dialog.jpg](registry-run/UIR-AGG-007-dialog.jpg)).

### UIR-AGG-008

**Result: pass**

Short: CRT 250 → 245 (from 233), entries 'CRT > 250 µm', 245 red curves; IOD 30 → 168, EM-UKA-0002 gone, no 'IOD >'

Steps: admin, "Analyse" → '233 Fälle mit kritischen Werten'. "Einstellungen" → card "Klinische Schwellenwerte": CRT 250, card "Speichern" (settings.yaml in the container confirmed `criticalCrtUm: 250`); reload, "Analyse", opened the list; Verläufe → "Diagramm-Anzeige" → ticked "Fälle mit kritischen Werten hervorheben". Restored CRT 400. Then IOD 30, saved, reload, opened the list; restored IOD 21 (container settings: 400 / 0.1 / 21 at the end).
Observed: CRT 250 → '245 Fälle mit kritischen Werten' (not decreased); 245 list entries, 245 × 'CRT > 250 µm', 0 × 'CRT > 400'; first 'EM-UKG-0038 16× CRT > 250 µm 18× Visus < 0.1'. Verläufe with highlighting: red (#dc2626) case curves OD 159, OS 153, OD + OS 245 (= every case, ≥ the 233 critical cases at 400 µm); legend 'Fälle mit kritischen Werten'. IOD 30 → '168 Fälle mit kritischen Werten' (< 233); EM-UKA-0002 not in the list; 0 × 'IOD >'.
Banner: the green 'Einstellungen gespeichert' (background oklch(0.982 0.018 155.8), text oklch(0.448 0.119 151.3)) was rendered on the IOD save, but at the top of the page, 833 px above the visible card (the page does not scroll to it); not part of Expected.
Screenshots: IOD-30 list (main), CRT-250 list ([UIR-AGG-008-crt250.jpg](registry-run/UIR-AGG-008-crt250.jpg)), Verläufe highlighting ([UIR-AGG-008-verlaeufe.jpg](registry-run/UIR-AGG-008-verlaeufe.jpg)).

### UIR-AGG-009

**Result: pass**

Short: Aachen chip → 35 Fälle, badge '1', only UKA bar (y 0–36); Zurücksetzen → 245, 'Alle Zentren', 6 bars

Browser: Claude in Chrome (from here on, see header).
Steps: admin, "Analyse" (245 Fälle, 6 bars UKA…UKT); clicked chip "Universitätsklinikum Aachen"; read count, badge, charts; clicked "Zurücksetzen".
Observed: after the chip 'Aktive Kohorte: Alle Patienten', '35 Fälle in der aktuellen Kohorte · 35 Patient:innen', badge '1' next to 'ZENTRUM', link 'Zurücksetzen'; 'Verteilung über Zentren' 1 bar 'UKA' (y ticks 0 9 18 27 36); Diagnoseverteilung rescaled (AMD 27, x 0–28). After "Zurücksetzen": 245 Fälle, 'Alle Zentren', 6 bars (heights 123/158/158/158/158/105 px, y 0–60).

### UIR-AGG-010

**Result: review**

Short: epidemiologe sees 3 chips (Aachen, Chemnitz, Greifswald) = its seeded UKA/UKC/UKG, Expected names 2; toggle → 35 → back to 125 + 'Alle Zentren'; forscher1: no chip row, only UKA (35)

Steps (Chrome): logged in as epidemiologe, "Analyse", read the chips under 'ZENTRUM'; clicked "Universitätsklinikum Aachen" and again; logged out, logged in as forscher1, "Analyse".
Observed: epidemiologe chips 'Universitätsklinikum Aachen', 'Universitätsklinikum Chemnitz', 'Universitätsklinikum Greifswald'; combined 125 Fälle; Aachen selected → 35; deselected → 125 and 'Alle Zentren'. forscher1: no 'ZENTRUM' row, 0 chips, '35 Fälle', 'Verteilung über Zentren' only 'UKA' ([UIR-AGG-010-forscher1.jpg](registry-run/UIR-AGG-010-forscher1.jpg)).
Expected vs observed (for the tester): the procedure assumes epidemiologe is assigned Aachen + Chemnitz ("exactly two chips"); the image seeds epidemiologe with UKA, UKC, UKG (Verwaltung table, docs/Konfiguration.md), and the app shows exactly those three — no unassigned centre is listed. Same situation as round 3 (review).

### UIR-AGG-011

**Result: pass**

Short: 6 bars UKA…UKT; tooltips 'Fälle: 35/45/45/45/45/30', sum 245 = header

Steps (Chrome): admin, `/analysis?tab=aggregate`, card "Verteilung über Zentren"; counted bars, read x labels; hovered each bar (real pointer), read the tooltip.
Observed: 6 bars, x labels UKA UKC UKG UKL UKM UKT; tooltips 'UKA / Fälle: 35', 'UKC / Fälle: 45', 'UKG / Fälle: 45', 'UKL / Fälle: 45', 'UKM / Fälle: 45', 'UKT / Fälle: 30' (one tooltip box, title + line); sum 245 = '245 Fälle in der aktuellen Kohorte'.

### UIR-AGG-012

**Result: review**

Short: 15 horizontal bars, no pie, labels complete and non-overlapping, hint ok, tooltip 'Altersbedingte Makuladegeneration (267718000) / Fälle: 181', legend 250 px scrollable — but at 1280×800 the bar plot area is only 28 px wide

Steps: admin, `/analysis?tab=aggregate`, card "Diagnoseverteilung": read labels and hint, hovered the longest bar, inspected the legend. Chrome window could not be resized (stays 1854×1025; the resize call had no effect), so the label geometry was also checked at 1280×800 in the Browser pane (labels do not depend on animation).
Observed: 15 bars (`.recharts-bar-rectangle`), no `.recharts-pie`; y labels 'AMD, Diabetisches Makulaödem (DMÖ), I10, E11.9, E78.0, I25.1, Retinaler Venenverschluss (RVV), E11, Diabetische Retinopathie, E10.9, H33.0, H40.1, H25.1, T85.8, H43.1' — none left of the card edge (min 35 px inside), no vertical overlap, at 1854 and at 1280 px. Hint 'Fahren Sie mit der Maus über einen Balken, um die vollständige Diagnose und die Fallzahl anzuzeigen.' (no 'Kuchenstücke'). Tooltip on the AMD bar (Chrome): 'Altersbedingte Makuladegeneration (267718000)' / 'Fälle: 181'. Legend `aria-label` 'Diagnoselegende mit Abkürzungen und vollständigen Namen': 15 items like 'AMD (181) / Altersbedingte Makuladegeneration (267718000)', height 250 px, overflow-y auto, scrollHeight 851.
For the tester (visual judgement): at 1280×800 (the procedure's window) the card is 475 px wide, the legend takes 192 px and the long labels take most of the rest — the bar plot area (x axis '0 200') is only 28 px wide, so the bars are barely visible ([UIR-AGG-012-1280.jpg](registry-run/UIR-AGG-012-1280.jpg); pane bars additionally stalled by the hidden-pane animation issue). At 1854 px the plot area is ≈250 px (main screenshot).
Side observation: 'AMD (181)' / 'Fälle: 181' here vs. 149 AMD cases in Kohortenbildung — the distribution seems to count something other than cases (e.g. condition records); not part of this item.

### UIR-AGG-013

**Result: pass**

Short: Ticks 2022-Q1…2026-Q3; tooltip 'Quartal: 2023-Q1 / Mittlerer Visus: 0,272'; one green line #10b981, legend 'Mittlerer Visus'

Steps (Chrome): admin, Aggregiert, card "Visus im zeitlichen Verlauf (Mittelwert)": read x ticks, hovered a point; Verläufe was opened earlier in this run (UIR-AGG-002/008) without error.
Observed: x ticks '2022-Q1, 2022-Q3, 2023-Q1, 2023-Q3, 2024-Q1, 2024-Q3, 2025-Q1, 2025-Q3, 2026-Q1, 2026-Q3'; 1 `.recharts-line`, stroke #10b981 (green), 19 points, legend 'Mittlerer Visus'; tooltip 'Quartal: 2023-Q1' / 'Mittlerer Visus: 0,272' (decimal comma). The English variant was not checked here (see UIR-AGG-020 / language items).

### UIR-AGG-014

**Result: pass**

Short: Bins '<200','200–250','250–300','300–350','350–400','>400'; violet bars for the 5 non-zero bins (43–189 px); tooltip '300–350 / Messungen: 477'

Steps (Chrome): card "Netzhautdicke (CRT) Verteilung": x labels, bar heights, hovered the 300–350 bar.
Observed: x labels '<200, 200–250, 250–300, 300–350, 350–400, >400'; 5 bars (fill #8b5cf6, violet), heights 43/126/167/167/189 px for 200–250 … >400; '<200' has no bar (count 0, y axis 0–600); tooltip '300–350' / 'Messungen: 477'.

### UIR-AGG-015

**Result: pass**

Short: 245 points in #10b981 (= Alle Patienten median colour on Verläufe); x '51 J., 66 J., 81 J., 95 J.' ascending; dashed red line 'Median: 0.35'; tooltip 'Alter: 53 J. / Visus: 0,78'

Steps (Chrome): card "Alter vs. Visus (letzter Messwert)": point colour vs. the active cohort colour on Verläufe (Alle Patienten median stroke #10b981, read in UIR-AGG-008), x ticks, reference line, hovered a point.
Observed: 245 symbols, all fill #10b981; x ticks '51 J., 66 J., 81 J., 95 J.' (ascending); reference line stroke #dc2626, dasharray '4 4', label 'Median: 0.35'; tooltip 'Alter: 53 J.' / 'Visus: 0,78'. Compare mode colours: see UIR-AGG-016.
Side observation: the median label uses a decimal point ('0.35') while the tooltip uses a comma ('0,78') in the German UI.

### UIR-AGG-016

**Result: pass**

Short: Button rightmost on both tabs; legend AMD-Test (#047857) + DR (#b45309) with squares; all 5 charts one series per cohort in the Verläufe colours

Steps (Chrome): saved a second search 'DR' (Diabetische Retinopathie, 19 Fälle) next to 'AMD-Test'; ids read from `GET /api/data/saved-searches` (instead of copying them from the "Outcomes anzeigen" URL; same ids); opened `/analysis?cohorts=15433bef-…,578c2cb4-…&tab=aggregate`; then the Verläufe tab for the colour comparison.
Observed: '2 Kohorten verglichen'; legend (aria-label 'Kohortenlegende …') 'AMD-Test (N=149 Patient:innen)' square rgb(4,120,87) = #047857, 'DR (N=19 Patient:innen)' square rgb(180,83,9) = #b45309; cards 'Verteilung über Zentren', 'Diagnoseverteilung nach Kohorte', 'Visus im zeitlichen Verlauf (Mittelwert)', 'Netzhautdicke (CRT) Verteilung', 'Alter vs. Visus nach Kohorte' each with exactly the colours #047857 and #b45309; Verläufe median curves use the same two colours. "Kohorten vergleichen" is the rightmost header button (0 px to the panel edge) on Aggregiert and on Verläufe ('Diagramm-Anzeige, Hilfe, Kohorten vergleichen'). Dark palette: see UIR-AGG-018.

### UIR-AGG-018

**Result: review**

Short: Dark: grid #374151, ticks #9ca3af, tooltips bg #1f2937 + light text (light: #e5e7eb/#6b7280); legend 'Mittlerer Visus' stays series-green rgb(16,185,129) in both modes; no pie any more

Steps (Chrome): `/analysis` in theme 'Hell': grid/tick colours of "Verteilung über Zentren"; sidebar theme trigger (title "Design") → "Dunkel"; re-read grid, ticks, legend of the visus trend card; hovered a bar in "Verteilung über Zentren" and the AMD bar in "Diagnoseverteilung".
Observed: light grid #e5e7eb, ticks #6b7280. Dark (`html.dark`): grid #374151, tick labels #9ca3af; legend text 'Mittlerer Visus' colour rgb(16,185,129) (the series green, same as in light mode); tooltips 'UKC / Fälle: 45' and 'Altersbedingte Makuladegeneration (267718000) / Fälle: 181' with background rgb(31,41,55) = #1f2937 and text oklch(0.95 0.005 90) (near white); the value label 'Fälle' is rendered in the bar colour.
For the tester: (a) "the legend text light" — the legend uses the series colour (green) in both modes; judge whether that counts as light/readable. (b) "the custom pie tooltip uses dark:bg-gray-800" — there is no pie chart any more (Diagnoseverteilung is a bar chart since UIR-AGG-012), so this part cannot apply.

### UIR-AGG-019

**Result: pass**

Short: Weitermachen top row 'AMD-Test / Analyse'; click → /analysis?tab=trajectories&cohort=15433bef…, 'AMD-Test', 149 Fälle

Steps (Chrome): "Kohortenbildung" → "Gespeicherte Suchen (2)" → "Outcomes anzeigen" on AMD-Test (the saved search exists from UIR-AGG-005); "Startseite"; clicked the 'AMD-Test' row in "Weitermachen"; read URL and header.
Observed: Weitermachen 'AMD-Test / Analyse' at the top, then 'Analyse / Analyse', 'Outcomes / Outcomes'; click → `/analysis?tab=trajectories&cohort=15433bef-b48e-40f9-8fa3-7ded526f6e85`, 'Aktive Kohorte: AMD-Test', '149 Fälle in der aktuellen Kohorte' (same as when opened).

### UIR-AGG-020

**Result: pass**

Short: EN: title 'Diagnosis Distribution', labels/legend English ('Diabetic Retinopathy', 'Diabetic macular edema'…), tooltip 'Age-related macular degeneration (267718000) / Cases: 181'

Steps (Chrome): `/analysis?tab=aggregate` German: read the Diagnoseverteilung labels; clicked "English" in the sidebar footer; read title, labels, legend; hovered the AMD bar.
Observed: DE labels 'AMD, Diabetisches Makulaödem (DMÖ), I10, …, Diabetische Retinopathie, …'. EN: title 'Diagnosis Distribution'; labels 'AMD, Diabetic macular edema, I10, E11.9, E78.0, I25.1, Retinal vein occlusion, E11, Diabetic Retinopathy, E10.9, H33.0, H40.1, H25.1, T85.8, H43.1'; legend aria-label 'Diagnosis legend with abbreviations and full names', items 'AMD (181) / Age-related macular degeneration (267718000)', 'Diabetic macular edema (87) / Diabetic macular edema (312903003)', 'I10 (76) / Essential hypertension (I10)'; tooltip 'Age-related macular degeneration (267718000)' / 'Cases: 181'.
Side observation: capitalisation differs between labels ('Diabetic Retinopathy' vs 'Diabetic macular edema').

### UIR-AUDIT-002

**Result: fail**

Short: Heading + 5 columns ok, order newest-first; but the top row is 'Datenzugriff' (14:30:04), the login 'Anmeldung als admin' is 3rd in the same second

Steps: logged out, one wrong-password attempt (for UIR-AUDIT-015), logged in as admin at 14:30:04, clicked "Protokoll", read header and first rows.
Observed (DOM): h1 'Zugriffsprotokoll'; header 'Zeitpunkt, Nutzer, Aktion, Detail, Status'; rows: '11.12.26, 14:30:04 / admin / Datenzugriff / – / 200', '14:30:04 / admin / Einstellungen / – / 304', '14:30:04 / admin / Anmeldung / Anmeldung als admin / 200', '14:29:54 / admin / Anmeldung / Anmeldung als admin / 401', '14:29:46 / admin / Abmeldung / 200'. Zeitpunkt is non-increasing from top to bottom.
Expected vs observed: Expected the top row to be the just-performed login; observed the login third, below two rows written by the page loads after the login in the same second. Same observation as rounds 2 and 3, where T1 withdrew this fail to pass (memory note: candidate for takeover); reproduce/decide by hand.

### UIR-AUDIT-005

**Result: pass**

Short: No filter 'Einträge: 115 von 362'; Authentifizierung 'Einträge: 31 von 73' (server total shrinks; 42 auth rows are hidden routine rows)

Steps: admin, "Protokoll" without filter, read the 'Einträge:' line; set "Kategorie" to "Authentifizierung" (select set via form input), read it again.
Observed: no filter 'Einträge: 115 von 362' (N < M); Authentifizierung 'Einträge: 31 von 73' (server total down to 73). Not all auth rows are displayable here (42 hidden routine GET rows such as session/config reads), so the single-number form of the Expected's conditional case does not apply; no 'gefiltert' wording. Screenshot: unfiltered state (shared with UIR-AUDIT-002).

### UIR-AUDIT-006

**Result: pass**

Short: Authentifizierung top row: 14:30:04 admin Anmeldung 'Anmeldung als admin' 200 (green)

Steps: logged out, logged in as admin (14:30:04; one wrong attempt before at 14:29:54), "Protokoll", Kategorie "Authentifizierung", read the top row.
Observed: top row '11.12.26, 14:30:04 / admin / Anmeldung / Anmeldung als admin / 200' with green badge; second row the 401 attempt at 14:29:54.

### UIR-AUDIT-011

**Result: pass**

Short: Benutzer forscher1 → only forscher1 rows, 'Einträge: 6 von 18' (from 120 von 367); forscher1 /audit → /, no Protokoll item

Steps: admin, "Protokoll", "Benutzer" select → forscher1 (form input); read Nutzer column and count. Later logged in as forscher1 and opened `/audit` via the address bar.
Observed: unfiltered 'Einträge: 120 von 367'; forscher1 → 6 rows, all Nutzer 'forscher1', 'Einträge: 6 von 18'. forscher1 → `/audit` redirected to `/`; sidebar 'Startseite, Kohortenbildung, Analyse, Datenqualität' (no Protokoll); no 'Alle Benutzer' select / 'JSON exportieren' in the page.

### UIR-AUDIT-012

**Result: fail**

Short: Authentifizierung also lists 'Sonstige Aktion' rows; Administration lists 'Sonstige Aktion' rows (user edit/reset actions) besides Einstellungen/…geändert

Steps: admin, "Protokoll", Kategorie "Authentifizierung", read Aktion and count; Kategorie "Administration", read again.
Observed: unfiltered 'Einträge: 115 von 362'. Authentifizierung: 'Einträge: 31 von 73'; Aktion values 'Anmeldung, Abmeldung, Token erneuert, Sonstige Aktion, Nutzer angelegt'. Administration: 'Einträge: 48 von 80'; Aktion values 'Einstellungen, Einstellungen geändert, Sonstige Aktion'; the 'Sonstige Aktion' rows are at 14:17:40 (forscher2, own password change), 14:16:01 (TOTP reset of forscher2), 14:14:53, 14:14:44 (password reset of forscher2), 14:13:34, 14:13:06 (edits of forscher2) — correlated by time with the actions of the ADMIN block.
Expected vs observed: Expected only 'Anmeldung'/'Abmeldung'/'Token erneuert' (+ 'Nutzer angelegt') under Authentifizierung and only 'Nutzer entfernt', 'Einstellungen', 'Einstellungen geändert' under Administration; observed additional 'Sonstige Aktion' rows in both categories (session ends, TOTP, password and user-edit actions have no specific label). Same kind of observation as round 3 (UIR-AUDIT-012 fail); reproduce by hand.

### UIR-AUDIT-013

**Result: not testable**

Short: Fresh volume has only today's entries (step 3 count cannot drop); Von today → all rows 11.12.26; Von today + Bis yesterday → 'Keine Audit-Einträge entsprechen Ihren Filtern.'

Precondition not met: the procedure needs a deployment with entries from previous days; the throwaway volume of this run was created today, so every entry is from 11.12.26.
Steps executed anyway: admin, "Protokoll", count 'Einträge: 122 von 369'; "Von" = 2026-12-11 (form input) → 'Einträge: 123 von 370' (one more row written meanwhile), all Zeitpunkt values '11.12.26'; "Bis" = 2026-12-10 with Von today → 'Einträge: 0' and 'Keine Audit-Einträge entsprechen Ihren Filtern.' (step 4 as expected). Step 3's "count lower than in step 2" cannot be shown here; tester: check on EMD-accept, which has older entries.

### UIR-AUDIT-014

**Result: pass**

Short: Outcomes 4 rows → hash 94ba6f0056d04d98 → 2 rows; field stops at 128 chars; 'ab%' → red card 'Server returned 400'

Steps: admin opened `/analysis?tab=trajectories&cohort=<AMD-Test>`; "Protokoll" → "JSON exportieren" (download intercepted in the page, see UIR-AUDIT-017) → cohortHash '94ba6f0056d04d98' from a `POST /api/audit/events/view-open` body (`{"name":"open_outcomes_view","cohortHash":"94ba6f0056d04d98","filter":null}`); Kategorie "Outcomes"; typed the hash into "Kohorten-Hash suchen…"; then Ctrl+A and typed 129 characters; then Ctrl+A and typed `ab%`.
Observed: Outcomes without hash 'Einträge: 4' (four 'Sonstige Aktion' 204 rows); with the hash 'Einträge: 2' (14:31:56 and 14:21:26, both AMD-Test opens) ([UIR-AUDIT-014-hash.jpg](registry-run/UIR-AUDIT-014-hash.jpg)); 129 typed characters → value length 128 (`maxLength` 128); `ab%` → 'Einträge: 0' and a card with red text 'Server returned 400' (oklch(0.637 0.237 25.3)).
Side observation: the outcomes view-open rows carry no readable Aktion/Detail ('Sonstige Aktion', empty Detail).

### UIR-AUDIT-015

**Result: pass**

Short: Nur Fehler: 8 rows, only amber 400/401 badges, 'Einträge: 8' (from 139 von 398); untick → 141 von 400

Steps: one failed admin login (wrong password, 14:29:54) before logging in (UIR-AUDIT-002); "Protokoll", all filters reset → 'Einträge: 139 von 398'; ticked "Nur Fehler"; read Status and count; unticked.
Observed: 8 rows, statuses 400 (Audit-Log, from the `%` search of UIR-AUDIT-014) and 401 (failed login, refreshes, logouts of revoked sessions), all badges background oklch(0.962 0.059 95.6) (amber); no 2xx; 'Einträge: 8'. Untick → 'Einträge: 141 von 400' (2 new rows meanwhile).

### UIR-AUDIT-016

**Result: pass**

Short: audit-log-2026-12-11.csv, header Zeitpunkt…Status, 31 data rows = 31 table rows, same Aktion order; future Von → CSV disabled

Steps: admin, "Protokoll", Kategorie "Authentifizierung" ('Einträge: 31 von 73'), clicked "CSV exportieren"; step 3 as in UIR-AUDIT-019 (Von in the future).
Tooling: downloads were not written to disk — `URL.createObjectURL` and the anchor click were hooked in the page, the generated Blob was read in the page and the download suppressed.
Observed: download name 'audit-log-2026-12-11.csv', type 'text/csv;charset=utf-8;'; header '"Zeitpunkt","Nutzer","Aktion","Detail","Status"'; 31 data rows = 31 table rows; Aktion column identical in order; first row '"11.12.26, 14:30:04","admin","Anmeldung","Anmeldung als admin","200"'. Future Von → 'Keine Audit-Einträge entsprechen Ihren Filtern.', "CSV exportieren" `disabled`, opacity 0.5 (screenshot shared with UIR-AUDIT-019).

### UIR-AUDIT-017

**Result: pass**

Short: audit-export-2026-12-11.json with entries/total/truncated:false; 393 rows incl. 347 GETs and non-auth rows despite Kategorie Authentifizierung; non-admin /audit → /

Steps: admin, "Protokoll", Kategorie "Authentifizierung", clicked "JSON exportieren" (download intercepted in the page, see UIR-AUDIT-016); later forscher1 opened `/audit`.
Observed: download name 'audit-export-2026-12-11.json', type application/json; top-level keys 'entries, total, truncated'; total 393 = entries length, truncated false; entry fields 'id, timestamp, method, path, user, status, duration_ms, body, query'; 347 GET rows (hidden in the table) and 280 non-/api/auth rows (the filter is ignored). forscher1 → `/audit` redirected to `/` (screenshot), no "JSON exportieren".

### UIR-AUDIT-018

**Result: pass**

Short: Only 'CSV exportieren'/'JSON exportieren'; 0 row controls, no context menu; DELETE /api/audit/<id> → 404 {"error":"Not found"}, entry still in export after reload

Steps: admin, "Protokoll"; inspected the controls above the table; hovered and right-clicked a row; in the page sent `DELETE /api/audit/b290e7b3-f83b-4662-81fb-cc9cd948ef2e` (first entry of the JSON export) with the session token; reloaded and re-exported the JSON (download intercepted, see UIR-AUDIT-016).
Observed: main buttons only 'CSV exportieren', 'JSON exportieren'; 0 buttons/inputs/links/menus inside `tbody`; right-click → no app menu (0 `[role=menu]`). DELETE → HTTP 404, body '{"error":"Not found"}'. After reload the entry (GET /api/audit, 2026-12-11T13:32:10Z) is still in the export (total 413); the DELETE itself is logged with status 404.

### UIR-AUDIT-019

**Result: pass**

Short: Von 2027-01-15 → no table, grey 'Keine Audit-Einträge entsprechen Ihren Filtern.', 'Einträge: 0', CSV disabled

Steps: admin, "Protokoll", "Bis" cleared, "Von" = 2027-01-15 (form input), read the card below the 'Einträge:' line.
Observed: no `<table>`; single line 'Keine Audit-Einträge entsprechen Ihren Filtern.' (colour oklch(0.707 0.022 261.3), grey); 'Einträge: 0'; "CSV exportieren" `disabled`, opacity 0.5; "JSON exportieren" still enabled.

### UIR-AUTH-002

**Result: pass**

Short: Labels Benutzerkennung/Passwort, username focused (placeholder 'Benutzername'), password input, full-width blue 'Weiter', no OTP field

Steps: logged out (sidebar "Abmelden"), /login in German.
Observed (DOM): labels 'Benutzerkennung', 'Passwort'; username input focused (`document.activeElement`; React sets focus, no `autofocus` attribute), placeholder 'Benutzername'; password input `type=password`; submit 'Weiter', background oklch(0.546 0.245 262.9) (blue), width 384 px = form width; no OTP input.

### UIR-AUTH-003

**Result: pass**

Short: Eye → text visible, aria-label 'Passwort verbergen', aria-pressed true, eye-off icon; again → masked, 'Passwort anzeigen', false

Steps: /login, typed `geheim123` into "Passwort", clicked the eye icon, inspected, clicked again.
Observed (DOM): after 1st click input `type=text`, value shown in clear (zoom screenshot), button aria-label 'Passwort verbergen', aria-pressed 'true', icon `lucide-eye-off`; after 2nd click `type=password`, aria-label 'Passwort anzeigen', aria-pressed 'false', icon `lucide-eye`.

### UIR-AUTH-004

**Result: pass**

Short: English → Username/Password/Continue, toggle 'Deutsch'; again → Benutzerkennung/Passwort/Weiter, 'English'

Steps: /login (German), clicked the globe button "English", then the same button again.
Observed: after 1st click page text 'EyeMatics | Clinical Demonstrator | Username | Password | Continue | Deutsch'; after 2nd 'EyeMatics | Klinischer Demonstrator | Benutzerkennung | Passwort | Weiter | English'.

### UIR-AUTH-008

**Result: pass**

Short: nobody_xyz and forscher1+wrong: identical red 'Falsches Passwort. Bitte versuchen Sie es erneut.' + 'Noch 4 Versuch(e) übrig.'; inputs enabled; correct → /

Steps: /login; "Benutzerkennung" `nobody_xyz` + any password, "Weiter" (Enter); then `forscher1` + wrong password; then `forscher1` + correct password.
Observed: step 1 alert 'Falsches Passwort. Bitte versuchen Sie es erneut.' / 'Noch 4 Versuch(e) übrig.' ([UIR-AUTH-008-unknown.jpg](registry-run/UIR-AUTH-008-unknown.jpg)); step 2 identical text (alert text colour oklch(0.505 0.213 27.5), red); inputs and "Weiter" not disabled after both; step 3 → `/` ('Willkommen, Anna Müller.').
Side observation: the unknown user also gets a remaining-attempts count ('Noch 4'), the same as an existing user — consistent with the non-revealing intent.

### UIR-AUTH-009

**Result: pass**

Short: forscher2 wrong ×1 → 'Noch 4 Versuch(e) übrig.'; ×2 → 'Noch 3 Versuch(e) übrig.'

Steps: /login, forscher2 + wrong password, "Weiter" (Enter); again (Enter).
Observed: 1st → 'Falsches Passwort. Bitte versuchen Sie es erneut.' / 'Noch 4 Versuch(e) übrig.'; 2nd → 'Noch 3 Versuch(e) übrig.'. (forscher2's last login was successful, so the counter started fresh.) The 4th/5th failures were not run here (the lockout is UIR-AUTH-010).

### UIR-AUTH-010

**Result: pass**

Short: 5th failure: 'Zu viele Fehlversuche. Bitte warten Sie.' + 'Konto gesperrt. Bitte warten Sie 00:31.' ticking per second, Weiter disabled/not-allowed; at 00:00 box gone, enabled; login later succeeded

Steps: /login (pane), kliniker + wrong password, "Weiter" (Enter) five times; watched the box (1-s sampler in the page); then the correct password.
Observed: after the 4th failure 'Noch 1 Versuch(e) übrig.'; 5th → 'Zu viele Fehlversuche. Bitte warten Sie.' / 'Konto gesperrt. Bitte warten Sie 00:31.' ([UIR-AUTH-010-lock.jpg](registry-run/UIR-AUTH-010-lock.jpg)), sampled 00:30, 00:29 … 00:01 once per second; "Weiter" `disabled`, cursor not-allowed, opacity 0.5; after 00:01 the box disappeared and "Weiter" was enabled.
Deviation in step 3 (my tooling error): the first "correct" attempt appended the password to the old field content (triple-click does not select a masked field) → a 6th failure → 'Konto gesperrt. Bitte warten Sie 02:04.' (escalated lockout). After that countdown was no longer shown (14:40:30), a correct login returned HTTP 429 and the page showed **no message at all** (fields kept, no box); a further correct login at 14:41:19 → 200, `/`, 'Willkommen, Markus Fischer.'.
Side observation for the tester (not part of Expected, observed in the hidden pane whose timers may be throttled): after an escalated lockout the countdown disappeared while the server still answered 429, and a 429 produced no visible feedback. Reproduce by hand before judging.

### UIR-AUTH-012

**Result: pass**

Short: 2FA off: forscher1 → / directly; on: OTP step text, label 'OTP-Code', centred input maxlength 16 'placeholder 123456 oder Recovery-Code', blue Anmelden, grey Zurück; demo code 123456 → /

Steps (pane): admin "Einstellungen": "OTP-Prüfung bei Anmeldung" switch was OFF (aria-checked false); logged out, forscher1 login → `/` without OTP prompt. admin turned the switch ON (aria-checked true; container settings.yaml `twoFactorEnabled: true`); logged out; forscher1 + correct password, "Weiter"; entered the demo code (`otpCode: '123456'` in the container's settings.yaml), "Anmelden".
Observed: OTP step 'Zwei-Faktor-Authentisierung: Bitte geben Sie den OTP-Code ein.', label 'OTP-Code', input placeholder '123456 oder Recovery-Code', maxLength 16, text-align center, hint '6-stelliger Code aus Ihrer Authenticator-App, oder einer Ihrer Recovery-Codes.', "Anmelden" (submit, blue oklch(0.546 0.245 262.9)), "Zurück" (type=button, transparent, grey text). Code → `/`, 'Willkommen, Anna Müller.'. Setup logins for admin/forscher1 in step 1 were done with an in-page fill.

### UIR-AUTH-013

**Result: pass**

Short: Zurück → credentials step with 'forscher1' and the password still filled; typed / → /login, no token

Steps (pane, 2FA on): forscher1 + correct password, "Weiter" → OTP step; clicked "Zurück"; typed `/` into the address bar.
Observed: page 'Benutzerkennung | Passwort | Weiter', username value 'forscher1', password field still filled (13 chars); `/` → `/login`, sessionStorage empty (no session).

### UIR-AUTH-014

**Result: fail**

Short: Wrong OTP → 'Ungültiger OTP-Code. Bitte versuchen Sie es erneut.' above the credentials form (OTP field gone) — but 7 combined failures produced no lockout

Steps (pane, 2FA on): forscher2 ('Neu-Passwort-9') + "Weiter", OTP `000000`, "Anmelden" (real typing); then the cycle "Weiter" (password field keeps its value) → OTP `000000` → "Anmelden" repeated in-page 6 more times.
Observed: after each cycle the red box 'Ungültiger OTP-Code. Bitte versuchen Sie es erneut.' above 'Benutzerkennung / Passwort / Weiter', OTP field gone. Network: 7 × (`/api/auth/login` 200 → `/api/auth/verify` 401). No 'Zu viele Fehlversuche' after the 5th, 6th or 7th combined failure.
Expected vs observed: Expected a lockout ('Zu viele Fehlversuche. Bitte warten Sie.') after the 5th combined password+OTP failure; observed none — each correct password step answers 200 (the OTP failures apparently do not accumulate). Same as round 3 (UIR-AUTH-014 fail); reproduce by hand.

### UIR-AUTH-015

**Result: pass**

Short: Footer 'DI' / 'diz_manager' / 'data_manager' (text-transform capitalize → 'Data_manager'); title 'Konto' → /account 'Konto'; Abmelden → /login, no sidebar

Steps: logged in as diz_manager, read the sidebar footer; hovered the avatar block, clicked it; clicked the logout icon (title "Abmelden").
Observed (DOM): footer leaf texts 'DI', 'diz_manager', 'data_manager' (computed `text-transform: capitalize`, rendered 'Data_manager' in the zoom); button title 'Konto' (native tooltip not rendered in tool screenshots); click → `/account`, h1 'Konto'; logout → `/login`, no `aside`/`nav` element.

### UIR-AUTH-016

**Result: pass**

Short: Abmelden → /login; Back → /login; typed /cohort → /login

Steps: forscher1 on `/cohort`, hovered and clicked the sidebar logout icon (title "Abmelden"); browser Back; then `/cohort` via the address bar.
Observed: after the click `/login`; Back → URL briefly `/cohort`, 2 s later `/login` with the login card (h1 'EyeMatics'); `/cohort` typed → `/login` ('Benutzerkennung', 'Passwort'). No cohort content was found in the DOM at the read-outs; a sub-second flash before the redirect cannot be excluded by DOM reads.

### UIR-AUTH-017

**Result: pass**

Short: Before logout: emd-token, emd-cohort-filters, emd-recent:forscher1; after: none (only emd-locale); re-login: Weitermachen empty, filters reset

Steps: forscher1; Kohortenbildung "Alter Min" 60, opened EM-UKA-0001 from the Detailansicht row. Deviation: opening a case did not create a "Weitermachen" entry (panel 'Noch keine kürzlichen Aktivitäten'; in 1.21.3 only Analyse/Qualität/Outcomes views record recent activity, see `useRecentActivity` callers), so "Analyse" was opened to create one ('Weitermachen: Analyse'). Read storage, clicked "Abmelden", read storage, logged in again.
Observed: before logout sessionStorage `emd.outcomesView.v1.session, emd-token, emd-cohort-filters` (`{"ageRange":[60,null]}`), localStorage `emd-recent:forscher1, emd-locale`. After logout sessionStorage empty, localStorage only `emd-locale`. After re-login: 'WEITERMACHEN / Noch keine kürzlichen Aktivitäten', `emd-cohort-filters` null, Kohortenbildung number inputs empty, 'Kohorte: 35 Fälle' (all of forscher1's cases).
Note for the tester: the step "open a case … so it appears under Weitermachen" cannot be met as written (case views are not recorded); the expectation on the storage keys holds.

### UIR-AUTH-020

**Result: pass**

Short: After 61 s idle: fixed amber bar 'Sie werden in Kürze wegen Inaktivität abgemeldet. Bewegen Sie die Maus, um angemeldet zu bleiben.' + 'Automatische Abmeldung in 01:00', ticking 00:59, 00:58 …

Steps: `docker exec emd-registry sed -i 's/inactivityTimeoutMs: 600000/…120000/; s/warningBeforeMs: 180000/…60000/' /data/settings.yaml` (container name of this run); logged out, logged in as forscher1 in the pane (in-page fill), no mouse/keyboard input; a 1-s sampler recorded the page. Restored 600000/180000 afterwards (grep confirmed).
Observed: 3–60 s no banner; at 61 s a `position: fixed` bar, background oklch(0.72 0.14 75) (amber), text 'Sie werden in Kürze wegen Inaktivität abgemeldet. Bewegen Sie die Maus, um angemeldet zu bleiben.' / 'Automatische Abmeldung in 01:00', then 00:59, 00:58 … once per second (screenshot at 00:51).

### UIR-AUTH-023

**Result: pass**

Short: 7 chars → 'Neues Passwort muss mindestens 8 Zeichen lang sein.'; mismatch → 'Die Passwörter stimmen nicht überein.'; valid → fields cleared + green box; new password logs in, old fails

Steps: forscher2 (current password = the test value set in UIR-ADMIN-026), sidebar user block → `/account`; "Passwort ändern" with new/confirm 'abcdefg'; then 'abcdefgh1'/'abcdefgh2'; then 'Neu-Passwort-9' twice; logout; login with the old password, then with 'Neu-Passwort-9'.
Observed: (2) red box 'Neues Passwort muss mindestens 8 Zeichen lang sein.' (text oklch(0.444 0.177 26.9)) ([UIR-AUTH-023-short.jpg](registry-run/UIR-AUTH-023-short.jpg)); (3) 'Die Passwörter stimmen nicht überein.' ([UIR-AUTH-023-mismatch.jpg](registry-run/UIR-AUTH-023-mismatch.jpg)); (4) all three fields empty, green box (background oklch(0.982 0.018 155.8), check icon) 'Passwort geändert. Andere offene Sitzungen wurden ungültig.'; (5) old password → 'Falsches Passwort. Bitte versuchen Sie es erneut.', 'Neu-Passwort-9' → `/`, 'Willkommen, Thomas Weber.'.

### UIR-AUTH-024

**Result: pass**

Short: Green box with check icon 'Passwort geändert. Andere offene Sitzungen wurden ungültig.'; gone after 30.3 s

Steps: kliniker (seed password) → `/account`; valid change (current password, a new ≥8-char test value twice), "Passwort ändern"; a 250-ms sampler in the page measured when the box disappears (no reload).
Observed: box text 'Passwort geändert. Andere offene Sitzungen wurden ungültig.', background oklch(0.982 0.018 155.8) (green), svg icon present; disappeared 30.25 s after the click.

### UIR-AUTH-025

**Result: pass**

Short: Not active + 'TOTP aktivieren'; QR 200×200, 'Manueller Schlüssel' otpauth://, 10 recovery codes in 2 columns, input maxlength 6; confirm → 'TOTP ist aktiv. · … 10' + red 'TOTP deaktivieren'; disable → not active

Steps (pane): klinikleitung → `/account`; "TOTP aktivieren" (real click); codes computed in the page from the otpauth secret (no authenticator app) and set into the code fields in-page; "Bestätigen"; then "TOTP deaktivieren" with a fresh code.
Observed: step 1 'TOTP ist nicht aktiv. Aktivierung erhöht die Sicherheit Ihres Kontos.' + "TOTP aktivieren". Step 2: `<img>` width attribute 200, rendered 200 px (PNG data URL, 1-px border) ([UIR-AUTH-025-qr.jpg](registry-run/UIR-AUTH-025-qr.jpg)); `<details>` 'Manueller Schlüssel' with an `otpauth://…` string; grid of 10 recovery codes, 2 columns (188px 188px); confirmation input maxLength 6. Step 4: 'TOTP ist aktiv. · Verbleibende Wiederherstellungscodes: 10', "TOTP deaktivieren" background oklch(0.577 0.245 27.3) (red), white text. Step 5: back to 'TOTP ist nicht aktiv …' + "TOTP aktivieren". Secret and recovery codes are not stored in this report.

### UIR-AUTH-026

**Result: pass**

Short: Empty fields and empty password: 'Bitte Benutzerkennung und Passwort eingeben.', no /api/auth/login request; empty OTP: 'Bitte OTP eingeben.', stays on OTP step

Steps (pane): /login, both fields empty, "Weiter"; `forscher1` + empty password, "Weiter" (fetch wrapper and resource timing watched for /api/auth/login); with 2FA on, correct password → OTP step, "Anmelden" with an empty "OTP-Code".
Observed: steps 1 and 2 red box 'Bitte Benutzerkennung und Passwort eingeben.'; no request to /api/auth/login (fetch log empty, 0 resource entries); step 3 'Bitte OTP eingeben.' with the OTP input still visible.

### UIR-AUTH-027

**Result: fail**

Short: After the admin reset and access-token expiry, clicking 'Analyse' still rendered /analysis with data (no redirect); only typing /cohort (reload) → /login

Setup: browser A = Browser pane (forscher1, logged in 14:54:17, access token valid until 15:04:17), browser B = Claude in Chrome (admin) — separate cookie jars.
Steps: A on `/cohort`; B "Verwaltung" → key icon "Passwort zurücksetzen" on forscher1, confirm (native dialog answered OK by the page stub; text 'Passwort für "forscher1" wirklich zurücksetzen? Es wird ein neues Passwort generiert; bestehende Sitzungen werden ungültig.') at 14:54:51; A kept active with real mouse hovers about once a minute; at 15:04:35 (after the expiry) clicked "Analyse" in A's sidebar; then typed `/cohort`.
Observed: A went to `/analysis` and rendered it normally ('35 Fälle in der aktuellen Kohorte', charts; token still in sessionStorage) — no redirect within 3 s ([UIR-AUTH-027-analyse.jpg](registry-run/UIR-AUTH-027-analyse.jpg)). Typing `/cohort` (full page load) → `/login`.
Expected vs observed: Expected A to be redirected to /login on its own after clicking "Analyse" (refresh rejected with 401); observed the analysis page with the expired token — the redirect happened only on the next full page load. Possibly the Analyse view made no API request (data cached in the client), so no refresh was attempted; reproduce by hand (incl. network tab).

### UIR-CASE-001

**Result: fail**

Short: Row click → /case/pat-uka-008, h1 'EM-UKA-0008' (ok); Zurück → /cohort but the summary view, not the Detailansicht

Steps (Chrome): admin, "Kohortenbildung" (filter Diabetische Retinopathie still set from UIR-AGG-016, 19 Fälle), "Detailansicht", clicked row 3 (Pseudonym EM-UKA-0008), then "Zurück".
Observed: URL `/case/pat-uka-008`, h1 'EM-UKA-0008' ([UIR-CASE-001-case.jpg](registry-run/UIR-CASE-001-case.jpg)). After "Zurück": `/cohort`, no table (0 rows), the "Detailansicht" button and the summary cards (Altersbereich/Visusbereich/Zentren) are shown.
Expected vs observed: Expected the Detailansicht still shown after "Zurück"; observed the default summary view. Same observation as rounds 2/3 (T1 withdrew it to pass then — candidate for takeover); reproduce/decide by hand.

### UIR-CASE-002

**Result: pass**

Short: Datenqualität: clicked EM-UKA-0003 → panel 'EM-UKA-0003' + 'Vollständige Fallansicht' → /case/pat-uka-003, h1 'EM-UKA-0003'

Steps (Chrome): `/quality`, clicked EM-UKA-0003 in the case list (detail panel opened with 'EM-UKA-0003' and the "Vollständige Fallansicht" button next to it), clicked the button.
Observed: URL `/case/pat-uka-003`, h1 'EM-UKA-0003'.

### UIR-CASE-003

**Result: pass**

Short: 'Fall nicht gefunden.' + 'Zurück'; Zurück → previous page /cohort

Steps (Chrome): typed `/case/does-not-exist`; clicked "Zurück".
Observed: main text 'Fall nicht gefunden.' and a "Zurück" link-button, sidebar intact (no error boundary); "Zurück" → `/cohort` (the previous history entry).

### UIR-CASE-004

**Result: pass**

Short: Zurück above card; 'Pseudonym' / 'EM-UKA-0003', 'Alter: 65 Jahre', 'Männlich', 'Universitätsklinikum Aachen', 'Rechtes Auge (OD)', '111 Kontakte'

Steps (Chrome): opened `/case/pat-uka-003`, inspected the top card.
Observed: "Zurück" button bottom edge above the h1 card; card texts in order 'Pseudonym', 'EM-UKA-0003' (h1), 'Alter: 65 Jahre', 'Männlich', 'Universitätsklinikum Aachen', badge 'Rechtes Auge (OD)', badge '111 Kontakte'.

### UIR-CASE-005

**Result: pass**

Short: Only 'EM-UKA-0003' identifies; 'Alter: 65 Jahre'; no name, no 'Geburt'; the only full dates are 2023-11-12 (OCT date)

Steps (Chrome): `/case/pat-uka-003`; searched the whole `main` text (header and all cards incl. OCT caption, medication, anamnesis, findings) for date patterns `YYYY-MM-DD` / `dd.mm.19YY` and for 'Geburt'/'geb.'.
Observed: identifier only 'EM-UKA-0003'; age 'Alter: 65 Jahre'; no 'Geburt'/'geb.'; `YYYY-MM-DD` matches only '2023-11-12' (3×, the OCT image date), no `dd.mm.19YY`; no personal name on the page. Screenshot shared with UIR-CASE-004.

### UIR-CASE-006

**Result: review**

Short: Pill reads 'AMD (OD) seit 12.11.2023' (eye marker between label and date); title 'Altersbedingte Makuladegeneration (267718000)'; no raw code in the text

Steps (Chrome): `/case/pat-uka-003`, hovered the purple diagnosis pill.
Observed: pill text 'AMD (OD) seit 12.11.2023' (background oklch(0.977 0.014 308.3), light purple), `title` 'Altersbedingte Makuladegeneration (267718000)' (native tooltip not rendered in tool screenshots). The DMÖ variant was not opened.
For the tester: Expected the pill to read 'AMD seit 12.11.2023'; the pill additionally shows the eye '(OD)' between label and date — judge whether that matches the intent (short label, no raw SNOMED code holds). Same as round 3 (review).

### UIR-CASE-007

**Result: pass**

Short: Teal pill with stethoscope 'Behandlungsindikation: Altersbedingte Makuladegeneration' (EM-UKA-0003, EM-UKC-0008); the absent case was not found

Steps (Chrome): opened cases (EM-UKA-0003, EM-UKA-0004, EM-UKA-0008, EM-UKC-0008) and read the pill row under the age line.
Observed: EM-UKA-0003 pill 'Behandlungsindikation: Altersbedingte Makuladegeneration', background oklch(0.984 0.014 180.7) (light teal), text oklch(0.511 0.096 186.4) (teal), icon `lucide-stethoscope`; EM-UKA-0008 'Behandlungsindikation: Diabetische Retinopathie'; EM-UKC-0008 'Behandlungsindikation: Altersbedingte Makuladegeneration'. Every patient of the seed has procedures; a case without a reason code on its first injection was not identified, so the "absent otherwise" branch was not observed.

### UIR-CASE-008

**Result: pass**

Short: EM-UKA-0004: badge '1 Unerwünschte Ereignisse' = section 'Unerwünschte Ereignisse (1)' = 1 row

Steps (Chrome): adverse-event cases located via the bundle data (Conditions with category 'adverse-event': pat-uka-001, -004, -022, -030, pat-ukt-005, -021 …); opened `/case/pat-uka-004`, read the header badge, scrolled to the orange section.
Observed: header badge '1 Unerwünschte Ereignisse' (background oklch(0.98 0.016 73.7), orange tint); section heading 'Unerwünschte Ereignisse (1)'; 1 row 'Erhöhter IOD nach Injektion · OS · 10.1.2024 · resolved'.

### UIR-CASE-009

**Result: pass**

Short: EM-UKA-0003: 'Kritische Überschreitungen: 2× CRT > 400 µm 6× IOD > 21 mmHg', 2 CRT points above the red line; EM-UKC-0008 (not in the critical list): no red badge

Steps (Chrome): `/case/pat-uka-003` (CRT points above the red line); counted CRT dots above the red (#ef4444) reference line; then a case without critical values: EM-UKC-0008 (one of the 12 patients missing from the 233-entry 'Fälle mit kritischen Werten' list).
Observed: EM-UKA-0003 badge 'Kritische Überschreitungen: 2× CRT > 400 µm 6× IOD > 21 mmHg'; 26 violet CRT dots, 2 above the red line (= 2). EM-UKC-0008: no 'Kritische Überschreitungen' text; CRT curve just below the 400 line (screenshot).

### UIR-CASE-012

**Result: pass**

Short: No 'Kohorten-Referenz anzeigen'; 'Kohorten vergleichen' rightmost with badges left; no reference off; with 'Alle Patienten' medians/bands, % bars, grey cloud appear

Steps (Chrome): `/case/pat-uka-003` (red 'Kritische Überschreitungen' badge); checked header and charts; "Kohorten vergleichen" → ticked "Alle Patienten"; inspected the charts. Unticking: see UIR-CASE-013/030 (done after this item's read-out).
Observed: no text 'Kohorten-Referenz anzeigen'; the cluster's last child is "Kohorten vergleichen", the badge + ℹ to its left; overlay off: no 'Kohorten-Median'/'Kohorten-IQR' text. With "Alle Patienten": Visus/CRT legend 'Kohorten-IQR CRT/Visus (25.–75. Perz.)', 'Kohorten-Median CRT/Visus'; baseline chart 'Kohorten-IQR … -Änderung', 'Kohorten-Median … -Änderung'; IOD 'Kohorten-IQR IOD (25.–75. Perz.)', 'Kohorten-Median IOD'; histograms 'Patient (% der eigenen Messungen)' / 'Kohorten-Median (% pro Bin)' on 0–60 % / 0–40 % axes; scatter grey cloud with legend 'Kohorte' / 'Messungen' ([UIR-CASE-012-overlay.jpg](registry-run/UIR-CASE-012-overlay.jpg)).

### UIR-CASE-013

**Result: pass**

Short: Panel 'Vergleichskohorte wählen': 'Alle Patienten (N=245 Patient:innen)' first, 'AMD-Test (N=149 Patient:innen)', none ticked; ticking AMD-Test adds medians/bands, unticking removes them

Steps (Chrome): saved search 'AMD-Test' (AMD, contains pat-uka-003) from UIR-AGG-005; `/case/pat-uka-003` → "Kohorten vergleichen"; ticked AMD-Test; then unticked it.
Observed: button present (also on every other case opened in this run); panel 'Vergleichskohorte wählen | Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten) | Alle Patienten (N=245 Patient:innen) | AMD-Test (N=149 Patient:innen)', both unchecked. Ticked → 'Kohorten-Median Visus/CRT' and IQR bands in Visus/CRT (screenshot). Unticked → no 'Kohorten-Median'/'Kohorten-IQR' text, x axis back to dates, histograms back to counts, scatter without 'Kohorte'. The branch "patient in no saved search → only 'Alle Patienten'" was not checked.

### UIR-CASE-014

**Result: pass**

Short: 'Vergleichskohorte: Alle Patienten (N=245)'; with AMD-Test 'Vergleichskohorte: AMD-Test (N=149)' (indigo); unticked → hidden

Steps (Chrome): `/case/pat-uka-003`, "Kohorten vergleichen" → "Alle Patienten" (earlier) and → "AMD-Test"; read the badge below the control cluster; unticked.
Observed: 'Vergleichskohorte: Alle Patienten (N=245)' (N = 245 total cases); 'Vergleichskohorte: AMD-Test (N=149)', pill background oklch(0.962 0.018 272.3), text oklch(0.457 0.24 277.0) (indigo); after unticking no 'Vergleichskohorte:' badge.

### UIR-CASE-015

**Result: pass**

Short: 'BEHANDLUNGSVERLAUF' (uppercase), 45 tiles in ascending date order, first 12.11.23 with Visus/CRT/OCT icons; titles 'Visus: 0.34', 'CRT: 347 µm', 'OCT: OCT Macula', 'Intravitreale Injektion'

Steps (Chrome): `/case/pat-uka-003`, heading under the diagnosis pills, read tile dates and the icon titles (hover tooltips are native titles).
Observed: heading text 'Behandlungsverlauf' with `text-transform: uppercase` (shown 'BEHANDLUNGSVERLAUF'); 45 tiles, dates dd.mm.yy ascending; first tile '12.11.23' with eye, pulse and three camera-eye icons, titles 'Visus: 0.34', 'CRT: 347 µm', 'OCT: OCT Macula' (×3); 2nd tile syringe 'Intravitreale Injektion'; 5th tile 'Visus: 0.38', 'CRT: 349 µm'.
Side observation: the tile tooltip shows 'Visus: 0.34' with a decimal point in the German UI.

### UIR-CASE-016

**Result: fail**

Short: Tile turns amber, amber dashed line (#f59e0b, 4 2) in both charts, second click clears — but the line carries no date label

Steps (Chrome): `/case/pat-uka-003`, overlay off; clicked the body of tile 22.02.24 (eye + pulse icons); moved the mouse away; inspected both charts; clicked the tile again.
Observed: tile classes `bg-amber-50 border-amber-300` (background oklch(0.987 0.022 95.3), border oklch(0.879 0.169 91.6)); one `.recharts-reference-line` with stroke #f59e0b, dasharray '4 2', width 2 in "Visusverlauf und Netzhautdicke (CRT)" and one in "Veränderung von Visus und CRT …" at 02/24. The reference lines contain only a `<line>` — no text element, no date label (zoom screenshot; first screenshot [UIR-CASE-016-before.jpg](registry-run/UIR-CASE-016-before.jpg) with the mouse still on the tile shows its hover colour). Second click → 0 amber lines, tile back to normal.
Expected vs observed: Expected 'a vertical amber dashed line labelled with the date'; observed the line without any label. Reproduce by hand.

### UIR-CASE-017

**Result: pass**

Short: Syringe in strip → list row 1 amber + ring, IVI marker solid amber; again → cleared; focused list row + Space → aria-pressed true, same highlight

Steps (Chrome): `/case/pat-uka-003` (list 'Intravitreale Injektionen (22)'); clicked the syringe of tile 17.11.23; clicked it again; focused row 3 of the injection list (`focus()`, the row is a focusable `div` with aria-pressed — Tab navigation itself not exercised) and pressed Space (real key).
Observed: after the click row '1 17.11.2023 Intravitreale Injektion OD Aflibercept' aria-pressed true, classes `bg-amber-50 ring-1 ring-amber-300`, background oklch(0.987 0.022 95.3); chart reference lines: 21 dashed blue (#3b82f6, '2 2') + 1 solid amber (#f59e0b, width 2, no dasharray) ([UIR-CASE-017-strip.jpg](registry-run/UIR-CASE-017-strip.jpg)). Second click → 0 pressed rows, no solid amber line. Space on row 3 → aria-pressed 'true', same amber/ring classes, 1 solid amber line at 02/24.

### UIR-CASE-018

**Result: pass**

Short: After back + other row (EM-UKA-0002): no amber line/tile; AMD-Test still ticked ('Vergleichskohorte: AMD-Test (N=149)'), reference shown

Steps (Chrome): "Kohortenbildung" (AMD + DR ticked), "Detailansicht", row EM-UKA-0001 → clicked the first Behandlungsverlauf tile (2 amber lines), "Kohorten vergleichen" → ticked AMD-Test; browser Back to `/cohort`; clicked "Detailansicht" again (Back returns to the summary view, see UIR-CASE-001) and the second row (EM-UKA-0002, an AMD case).
Observed: `/case/pat-uka-002`, 0 amber reference lines, 0 amber tiles; panel checkboxes 'Alle Patienten=false', 'AMD-Test=true'; badge 'Vergleichskohorte: AMD-Test (N=149)'; 'Kohorten-Median' lines and bands drawn, x axis 'Monate seit Erstvisite'.
Side observation for the tester: the EM-UKA-0002 header shows no 'Kritische Überschreitungen' badge, although the Analyse list 'Fälle mit kritischen Werten' lists 'EM-UKA-0002 1× IOD > 21 mmHg' (UIR-AGG-007) — possibly an IOD value of the other eye; not part of this item.

### UIR-CASE-019

**Result: pass**

Short: Camera icon on 12.11.23 → page scrolled to 'OCT-Aufnahmen (3)'; caption '12.11.2023 — CRT: 347 µm', blue-bordered thumbnail 2023-11-12

Steps (Chrome): `/case/pat-uka-003`, clicked the cyan camera-eye icon (title 'OCT: OCT Macula') on tile 12.11.23.
Observed: the OCT card came into view (card top 383 px in a 1025-px viewport; the page end is reached); main caption 'OCT Macula / 12.11.2023 — CRT: 347 µm'; thumbnail with blue border '2023-11-12'. Note: pat-uka-003 has 3 OCT images (all 2023-11-12) in this image, not one as the procedure says.

### UIR-CASE-020

**Result: pass**

Short: Left 'Visus (logMAR)' green #10b981, right 'Netzhautdicke (µm)' violet #8b5cf6, green and violet lines; tooltip '5.9.2025 / Visus (logMAR): 0,38 / CRT (µm): 411 µm'

Steps (Chrome): card "Visusverlauf und Netzhautdicke (CRT)", axis labels and lines, hovered a point.
Observed: y labels 'Visus (logMAR)' (fill #10b981) and 'Netzhautdicke (µm)' (fill #8b5cf6); lines stroke #10b981 and #8b5cf6; tooltip heading '5.9.2025', rows 'Visus (logMAR): 0,38', 'CRT (µm): 411 µm'.

### UIR-CASE-021

**Result: pass**

Short: Click on the 4th blue dashed IVI line → solid amber line (width 2) + row '4 21.3.2024 …' highlighted; click again → both cleared

Steps (Chrome): fresh `/case/pat-uka-003`; 22 'IVI' markers in "Visusverlauf und Netzhautdicke (CRT)"; clicked the 4th marker line (x≈03/24); clicked it again.
Observed: after the click the marker is a solid #f59e0b line, stroke-width 2, no dasharray, and list row '4 21.3.2024 Intravitreale Injektion OD Aflibercept' (plus the strip syringe) has aria-pressed true with amber background; after the second click 0 pressed elements, 0 amber lines.
Side observation: after clicking, the whole chart area shows a blue focus outline (screenshot).
Tooling note: an earlier attempt that clicked the 'IVI' text label instead of the line was not conclusive (state mixed with other highlights); repeated cleanly after a reload.

### UIR-CASE-022

**Result: pass**

Short: Legend 'CRT (µm)'; right title 'Netzhautdicke (µm)' rotate(-90) like the left title (bottom-to-top)

Steps (Chrome): same card, legend and right axis.
Observed: legend entries 'CRT (µm)' and 'Visus (logMAR, bestkorrigiert)'; left title transform `rotate(-90, 10, 125)`, right title `rotate(-90, 972, 125)` — same rotation, reads bottom-to-top (screenshot).

### UIR-CASE-023

**Result: pass**

Short: Left axis 'Visus (logMAR)'; legend 'Visus (logMAR, bestkorrigiert)'

Steps (Chrome): same card.
Observed: left axis title 'Visus (logMAR)'; legend text 'Visus (logMAR, bestkorrigiert)' complete.

### UIR-CASE-024

**Result: pass**

Short: EM-UKC-0001 (17 Visus dates, 6 CRT dates): all markers filled (fill = series colour, white stroke), each line one continuous path; no 'Offene Kreise'/'interpoliert'

Steps (Chrome): case with dates that have only Visus or only CRT, found via the bundle data: pat-ukc-0001 (EM-UKC-0001); inspected "Visusverlauf und Netzhautdicke (CRT)" and the page text. (The AMD-Test comparison was still ticked from UIR-CASE-018 — it carries over; it does not affect the patient markers.)
Observed: circles fill #10b981 ×17 and #8b5cf6 ×6, stroke #fff (filled); patient curves #10b981 and #8b5cf6 each a single path segment (one 'M') — the line runs through missing dates; page text has no 'Offene Kreise'/'interpoliert'.

### UIR-CASE-025

**Result: pass**

Short: Overlay off: legends only patient series ('CRT (µm)', 'Visus (logMAR, bestkorrigiert)', 'CRT %', 'Visus %'), no 'Kohorten-…'; overlay on: every 'Kohorten-…' entry has its band/median drawn

Steps (Chrome): overlay off on pat-uka-003/pat-uka-002: legends of Visus/CRT, baseline, histograms, scatter, IOD; overlay on (Alle Patienten) on pat-uka-003 (UIR-CASE-012/031/039 screenshots).
Observed: off — Visus/CRT legend 'CRT (µm)', 'Visus (logMAR, bestkorrigiert)' (both lines drawn); baseline 'CRT %', 'Visus %' (both drawn); histograms, scatter and IOD without legend; no 'Kohorten-' text on the page. On — Visus/CRT 6 entries, baseline 6 entries, IOD 3 entries ('Augeninnendruck (IOD)', 'Kohorten-IQR IOD (25.–75. Perz.)', 'Kohorten-Median IOD'), histograms 'Patient (% …)' / 'Kohorten-Median (% pro Bin)', scatter 'Kohorte' / 'Messungen' — each with the corresponding band/line/bar/cloud visible in the screenshots.

### UIR-CASE-027

**Result: pass**

Short: CRT threshold 350 → the red 'Kritisch' line sits at 350 on the CRT axis (y 598 px between 300@616 and 450@561); restored 400

Steps (Chrome): admin, pat-uka-003: red dashed 'Kritisch' line at 400 (UIR-CASE-009/020); "Einstellungen" → "Klinische Schwellenwerte": CRT 350 (and IOD 18 for UIR-CASE-044 in the same save), "Speichern"; reopened the case; restored 400/21 afterwards (container settings.yaml confirmed 400 / 0.1 / 21).
Observed: red reference line at y 598 px; CRT ticks 300 at 616 px and 450 at 561 px → 350 µm ≈ 597.7 px; label 'Kritisch'. (The "Alle Patienten" comparison was ticked — carried over from EM-UKT-0027.)
Side observation for the tester: with 350/18 the header badge read 'Kritische Überschreitungen: 9× CRT > 400 µm 12× IOD > 21 mmHg' — the counts follow the new thresholds (2→9, 6→12) but the badge text still prints the default values 400 µm / 21 mmHg.

### UIR-CASE-028

**Result: pass**

Short: pat-uka-002 (overlay off): point/marker x positions proportional to time (visits 0/100/201/303 days ↔ x 346/627/911/1198 px; IVI 25.9/15.11/16.12/10.2 at the computed positions ±4 px); ticks MM/YY

Steps (Chrome): `/case/pat-uka-002` (comparison unticked; it had carried over from UIR-CASE-018); compared horizontal positions in "Visusverlauf und Netzhautdicke (CRT)", baseline chart and IOD. The visits of this case are evenly spaced (16.09.23, 25.12.23, 04.04.24, 15.07.24), the uneven gaps are in the injections (25.9 → 15.11.2023 = 51 days, 15.11 → 16.12.2023 = 31 days, 16.12.2023 → 10.2.2024 = 56 days).
Observed: visit dots at x 346, 627, 911, 1198 CSS px for days 0, 100, 201, 303 (2.81 px/day); IVI marker lines at ≈375, 517, 606, 762 px vs. computed 371, 515, 602, 759 px for days 9, 60, 91, 147 — linear in time. Tick labels '09/23, 11/23, 12/23, 02/24, 04/24, 07/24' (Visus/CRT), '09/23, 12/23, 04/24, 07/24' (baseline, IOD). A case with a 1-month-then-6-month visit gap was not searched for; the linearity was checked by computation instead of by eye.
Side observation (pat-uka-003, many visits): the IOD x tick labels overlap into an unreadable string at 1854 px width (UIR-CASE-044 screenshot).

### UIR-CASE-029

**Result: pass**

Short: Overlay: x ticks '0, 7, 14, 21, 27,6', title 'Monate seit Erstvisite'; IVI markers and amber line re-positioned (amber at month ≈3.3)

Steps (Chrome): `/case/pat-uka-003`, clicked tile 22.02.24 (amber line at 02/24, x ticks '11/23, 12/23, 02/24, 03/24, 05/24, 07/24 …'); "Kohorten vergleichen" → "Alle Patienten". Untick: see UIR-CASE-030.
Observed: x ticks '0, 7, 14, 21, 27,6' with axis title 'Monate seit Erstvisite' in Visus/CRT and baseline charts; IVI markers and the amber line now on the month axis (amber between 0 and 7, at 22.2.2024 ≈ 3.3 months after 12.11.2023; in overlay mode the amber line carries the label '22.2.2024').
Side observation: the last tick is the fractional domain end '27,6'.

### UIR-CASE-030

**Result: pass**

Short: Overlay: light-green and light-violet dashed medians with translucent bands behind the patient lines; patient lines readable

Steps (Chrome): "Kohorten vergleichen" → "Alle Patienten", card "Visusverlauf und Netzhautdicke (CRT)" (untick checked in UIR-CASE-013).
Observed: translucent green and violet bands with dashed lighter medians behind the solid patient lines (screenshot); legend entries 'Kohorten-IQR CRT (25.–75. Perz.)', 'Kohorten-IQR Visus (25.–75. Perz.)', 'Kohorten-Median CRT', 'Kohorten-Median Visus'. Readability of the patient lines is a visual judgement — in the screenshot both patient lines and their dots stay clearly visible.

### UIR-CASE-031

**Result: pass**

Short: Six legend entries: CRT (µm), Kohorten-IQR CRT/Visus (25.–75. Perz.) with boxes, Kohorten-Median CRT/Visus with line glyphs, Visus (logMAR, bestkorrigiert)

Steps (Chrome): overlay on, legend under "Visusverlauf und Netzhautdicke (CRT)".
Observed: 'CRT (µm)', 'Kohorten-IQR CRT (25.–75. Perz.)', 'Kohorten-IQR Visus (25.–75. Perz.)', 'Kohorten-Median CRT', 'Kohorten-Median Visus', 'Visus (logMAR, bestkorrigiert)'; IQR entries with translucent filled boxes, medians with line glyphs (screenshot).

### UIR-CASE-032

**Result: pass**

Short: Band entries 'Kohorten-IQR … (25.–75. Perz.)'; no 'SD', 'Standardabweichung' or 'σ' on the page

Steps (Chrome): overlay on; legends of Visus/CRT, baseline and IOD; ℹ texts; whole page text searched.
Observed: 'Kohorten-IQR CRT (25.–75. Perz.)', 'Kohorten-IQR Visus (25.–75. Perz.)', 'Kohorten-IQR CRT-Änderung (25.–75. Perz.)', 'Kohorten-IQR Visus-Änderung (25.–75. Perz.)', 'Kohorten-IQR IOD (25.–75. Perz.)'; ℹ texts speak of 'Interquartilsbereich (IQR, 25.–75. Perzentil)'; regex /Standardabweichung|\bSD\b|σ/ over the page text: no match.

### UIR-CASE-033

**Result: pass**

Short: ℹ next to the comparison: relative time since each patient's own first visit, not calendar date; median + IQR per relative month; current patient excluded; axis 'Monate seit Erstvisite'

Steps (Chrome): overlay on; read the ℹ text of the comparison control (aria-label/title; tool screenshots do not render native tooltips).
Observed: 'Die Kohorten-Referenz aggregiert die Vergleichsgruppe nach relativer Zeit seit der jeweils ersten Visite jedes Patienten (nicht nach Kalenderdatum). Pro relativem Monat werden Median und IQR (25.–75. Perzentil) über die Peers berechnet; der aktuelle Patient ist ausgeschlossen. Diese Referenzwerte werden auf die Kalenderdaten des aktuellen Patienten abgebildet (gleiche verstrichene Behandlungszeit).'; x axis 'Monate seit Erstvisite'.
Side observation: the last sentence ("auf die Kalenderdaten … abgebildet") reads as if the axis stayed in calendar dates, while the axis switches to months.

### UIR-CASE-034

**Result: pass**

Short: Tooltips '9,4 Monate seit Erstvisite' with patient values + 'Kohorten-Median Visus/CRT', '… Kohorten-Median Änderung', '11 Monate … Kohorten-Median IOD'; no value pairs

Steps (Chrome): overlay on; hovered a visit point in Visus/CRT, the same relative month in the baseline chart, and a point in IOD.
Observed: Visus/CRT '9,4 Monate seit Erstvisite | Visus (logMAR): 0,10 | CRT (µm): 329 µm | Kohorten-Median Visus: 0,48 | Kohorten-Median CRT: 373 µm'; baseline '9,4 Monate seit Erstvisite | Visus %: 135,3% | CRT %: -5,2% | Kohorten-Median Änderung: 17,6% | Kohorten-Median Änderung: -5%'; IOD '11 Monate seit Erstvisite | Kohorten-Median IOD: 18,4 mmHg | Augeninnendruck (IOD): 21,3 mmHg' ([UIR-CASE-034-iod.jpg](registry-run/UIR-CASE-034-iod.jpg)). No comma-separated value pairs.
Side observation: in the baseline tooltip both median rows are labelled 'Kohorten-Median Änderung' without saying which is Visus and which CRT.

### UIR-CASE-035

**Result: pass**

Short: Off: short explanations for Visus/CRT, baseline, IOD; on: texts add IQR band (25.–75. Perzentil) and 'Monate seit Erstvisite' (IOD: 'relative Zeit seit … erster Visite'); icons tabbable with 2-px teal ring

Steps (Chrome): overlay off (pat-uka-002): read the ℹ texts (aria-label; native tooltips are not rendered in tool screenshots); overlay on (pat-uka-003, UIR-CASE-033): same three icons; keyboard: focused "Zurück" and pressed Tab (real key).
Observed: off — Visus/CRT 'Verlauf der gemessenen Sehschärfe (Visus, linke Achse) und der zentralen Netzhautdicke (CRT, rechte Achse) über die Kalenderdaten der Visiten.'; baseline 'Relative prozentuale Änderung gegenüber dem Ausgangswert — …'; IOD 'Verlauf des Augeninnendrucks (IOD) je Visite. Die rote Linie markiert den kritischen Schwellenwert.'. On — Visus/CRT and baseline add 'Kohorten-Overlay aktiv: Das schattierte Band ist der Interquartilsbereich (IQR, 25.–75. Perzentil) … Die X-Achse wechselt auf „Monate seit Erstvisite“ …'; IOD adds 'IQR (25.–75. Perzentil) … aggregiert nach relativer Zeit seit der jeweils ersten Visite jedes Peers' (no literal 'Monate seit Erstvisite' in the IOD text). Tab from "Zurück" focuses the header ℹ (`span tabindex=0`, `:focus-visible` true, box-shadow 0 0 0 2px oklch(0.55 0.12 195) — teal ring, zoom screenshot); all four ℹ spans have tabindex 0 and the same focus-visible ring classes.
Side observation: the next Tab stops go to "Kohorten vergleichen" and then to 'Vergleichsansicht schließen' of the closed comparison drawer (a hidden element is still in the tab order).

### UIR-CASE-036

**Result: pass**

Short: Heading 'Intravitreale Injektionen (22)', 22 rows numbered 1..22 with date, 'OD' tag and violet 'Aflibercept' badge; card scrolls at 380 px; no case without injections exists

Steps (Chrome): pat-uka-003 card right of Visus/CRT; counted rows; searched the bundle data for a case without injections.
Observed: heading 'Intravitreale Injektionen (22)'; 22 `aria-pressed` rows, e.g. '1 17.11.2023 Intravitreale Injektion OD Aflibercept', '2 16.12.2023 …'; list max-height 380px (scrolls); agent badge violet text. Every one of the 245 patients has at least one Procedure 'Intravitreal injection' (36189003), so step 3 ('(0)' + no-injections text) cannot be shown with this seed.

### UIR-CASE-037

**Result: pass**

Short: Card title as expected; y '%', grey dashed zero line (#94a3b8, 3 3); green 'Visus %' and violet 'CRT %' start at 0 % (11/23); ℹ explains relative change per own baseline

Steps (Chrome): card "Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)": axis, zero line, series, ℹ text. With "Alle Patienten" ticked see UIR-CASE-039.
Observed: title 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)'; y label '%'; reference line stroke #94a3b8 dasharray '3 3'; legend 'CRT %' (violet), 'Visus %' (green); both series start at 0 at 11/23 (screenshot); ℹ text 'Relative prozentuale Änderung gegenüber dem Ausgangswert — Visus bezogen auf den ersten Visus-Wert, CRT bezogen auf den ersten CRT-Wert (je eigener Ausgangswert).'.

### UIR-CASE-038

**Result: not testable**

Short: No case in this image has a first Visus-only tile with the first CRT on a later date (bundle data: every patient's first Visus and first CRT share the same date)

Steps (Chrome): searched the bundle data (`/api/fhir/bundles` as admin) for patients whose earliest Visus (79880-1) date is earlier than their earliest CRT (LP267955-5) date: none of the 245.
Observed: the precondition cannot be met with the image's seed; the per-metric anchoring itself is visible on every case (both series start at 0 % at the first measurement, UIR-CASE-037). Tester: check with a data set that has a Visus-only first visit, or accept as not testable.

### UIR-CASE-039

**Result: pass**

Short: Baseline chart in overlay: x 'Monate seit Erstvisite', green/violet bands + dashed medians, legend 'Kohorten-IQR Visus-/CRT-Änderung (25.–75. Perz.)', 'Kohorten-Median Visus-/CRT-Änderung'; amber line at the same month

Steps (Chrome): tile 22.02.24 clicked (amber line), "Kohorten vergleichen" → "Alle Patienten"; card "Veränderung von Visus und CRT …".
Observed: title unchanged 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)'; x ticks '0, 7, 14, 21, 27,6', title 'Monate seit Erstvisite'; legend 'CRT %', 'Kohorten-IQR CRT-Änderung (25.–75. Perz.)', 'Kohorten-IQR Visus-Änderung (25.–75. Perz.)', 'Kohorten-Median CRT-Änderung', 'Kohorten-Median Visus-Änderung', 'Visus %' (same box/line swatch style as Visus/CRT); amber line labelled '22.2.2024' between 0 and 7, like in Visus/CRT (screenshot).

### UIR-CASE-040

**Result: pass**

Short: Visus bins 0–0,2…0,8–1,0, CRT bins <200…>400 with >400 red; y 'Häufigkeit'; visible bars; tooltips '0,4–0,6 / Messungen: 14 (53,8%)', '>400 / Messungen: 3 (11,5%)'

Steps (Chrome): overlay off, row "Visus-Verteilung" / "CRT-Verteilung (µm)", hovered a bar in each.
Observed: Visus x '0–0,2, 0,2–0,4, 0,4–0,6, 0,6–0,8, 0,8–1,0' (decimal commas), bar heights 70/123/26/9 px (0–0,2 empty); CRT x '<200, 200–250, 250–300, 300–350, 350–400, >400', bar fills #8b5cf6 ×4 and #ef4444 for >400; y label 'Häufigkeit' in both; tooltips '0,4–0,6 / Messungen: 14 (53,8%)' and '>400 / Messungen: 3 (11,5%)'.

### UIR-CASE-041

**Result: pass**

Short: Overlay: two bars per bin (colour + grey), 0–70 %/0–50 % axes, legend 'Patient (% der eigenen Messungen)' / 'Kohorten-Median (% pro Bin)', ℹ; tooltip '0,2–0,4 / Patient …: 62,5% (5 Messungen) / Kohorten-Median …: 47,2% (6 Messungen)'; untick → count bars

Steps (Chrome): EM-UKT-0027 with "Alle Patienten" ticked (also seen on pat-uka-003); "Visus-Verteilung" and "CRT-Verteilung (µm)"; hovered the 0,2–0,4 column; untick (pat-uka-003, UIR-CASE-013).
Observed: grouped bars (green/violet patient bar + grey cohort bar) on % axes (0–70 %, 0–50 %), legend 'Patient (% der eigenen Messungen)' and 'Kohorten-Median (% pro Bin)', ℹ next to both titles; tooltip (read from the screenshot — the tooltip element is not a `.recharts-tooltip-wrapper`) '0,2–0,4' / 'Patient (% der eigenen Messungen): 62,5% (5 Messungen)' / 'Kohorten-Median (% pro Bin): 47,2% (6 Messungen)'. After unticking: y axis 'Häufigkeit' with counts and single bars of visible height.

### UIR-CASE-042

**Result: pass**

Short: x 'Visus (dezimal)', y 'CRT (µm)'; amber points; tooltip '2024-05-26 / Visus: 0,49 / CRT: 372 µm'

Steps (Chrome): card "Visus vs. CRT", hovered an amber point.
Observed: x label 'Visus (dezimal)' (ticks 0, 0,25, 0,5, 0,75, 1), y label 'CRT (µm)'; point fill #f59e0b (amber); tooltip '2024-05-26' / 'Visus: 0,49' / 'CRT: 372 µm'. English variant not checked here.

### UIR-CASE-043

**Result: pass**

Short: Overlay: translucent grey cloud behind amber points, legend 'Kohorte' / 'Messungen'; unticking removes both

Steps (Chrome): pat-uka-003, "Kohorten vergleichen" → "Alle Patienten"; card "Visus vs. CRT"; untick (UIR-CASE-013).
Observed: grey semi-transparent points behind the amber patient points, legend 'Kohorte' (grey dot) and 'Messungen' (amber dot); after unticking the card text has no 'Kohorte' and only the amber points remain (y axis back to 0–600 µm).

### UIR-CASE-044

**Result: pass**

Short: IOD card: 'Messmethode: —', '(OD)' in title, indigo line with filled points on 0–30; IOD 18 → red line at 18 with label '18'; every case has IOD (no 'Keine Daten verfügbar' case)

Steps (Chrome): pat-uka-003 card "Augeninnendruck (IOD)"; IOD threshold 18 saved together with UIR-CASE-027's CRT 350, case reopened, restored 21; searched the bundle data for a case without IOP measurements.
Observed: 'Messmethode: —', title 'Augeninnendruck (IOD) (OD)', indigo line (#6366f1) with filled points, y ticks 0, 8, 16, 24, 30, red dashed line labelled '21'. With 18: red line at 1565 px between 16@1571 and 30@1527 (18 ≈ 1564.7 px), red label '18'. All 245 patients have IOP observations, so step 4 ('Keine Daten verfügbar') cannot be shown with this seed.
Side observation: on pat-uka-003 (many visits) the IOD x tick labels overlap into an unreadable string (screenshot).

### UIR-CASE-045

**Result: pass**

Short: EM-UKT-0027 overlay: IOD x ticks '0, 10, 20', title 'Monate seit Erstvisite'; dashed light-indigo median (#a5b4fc) + indigo band (#6366f1, 0.15); legend 'Kohorten-Median IOD', 'Kohorten-IQR IOD (25.–75. Perz.)'; no bars

Steps (Chrome): `/case/pat-ukt-027` (EM-UKT-0027, opened directly), "Kohorten vergleichen" → "Alle Patienten", card "Augeninnendruck (IOD)".
Observed: x ticks '0, 10, 20' (integers only, no dd.mm./MM/YY), axis label 'Monate seit Erstvisite'; median curve stroke #a5b4fc dashed (4px 3px); area fill #6366f1, fill-opacity 0.15; patient line #6366f1; legend 'Augeninnendruck (IOD)', 'Kohorten-IQR IOD (25.–75. Perz.)', 'Kohorten-Median IOD'; 0 `.recharts-bar`.
Side observation: this case's HbA1c card shows '10%' and '7%' (no decimal) — cf. UIR-CASE-047.

### UIR-CASE-046

**Result: pass**

Short: 'Refraktion (OD)': 2 grey blocks 12.11.2023 and 28.2.2026, Sphäre/Zylinder/Achse ('-0.03 dpt', '-0.12 dpt', '118°'; '+1.83 dpt', '-0.20 dpt', '142°')

Steps (Chrome): card "Refraktion" on pat-uka-003.
Observed: title 'Refraktion (OD)'; block '12.11.2023 · Sphäre -0.03 dpt · Zylinder -0.12 dpt · Achse 118°'; block '28.2.2026 · Sphäre +1.83 dpt · Zylinder -0.20 dpt · Achse 142°'. The no-data branch ('Keine Daten verfügbar') was not opened for this card.

### UIR-CASE-047

**Result: fail**

Short: Amber box 'Diabetes mellitus Typ 1 / Diabetes seit 18.10.2019', values >7.0 red, ≤7.0 green — but one row reads '6%' instead of 'x.x%'; pat-uka-003 'Keine Daten verfügbar'

Steps (Chrome): case with HbA1c found via the bundle data (pat-uka-008, Diabetische Retinopathie; opened directly instead of via the /cohort filter); card "HbA1c"; pat-uka-003 for the no-data branch (UIR-CASE-046 screenshots).
Observed: amber box (background oklch(0.987 0.022 95.3)) 'Diabetes mellitus Typ 1' / 'Diabetes seit 18.10.2019'; rows '3.2.2024 7.6%' (red oklch(0.577 0.245 27.3)), '16.11.2024 6.8%' (green oklch(0.627 0.194 149.2)), '16.11.2024 7.2%' (red), '15.2.2025 6%' (green), '18.4.2025 5.8%' (green). pat-uka-003: 'HbA1c | Keine Daten verfügbar'.
Expected vs observed: Expected each row as 'x.x%'; the 6.0 value is shown as '6%' (no decimal). Colour rule holds. Side observation: decimal point ('7.6%') in the German UI.

### UIR-CASE-048

**Result: pass**

Short: pat-uka-003: 'NICHT-OPHTHALMOLOGISCH' / 'Koronare Herzkrankheit seit 9.10.2021'; pat-ukc-0001: 'Keine Anamnese dokumentiert'

Steps (Chrome): `/case/pat-uka-003` card "Anamnese"; a case without anamnesis conditions (pat-ukc-0001, found via the bundle data).
Observed: pat-uka-003 sub-heading 'NICHT-OPHTHALMOLOGISCH' (uppercase), row 'Koronare Herzkrankheit seit 9.10.2021'; pat-ukc-0001 'Anamnese | Keine Anamnese dokumentiert'.

### UIR-CASE-049

**Result: pass**

Short: pat-uka-003: 'VORDERER AUGENABSCHNITT' (2 rows) and 'HINTERER AUGENABSCHNITT' (2 rows) with date '(OD)'; pat-ukc-0001: 'Keine Befunde'

Steps (Chrome): `/case/pat-uka-003` card "Befunde"; case without findings (pat-ukc-0001).
Observed: 'VORDERER AUGENABSCHNITT': 'Beginnende senile Katarakt 12.11.2023(OD)', 'Vorderer Augenabschnitt unauffällig 28.2.2026(OD)'; 'HINTERER AUGENABSCHNITT': 'Makulaödem 12.11.2023(OD)', 'Netzhautblutung 28.2.2026(OD)'; pat-ukc-0001 'Befunde | Keine Befunde'.

### UIR-CASE-050

**Result: pass**

Short: pat-uka-004: section 'Unerwünschte Ereignisse (1)', row 'Erhöhter IOD nach Injektion · OS · 10.1.2024' + green 'resolved'; pat-ukc-0001: no section

Steps (Chrome): adverse-event case pat-uka-004 (record for later rounds: pat-uka-001, -004, -022, -030, pat-ukt-005, -021 have adverse events); section rows; a case without the badge (pat-ukc-0001).
Observed: 'Unerwünschte Ereignisse (1)' with 1 row 'Erhöhter IOD nach Injektion', 'OS', '10.1.2024', green badge 'resolved'. No 'active' (red) row seen in this case. pat-ukc-0001: no 'Unerwünschte Ereignisse' text at all (no '(0)' heading).

### UIR-CASE-051

**Result: pass**

Short: pat-uka-009: 'Aflibercept · Eylea (blue) · Beendet (grey) · seit 14.3.2024 — bis 9.11.2024', amber '⇄ Präparatwechsel', 'Faricimab · Vabysmo · Aktiv (green) · seit 9.11.2024'; pat-uka-003 'Medikation (1)' Aflibercept Aktiv

Steps (Chrome): `/case/pat-uka-003` card "Medikation (1)"; a case with two agents where the first has an end date (pat-uka-009, found via the bundle data).
Observed: pat-uka-003 'Medikation (1) | Aflibercept | Eylea | Aktiv | seit 12.11.2023'. pat-uka-009 'Medikation (2)': rows sorted by start date; trade-name tags 'Eylea', 'Vabysmo' (blue oklch(0.546 0.245 262.9)); 'Beendet' grey, 'Aktiv' green; 'seit 14.3.2024 — bis 9.11.2024'; between them an amber text row with arrow icon 'Präparatwechsel' (no amber background). Every patient in this image has medication, so the 'Keine Medikation dokumentiert.' branch could not be shown.

### UIR-CASE-052

**Result: pass**

Short: pat-uka-006: 3 thumbnails, caption 'OCT Macula / 10.11.2023 — CRT: 340 µm'; arrow and thumbnail change image and blue border; Vergleich: two images with selects, left select changes only the left image

Steps (Chrome): case with >1 OCT image: pat-uka-006 (3 images; in this image every case has one imaging study, all images of a case share one date); OCT card: right arrow; third thumbnail; "Vergleich"; changed the left select.
Observed: thumbnails '2023-11-10' ×3 (first blue-bordered); caption 'OCT Macula / 10.11.2023 — CRT: 340 µm'. Right arrow → main image changed (src blob …d5087ff1 → …f029cfab), blue border on thumbnail 2. Thumbnail 3 → image changed, border on 3 ([UIR-CASE-052-thumb.jpg](registry-run/UIR-CASE-052-thumb.jpg)). Caption date cannot change (all images 10.11.2023). Vergleich: two images labelled '3/3' and '2/3' with selects; left select → first image: left image changed (…5f60590a → …c4108a57), label '1/3', right unchanged (…6ddd780f).
Side observations: the select options are indistinguishable ('2023-11-10 — OCT Macula' ×3); the arrow buttons have no accessible name.

### UIR-CASE-053

**Result: pass**

Short: 2× zoom-in → '150%' and enlarged; zoom-out stops at '50%', zoom-in stops at '300%'; Vollbild → dark overlay (black 90 %) with viewer at '100%'; X closes

Steps (Chrome): `/case/pat-uka-003`, OCT card: "Vergrößern" ×2; "Verkleinern" ×7; "Vergrößern" ×11; "Vollbild"; "Schließen".
Observed: after 2× zoom-in label '150%' (screenshot [UIR-CASE-053-150.jpg](registry-run/UIR-CASE-053-150.jpg)), image transform scale ≈1.12 relative to fit; zoom-out sequence ended at '50%' and stayed there on further clicks (button not disabled); zoom-in sequence 200%, 225% … '300%' and stayed (button not disabled). "Vollbild": fixed full-window layer, background black 90 % opacity, viewer card with '100%'; "Schließen" → layer gone.

### UIR-CASE-054

**Result: pass**

Short: Vergleich: two images with selects; right select → only right image/label changes (1/3, 3/3); Vergleich again → single view with thumbnails

Steps (Chrome): pat-uka-006 (3 OCT images): "Vergleich" (after UIR-CASE-052's thumbnail navigation), right select → third image, "Vergleich" again.
Observed: compare view with two images and two selects; after resetting the left select the labels read '1/3' and '2/3' (on first opening they read '3/3' and '2/3' because image 3 was the current one — not opened fresh); right select → right image changed (…6ddd780f → …fd671d47), label '3/3', left unchanged (…c4108a57). Second "Vergleich" → single image with 3 thumbnails.
For the tester: Expected step 1 '1/N' and '2/N' on opening — here the left image is the currently selected one; open "Vergleich" directly after loading the case to confirm.

### UIR-CASE-055

**Result: pass**

Short: OCT <img> src are blob: URLs; GET /api/fhir/images/amd-uka001-baseline.jpeg without session → 401 {"error":"Authentication required"}

Steps (Chrome): case pat-uka-006 with OCT images rendered; read `img.src`; took an image request URL from the resource timing list; requested it from the page with `credentials: 'omit'` and no Authorization header (equivalent of a session-less private window).
Observed: 4 visible images, all `blob:` URLs (no /api path in the img); `/api/fhir/images/amd-uka001-baseline.jpeg` → HTTP 401, body '{"error":"Authentication required"}' (JSON, not the image).

### UIR-CASE-056

**Result: pass**

Short: 'Visus Ø 0.51' (grey #94a3b8, dashed, left) and 'CRT Ø 360' (lilac #c4b5fd, dashed, right) with overlay off; with AMD-Test 'CRT Ø 345', Visus Ø 0.51

Steps (Chrome): `/case/pat-uka-003` with no cohort ticked; then AMD-Test ticked.
Observed: overlay off: dashed lines stroke #94a3b8 ('5 5') with label 'Visus Ø 0.51' at the left, #c4b5fd ('5 5') with 'CRT Ø 360' at the right. AMD-Test ticked: labels 'Visus Ø 0.51' and 'CRT Ø 345' (CRT value changed, Visus value identical at two decimals). With "Alle Patienten" ticked the lines also stayed (UIR-CASE-029 screenshot).
Side observation: the labels use a decimal point ('0.51') in the German UI.

### UIR-CASE-057

**Result: pass**

Short: Line under the title: 'Best corrected visual acuity' + '(contact lens)'

Steps (Chrome): `/case/pat-uka-003`, grey line under "Visusverlauf und Netzhautdicke (CRT)".
Observed: 'Best corrected visual acuity' followed by '(contact lens)' (lighter). The "absent for a case without method" branch was not checked.

### UIR-COH-001

**Result: pass**

Short: forscher1: one centre checkbox 'Universitätsklinikum Aachen', 'Kohorte: 35 Fälle / von 35 Gesamtfällen' = UKA card 35 on Startseite; admin: six centre checkboxes

Steps: pane: logged in as forscher1, `/cohort`, read the 'Zentren' checkboxes and the header (no filter); Startseite UKA card (UIR-AUTH-017 screenshot: 'Universitätsklinikum Aachen · Fälle 35'); admin in Chrome on `/cohort` (UIR-COH-002).
Observed: forscher1 'Zentren' group: one checkbox 'Universitätsklinikum Aachen'; header 'Kohorte: 35 Fälle' / 'von 35 Gesamtfällen'; Startseite UKA card 35 Fälle. Admin: six checkboxes 'Universitätsklinikum Aachen, Chemnitz, Greifswald, Leipzig, Münster, Tübingen'.

### UIR-COH-002

**Result: pass**

Short: Below 'Schnellauswahl': Diagnose, Geschlecht, Zentren, Alter (Jahre), Visus (0.0 – 1.0), Netzhautdicke (µm) in this order

Steps (Chrome): admin, `/cohort` (after "Zurücksetzen"), read the panel 'Filterkriterien' top to bottom.
Observed: 'SCHNELLAUSWAHL' (4 presets), then 'Diagnose', 'Geschlecht', 'Zentren', 'Alter (Jahre)', 'Visus (0.0 – 1.0)', 'Netzhautdicke (µm)', then "Zurücksetzen", "Erweiterte Filter", 'AKTUELLE FILTER SPEICHERN'. Header 'Kohorte: 245 Fälle / von 245 Gesamtfällen'.

### UIR-COH-003

**Result: pass**

Short: Detailansicht 245 → AMD 149 (every row has AMD) → AMD+DR 168 (every row AMD or Diabetische Retinopathie)

Steps (Chrome): admin `/cohort` after "Zurücksetzen", "Detailansicht" (245 rows); ticked AMD; then also "Diabetische Retinopathie".
Observed: 'Kohorte: 245 Fälle'; AMD → 'Kohorte: 149 Fälle', 149 rows, 0 rows without 'AMD' in DIAGNOSE (e.g. 'AMD, I25.1, E11, T85.8'); + DR → 'Kohorte: 168 Fälle', 168 rows, 0 rows without AMD/Diabetische Retinopathie.

### UIR-COH-004

**Result: pass**

Short: Weiblich → 135 Fälle (< 245), GESCHLECHT column only 'W'

Steps (Chrome): Detailansicht, only "Weiblich" ticked.
Observed: 'Kohorte: 135 Fälle von 245 Gesamtfällen', 135 rows, distinct GESCHLECHT values ['W'].

### UIR-COH-005

**Result: pass**

Short: Aachen → 35, + Chemnitz → 80; ZENTRUM only Aachen/Chemnitz; count changed on each tick

Steps (Chrome): admin, Detailansicht, ticked "Universitätsklinikum Aachen", then "Universitätsklinikum Chemnitz".
Observed: after Aachen 'Kohorte: 35 Fälle', ZENTRUM only 'Universitätsklinikum Aachen'; after Chemnitz 'Kohorte: 80 Fälle', ZENTRUM values 'Universitätsklinikum Aachen', 'Universitätsklinikum Chemnitz' (read right after each click, no apply).

### UIR-COH-006

**Result: pass**

Short: Age 60–70 → 80 Fälle (< 245), ages min 60 max 70

Steps (Chrome): Detailansicht, "Alter (Jahre)" Min `60`, Max `70` (typed).
Observed: 'Kohorte: 80 Fälle von 245 Gesamtfällen'; 80 rows, ALTER min 60, max 70.

### UIR-COH-007

**Result: pass**

Short: Visus '0,5' → 39 Fälle, all Visus ≥ 0.50; then '0.3' as max → red 'Untergrenze darf die Obergrenze nicht überschreiten', count back to 245

Steps (Chrome): Detailansicht (245), typed `0,5` into the field with placeholder '0,0', then `0.3` into the '1,0' field.
Observed: after '0,5' 'Kohorte: 39 Fälle', minimum Visus in the rows 0.50; after '0.3' red text 'Untergrenze darf die Obergrenze nicht überschreiten' (oklch(0.577 0.245 27.3)) and 'Kohorte: 245 Fälle' (range ignored).

### UIR-COH-008

**Result: pass**

Short: CRT Min 400 → 100 Fälle; every CRT ≥ 400, no '—' rows

Steps (Chrome): Detailansicht, "Netzhautdicke (µm)" Min `400`.
Observed: 'Kohorte: 100 Fälle von 245 Gesamtfällen'; 100 rows, CRT minimum 400, 0 rows with '—'.
Side observation: after typing the Min the Max field showed '800' (the screenshot) although nothing was typed there.

### UIR-COH-009

**Result: pass**

Short: No filter 245 = Startseite 'Pseudonymisierte Fälle' 245; AMD 149, Weiblich 135, Aachen 35; all three → 13 ≤ 35

Steps (Chrome): "Zurücksetzen" → count; Startseite (admin, earlier screenshot 'Pseudonymisierte Fälle 245'); single filters AMD, Weiblich, Aachen (counts from UIR-COH-003/004/005); all three together.
Observed: 'Kohorte: 245 Fälle' = 245 on the Startseite (no excluded case at this point); N1 149, N2 135, N3 35; combined 'Kohorte: 13 Fälle' ≤ min(149, 135, 35).

### UIR-COH-010

**Result: pass**

Short: 'Kohorte: N Fälle' + 'von 245 Gesamtfällen' visible; count and rows change at once on a centre tick; no apply button in the panel

Steps (Chrome): Detailansicht, ticked one centre (Aachen) without any further click.
Observed: header 'Kohorte: 35 Fälle' / 'von 245 Gesamtfällen' read directly after the click (35 rows); no button matching 'anwenden'/'Apply' in `main` (the only 'Filter anwenden' button lives in the separate "Erweiterte Filter" dialog).

### UIR-COH-011

**Result: pass**

Short: Age 80/20 → 'Untergrenze darf die Obergrenze nicht überschreiten', count 245; -5 → 'Ungültige Eingabe: nur Zahlen ≥ 0 erlaubt'; Visus 1,5 → 'Visus muss im Bereich 0–1 liegen'; save disabled while alerts show

Steps (Chrome): "Alter" Min 80 / Max 20; "Zurücksetzen", Min `-5`; Visus '0,0' field `1,5`; typed a name into the cohort-name field to see whether "Kohorte speichern" is disabled by the alerts; cleared the inputs; cleared the name.
Observed: (2) 'Untergrenze darf die Obergrenze nicht überschreiten', 'Kohorte: 245 Fälle' (= unfiltered); (3) 'Ungültige Eingabe: nur Zahlen ≥ 0 erlaubt'; (4) 'Visus muss im Bereich 0–1 liegen' (both red oklch(0.577 0.245 27.3)). With name 'Validierung' and alerts shown: "Kohorte speichern" disabled; after clearing the invalid inputs: 0 alerts, button enabled.

### UIR-COH-013

**Result: pass**

Short: Before: 87 Fälle, AMD ticked, Min 60, 'Erweiterte Filter 1' (teal); after Zurücksetzen: 0 ticked, inputs empty, no pressed preset, no badge, 245; after reload still empty

Steps (Chrome): "Therapie-Abbrecher", AMD, age Min 60, "Erweiterte Filter" → "OD (rechtes Auge)" → "Filter anwenden"; "Zurücksetzen"; reload.
Observed: before reset 'Kohorte: 87 Fälle', 1 checkbox ticked, Min '60', "Erweiterte Filter" teal with badge '1'; the preset was already un-pressed by ticking AMD (see UIR-COH-016). After "Zurücksetzen": 0 ticked checkboxes, all number/text inputs empty, no `aria-pressed=true` button, "Erweiterte Filter" without badge or teal style, 'Kohorte: 245 Fälle'. After reload: identical empty state, 245.
Side observation: DIAGNOSE cells repeat codes ('AMD, AMD', 'E78.0, AMD, AMD') for some cases.

### UIR-COH-014

**Result: pass**

Short: AMD + 60/70 + Visus 0,5 → 4 Fälle; after reload and after Kohorte analysieren → Back: same checkbox, '60', '70', '0,5', 4 Fälle

Steps (Chrome): `/cohort` (empty): AMD, Alter 60/70, Visus '0,0' field `0,5`; reload; "Kohorte analysieren" (→ `/analysis`), browser Back.
Observed: 'Kohorte: 4 Fälle'; after reload AMD ticked, inputs '60 | 70 | 0,5', 4 Fälle; after Back on `/cohort` identical (AMD ticked, '60', '70', '0,5', 4 Fälle). The visus field shows the value as typed in German notation '0,5' (Expected mentions '0.5').

### UIR-COH-015

**Result: pass**

Short: Therapie-Abbrecher: aria-pressed true, teal ring, 184 Fälle = 184 cases on /quality?therapy=breaker ('184 gefiltert / 245 Fälle'); 2nd click: false, 245

Steps (Chrome): `/cohort` after "Zurücksetzen" (245); clicked "Therapie-Abbrecher"; opened `/quality?therapy=breaker` and counted the list; back on `/cohort` (state kept) clicked the preset again.
Observed: preset aria-pressed 'true', box-shadow ring oklch(0.55 0.12 195) (teal, 1 px); 'Kohorte: 184 Fälle'. /quality: filter 'Therapiestatus: Therapieabbrecher', list header '184 gefiltert / 245 Fälle', 184 pseudonyms ([UIR-COH-015-quality.jpg](registry-run/UIR-COH-015-quality.jpg)). Second click: aria-pressed 'false', 'Kohorte: 245 Fälle'.

### UIR-COH-016

**Result: pass**

Short: 'Unplausible CRT-Werte' pressed (98 Fälle) → ticking AMD: aria-pressed false, no ring, only AMD applied (149 Fälle)

Steps (Chrome): `/cohort`, clicked "Unplausible CRT-Werte", then ticked AMD.
Observed: preset aria-pressed 'true', 'Kohorte: 98 Fälle'; after AMD: aria-pressed 'false', no 2-px ring in box-shadow, 1 checkbox ticked, 'Kohorte: 149 Fälle' (= AMD alone).

### UIR-COH-017

**Result: pass**

Short: Flag 'Unplausibler Wert' on EM-UKA-0010 (open) → preset 'Markierte Qualitätsfälle' + Detailansicht: 1 row EM-UKA-0010 = 1 case with open flags

Steps (Chrome): `/quality`, selected EM-UKA-0010, "Fehler melden" on 'Visual acuity 2024-02-02', Fehlerart 'Unplausibler Wert', "Fehler melden" (flag left open); `/cohort`, "Zurücksetzen", "Markierte Qualitätsfälle", "Detailansicht".
Observed: 'Kohorte: 1 Fälle', table rows ['EM-UKA-0010']; `GET /api/data/quality-flags` lists exactly one flag (caseId pat-uka-010, status 'open') — count = number of cases with open flags.
Side observation: singular not handled ('1 Fälle').

### UIR-COH-018

**Result: pass**

Short: M 245 → 244 after excluding EM-UKA-0001 on /quality; EM-UKA-0001 no longer in the table

Steps (Chrome): `/cohort` Detailansicht: 'von 245 Gesamtfällen', first row EM-UKA-0001; `/quality` → EM-UKA-0001 → "Von Analysen ausschließen" (no confirmation dialog; button changed to 'In Analysen einschließen'); back to `/cohort` → Detailansicht.
Observed: 'Kohorte: 244 Fälle von 244 Gesamtfällen', 244 rows, first row EM-UKA-0002, EM-UKA-0001 absent. EM-UKA-0001 was re-included afterwards.

### UIR-COH-019

**Result: pass**

Short: Modal (aria-modal true) 'Erweiterte Filterkriterien', focus on X 'Änderungen verwerfen'; Escape closes; 22 Tabs: all 22 focus events inside the dialog

Steps (Chrome): "Erweiterte Filter"; Escape; reopened and pressed Tab 22 times (real keys), logging every focusin.
Observed: `[role=dialog]` aria-modal 'true', heading 'Erweiterte Filterkriterien', `document.activeElement` aria-label 'Änderungen verwerfen' (inside the dialog). Escape → no dialog. 22 focus events, all inside the dialog (0 outside).

### UIR-COH-020

**Result: pass**

Short: Diagnose-Untertyp (6), Komorbiditäten ('Hat Komorbiditäten'), HbA1c (%) Min/Max + '%', Wirkstoff / Medikament (6 agents), Lateralität (OD/OS/OU radios)

Steps (Chrome): "Erweiterte Filter", read top to bottom.
Observed: 'Diagnose-Untertyp': AMD (Allgemein / General), AMD trocken / Dry AMD, AMD feucht / Wet AMD, DR (Allgemein / General), NPDR (nicht-proliferativ), PDR (proliferativ); 'Komorbiditäten': 'Hat Komorbiditäten'; 'HbA1c (%)': Min — Max %; 'Wirkstoff / Medikament': Aflibercept, Bevacizumab, Brolucizumab, Dexamethasone (intravitreal implant), Faricimab, Ranibizumab; 'Lateralität': OD (rechtes Auge), OS (linkes Auge), OU (beide Augen); buttons 'Felder leeren', 'Änderungen verwerfen', 'Filter anwenden'. Whether the agent list equals exactly the agents present in the loaded cases was not cross-checked against the data.

### UIR-COH-021

**Result: pass**

Short: Dry AMD + OD → dialog closed, 245 → 0 Fälle at once, 'Erweiterte Filter' teal (oklch(0.55 0.12 195)) with badge '2'

Steps (Chrome): `/cohort` (245), "Erweiterte Filter" → "AMD trocken / Dry AMD" + "OD (rechtes Auge)" → "Filter anwenden".
Observed: no dialog; 'Kohorte: 0 Fälle' ('Keine Fälle ausgewählt'); button text 'Erweiterte Filter 2', background oklch(0.55 0.12 195) (teal). Note: the combination yields 0 cases in this seed (no case has the dry-AMD subtype with OD), so "decreases" means 245 → 0.

### UIR-COH-023

**Result: pass**

Short: Cards Altersbereich/Visusbereich/Zentren + 'Detailansicht' → table + blue 'Zusammenfassung' → cards + 'Detailansicht'

Steps (Chrome): `/cohort` (after "Zurücksetzen"), clicked "Detailansicht", then "Zusammenfassung".
Observed: initially cards 'ALTERSBEREICH', 'VISUSBEREICH', 'ZENTREN', button 'Detailansicht'; after the click a table, no Altersbereich/Visusbereich cards, button 'Zusammenfassung' with blue background (oklab ≈ blue 600); after the second click no table, the cards again, button 'Detailansicht'.

### UIR-COH-024

**Result: review**

Short: Headers PSEUDONYM, GESCHLECHT, ALTER, DIAGNOSE, VISUS, CRT (ΜM), ZENTRUM; rows = N (245/245); the uppercase transform turns 'µm' into 'ΜM' (reads 'CRT (MM)')

Steps (Chrome): `/cohort`, "Detailansicht", read the header and counted rows.
Observed: header text 'PSEUDONYM | GESCHLECHT | ALTER | DIAGNOSE | VISUS | CRT (ΜM) | ZENTRUM' (uppercase via CSS); 245 rows = 'Kohorte: 245 Fälle'.
For the tester: Expected 'CRT (µM)'; the CSS uppercase transforms µ into the Greek capital Μ, which is rendered like a Latin M, so the header reads 'CRT (MM)' (millimetres) in the screenshot — judge whether this is acceptable.

### UIR-COH-025

**Result: pass**

Short: Diagnosis titles 'Altersbedingte Makuladegeneration (267718000)', 'Koronare Herzkrankheit (I25.1)' …; row click → /case/pat-uka-001, h1 'EM-UKA-0001' = row pseudonym

Steps (Chrome): Detailansicht, hovered the DIAGNOSE text of row 1 (EM-UKA-0001) for 1 s, clicked it.
Observed: the diagnosis chips carry native titles 'AMD => Altersbedingte Makuladegeneration (267718000)', 'I25.1 => Koronare Herzkrankheit (I25.1)', 'E11 => Diabetes mellitus Typ 2 (E11)', 'T85.8 => Sonstige Komplikation durch Implantate (T85.8)' (native tooltips are not rendered in tool screenshots); click → `/case/pat-uka-001`, h1 'EM-UKA-0001'.

### UIR-COH-026

**Result: pass**

Short: AMD (149) → cohort-export-2026-12-11.csv, 149 data rows, pseudonyms only; age Min 200 → 0 Fälle, CSV and JSON disabled (opacity 0.5)

Steps (Chrome): `/cohort`, AMD → 'Kohorte: 149 Fälle'; "CSV" (tooltip "Als CSV"; download intercepted in the page — Blob read, file not written, see UIR-AUDIT-016); then age Min `200`.
Observed: download name 'cohort-export-2026-12-11.csv'; header '"Pseudonym","Gender","Age","Diagnosis","Visus","CRT (µm)","Center"'; 149 data rows; first row '"EM-UKA-0001","female","70","267718000; I25.1; E11; T85.8","0.52","404","Universitätsklinikum Aachen"'; no name/birth-date column. Age Min 200 → 'Kohorte: 0 Fälle', "CSV" and "JSON" `disabled`, opacity 0.5.
Side observation: the CSV header and values are English ('Gender', 'female', 'Center') in the German UI.

### UIR-COH-028

**Result: pass**

Short: AMD + 'AMD Test' saved: name field empty, 'Gespeicherte Suchen (3)', panel lists 'AMD Test 11.12.2026'; after reload still listed

Steps (Chrome): "Zurücksetzen", AMD, typed `AMD Test` into 'z.B. AMD Kohorte 2026', "Kohorte speichern"; opened "Gespeicherte Suchen (3)"; reloaded and reopened.
Observed: name input '' after saving; button 'Gespeicherte Suchen (3)'; panel 'Gespeicherte Suchdefinitionen | Nach Datum | AMD Test 11.12.2026 | DR 11.12.2026 | AMD-Test 11.12.2026'; after reload identical.

### UIR-COH-029

**Result: pass**

Short: 'amd test' → red 'Dieser Name ist bereits vergeben', disabled; 'A:B:C' → red 'Name darf nur einen Doppelpunkt enthalten', disabled; 'Unknown:sub' → amber 'Übergeordnete Kohorte nicht gefunden – Speichern trotzdem möglich', enabled

Steps (Chrome): with saved search 'AMD Test' present, typed `amd test`, then (Ctrl+A) `A:B:C`, then `Unknown:sub`; cleared the field afterwards.
Observed: (1) 'Dieser Name ist bereits vergeben' (red oklch(0.577 0.245 27.3)), "Kohorte speichern" disabled; (2) 'Name darf nur einen Doppelpunkt enthalten' (red), disabled; (3) 'Übergeordnete Kohorte nicht gefunden – Speichern trotzdem möglich' (amber oklch(0.555 0.163 49.0)), enabled.

### UIR-COH-030

**Result: review**

Short: Light: left-aligned, text oklch(0.21 …) on transparent/white; dark: white text on oklch(0.373 …) grey; caret at end; 'Als Unterkohorte aufteilen' → 'AMD Test:' with caret at 9 (after ':')

Steps (Chrome): light theme: typed `Test Kohorte` into the cohort-name field; Design → "Dunkel", End, typed ` 2`; cleared; "Gespeicherte Suchen" → teal branch icon "Als Unterkohorte aufteilen" on 'AMD Test'.
Observed: light: text-align left, colour oklch(0.21 0.034 264.7) (dark) on transparent field (white card), selectionStart 12 = end ([UIR-COH-030-light.png](registry-run/UIR-COH-030-light.png)); dark: colour rgb(255,255,255) on oklch(0.373 0.034 259.7) (grey), selectionStart 14 = end ([UIR-COH-030-dark.png](registry-run/UIR-COH-030-dark.png)); after the split button the field holds 'AMD Test:' and is focused with selectionStart 9 (after the colon). Legibility is a visual judgement — see the zooms.
Side observation: right after "Als Unterkohorte aufteilen" a red hint 'Unterkohortenname darf nicht leer sein' is shown before the user has typed anything.

### UIR-COH-032

**Result: pass**

Short: No quality-check list on Kohortenbildung; new cohort 'Checks Test' on /quality: all 6 checks ticked

Steps (Chrome): `/cohort` page text searched for a quality-check list; saved 'Checks Test' (current filters AMD + Weiblich); `/quality` → "Kohorte" → 'Checks Test'.
Observed: no 'Qualitätsprüfung'/'Prüfungen' text on `/cohort`; on Datenqualität 'Qualitätsprüfungen für diese Kohorte': [x] Kein Visus dokumentiert, [x] Keine CRT dokumentiert, [x] Keine Injektionen dokumentiert, [x] CRT > 400 µm (kritisch), [x] Visus < 0.1 (kritisch), [x] Sprung > 0.3 (all ticked); Grundgesamtheit 73.

### UIR-COH-033

**Result: pass**

Short: Panel 'Gespeicherte Suchdefinitionen' with 3 rows (name + date) = '(3)'; second click closes it

Steps (Chrome): `/cohort` with 3 saved searches; clicked "Gespeicherte Suchen (3)", then again.
Observed: panel heading 'Gespeicherte Suchdefinitionen', rows 'AMD Test 11.12.2026', 'DR 11.12.2026', 'AMD-Test 11.12.2026' (3 = button count); second click → panel gone.

### UIR-COH-034

**Result: pass**

Short: 'Nach Datum' (newest first: AMD Test, DR, AMD-Test) → click → 'Nach Name' alphabetical (AMD Test, AMD-Test, DR) → click → 'Nach Datum' newest first

Steps (Chrome): panel with 3 saved searches (created 14:21 AMD-Test, ~14:52 DR, ~15:47 AMD Test); clicked the sort button twice.
Observed: initial label 'Nach Datum', order AMD Test, DR, AMD-Test (newest first); after click label 'Nach Name', order AMD Test, AMD-Test, DR; after second click 'Nach Datum' with the initial order.
Side observation: the button's title/accessible name is the opposite of its visible label (visible 'Nach Name' ↔ title 'Nach Datum').

### UIR-COH-036

**Result: pass**

Short: Red trash on 'AMD Test' → gone at once (12 → 11), still gone after reload ('Gespeicherte Suchen (11)'), absent from the Datenqualität 'Kohorte' dropdown

Steps (Chrome): "Gespeicherte Suchen (12)" → red trash (colour oklch(0.637 0.237 25.3)) on 'AMD Test'; reload `/cohort`; `/quality` "Kohorte" options.
Observed: immediately 'Gespeicherte Suchen (11)', list starts 'AMD Test:Jung | AMD Test:Weiblich | AMD-Test …' (no 'AMD Test'); after reload '(11)'; /quality options: Alle Fälle, six 'AMD-Test:Universitätsklinikum …', 'AMD Test:Weiblich', 'Checks Test', 'AMD Test:Jung', 'DR', 'AMD-Test' — no 'AMD Test'. No confirmation dialog before deleting.
Side observation: the child cohorts 'AMD Test:Jung' and 'AMD Test:Weiblich' remain after their parent was deleted.

### UIR-COH-037

**Result: pass**

Short: 'Outcomes anzeigen' → /analysis?tab=trajectories&cohort=<id>, Verläufe active, header 'Aktive Kohorte: AMD-Test'

Steps: "Gespeicherte Suchen" → violet line-chart icon "Outcomes anzeigen" on a saved search — executed in this run for 'AMD-Test' in the pane (UIR-AGG-005) and in Chrome (UIR-AGG-019).
Observed: URL `/analysis?tab=trajectories&cohort=15433bef-b48e-40f9-8fa3-7ded526f6e85`; tabs 'Aggregiert:false', 'Verläufe:true'; header 'Aktive Kohorte: AMD-Test', '149 Fälle in der aktuellen Kohorte'. (Screenshot shows the subsequent Aggregiert state of the same cohort.)

### UIR-COH-038

**Result: pass**

Short: Branch icon → 'AMD Test:' caret at end; 'Jung' + Weiblich → 'AMD Test:Jung' saved; compare drawer lists 'AMD Test:Jung (N=73)' indented (24 px) under 'AMD Test'

Steps (Chrome): "Gespeicherte Suchen" → teal branch icon "Als Unterkohorte aufteilen" on 'AMD Test' (UIR-COH-030), typed `Jung`, ticked "Weiblich", "Kohorte speichern"; opened `/analysis?tab=trajectories&cohort=bcdf0752-…` (AMD Test) and "Kohorten vergleichen".
Observed: name field 'AMD Test:' with selectionStart 9 (end); saved searches now include 'AMD Test:Jung' (filters AMD + female); drawer rows 'Alle Patienten (N=245)', 'AMD Test (N=149) · Basis-Kohorte (fest)', 'AMD Test:Jung (N=73 Patient:innen)' with padding-left 24px (indented below AMD Test), 'AMD-Test (N=149)', 'DR (N=19)'.
Side observation: opening the drawer added 'Alle Patienten' as ticked comparison (URL `cohorts=bcdf…,__all_patients__`).

### UIR-COH-039

**Result: pass**

Short: 'AMD Test:Jung' has no 'Kohorte aufteilen' icon; dialog 'Kohorte aufteilen' with parent select, 'Aufteilen nach' (6 options), 'Bereichsmodus' radios; Alter/Quantile/3 → preview '< 71' 48, '71–78' 46, '≥ 79' 55

Steps (Chrome): "Gespeicherte Suchen (5)"; read each row's buttons; clicked the green split icon "Kohorte aufteilen" on 'AMD Test'; "Aufteilen nach" → Alter; kept "Quantile (gleich große Gruppen)"; "Anzahl Gruppen" 3.
Observed: row 'AMD Test:Jung' buttons 'Als Unterkohorte aufteilen, Outcomes anzeigen, laden, Löschen' (no 'Kohorte aufteilen'); all plain rows have it. Modal 'Kohorte aufteilen': 'Übergeordnete Kohorte' select (Checks Test, AMD Test, DR, AMD-Test — the Parent:Sub cohort is not offered), 'Aufteilen nach' (Geschlecht, Diagnose, Zentrum, Alter, Visus, Netzhautdicke (CRT)), 'Bereichsmodus' radios (Quantile = checked, Eigene Grenzwerte), 'Anzahl Gruppen' 3, 'Vorschau': 'AMD Test:< 71 — 48 Fälle', 'AMD Test:71–78 — 46 Fälle', 'AMD Test:≥ 79 — 55 Fälle' (roughly equal).

### UIR-COH-041

**Result: pass**

Short: 'AMD Test:Männlich' / 'AMD Test:Weiblich' listed right after 'AMD Test' (Nach Name); load Weiblich → AMD + Weiblich, 73 Fälle (= preview 73); Löschen removes Männlich; <2 non-empty groups → button disabled

Steps (Chrome): split 'AMD Test' (P) by Geschlecht → "Unterkohorten erstellen" (UIR-COH-042); `/cohort` → "Gespeicherte Suchen (13)" → "Nach Name"; "Kohorte „AMD Test:Weiblich“ laden"; reopened, "Löschen" on 'AMD Test:Männlich'; split dialog for 'Checks Test' (AMD + Weiblich) by Geschlecht.
Observed: order 'AMD Test | AMD Test:Jung | AMD Test:Männlich | AMD Test:Weiblich | AMD-Test | …' (children directly after the parent); loading → 'Geladene Kohorte: AMD Test:Weiblich', AMD and Weiblich ticked, 'Kohorte: 73 Fälle' (preview 73); "Löschen" → row gone, 'Gespeicherte Suchen (12)' (no confirmation dialog). Checks Test preview only 'Checks Test:Weiblich 73 Fälle' + 'Mindestens zwei nicht-leere Gruppen erforderlich.', "Unterkohorten erstellen" disabled ([UIR-COH-041-disabled.jpg](registry-run/UIR-COH-041-disabled.jpg)).

### UIR-COH-042

**Result: pass**

Short: Gender split → /analysis?tab=trajectories&cohorts=<id1>,<id2>&compare=open, Verläufe active, drawer open with both subs ticked, P unticked; toggles all effective; Zentrum split (6) → only first 4 preselected

Steps (Chrome): split 'AMD Test' by Geschlecht ("Unterkohorten erstellen"); read URL/drawer; unticked 'AMD Test:Weiblich', ticked 'AMD Test', ticked 'AMD Test:Weiblich' again (drawer checkboxes clicked by coordinates — they are not in the extension's accessibility tree); then split 'AMD-Test' by Zentrum (6 centres).
Observed: URL `/analysis?tab=trajectories&cohorts=bee0a1ea-…,61e4abb3-…&compare=open`; tabs 'Aggregiert:false', 'Verläufe:true'; drawer open: 'AMD Test:Männlich (N=76)'=true, 'AMD Test:Weiblich (N=73)'=true, 'AMD Test (N=149)'=false. Toggles: Weiblich → false; AMD Test → true; Weiblich → true (none disabled; URL updated each time). Zentrum: preview lists 6 sub-cohorts (27/34/18/26/25/19 Fälle) with the note 'Nur die ersten 4 Unterkohorten werden im Vergleich geöffnet.'; after creating, URL `cohorts=` 4 ids, `compare=open`; drawer: Aachen, Chemnitz, Greifswald, Leipzig ticked; Münster, Tübingen unticked ([UIR-COH-042-zentrum.jpg](registry-run/UIR-COH-042-zentrum.jpg)).

### UIR-COH-043

**Result: pass**

Short: forscher1: Weiblich + Min 60 → 14 of 35; logout + login in the same tab → nothing ticked, inputs empty, 35 Fälle

Steps (pane): forscher1 `/cohort`, ticked "Weiblich", age Min `60`; sidebar "Abmelden"; logged in again as forscher1 in the same tab, `/cohort`.
Observed: before 'Kohorte: 14 Fälle von 35 Gesamtfällen' (1 checkbox, Min '60'); after re-login 'Kohorte: 35 Fälle von 35 Gesamtfällen', 0 ticked checkboxes, all number inputs empty.

### UIR-DEPLOY-003

**Result: pass**

Short: Fresh volume (this run): 7 users in Verwaltung, 6 centre cards on Startseite; /data holds users.json, centers.json, settings.yaml, jwt-secret.txt, audit.db, feedback/

Steps: adapted to the local container — this run started the image on a newly created empty volume (`docker volume rm` + `docker run … -v emd-registry-vol:/data`) instead of `rm -rf ~/EMD/*; systemctl --user start EMD`; logged in as admin; "Verwaltung"; "Startseite"; `docker exec emd-registry ls -p /data`.
Observed: Verwaltung 7 rows admin, diz_manager, epidemiologe, forscher1, forscher2, kliniker, klinikleitung (UIR-ADMIN-002); Startseite 6 centre cards (Aachen, Chemnitz, Greifswald, Leipzig, Münster, Tübingen; UIR-AGG-019 screenshot); /data now: 'audit.db, audit.db-shm, audit.db-wal, centers.json, cohort-hash-secret.txt, data.db…, feedback/, jwt-secret.txt, sessions.db…, settings.yaml, users.json' (listing at the end of the run). Host path ~/EMD and systemd unit not exercised (tester on EMD-accept).

### UIR-DEPLOY-005

**Result: not testable**

Short: Needs a second machine against http://<host>:3000; locally only same-origin 127.0.0.1:3313 (login + /api calls, no CORS message) was seen

Not testable here (deployment): the procedure needs another machine opening the host on port 3000. Locally every SPA and API request went to http://127.0.0.1:3313 (same origin) and no CORS error appeared in the console checks of this run. Tester: check on EMD-accept.

### UIR-DEPLOY-009

**Result: review**

Short: theme-init.js is a blocking script in <head> before the module bundle (dark class set before first paint); the first painted frame itself cannot be observed with the browser tools

Steps (Chrome): theme 'Dunkel' (set in UIR-COH-030), several reloads; inspected the served HTML head.
Observed: head contains `<script src="/theme-init.js">` (classic, render-blocking) before `<script type="module" … /assets/index-….js>` and the stylesheet; after each reload `html.dark` and the dark UI. Whether the very first painted frame is dark is a visual judgement the tools cannot capture (no frame-by-frame recording) — tester: hard-reload ×5 and watch, as in the procedure.

### UIR-DEPLOY-013

**Result: pass**

Short: Reload of /analysis?tab=trajectories → 200, Verläufe selected; reload of /case/pat-uka-003 → 200, 'EM-UKA-0003'; no 404 / 'No built frontend'

Steps (Chrome, local container): "Analyse" → "Verläufe" (`/analysis?tab=trajectories`), reload; opened a case (`/case/pat-uka-003`), reload.
Observed: navigation responseStatus 200 both times; Verläufe tab aria-selected true after reload; case page h1 'EM-UKA-0003' after reload; no '404' / 'No built frontend found' text. (deploy-smoke.md of this round covers the same on the acceptance host.)

### UIR-DEPLOY-014

**Result: pass**

Short: Container build: individual curves + scatter drawn as SVG (OD 163 paths/1955 circles), 0 <canvas>, no Plotly script, no CSP/EvalError console message; CSP script-src 'self' without unsafe-eval

Steps (Chrome): `/analysis?tab=trajectories` (all patients), "Diagramm-Anzeige" → ticked "Individuelle Kurven" and "Streupunkte"; counted elements; reloaded with console capture active and read errors matching EvalError/CSP/Refused; read the CSP header.
Observed: OD panel 163 paths / 1955 circles, OS 157 / 1845, OD+OS 249 / 3684; 0 `canvas` elements; no script URL containing 'plotly'; console: no matching message after reload; `securitypolicyviolation` listener: none; CSP 'default-src 'self';script-src 'self';style-src 'self' 'unsafe-inline';img-src 'self' data: blob:;…' (no unsafe-eval). The `container-smoke.sh` "no Plotly chunk" check was not run here (release check).

### UIR-DEPLOY-018

**Result: pass**

Short: CRT 410 saved → /data/settings.yaml 'criticalCrtUm: 410' at once; after 'docker restart emd-registry' Einstellungen still shows 410; restored 400

Steps (Chrome + host, adapted to the local container): "Einstellungen" → CRT kritisch 410 → "Speichern"; `docker exec emd-registry grep criticalCrtUm /data/settings.yaml` (volume instead of ~/EMD); `docker restart emd-registry` (healthz 1.21.3, same image sha256:0dc2efde…); reopened "Einstellungen" (the admin session survived the restart); restored 400 (grep confirmed).
Observed: 'criticalCrtUm: 410' right after saving; after the restart the CRT field shows '410'.

### UIR-DEPLOY-019

**Result: pass**

Short: Report submitted → '1 gemeldete(s) Problem(e)', /data/feedback/issue-2026-12-11T14-32-16-078Z_….json; after restart still 1; export emd-issues-2026-12-11.json contains the report

Steps (Chrome + host): amber "Problem melden" tab on Einstellungen, waited 3 s for role=dialog 'Problem melden', description `Registry-Run Testmeldung (Z0 R4)`, "Absenden"; reload → count; `ls /data/feedback/`; `docker restart emd-registry` (same restart as UIR-DEPLOY-018); "Einstellungen" again, "Issues exportieren" (download intercepted in the page, see UIR-AUDIT-016).
Observed: before restart '1 gemeldete(s) Problem(e)' (was 0), file 'issue-2026-12-11T14-32-16-078Z_25031f83.json'; after restart same file and '1 gemeldete(s) Problem(e)'; export 'emd-issues-2026-12-11.json' (200 kB) = '{"issues":[{"id":"25031f83-…","timestamp":"2026-12-11T14:32:16.078Z","user":"admin","page":"Einstellungen","description":"Registry-Run Testmeldung (Z0 R4)"…'.

### UIR-DEPLOY-021

**Result: pass**

Short: Dialog 'Version: v1.21.3'; image label org.opencontainers.image.version '1.21.3'

Steps: "Problem melden" tab, waited 3 s for role=dialog 'Problem melden', read the Version line; `docker inspect emd-registry --format '{{index .Config.Labels "org.opencontainers.image.version"}}'` (docker instead of podman, local container of the round digest).
Observed: dialog 'Seite: Einstellungen · Version: v1.21.3'; label '1.21.3' — identical apart from the 'v' prefix. (release-checks.md of this round records the same on the release host.)

### UIR-DOCQ-001

**Result: pass**

Short: No presets before; after 'Zeitraum' bar 'Zeitraum:' + 5 buttons, button blue (bg-blue-50/border-blue-300/text-blue-700); second click hides bar

Steps (Chrome, admin, theme 'Dunkel' still active from UIR-COH-030): opened /doc-quality; header buttons 'Zeitraum', 'Bericht exportieren' — no preset button present; clicked "Zeitraum"; clicked "Zeitraum" again.
Observed: after step 3 a row 'Zeitraum: Letzte 3 Monate · Letzte 6 Monate · Letztes Jahr · Gesamter Zeitraum · Benutzerdefiniert'; the Zeitraum button gets classes 'bg-blue-50 dark:bg-blue-900/20 border-blue-300 … text-blue-700 dark:text-blue-300' (blue highlight, screenshot); after step 4 no preset button in the DOM and the highlight classes are gone.

### UIR-DOCQ-002

**Result: review**

Short: Presets blue, Grundgesamtheit 1/2/53/245; custom 2024-12-11–2025-12-11: 99, Beobachtungen lower and shrink with earlier Bis; Bis max=today in picker, but keyboard entry 12/31/2027 accepted and applied

Steps (Chrome, admin): "Zeitraum"; clicked "Letzte 3 Monate", "Letzte 6 Monate", "Letztes Jahr", "Gesamter Zeitraum"; "Benutzerdefiniert"; set Von 2024-12-11 and Bis 2025-12-11 (value setter + input/change events), then Bis 2025-06-11; then, to check the "later than today" clause, typed '12312027' into the Bis field with the keyboard.
Observed:
- Each clicked preset gets 'bg-blue-600' and no other preset is blue. Grundgesamtheit: Letzte 3 Monate '1', Letzte 6 Monate '2', Letztes Jahr '53', Gesamter Zeitraum '245'.
- "Benutzerdefiniert": 'Von:' '2026-11-11', 'Bis:' '2026-12-11' (last 30 days), the page then shows 'Keine Daten verfügbar'; both inputs have max '2026-12-11'.
- Von 2024-12-11 / Bis 2025-12-11: Grundgesamtheit '99' (< 245); table UKA 29/832, UKT 24/726, UKL 10/97, UKC 16/190, UKG 11/95, UKM 9/82 (Gesamter Zeitraum: UKL 45/985, UKC 45/1000, UKM 45/979, UKG 45/1133, UKA 35/2117, UKT 30/1957).
- Bis moved to 2025-06-11: Beobachtungen shrink (UKA 467, UKT 404, UKL 74, UKC 119, UKG 79, UKM 65); Patienten and Grundgesamtheit stay 29/24/10/16/11/9 and '99'.
- Bis 'cannot be set later than today': the input carries max='2026-12-11' (native picker limit), but typing '12/31/2027' with the keyboard is accepted: value '2027-12-31' (validity.rangeOverflow true), subtitle badge '2024-12-11 – 2027-12-31', the table recomputes (UKA 1052 Beobachtungen …).
Expected vs observed for the tester's judgement: "the 'Bis' input cannot be set later than today" — holds for the date picker, not for keyboard entry.
Side observations: in the custom window the cards read '98 Patienten' while 'Grundgesamtheit: 99'. A mis-click on the day segment produced Bis '0007-02-02' (earlier than Von); the page then showed Grundgesamtheit '245' without a hint (tooling artefact of this run, typed digits landed in the wrong segment).

### UIR-DOCQ-003

**Result: pass**

Short: Grundgesamtheit 245→53→2→1, card patients equal; table Patienten/Beobachtungen shrink or centres drop out; Vollständigkeit 97/87/100/100 %, Plausibilität 100 %; no NaN

Steps (Chrome, admin, Zeitraum bar open): "Gesamter Zeitraum", then "Letztes Jahr", "Letzte 6 Monate", "Letzte 3 Monate"; read Grundgesamtheit, cards and table each time.
Observed:
- Gesamter Zeitraum: 245; cards Vollzähligkeit 14 % (245 Patienten), Vollständigkeit 97 %, Plausibilität 100 %, Gesamtbewertung 65 %; table UKL 45/985, UKC 45/1000, UKM 45/979, UKG 45/1133, UKA 35/2117, UKT 30/1957.
- Letztes Jahr: 53; cards 4 % / 87 % / 100 % / 58 % (53 Patienten); table UKC 5/34, UKL 2/13, UKM 1/9, UKA 24/220, UKT 21/199 (UKG absent).
- Letzte 6 Monate: 2; cards 0 % / 100 % / 100 % / 60 % (2); table UKC 1/1, UKM 1/5.
- Letzte 3 Monate: 1; cards 0 % / 100 % / 100 % / 60 % (1); table UKM 1/1.
- No 'NaN' anywhere in the page text in any state; Vollständigkeit and Plausibilität never 0 %.

### UIR-DOCQ-004

**Result: pass**

Short: Badge 'Letzte 6 Monate' (rounded-full, bg-blue-100/text-blue-700) right of subtitle; Benutzerdefiniert → '2026-11-11 – 2026-12-11'; Gesamter Zeitraum → no badge

Steps (Chrome, admin, Zeitraum bar open): "Letzte 6 Monate"; "Benutzerdefiniert"; "Gesamter Zeitraum"; read the span inside the subtitle line.
Observed: step 2 span 'Letzte 6 Monate', classes 'ml-2 inline-flex … rounded-full … bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300', directly after 'Benchmarking der Dokumentationsqualität über alle Zentren'; step 3 span '2026-11-11 – 2026-12-11'; step 4 subtitle only 'Benchmarking der Dokumentationsqualität über alle Zentren', no span. Screenshot: header zoom with the 'Letzte 6 Monate' badge.

### UIR-DOCQ-005

**Result: pass**

Short: Header select 'Alle Zentren' (no chip filter); UKT row 30/1957/11/91/100/62 % = UKT detail cards 11/91/100/62 %, chip '30 Patienten'

Steps (Chrome, admin): /doc-quality without opening Zeitraum; checked the header controls; noted the UKT table row; chose "UKT" in the header select (form_input).
Observed: one select in the header, value 'Alle Zentren' (options Alle Zentren, UKL, UKC, UKM, UKG, UKA, UKT); no checkbox/listbox/chip filter in the page. UKT row 'UKT | 30 | 1957 | 11% | 91% | 100% | 62%'. After selecting: '← Alle Zentren / UKT', 'Zentrumsdetails — UKT', chips '30 Patienten' and '1957 Beobachtungen', cards Vollzähligkeit '11%', Vollständigkeit '91%', Plausibilität '100%', Gesamtbewertung '62%' (each '30 Patienten').

### UIR-DOCQ-006

**Result: pass**

Short: Gesamter Zeitraum: 6 centres; 2025-09-01–2025-09-07: dropdown, table rows and chart X labels all 'UKT, UKA, UKC, UKM' (UKL, UKG absent)

Steps (Chrome, admin): header select with "Gesamter Zeitraum" → options counted; "Zeitraum" → "Benutzerdefiniert"; Von 2025-09-01, Bis 2025-09-07 (7 days in the past; value setter + input/change); read select options, table rows and the chart's SVG text. Three further 7-day windows were read the same way for comparison.
Observed: Gesamter Zeitraum → 'Alle Zentren, UKL, UKC, UKM, UKG, UKA, UKT' (6 centres). 2025-09-01–07 → select 'Alle Zentren, UKT, UKA, UKC, UKM'; table rows 'UKT, UKA, UKC, UKM'; chart X labels 'UKT, UKA, UKC, UKM' (Grundgesamtheit 10). Other windows identical across the three places: 2025-03-01–07 'UKG, UKT, UKC, UKA'; 2025-01-10–16 'UKT, UKA, UKL, UKC'; 2024-06-01–07 all six.

### UIR-DOCQ-007

**Result: pass**

Short: 'Grundgesamtheit: 245' above the cards; UKA detail has no Grundgesamtheit line; after '← Alle Zentren' line back (245), select 'Alle Zentren'

Steps (Chrome, admin, Gesamter Zeitraum): read the area above the KPI cards; chose "UKA" in the header select; clicked "← Alle Zentren".
Observed: step 2 'Grundgesamtheit: 245', its bottom edge above the top of the 'Vollzähligkeit' card; step 3 'Zentrumsdetails — UKA', no 'Grundgesamtheit' anywhere in main; step 4 'Grundgesamtheit: 245' again, select value 'all'.

### UIR-DOCQ-008

**Result: pass**

Short: Cards 'Vollzähligkeit', 'Vollständigkeit', 'Plausibilität', 'Gesamtbewertung'; each ℹ span has a native title starting with the metric name + definition (four different texts)

Steps (Chrome, admin, Alle Zentren): read card titles; hovered the ℹ of "Gesamtbewertung" 1.5 s (native tooltips are not drawn in extension screenshots); read the title attributes of the four ℹ spans.
Observed titles:
- 'Vollzähligkeit: Anteil der im gewählten Zeitraum aktiven Patient:innen (mit ≥1 Messwert) an allen registrierten Patient:innen (inkl. noch ohne Messwerte). Nur der Zähler folgt dem Zeitfilter; …'
- 'Vollständigkeit: Anteil der Beobachtungen im gewählten Zeitraum, die einen Messwert enthalten (nicht leer). …'
- 'Plausibilität: Anteil der Messwerte (Visus, CRT, Augeninnendruck) im gewählten Zeitraum, die innerhalb der definierten Plausibilitätsbereiche liegen.'
- 'Gesamtbewertung: gewichteter Gesamtscore aus Vollzähligkeit (40 %), Vollständigkeit (30 %) und Plausibilität (30 %).'

### UIR-DOCQ-009

**Result: pass**

Short: Tooltip text exact; UKA 0.4×14 + 0.3×90 + 0.3×100 = 62.6 ≈ card '63%'

Steps (Chrome, admin): ℹ of "Gesamtbewertung" (title attribute, hover see UIR-DOCQ-008); chose "UKA" in the header select; computed from the three card values (python).
Observed: title 'Gesamtbewertung: gewichteter Gesamtscore aus Vollzähligkeit (40 %), Vollständigkeit (30 %) und Plausibilität (30 %).' (also present in the UKA detail). UKA cards 14 % / 90 % / 100 % → 0.4·14 + 0.3·90 + 0.3·100 = 62.6; Gesamtbewertung card '63%' (within ±1).

### UIR-DOCQ-010

**Result: pass**

Short: Each card: % (24 px), '245 Patienten' (14 px), description (Vollzähligkeit / Vollständigkeit (Ø) / Plausibilität (Ø) / Gesamtbewertung (Ø)), one bar, 'Zielwert: 80%'; no 'Schwellenwert'

Steps (Chrome, admin, Alle Zentren, back from UKA): read each KPI card's leaf texts with computed font sizes.
Observed (top to bottom): '14%' [24px] | '245 Patienten' [14px] | 'Vollzähligkeit' [12px] | progress bar | 'Zielwert: 80%' [10px]; same structure with '97%' / 'Vollständigkeit (Ø)', '100%' / 'Plausibilität (Ø)', '65%' / 'Gesamtbewertung (Ø)'. Bars coloured red / green / green / amber (screenshot, same zoom as UIR-DOCQ-007). 'Schwellenwert' does not occur in the page.

### UIR-DOCQ-011

**Result: pass**

Short: Startseite '14 %' '245 / 1775 Patienten' = card 14 % (sites 11–25 %); Letztes Jahr card 4 % (sites 0–10 %); tooltip 'Nur der Zähler folgt dem Zeitfilter'

Steps (Chrome, admin): sidebar "Startseite" → read DATENVOLLZÄHLIGKEIT; sidebar "Dokumentationsqualität" (Gesamter Zeitraum) → card + Vollzähligkeit column; "Zeitraum" → "Letztes Jahr" → card + column; ℹ title (text quoted under UIR-DOCQ-008).
Observed: Startseite 'DATENVOLLZÄHLIGKEIT 14 %', '245 / 1775 Patienten'. Gesamter Zeitraum: card '14%'; column UKL 25 %, UKC 14 %, UKM 13 %, UKG 11 %, UKA 14 %, UKT 11 % (14 within 11–25). Letztes Jahr: card '4%'; column UKC 2 %, UKL 1 %, UKM 0 %, UKA 10 %, UKT 8 % (4 within 0–10, no jump towards 100 %). Tooltip contains 'Nur der Zähler folgt dem Zeitfilter'.

### UIR-DOCQ-012

**Result: pass**

Short: Plausibilität 100 % → after CRT Maximum 300: card 80 %, site badges 100 % → 78–82 %; restored 800

Steps (Chrome, admin): /doc-quality Gesamter Zeitraum → Plausibilität noted; sidebar "Einstellungen" → "Plausibilitätsbereiche" → "CRT Maximum (µm)" 800 → 300 (keyboard) → "Speichern"; sidebar "Dokumentationsqualität"; afterwards CRT Maximum back to 800 + "Speichern" (settings.yaml 'crtMax: 800' checked).
Observed: before: card 'Plausibilität 100%', all six site badges '100%'. After saving 300 (settings.yaml 'crtMax: 300'): card 'Plausibilität 80%' (245 Patienten), badges UKL 79 %, UKC 82 %, UKM 78 %, UKG 79 %, UKA 81 %, UKT 80 %; Gesamtbewertung 65 % → 59 %.
Side observations: the Chrome session had ended once more before this item (redirect to /login, re-login as admin; recurring, see UIR-ADMIN-026). Clearing the number field with Ctrl+A, Delete and typing 300 left the field showing '0300' (an emptied field turns into 0); the stored value was 300.

### UIR-DOCQ-013

**Result: pass**

Short: Card 'Alle Zentren': 6 groups × 4 bars (24), X labels UKL…UKT = table order, Y 0 %–100 %, tooltip 'UKL Vollzähligkeit: 25% … Gesamtbewertung: 70%'

Steps (Chrome, admin, Alle Zentren, CRT Maximum back at 800): located the card 'Alle Zentren'; read SVG texts and bar count; compared with the table; hovered the UKL group 1 s.
Observed: 24 bar rectangles (6 × 4), legend 'Gesamtbewertung, Plausibilität, Vollständigkeit, Vollzähligkeit'; X labels 'UKL, UKC, UKM, UKG, UKA, UKT' = table column 'Zentrum' in the same order; Y ticks '0%, 25%, 50%, 75%, 100%'; tooltip 'UKL — Vollzähligkeit: 25% · Vollständigkeit: 100% · Plausibilität: 100% · Gesamtbewertung: 70%'.

### UIR-DOCQ-014

**Result: pass**

Short: Headers Zentrum…Gesamtbewertung (+ unlabelled Details column); 6 rows = 6 dropdown centres; metric cells rounded-full pills, red <60 / green >80 / amber 60–80, Gesamtbewertung bold

Steps (Chrome, admin, Alle Zentren): read thead, rows and badge classes; compared with the select options.
Observed: header 'Zentrum, Patienten, Beobachtungen, Vollzähligkeit, Vollständigkeit, Plausibilität, Gesamtbewertung' followed by an empty header cell (column 'Details →'). 6 rows UKL, UKC, UKM, UKG, UKA, UKT = select options UKL, UKC, UKM, UKG, UKA, UKT. Badges are spans with 'rounded-full': Vollzähligkeit 11–25 % 'bg-red-100'; Vollständigkeit 90–100 % and Plausibilität 100 % 'bg-green-100'; Gesamtbewertung 62–70 % 'bg-amber-100' and font-weight ≥ 600 (bold); the other three not bold.

### UIR-DOCQ-015

**Result: pass**

Short: Row click (last cell 'Details →') → '← Alle Zentren / UKL', 'Zentrumsdetails — UKL', select 'UKL'; back + select UKG → same panel for UKG

Steps (Chrome, admin, Alle Zentren): clicked the 'Beobachtungen' cell of the first row (UKL; last cell 'Details →'); read the top of the panel and the select; clicked "← Alle Zentren"; chose "UKG" in the header select.
Observed: step 2/3 first line '← Alle Zentren / UKL', heading 'Zentrumsdetails — UKL', chart/table/Grundgesamtheit gone, select value 'org-ukl' (shows 'UKL'). Step 4 '← Alle Zentren / UKG', 'Zentrumsdetails — UKG', select 'org-ukg'.

### UIR-DOCQ-017

**Result: pass**

Short: From 'Zentrumsdetails — UKG' the blue '← Alle Zentren' link returns to Grundgesamtheit 245, four cards, chart 'Alle Zentren', 6-row table; select 'Alle Zentren'

Steps (Chrome, admin): clicked the UKG table row → 'Zentrumsdetails — UKG'; clicked "← Alle Zentren" (colour oklch(0.546 0.245 262.9) = blue-600).
Observed: detail panel gone; 'Grundgesamtheit: 245'; cards Vollzähligkeit 14 %, Vollständigkeit 97 %, Plausibilität 100 %, Gesamtbewertung 65 %; chart card 'Alle Zentren'; table with 6 rows; select shows 'Alle Zentren'.

### UIR-DOCQ-018

**Result: pass**

Short: Collapsed 'Plausibilitätsbereiche' (chevron-right); expanded Visus '0 – 2', CRT '100 – 800 µm', IOP '5 – 40 mmHg' + LOINC; after CRT max 750 + reload 'CRT 100 – 750 µm'; centre detail table expanded, no chevron; restored 800

Steps (Chrome, admin, Alle Zentren): scrolled to the bottom; clicked the "Plausibilitätsbereiche" row; sidebar "Einstellungen" → CRT Maximum 750 → "Speichern"; browser reload; sidebar "Dokumentationsqualität", expanded again; chose "UKC" in the header select, scrolled to the bottom; restored CRT Maximum 800 ("Speichern", settings.yaml 'crtMax: 800').
Observed: step 1 a <details> with summary 'Plausibilitätsbereiche' (lucide chevron-right), closed. Step 2 table 'Parameter | Bereich | LOINC', 'Visus | 0 – 2 | 79880-1', 'CRT | 100 – 800 µm | LP267955-5', 'IOP | 5 – 40 mmHg | 56844-4'. Step 3 'CRT | 100 – 750 µm | LP267955-5'. Step 4 'Zentrumsdetails — UKC': card 'Plausibilitätsbereiche' with the same table (CRT 100 – 750 µm) shown directly, no <details>/<summary>, no chevron.

### UIR-DOCQ-019

**Result: pass**

Short: doc-quality-report-2026-12-11.csv; header line exact; 6 centre lines with integer % = table badges

Steps (Chrome, admin, Alle Zentren, Gesamter Zeitraum): clicked "Bericht exportieren"; the download was intercepted in the page (blob text read instead of opening a file; nothing written to disk).
Observed: file name 'doc-quality-report-2026-12-11.csv'. Content:
"Zentrum","Patienten","Beobachtungen","Vollzähligkeit (%)","Vollständigkeit (%)","Plausibilität (%)","Gesamtbewertung (%)"
"UKL","45","985","25","100","100","70" · "UKC","45","1000","14","100","100","66" · "UKM","45","979","13","100","100","65" · "UKG","45","1133","11","100","100","64" · "UKA","35","2117","14","90","100","63" · "UKT","30","1957","11","91","100","62"
Table: UKL 45/985/25/100/100/70 %, UKC 45/1000/14/100/100/66 %, UKM 45/979/13/100/100/65 %, UKG 45/1133/11/100/100/64 %, UKA 35/2117/14/90/100/63 %, UKT 30/1957/11/91/100/62 % — identical.

### UIR-FEEDBACK-001

**Result: pass**

Short: Amber fixed tab 'Problem melden' with icon at right edge, mid-height on /, /cohort, /analysis, /case/pat-uka-001, /quality (forscher1) and /settings, /admin, /audit (admin); absent on /login

Steps (Chrome): logged out admin, logged in forscher1; Startseite, sidebar Kohortenbildung, Analyse, Datenqualität; Kohortenbildung → "Detailansicht" → first row → /case/pat-uka-001; logged out, admin; Einstellungen, Verwaltung, Protokoll; logged out → /login. On each page read the 'Problem melden' button geometry and style.
Observed on all eight authenticated pages: BUTTON position fixed, right gap 0 px, vertical centre 513 px of a 1025-px viewport (= mid-height), background oklch(0.769 0.188 70.08) (amber-500), contains an SVG icon, text 'Problem melden', writing-mode vertical-rl. /login: no such element. Screenshot: /cohort as forscher1 with the tab at the right edge.

### UIR-FEEDBACK-003

**Result: pass**

Short: Dialog on /analysis 'Seite: Analyse', 'Version: v1.21.3' (deployed 1.21.3); on /analysis?tab=trajectories also 'Seite: Analyse'

Steps (Chrome, admin): sidebar "Analyse" (/analysis, tab Aggregiert); "Problem melden", waited for role=dialog 'Problem melden' + 2 s; read the info line; Escape; tab "Verläufe" (URL /analysis?tab=trajectories); "Problem melden" again.
Observed: /analysis 'Seite: Analyse · Version: v1.21.3' with a screenshot preview. The registry text names 'v1.20.2' as example; the criterion is the deployed package.json version, which is 1.21.3 (healthz, image label) — matches. /analysis?tab=trajectories: 'Seite: Analyse · Version: v1.21.3' (label unchanged).
Side observation (for the tester): on the Verläufe tab (viewport 1854×1025) the tab froze for well over 45 s after the click; the console logged '[FeedbackButton] Screenshot capture failed: Event' and the dialog then opened without a screenshot preview. The first two attempts looked like the dialog never opened (checks after 10–20 s); the third attempt was polled for ~65 s. Screenshot of that dialog: tool-results blob 1797000446651 (not stored); stored screenshot shows the /analysis dialog.

### UIR-FEEDBACK-004

**Result: pass**

Short: Case 'Seite: Vollständige Fallansicht (pat-uka-001)' = URL id; /cohort 'Seite: Kohortenbildung'; /account 'Seite: /account'

Steps (Chrome, admin): sidebar "Kohortenbildung" → "Detailansicht" → first result row → /case/pat-uka-001; "Problem melden", waited for the dialog + 2 s, read 'Seite:', Escape; sidebar "Kohortenbildung", same; user chip at the bottom of the sidebar (button 'Konto') → /account, same.
Observed: '/case/pat-uka-001' → 'Seite: Vollständige Fallansicht (pat-uka-001)'; '/cohort' → 'Seite: Kohortenbildung'; '/account' → 'Seite: /account' (raw path); each with 'Version: v1.21.3'. Escape closed the dialog both times.

### UIR-FEEDBACK-005

**Result: pass**

Short: Textarea focused on open, 'Absenden' disabled (opacity-50); after 'x' enabled; empty and ' ' → disabled again

Steps (Chrome, admin): sidebar "Startseite"; "Problem melden", waited for the dialog + 2 s; typed 'x' with the keyboard without clicking; Ctrl+A, Delete; typed one space.
Observed: after step 2 document.activeElement is the description textarea, 'Absenden' disabled=true (classes incl. 'opacity-50'); after 'x' value 'x', disabled=false (screenshot); after clearing value '', disabled=true; after a space value ' ', disabled=true.

### UIR-FEEDBACK-008

**Result: pass**

Short: Click → green check + 'Problem wurde gemeldet. Vielen Dank!' (~0.1 s); dialog and overlay gone 2.0 s later without interaction

Steps (Chrome, admin): sidebar "Kohortenbildung"; "Problem melden", dialog + 2 s; typed 'Testmeldung'; clicked "Absenden"; no further input for 3 s; a 50-ms sampler logged the dialog state.
Observed (ms after starting the sampler, click ≈ 100 ms): 144 ms dialog content 'Problem wurde gemeldet. Vielen Dank!' with a green check SVG (form gone, screenshot); 2144 ms dialog and the fixed inset-0 overlay removed.
State: a second feedback report 'Testmeldung' (admin, Kohortenbildung) now exists.

### UIR-FEEDBACK-010

**Result: fail**

Short: emd-issues-2026-12-11.json {issues:[3]}; last entry page 'Vollständige Fallansicht (pat-uka-003)', user forscher1, ISO timestamp, 'Exporttest', appVersion 1.21.3 — but no 'screenshot' field (capture failed on the case page)

Steps (Chrome): logged out admin, logged in forscher1; Kohortenbildung → "Detailansicht" → third row → /case/pat-uka-003; "Problem melden", dialog + 2 s ('Seite: Vollständige Fallansicht (pat-uka-003)'); typed 'Exporttest'; "Absenden"; logged out, admin; Einstellungen → card 'Issues exportieren' ('3 gemeldete(s) Problem(e)', amber button bg-amber-500, enabled); clicked "Issues exportieren" (download intercepted in the page, JSON parsed instead of opening a file).
Observed: file name 'emd-issues-2026-12-11.json', top-level keys ['issues'], 3 entries. Last entry: id 'f7eff884-…', timestamp '2026-12-11T14:49:12.739Z', user 'forscher1', page 'Vollständige Fallansicht (pat-uka-003)', description 'Exporttest', appVersion '1.21.3' (= deployed version; the registry text names 1.20.2 as the then-current example) — keys 'id,timestamp,user,page,description,appVersion': no 'screenshot'. The two earlier entries (admin, Einstellungen / Kohortenbildung) have 'screenshot' starting 'data:image/png;base64,' (~200 kB).
Server side: /data/feedback/issue-2026-12-11T14-49-12-739Z_f7eff884.json is 226 bytes without a screenshot key (the others ~195–200 kB). Browser console at 15:49:02: '[FeedbackButton] Screenshot capture failed: Event'; the same error at 15:47:21 on /case/pat-uka-001 (UIR-FEEDBACK-004) and on /analysis?tab=trajectories (UIR-FEEDBACK-003). The dialog then shows no preview.
Expected vs observed: expected 'a screenshot starting with "data:image/png;base64,"' in the last entry; observed no screenshot field because the page capture failed on the case page (Chrome 1854×1025 viewport). "Button disabled when the count is 0" was not checkable — three reports exist in this volume.
State: report 'Exporttest' (forscher1, pat-uka-003) added.

### UIR-FEEDBACK-011

**Result: pass**

Short: EN: tab 'Report Issue', dialog 'Report Issue', 'Page: Cohort Builder', 'Version: v1.21.3', 'Describe the issue:', 'Submit'; DE again: 'Problem melden', 'Seite: Kohortenbildung', 'Absenden'

Steps (Chrome, admin): sidebar "Kohortenbildung"; sidebar "English"; read the right-edge tab, clicked it, dialog + 2 s; read title, info line, label, placeholder, button; Escape; sidebar "Deutsch"; opened the dialog again.
Observed EN: tab 'Report Issue'; dialog title 'Report Issue'; 'Page: Cohort Builder', 'Version: v1.21.3' (deployed version; registry example 1.20.2); label 'Describe the issue:'; placeholder 'What did you notice? What should be improved?'; button 'Submit'. DE: tab 'Problem melden'; 'Seite: Kohortenbildung'; 'Beschreiben Sie das Problem:'; placeholder 'Was ist Ihnen aufgefallen? Was sollte verbessert werden?'; 'Absenden'.

### UIR-LAND-002

**Result: pass**

Short: With FHIR requests delayed: content area only 'Daten werden geladen...' (grey, centred), no tiles/centres/right rail, sidebar visible; full Startseite after the bundles arrive

Steps (Chrome, admin) — adapted: the extension has no DevTools network throttling, so the page's fetch was wrapped to hold every request whose URL contains 'fhir' (/api/fhir/centers, /api/fhir/bundles) for 6 s and then 20 s; instead of a hard reload (which would drop the wrapper) the data load was triggered by "Abmelden" and a new login as admin (the SPA loads the bundles after login).
Observed: during the delay main.innerText is exactly 'Daten werden geladen...'; the text element is centred in main (x 1043 = main centre 1043, y 513 = main centre 513), colour oklch(0.6 0.01 90) (grey); no 'Angeschlossene Zentren' tile, no centre list, no right rail; sidebar present (screenshot). After the requests completed the full Startseite (tiles, Datenvollzähligkeit, centres, Letzte Aktivität) replaced it. Wrapper removed afterwards.

### UIR-LAND-003

**Result: pass**

Short: forscher1: h1 'Willkommen, Anna Müller.', below 'Klinischer Demonstrator — Datenübersicht'

Steps (Chrome): logged out admin, logged in forscher1; read the h1 on the Startseite and the next element.
Observed: h1 'Willkommen, Anna Müller.'; next line 'Klinischer Demonstrator — Datenübersicht'; 'forscher1' does not appear in the heading.

### UIR-LAND-004

**Result: pass**

Short: DE 'KLINISCHER DEMONSTRATOR · FREITAG, 11. DEZEMBER 2026'; EN 'CLINICAL DEMONSTRATOR · FRIDAY, DECEMBER 11, 2026' (today)

Steps (Chrome): logged in as admin (DE); read the caption above the 'Willkommen' heading; sidebar "English"; read again.
Observed: DE 'KLINISCHER DEMONSTRATOR · FREITAG, 11. DEZEMBER 2026'; EN 'CLINICAL DEMONSTRATOR · FRIDAY, DECEMBER 11, 2026' — today's date (Friday 2026-12-11) in both locales.
Side observation: <html lang> is 'en' in both DE and EN.

### UIR-LAND-005

**Result: pass**

Short: 4 tiles: Angeschlossene Zentren 6 ('6 online'), Pseudonymisierte Fälle 245 ('FHIR-Bundles'), Messwerte gesamt 8.171 ('LOINC-Beobachtungen'), OCT-Aufnahmen 129 ('modalitätenübergreifend'); EN 'Total Measurements' 8,171

Steps (Chrome, admin): DE Startseite — tiles below the header read; then "English", 'Total Measurements' read (same screenshot as UIR-LAND-004, EN state).
Observed DE: '6 | Angeschlossene Zentren | 6 online', '245 | Pseudonymisierte Fälle | FHIR-Bundles', '8.171 | Messwerte gesamt | LOINC-Beobachtungen', '129 | OCT-Aufnahmen | modalitätenübergreifend' — exactly four tiles, then the DATENVOLLZÄHLIGKEIT card. EN: 'Connected Centers 6 / 6 online', 'Pseudonymized Cases 245', '8,171 | Total Measurements | LOINC observations', 'OCT Images 129'. Separator '.' in DE, ',' in EN.

### UIR-LAND-007

**Result: pass**

Short: Card 'DATENVOLLZÄHLIGKEIT' '14 %' + '245 / 1775 Patienten'; progressbar aria-valuenow 14 (0–100); percentage and bar coral oklch(0.72 0.16 25) at <25 %

Steps (Chrome, admin, DE): located the full-width card between the KPI row and the centre list; read texts, role=progressbar attributes and colours.
Observed: 'DATENVOLLZÄHLIGKEIT | 14 % | 245 / 1775 Patienten'; role=progressbar aria-valuenow '14', aria-valuemin '0', aria-valuemax '100'; percentage colour and bar fill oklch(0.72 0.16 25) (coral) — 14 % < 25 % → coral as specified. Only the coral band is observable with this data set (green/amber bands not exercised).

### UIR-LAND-008

**Result: pass**

Short: Hover ℹ → native title 'Vollzähligkeit: Anteil der Patient:innen mit Daten im System an allen registrierten Patient:innen (inkl. noch ohne Messwerte). …'

Steps (Chrome, admin, DE): hovered the (i) right of 'DATENVOLLZÄHLIGKEIT' 1.5 s; read the title of the hovered element (native tooltips are not drawn in extension screenshots).
Observed: 'Vollzähligkeit: Anteil der Patient:innen mit Daten im System an allen registrierten Patient:innen (inkl. noch ohne Messwerte). Dieselbe Definition wird auf der Seite „Dokumentationsqualität“ verwendet.' — starts with the expected sentence.

### UIR-LAND-009

**Result: pass**

Short: Header button 'Kohortenbildung' → URL /cohort, page 'Kohortenbildung' with 'Filterkriterien' panel

Steps (Chrome, admin): Startseite; clicked "+ Kohortenbildung" at the top right of the header (once via DOM click, once as a real mouse click for the screenshot).
Observed: URL '/cohort', h1 'Kohortenbildung', filter panel 'Filterkriterien' (Schnellauswahl, Diagnose, Geschlecht, Zentren …) rendered.

### UIR-LAND-010

**Result: pass**

Short: Export: disabled, opacity 0.5, cursor not-allowed, title 'Funktion noch nicht verfügbar'; click → URL stays /, no new console error

Steps (Chrome, admin): Startseite; hovered "Export" 1.2 s; clicked it (mouse); read URL and console (error listener + console log).
Observed: button disabled=true, computed opacity 0.5, cursor 'not-allowed', title 'Funktion noch nicht verfügbar' (native tooltip, not drawn in screenshots); after the click URL '/'; no new error (the last console errors are the FeedbackButton capture errors of 15:43–15:49, see UIR-FEEDBACK-010).

### UIR-LAND-011

**Result: pass**

Short: 6 rows: UKA Aachen 'Aachen, NRW', UKC 'Chemnitz, SN', UKG 'Greifswald, MV', UKL 'Leipzig, SN', UKM 'Münster, NRW', UKT 'Tübingen, Baden-Württemberg'; ids/names = /data/centers.json

Steps (Chrome, admin): Startseite; read the tile 'Angeschlossene Zentren und Standorte'; compared with /data/centers.json inside the container (docker exec).
Observed rows (badge · name · location · Fälle · date): UKA · Universitätsklinikum Aachen · 'Aachen, NRW' · 35 · 08.04.26; UKC · Universitätsklinikum Chemnitz · 'Chemnitz, SN' · 45 · 24.04.26; UKG · Universitätsklinikum Greifswald · 'Greifswald, MV' · 45 · 28.04.26; UKL · Universitätsklinikum Leipzig · 'Leipzig, SN' · 45 · 03.04.26; UKM · Universitätsklinikum Münster · 'Münster, NRW' · 45 · 05.04.26; UKT · Universitätsklinikum Tübingen · 'Tübingen, Baden-Württemberg' · 30 · 08.04.26. centers.json lists the same six shorthands and names (org-uka … org-ukt) in the same order; it holds no city/state fields, so the location line was checked for the '<Stadt>, <Bundesland>' form only.
Side observation: the Bundesland is abbreviated for five sites (NRW, SN, MV) but written out for UKT ('Baden-Württemberg').

### UIR-LAND-012

**Result: pass**

Short: forscher1 1 row (UKA), KPI 1; epidemiologe 3 (UKA, UKC, UKG), KPI 3; klinikleitung 6, KPI 6; admin 6, KPI 6

Steps (Chrome): Abmelden + login as forscher1, epidemiologe, klinikleitung, admin in turn; on each Startseite counted the centre rows and read the 'Angeschlossene Zentren' tile.
Observed: forscher1 rows 'UKA', KPI '1'; epidemiologe 'UKA, UKC, UKG', KPI '3'; klinikleitung 'UKA, UKC, UKG, UKL, UKM, UKT', KPI '6'; admin the same six, KPI '6'. Screenshot: forscher1 Startseite header with '1 Angeschlossene Zentren' (taken in UIR-LAND-003).

### UIR-LAND-014

**Result: pass**

Short: DE UKA '08.04.26'; EN UKA '04/08/26' (all six rows converted); no DSF delivery column

Steps (Chrome, admin): Startseite in DE, read the clock-icon column; sidebar "English", read again.
Observed: DE UKA '08.04.26', UKC '24.04.26', UKG '28.04.26', UKL '03.04.26', UKM '05.04.26', UKT '08.04.26' (read in UIR-LAND-011); EN '04/08/26', '04/24/26', '04/28/26', '04/03/26', '04/05/26', '04/08/26' (screenshot). Row columns are badge/name/location, 'FÄLLE'/'CASES' count and the date — no DSF/delivery column ('DSF', 'Lieferung', 'delivery' absent).

### UIR-LAND-016

**Result: pass**

Short: Weitermachen: 'Analyse / Analyse', 'EM-UKA-0002 / Datenqualität' (2 entries); click on EM-UKA-0002 → /quality list, no case selected

Steps (Chrome, admin, fresh login from UIR-LAND-012): sidebar "Datenqualität"; clicked the case row EM-UKA-0002 (mouse); sidebar "Analyse"; sidebar "Startseite" → tile 'Weitermachen'; clicked the entry 'EM-UKA-0002'.
Observed: tile 'Analyse' (sub-line 'Analyse') first, 'EM-UKA-0002' (sub-line 'Datenqualität') second — two entries (≤ 5). Click → URL '/quality' (no query), right panel 'Fall auswählen, um Datenqualität zu prüfen' (no case pre-selected), case list shown.

### UIR-LAND-017

**Result: pass**

Short: forscher1 fresh login: 'Weitermachen' shows centred grey 'Noch keine kürzlichen Aktivitäten', no links/buttons

Steps (Chrome): Abmelden (admin), login forscher1; read the 'Weitermachen' tile.
Observed: tile text 'WEITERMACHEN / Noch keine kürzlichen Aktivitäten'; text-align center, colour oklch(0.6 0.01 90) (grey); 0 links/buttons in the tile.

### UIR-LAND-019

**Result: pass**

Short: 'Therapie-Abbrecher' Prüfen → /quality?therapy=breaker, panel open, Therapiestatus 'Therapieabbrecher', '184 gefiltert / 245 Fälle'; 'Unplausible CRT-Werte' → /quality?crt=implausible, CRT-Wert 'Unplausibel (> 400 µm)', '98 gefiltert / 245 Fälle'

Steps (Chrome, admin, fresh login): Startseite → "Prüfen" on 'Therapie-Abbrecher'; read URL and filter panel; sidebar "Startseite" → "Prüfen" on 'Unplausible CRT-Werte'.
Observed: step 2 URL '/quality?therapy=breaker', filter panel open (Prüfstatus 'Alle', Zentren chips, Therapiestatus 'Therapieabbrecher', CRT-Wert 'Alle'), list header '184 gefiltert / 245 Fälle'. Step 3 URL '/quality?crt=implausible', panel open, Therapiestatus 'Alle', CRT-Wert 'Unplausibel (> 400 µm)', list header '98 gefiltert / 245 Fälle'. That only breaker / >400 µm cases are listed was taken from the active filter and the reduced count; the individual cases were not opened.

### UIR-LAND-020

**Result: pass**

Short: /cohort: Kohortenbildung aria-current=page, weight 600, Startseite 500; after sidebar 'Startseite': URL /, 'Willkommen, System Administrator.', Startseite teal 2-px bar (oklch 0.72 0.12 195) + 600, Kohortenbildung back to 500

Steps (Chrome, admin): sidebar "Kohortenbildung" (/cohort); read the two sidebar entries; clicked "Startseite" in the sidebar.
Observed: on /cohort 'Kohortenbildung' aria-current 'page', font-weight 600, highlighted background; 'Startseite' weight 500, no background. After the click URL '/', h1 'Willkommen, System Administrator.'; 'Startseite' aria-current 'page', weight 600, background oklch(0.26 0.012 255) and a 2×20-px span with background oklch(0.72 0.12 195) (teal) at its left edge (screenshot); 'Kohortenbildung' weight 500, no background, no aria-current.

### UIR-LAND-021

**Result: pass**

Short: DE 'Angeschlossene Zentren und Standorte' / 'Übersicht der verfügbaren Datengrundlage je Zentrum' / green 'Alle aktiv'; EN 'Connected Centers and Locations' / 'Overview of available data basis per center' / 'All live' (headings rendered uppercase via CSS)

Steps (Chrome, admin): Startseite DE → header of the centre tile; "English" → read again; back to "Deutsch".
Observed: DE heading text 'Angeschlossene Zentren und Standorte' (text-transform uppercase → shown 'ANGESCHLOSSENE ZENTREN UND STANDORTE'), subtitle 'Übersicht der verfügbaren Datengrundlage je Zentrum', badge 'Alle aktiv' (text oklch(0.85 0.09 145) on oklch(0.3 0.05 145) — green hue). EN 'Connected Centers and Locations' (shown uppercase), 'Overview of available data basis per center', badge 'All live' (same green). Screenshot: EN state (taken for UIR-LAND-014).

### UIR-NAV-001

**Result: pass**

Short: Main (overflow-auto) scrolls 0→118 px, aside stays at top 0; logo IMG 'EyeMatics', 'EyeMatics', 'KLINISCHER DEMONSTRATOR' visible; aside 232 px wide

Steps (Chrome, forscher1): sidebar "Analyse" → tab "Verläufe"; mouse wheel 10 ticks over the main content; measured aside and main.
Observed: MAIN.flex-1.overflow-auto scrollHeight 1143 / clientHeight 1025 → scrollTop 118 (bottom, 'Rohdaten anzeigen' visible); window scrollY 0; aside top 0, height 1025, width 232 px; logo IMG alt 'EyeMatics' at top 32 px, texts 'EyeMatics', 'KLINISCHER DEMONSTRATOR' (EN: 'CLINICAL DEMONSTRATOR') still visible after scrolling (screenshot). With the 1025-px tall viewport the page is only 118 px taller than the viewport.

### UIR-NAV-002

**Result: pass**

Short: FORSCHUNG = Startseite, Kohortenbildung, Analyse, Datenqualität for forscher1 and kliniker; admin (also diz_manager, klinikleitung) + 'Dokumentationsqualität' as fifth

Steps (Chrome): sidebar read as forscher1 (from UIR-NAV-001), then "Abmelden" (title 'Abmelden') → kliniker → admin; diz_manager and klinikleitung read in the same pass (UIR-NAV-004). kliniker: its password had been changed by an earlier item, so it was reset via Verwaltung → "Passwort zurücksetzen" and the generated value used for this login (not written anywhere).
Observed group 'FORSCHUNG' (text 'Forschung', CSS uppercase): forscher1 'Startseite, Kohortenbildung, Analyse, Datenqualität'; kliniker the same four; admin 'Startseite, Kohortenbildung, Analyse, Datenqualität, Dokumentationsqualität'; diz_manager and klinikleitung the same five. Screenshot: admin sidebar.

### UIR-NAV-004

**Result: pass**

Short: forscher1/kliniker: no 'Dokumentationsqualität'; diz_manager, klinikleitung, admin: fifth item, click → /doc-quality with Vollzähligkeit/Plausibilität cards

Steps (Chrome): forscher1 and kliniker sidebars (UIR-NAV-002); Abmelden → diz_manager → clicked "Dokumentationsqualität"; same with klinikleitung and admin.
Observed: forscher1 and kliniker 'Forschung' has four entries, no 'Dokumentationsqualität'. diz_manager, klinikleitung, admin: 'Dokumentationsqualität' is item 5 of 'Forschung'; click → URL '/doc-quality', page with 'Vollzähligkeit' … 'Plausibilität' cards (screenshot: klinikleitung).

### UIR-NAV-006

**Result: pass**

Short: admin: second group 'VERWALTUNG' = Protokoll, Verwaltung, Einstellungen; forscher1 and diz_manager: only 'FORSCHUNG', none of the three entries

Steps (Chrome): sidebar read as admin, forscher1 and diz_manager (logins of UIR-NAV-002/004).
Observed: admin — group 'Verwaltung' (shown 'VERWALTUNG') below 'Forschung' with 'Protokoll', 'Verwaltung', 'Einstellungen' in that order (screenshot). forscher1 — only group 'Forschung' (four entries). diz_manager — only 'Forschung' (five entries incl. Dokumentationsqualität); no 'Verwaltung' heading, no Protokoll/Verwaltung/Einstellungen links.

### UIR-NAV-009

**Result: pass**

Short: /case/unknown-id: grey 'Fall nicht gefunden.' + blue 'Zurück' button; click → back to / ('Willkommen, Anna Müller.')

Steps (Chrome, forscher1): Startseite; address-bar navigation to http://127.0.0.1:3313/case/unknown-id (full page load); read main; clicked "Zurück" (mouse).
Observed: main 'Fall nicht gefunden.' (colour oklch(0.707 0.022 261), grey) and BUTTON 'Zurück' (colour oklch(0.546 0.245 262.9), blue); sidebar present, no error screen. After the click URL '/', h1 'Willkommen, Anna Müller.'.

### UIR-NAV-010

**Result: pass**

Short: Globe button 'English'; click → Home / Cohort Builder / Analysis / Data Quality, 'CLINICAL DEMONSTRATOR', button 'Deutsch', no reload; second click → German, 'English'

Steps (Chrome, forscher1, DE): read the globe button in the sidebar footer; clicked it; read the sidebar; clicked again. A window marker variable was set before the first click to detect a reload.
Observed: step 2 button 'English' (with globe SVG), caption 'KLINISCHER DEMONSTRATOR', entries 'Startseite, Kohortenbildung, Analyse, Datenqualität'. Step 3 (600 ms later): 'Home, Cohort Builder, Analysis, Data Quality', caption 'CLINICAL DEMONSTRATOR', button 'Deutsch'; marker still present (no reload). Step 4: German entries and caption back, button 'English'. Screenshot: EN sidebar.

### UIR-NAV-014

**Result: fail**

Short: Row: teal circle 'FO', 'forscher1', 'Researcher' (capitalize), title 'Konto'; click → /account 'Konto' — but the line beneath reads 'Anna Müller · Researcher', not 'forscher1 · researcher'

Steps (Chrome, forscher1): read the bottom sidebar row; hovered it 1 s; clicked it (mouse).
Observed: row button title 'Konto'; texts 'FO' (circle, background oklch(0.3 0.06 195) teal, fully rounded), 'forscher1', 'Researcher' (element with text-transform capitalize). Click → URL '/account', h1 'Konto'; the line beneath: textContent 'Anna Müller · researcher', rendered 'Anna Müller · Researcher' (role in a span.capitalize).
Expected vs observed: expected 'forscher1 · researcher' beneath the heading; observed the display name 'Anna Müller' instead of the username and the role shown capitalised ('Researcher'). Everything else as expected.

### UIR-NAV-015

**Result: review**

Short: Field on all 4 pages; 35-item scrollable list overlays nav, Enter opens highlighted case, field empty; forscher1 'EM-UKC-0' → 'Kein Fall gefunden'; dark legible; audit has case_search events without text, but the Protokoll UI shows them only as 'Sonstige Aktion' with empty Detail

Steps (Chrome): klinikleitung — Startseite, Kohortenbildung, Analyse, Datenqualität; theme set to 'Hell'; on Analyse clicked the field, typed 'EM-UKA-0', Down ×2, Enter. forscher1 — typed 'EM-UKC-0', Escape, field cleared. Theme 'Dunkel' (forscher1) — Analyse, 'EM-UKA-0', Down, Enter. admin — sidebar "Protokoll"; additionally GET /api/audit (page token) to read the event bodies.
Observed:
- Step 1: input placeholder 'Fall öffnen (Pseudonym)' visible on /, /cohort, /analysis, /quality.
- Step 2: role=listbox, position absolute, z-index 30, max-height 256 px, overflow-y auto (scrollHeight 1058), 35 options 'EM-UKA-0001…', placed over the sidebar navigation (screenshot of the light case: blob 1797001167396, not stored). After Down ×2 'EM-UKA-0002' aria-selected; Enter → /case/pat-uka-002 ('EM-UKA-0002'), field value '' and list closed.
- Step 3: listbox text 'Kein Fall gefunden'.
- Step 4 (dark): input and list background oklch(0.22 0.012 255), text oklch(0.95 0.005 90) (light on dark, screenshot); Enter on 'EM-UKA-0001' → /case/pat-uka-001, field ''.
- Audit: three POST /api/audit/events/view-open entries, body {"name":"case_search","cohortHash":null,"filter":{"queryLength":8,"matchCount":35|0|35}} — no typed text. In the Protokoll page these rows read 'forscher1 · Sonstige Aktion · (Detail empty) · 204' / 'klinikleitung · Sonstige Aktion · 204'; clicking a row shows nothing more (cf. UIR-AUDIT-012).
For the tester: the search behaviour matches; whether the audit criterion ('shows case_search rows') is met when the UI labels them only 'Sonstige Aktion' needs your judgement.
State: theme now 'Dunkel' for forscher1 / this browser.

### UIR-QUAL-001

**Result: pass**

Short: Alle Fälle: Grundgesamtheit 245, '245 Fälle', tiles x/245; Kohorte 'DR': 19 / '19 Fälle' / tiles 19/19, 0/19, 0/19, list 19 pseudonyms; back to 'Alle Fälle' → 245 restored

Steps (Chrome, admin; saved searches from earlier items exist, e.g. 'DR'): sidebar "Datenqualität"; read Grundgesamtheit, count line, tiles; selected 'DR' in the single 'Kohorte' select (form_input); read again; selected 'Alle Fälle'.
Observed: Alle Fälle — 'Grundgesamtheit: 245', tiles '244 / 245 Ungeprüft', '1 / 245 In Bearbeitung', '0 / 245 Geprüft', '0 Ausgeschlossene Fälle', count '245 Fälle', 245 list items. DR — 'Grundgesamtheit: 19', '19 / 19 Ungeprüft', '0 / 19 In Bearbeitung', '0 / 19 Geprüft', count '19 Fälle', 19 list items (EM-UKA-0005, -0007, -0008, -0014, …). Alle Fälle again — 245 and the same tiles as before. The membership of the 19 pseudonyms was not cross-checked against Kohortenbildung.

### UIR-QUAL-002

**Result: pass**

Short: Alle Fälle: only hint 'Wählen Sie oben eine Kohorte …', no boxes; 'AMD-Test': six boxes; CRT > 400 unticked → EM-UKA-0001 0 amber CRT rows (3 before); after reload + reselect still unticked, 0 rows; re-tick → 3 rows

Steps (Chrome, admin): /quality with Kohorte 'Alle Fälle' → card read; selected saved search 'AMD-Test' (149 cases); EM-UKA-0001 (CRT above threshold) opened → 3 × 'auffällig: CRT > 400 µm' with the check ticked; unticked "CRT > 400 µm (kritisch)" (mouse), clicked EM-UKA-0001; browser reload; reselected 'AMD-Test', opened EM-UKA-0001; re-ticked the box.
Observed: Alle Fälle — card text ends 'Wählen Sie oben eine Kohorte, um deren Qualitätsprüfungen zu konfigurieren.', 0 checkboxes. AMD-Test — 'Kein Visus dokumentiert', 'Keine CRT dokumentiert', 'Keine Injektionen dokumentiert', 'CRT > 400 µm (kritisch)', 'Visus < 0.1 (kritisch)', 'Sprung > 0.3' (all ticked). Unticked → 0 amber CRT rows for EM-UKA-0001. After reload (select back on 'Alle Fälle') and reselecting AMD-Test: box still unticked, 0 rows (screenshot). Re-ticked → 3 rows immediately.
State: the AMD-Test check list is back to all six ticked.

### UIR-QUAL-003

**Result: review**

Short: Visus 0.5 saved → EM-UKA-0001 (AMD-Test) 12 of 12 Visus rows 0.1–0.5 'auffällig'; restored 0.1 → 1 (Sprung). Breaker 60 not saveable: 'Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.' (interrupter 120), so the Therapieabbrecher part could not be run

Steps (Chrome, admin): Einstellungen → "Therapieabbrecher-Schwellenwert (Tage)" 365 → 60 (keyboard) → "Speichern" of that section; "Visus kritischer Schwellenwert" 0.1 → 0.5 → "Speichern"; Datenqualität → Kohorte 'AMD-Test' → EM-UKA-0001 (Visus values 0.38–0.41 present); read the 'Zu prüfende Messwerte' table and the header line; restored Visus 0.1, repeated.
Observed:
- Breaker 60: message 'Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.' — not saved (settings.yaml therapyBreakerDays 365, therapyInterrupterDays 120). The procedure gives no interrupter value, so the 'Therapieabbrecher (Nd)' part was not executed as written; header stayed 'Therapieunterbrecher (291d)' throughout.
- Visus 0.5 saved (settings.yaml criticalVisus 0.5): EM-UKA-0001 has 20 Visus rows, 12 with values in [0.1, 0.5) — all 12 show the amber 'auffällig' status pill (e.g. 'Visual acuity | 2023-12-10 | 0.38 decimal | auffällig'), screenshot.
- Restored 0.1 (settings.yaml criticalVisus 0.1): the same rows read 'Offen'; 1 of the 12 still 'auffällig' (not a Visus-threshold flag; annotation list shows 'auffällig: CRT > 400 µm' and Sprung annotations).
- Only one cohort was checked ('for every cohort alike' not covered).
For the tester: decide whether the breaker part needs a lowered interrupter value (procedure conflict with the settings validation) and judge the item.

### UIR-QUAL-004

**Result: pass**

Short: Grundgesamtheit 245 (tiles x/245) → Letzte 3 Monate 1 (x/1) → custom 2025-03-01–31: 56 (x/56) → Gesamter Zeitraum 245 again

Steps (Chrome, admin, Kohorte 'Alle Fälle'): read Grundgesamtheit and tile denominators; in the Zeitraum bar (inside role=region 'Filterkriterien') clicked "Letzte 3 Monate"; "Benutzerdefiniert" (defaults 2026-11-11 / 2026-12-11) → Von 2025-03-01, Bis 2025-03-31 (value setter + events); "Gesamter Zeitraum".
Observed: start 'Grundgesamtheit: 245', tiles '244 / 245', '1 / 245', '0 / 245'; Letzte 3 Monate '1', tiles '1 / 1', '0 / 1', '0 / 1' (screenshot); custom March 2025 '56', '55 / 56', '1 / 56', '0 / 56'; Gesamter Zeitraum '245', '244 / 245', '1 / 245', '0 / 245'.

### UIR-QUAL-012

**Result: pass**

Short: Direct loads open the panel: ?crt=implausible → CRT-Wert 'Unplausibel (> 400 µm)'; ?status=flagged → Prüfstatus 'In Bearbeitung'; ?therapy=breaker → Therapiestatus 'Therapieabbrecher'

Steps (Chrome, admin): address-bar loads of /quality?crt=implausible, /quality?status=flagged, /quality?therapy=breaker (and ?crt=implausible once more); no click on the funnel; read the selects of the panel after 2.5 s.
Observed: the filter panel (Prüfstatus, Zentren, Therapiestatus, CRT-Wert, 'Ausgeschlossene anzeigen') is open in all three cases. crt=implausible: Prüfstatus 'Alle', Therapiestatus 'Alle', CRT-Wert 'Unplausibel (> 400 µm)' (screenshot, '98 gefiltert / 245 Fälle'); status=flagged: Prüfstatus 'In Bearbeitung'; therapy=breaker: Therapiestatus 'Therapieabbrecher'.

### UIR-QUAL-013

**Result: pass**

Short: EM-UKA-0003 excluded; unticked: gone from list, '244 gefiltert / 245 Fälle'; ticked: back with opacity-50 and red ban icon, '245 Fälle'; detail header badge 'Ausgeschlossen' (red)

Steps (Chrome, admin, Alle Fälle): clicked EM-UKA-0003, "Von Analysen ausschließen" (no confirm dialog appeared); funnel button 'Filterkriterien' (aria-expanded false → panel); unticked "Ausgeschlossene anzeigen" (mouse); ticked it again.
Observed: after excluding the button reads 'In Analysen einschließen', tile 'Ausgeschlossene Fälle' 1. Unticked: count line '244 gefiltert / 245 Fälle', EM-UKA-0003 only in the open detail header, not in the list (list EM-UKA-0001, -0002, -0004 …; screenshot). Ticked: '245 Fälle', the list row EM-UKA-0003 has class opacity-50 and an svg.lucide-ban (colour oklch(0.704 0.191 22.2), red); detail header badge 'Ausgeschlossen' (bg-red-50/text-red-600, dark: red-900/red-300).
State: EM-UKA-0003 is excluded (reverted in UIR-QUAL-019 or at the end of this block).

### UIR-QUAL-015

**Result: pass**

Short: Placeholder 'Fall auswählen, um Datenqualität zu prüfen'; click EM-UKA-0004 → header card 'EM-UKA-0004' + active tab 'Zu prüfende Messwerte', table columns Parameter, Datum, Wert, Status, Annotation, Aktion

Steps (Chrome, admin): /quality (fresh load); read the right column; clicked the list row EM-UKA-0004.
Observed: before the click 'Fall auswählen, um Datenqualität zu prüfen'. After: header card 'EM-UKA-0004' ('Vollständige Fallansicht', '51 Alter', 'Diagnose: AMD, I251, I10, T85.8', 'Zentrum: Universitätsklinikum Aachen', …); second card with tab buttons 'Zu prüfende Messwerte' (active: border-b-2 border-blue-600 text-blue-600) and 'OCT-Aufnahmen 1'; table header 'Parameter, Datum, Wert, Status, Annotation, Aktion'.

### UIR-QUAL-016

**Result: pass**

Short: After selecting EM-UKA-0004: Weitermachen entry 'EM-UKA-0004 / Datenqualität' (newest); click → /quality without query

Steps (Chrome, admin): /quality → clicked EM-UKA-0004 (UIR-QUAL-015); sidebar "Startseite"; tile 'Weitermachen'; clicked the EM-UKA-0004 entry (mouse).
Observed: tile entries 'EM-UKA-0004 · Datenqualität', 'EM-UKA-0003 · Datenqualität', 'EM-UKA-0001 · Datenqualität' (screenshot). Click → pathname '/quality', search '' (no query parameters); list view with 'Fall auswählen, um Datenqualität zu prüfen'.

### UIR-QUAL-017

**Result: pass**

Short: Card EM-UKA-0004: 'Fortschritt: 0 / 30 beurteilt', '51 Alter', Diagnose, Zentrum, Therapieabbruch/-unterbrechung, 'Messwerte gesamt: 30', hint, 'Von Analysen ausschließen'; hover tooltip text exact; button → /case/pat-uka-004 'EM-UKA-0004'

Steps (Chrome, admin): /quality → EM-UKA-0004; read the top card; hovered "Vollständige Fallansicht" 1 s; clicked it.
Observed card: 'EM-UKA-0004' with button 'Vollständige Fallansicht' next to it, 'Fortschritt: 0 / 30 beurteilt', '51 Alter', 'Diagnose: AMD, I25.1, I10, T85.8', 'Zentrum: Universitätsklinikum Aachen', 'Therapieabbruch/-unterbrechung: Therapieabbrecher (456d)', 'Messwerte gesamt: 30', 'In der vollständigen Fallansicht können Sie diesen Fall mit einer Kohorte vergleichen.', 'Von Analysen ausschließen'. Hover tooltip (aria-describedby element, visible in the screenshot) 'Einzelfallansicht mit Verläufen und Vergleich mit einer Kohorte öffnen'. Click → '/case/pat-uka-004' with 'Pseudonym EM-UKA-0004'. Focus case not separately checked.

### UIR-QUAL-018

**Result: pass**

Short: Breaker list first case EM-UKA-0002: slate pill 'Therapieabbrecher (1036d)' (1036 > 365); unbadged EM-UKC-0029: green 'Aktiv'

Steps (Chrome, admin): /quality?therapy=breaker → first listed case EM-UKA-0002; read 'Therapieabbruch/-unterbrechung:'; /quality → a case without list badge (EM-UKC-0029; no 'AB'/'UB' tag) → same line.
Observed: EM-UKA-0002 'Therapieabbruch/-unterbrechung: Therapieabbrecher (1036d)' in a pill 'rounded bg-slate-200 text-slate-800 dark:bg-slate-600 dark:text-slate-100' (computed bg oklch(0.446 0.043 257), slate); 1036 > configured 365 days. EM-UKC-0029 'Therapieabbruch/-unterbrechung: Aktiv' in 'text-green-600' (oklch(0.627 0.194 149), green; plain text, no pill background) — screenshot.

### UIR-QUAL-019

**Result: pass**

Short: Exclude EM-UKA-0005: red 'Ausgeschlossen' badge, button 'In Analysen einschließen', tile 1→2, Kohortenbildung 'von 244' → 243; include → tile 1, total 244

Steps (Chrome, admin): Kohortenbildung → 'von 244 Gesamtfällen' (EM-UKA-0003 was still excluded from UIR-QUAL-013); Datenqualität → EM-UKA-0005 → "Von Analysen ausschließen"; read badge, button, tile; Kohortenbildung → total; Datenqualität → EM-UKA-0005 → "In Analysen einschließen"; tile; Kohortenbildung → total.
Observed: after exclusion header badge 'Ausgeschlossen' (red classes), button 'In Analysen einschließen', tile 'Ausgeschlossene Fälle' 1 → 2 (screenshot); Kohortenbildung 'von 243 Gesamtfällen' (244 − 1). After including: tile 1, Kohortenbildung 'von 244 Gesamtfällen'.
Afterwards EM-UKA-0003 was included again too (tile 0) — exclusion state back to seed.

### UIR-QUAL-020

**Result: pass**

Short: EM-UKA-0004 tab 'OCT-Aufnahmen 1' → viewer 'OCT-Aufnahmen (1)' with 1 image 'OCT Macula' (2.8.2023); back to 'Zu prüfende Messwerte' → table (30 rows)

Steps (Chrome, admin): /quality → EM-UKA-0004 (tab pill '1'); clicked "OCT-Aufnahmen"; clicked "Zu prüfende Messwerte".
Observed: OCT tab shows 'OCT-Aufnahmen (1)', zoom '100%', one IMG alt 'OCT Macula', date '2.8.2023', source line 'OCT-Bilder: OCTID — … CC BY 4.0.' (screenshot). Back: table 'Parameter, Datum, Wert, Status, Annotation, Aktion' with 30 rows.

### UIR-QUAL-021

**Result: pass**

Short: EM-UKA-0001 chips 'Alle 70', 'Nur auffällige 5', 'Offen 70': auffällige → 5 amber rows; Offen → 70 (superset); Alle → 70; active chip dark (light theme oklch 0.21 vs white)

Steps (Chrome, admin): /quality?crt=implausible → first case EM-UKA-0001; read the chips; clicked "Nur auffällige", "Offen", "Alle" (DOM click), reading the Status column each time; repeated the colour check in theme 'Hell'.
Observed: chips 'Alle 70', 'Nur auffällige 5', 'Offen 70'. Nur auffällige → 5 rows, all status 'auffällig' (screenshot). Offen → 70 rows (statuses 'Offen' + 'auffällig', i.e. all un-judged, superset of the 5). Alle → 70 rows. Active chip: light theme background oklch(0.21 0.034 264.7) (dark) vs inactive white; in dark theme the active chip is the lighter one (oklch 0.446 vs 0.278).

### UIR-QUAL-022

**Result: pass**

Short: Header Parameter, Datum, Wert, Status, Annotation, Aktion; after Bestätigen (row 1) and flag 'Sonstiger Fehler' (row 2) column widths 200/120/100/140/281/140 px unchanged, Aktion cells at x 1651, other Bestätigen buttons at x 1663

Steps (Chrome, admin, theme Hell): /quality → EM-UKA-0006; read thead; measured th widths and the Aktion cell / Bestätigen x positions (CSS px); clicked "Bestätigen" on row 1; clicked the flag button (title 'Fehler melden') on row 2 → dialog 'Fehler kennzeichnen' → Fehlertyp 'Sonstiger Fehler' → "Fehler melden"; measured again.
Observed: header 'Parameter | Datum | Wert | Status | Annotation | Aktion'. Before: th widths 200, 120, 100, 140, 281, 140; Aktion cells x 1651, 'Bestätigen' buttons x 1663. After: row 1 'bestätigt', Aktion only 'Zurücksetzen' (x 1705, right-aligned within the same cell); row 2 'Offen' / Annotation 'Sonstiger Fehler'; th widths and Aktion cell x unchanged, remaining Bestätigen buttons still at x 1663 (screenshot).
Side observation: the 'Fehler kennzeichnen' dialog is a plain DIV without role=dialog/aria-modal. Selecting the error type and submitting was done via DOM (select value + click).
State: EM-UKA-0006 row 1 (Visual acuity 2023-11-10) confirmed, row 2 (CRT 2023-11-10) flagged 'Sonstiger Fehler'.

### UIR-QUAL-023

**Result: not testable (data)**

Short: CRT part holds: EM-UKA-0001 rows 412/416/404 µm amber with 'auffällig' + 'auffällig: CRT > 400 µm'. IVOM part not checkable: every one of the 245 seeded cases has intravitreal-injection procedures

Steps (Chrome, admin): /quality?crt=implausible → EM-UKA-0001; read the CRT rows above 400 µm. Then searched for a case without injections: clicked through the cohorts 'Alle Fälle' (CRT filter, 99 cases), 'AMD-Test' (77 of 149 opened), 'DR' (19 of 19) looking for an 'IVOM' row; then counted Procedure resources per patient in the image's bundles (/app/public/data/center-*.json, docker exec node).
Observed: CRT rows '412 µm', '416 µm', '404 µm' — row classes bg-amber-50/60 (dark: bg-amber-900/10), Status 'auffällig', Annotation 'auffällig: CRT > 400 µm' (screenshot from UIR-QUAL-021, same case). No 'IVOM' row in any opened case. Bundles: 3305 Procedure resources, all code 36189003 'Intravitreal injection'; each of the 245 non-stub patients has ≥ 1 — no case without injections exists in the seed, so the 'IVOM … fehlt: Keine Injektionen dokumentiert' clause cannot be exercised with this data set.
For the tester: CRT clause as expected; the IVOM clause needs a data set with a case without injections.

### UIR-QUAL-024

**Result: pass**

Short: Legend Offen / bestätigt / auffällig with ℹ titles 'Noch nicht geprüft.', 'Wert wurde als korrekt bestätigt.', 'Vom System als auffällig erkannt (…) – noch nicht beurteilt.'; rows show Offen, bestätigt, auffällig ('fehlt' not present in the data)

Steps (Chrome, admin, Hell): /quality → EM-UKA-0006; scrolled to the legend below the table; hovered the ℹ next to "Offen" 1 s (native tooltip, not drawn in screenshots); read the title attributes of the three ℹ icons.
Observed: legend pills 'Offen', 'bestätigt', 'auffällig' each with an ℹ; titles 'Noch nicht geprüft.', 'Wert wurde als korrekt bestätigt.', 'Vom System als auffällig erkannt (Schwellenwert über-/unterschritten oder Wert fehlt) – noch nicht beurteilt.'. Status pills in the rows: 'bestätigt', 'Offen', 'auffällig'. A 'fehlt' pill could not be observed (no missing values / no case without injections, see UIR-QUAL-023).

### UIR-QUAL-025

**Result: pass**

Short: EM-UKA-0007 'Fortschritt: 0 / 69' → 2 / 69 after two Bestätigen → still 2 / 69 after flagging a third row 'Duplikat'

Steps (Chrome, admin, after a forced re-login — the Chrome session had ended again, nothing of the first attempt was saved): /quality → EM-UKA-0007; read Fortschritt; "Bestätigen" on the clean rows 1 (Visual acuity 2023-12-14) and 3 (HbA1c); flag button 'Fehler melden' on row 4 (Visual acuity 2024-04-09) → 'Duplikat' → "Fehler melden".
Observed: 'Fortschritt: 0 / 69 beurteilt' → '2 / 69' after the two confirmations → '2 / 69' after the flag (row 4 'Offen / Duplikat'); re-read after 1.5 s and zoomed: '2 / 69'.
State: EM-UKA-0007 two rows confirmed, one flagged 'Duplikat'.

### UIR-QUAL-026

**Result: pass**

Short: Bestätigen: title 'Bestätigen' + explanation box text exact; click → green 'bestätigt', Aktion only 'Zurücksetzen'; survives reload; reset → 'Offen' with Bestätigen + Fehler melden

Steps (Chrome, admin): /quality → EM-UKA-0008; hovered "Bestätigen" on row 1 (Visual acuity 2024-02-03) 1 s; clicked it; browser reload, reselected EM-UKA-0008; clicked the reset icon (title 'Zurücksetzen'); then keyboard Tab onto the row's Bestätigen.
Observed: button title 'Bestätigen'; explanation box (aria-describedby) 'Markiert diesen Messwert als geprüft und korrekt. Die Markierung gilt nur für Ihr Benutzerkonto. Die Daten im Quellsystem werden nicht verändert.' shown on hover (screenshot). After the click: Status 'bestätigt' (pill bg oklch(0.982 0.018 155.8), green), Aktion only 'Zurücksetzen'. After reload: still 'bestätigt' with the reset icon. After reset: 'Offen', buttons 'Bestätigen', 'Fehler melden'. Keyboard focus (Tab) on Bestätigen: explanation box visible (display block, opacity 1) — the mouse pointer was still over the button at that moment, so hover and focus were not separated.

### UIR-QUAL-027

**Result: pass**

Short: EM-UKA-0006 (flagged list): 3 cards (header, 'Zu prüfende Messwerte', 'Fallstatus & Prüfprotokoll' collapsed); open/auffällig rows: green 'Bestätigen' + red 'Fehler melden'; judged row only 'Zurücksetzen'; no 'Behoben', no select

Steps (Chrome, admin): /quality?status=flagged ('3 gefiltert / 245 Fälle': EM-UKA-0006, -0007, -0010) → first case EM-UKA-0006; counted the children of the detail column and the Aktion buttons per row; expanded "Fallstatus & Prüfprotokoll".
Observed: detail column has 3 cards — 'EM-UKA-0006 …' header, 'Zu prüfende Messwerte' review card, 'Fallstatus & Prüfprotokoll' (collapsed before the click). Rows: 66 'Offen' and 8 'auffällig' with 'Bestätigen' (colour oklch(0.527 0.154 150), green) + 'Fehler melden' (oklch(0.577 0.245 27), red); 1 'bestätigt' with only 'Zurücksetzen'. Expanded log: '2 Einträge', 'Als geprüft markieren', 'Central retinal thickness (2023-11-10) — als Fehler markiert · Sonstiger Fehler', 'Visual acuity (2023-11-10) — als korrekt bestätigt', 'Nur-Lese-Protokoll. …'. No button containing 'Behoben'; 0 select elements in the detail column.

### UIR-QUAL-028

**Result: review**

Short: EM-UKA-0012: bulk confirm → 57 rows 'bestätigt' incl. the 'Duplikat' row (annotation kept), 10 'auffällig' unchanged, Fortschritt 0 → 57 / 69; but 2 clean 'Offen' rows (Anterior/Posterior segment examination 2026-03-02, Wert '—') stay 'Offen'

Steps (Chrome, admin): /quality?crt=implausible → EM-UKA-0012 (59 'Offen', 10 'auffällig', 'Fortschritt: 0 / 69'); flag button on the first clean row (Visual acuity 2024-05-22) → 'Duplikat' → "Fehler melden" (row stays 'Offen / Duplikat', Fortschritt 0 / 69); clicked "Alle sichtbaren (unbeurteilten, unauffälligen) als bestätigt".
Observed: 57 rows 'bestätigt', 10 'auffällig' (all previously amber rows unchanged), 2 'Offen'; the flagged row 'bestätigt / Duplikat'; Fortschritt '57 / 69' (+57 = number of confirmed rows). The two rows left 'Offen' are 'Anterior segment examination | 2026-03-02 | — | Offen | —' and 'Posterior segment examination | 2026-03-02 | — | Offen | —' (no amber class, no 'fehlt' pill); the same examinations dated 2024-05-22 (also Wert '—') were confirmed (screenshot).
Expected vs observed for the tester: "All previously 'Offen' clean rows become 'bestätigt'" — two clean value-less rows from 2026-03-02 were skipped by the bulk action; rest as expected.
State: EM-UKA-0012 57 rows confirmed, one with 'Duplikat'.

### UIR-QUAL-030

**Result: not testable (tooling)**

Short: Flagged row shows red badge 'Sonstiger Fehler', unflagged row '—', no overlap at 1854 px; narrowing to ~1100 px not possible (resize_window has no effect, innerWidth stays 1854), so the wrap clause was not checked

Steps (Chrome, admin): /quality → EM-UKA-0009; flag icon on the clean row 1 (Visual acuity 2024-03-14, mouse) → dialog 'Fehler kennzeichnen' → selected 'Sonstiger Fehler' → "Fehler melden" (mouse); read the Annotation cells; resize_window to 1100×900 (twice in this run, no effect).
Observed: row 1 Annotation 'Sonstiger Fehler' badge (bg oklch(0.971 0.013 17.4), text oklch(0.577 0.245 27.3), red, flag icon); row 2 '—'. Annotation cell x 1370–1651, badge x 1382–1509 (single line, 22 px high), Aktion cell from x 1651 — no overlap. The viewport stayed 1854 px wide, so wrapping at ~1100 px could not be observed.
Side observation: the dialog's select is labelled 'Fehlerart' (the procedure says 'Fehlertyp').
State: EM-UKA-0009 row 1 flagged 'Sonstiger Fehler'.

### UIR-QUAL-031

**Result: pass**

Short: EM-UKA-0011: flagged 'Duplikat' + confirmed row → 'bestätigt / Duplikat'; second confirmed row 'bestätigt / —'; log 'Visual acuity (2024-02-21) — als korrekt bestätigt · Duplikat'

Steps (Chrome, admin): /quality → EM-UKA-0011; flag on the first clean row (Visual acuity 2024-02-21) → 'Duplikat' → "Fehler melden"; "Bestätigen" on the same row; "Bestätigen" on the next clean row (Central retinal thickness 2024-02-21); expanded "Fallstatus & Prüfprotokoll" (a <summary>).
Observed: 'Visual acuity 2024-02-21: bestätigt / Duplikat'; 'Central retinal thickness 2024-02-21: bestätigt / —' (no 'confirmed' text). Log '2 Einträge': 'Central retinal thickness (2024-02-21) — als korrekt bestätigt', 'Visual acuity (2024-02-21) — als korrekt bestätigt · Duplikat', each 'gemeldet von admin · 11.12.2026'.
State: EM-UKA-0011 two rows confirmed (one with 'Duplikat').

### UIR-QUAL-032

**Result: fail**

Short: Two independent entries, '2 Einträge' — but reversed: 'als korrekt bestätigt · Formatfehler' and 'als Fehler markiert · Duplikat' (expected Duplikat confirmed, Formatfehler still marked)

Steps (Chrome, admin): /quality → EM-UKA-0013; on the first clean row (Visual acuity 2024-03-29) flag → 'Duplikat' → "Fehler melden"; flag again → 'Formatfehler' → "Fehler melden"; "Bestätigen" on that row; expanded "Fallstatus & Prüfprotokoll".
Observed: after the first flag Annotation 'Duplikat'; after the second 'Formatfehler' (only the newest is shown in the row); after Bestätigen the row reads 'bestätigt / Formatfehler'. Log '2 Einträge': 'Visual acuity (2024-03-29) — als korrekt bestätigt · Formatfehler' and 'Visual acuity (2024-03-29) — als Fehler markiert · Duplikat'.
Expected vs observed: expected one entry 'als korrekt bestätigt · Duplikat' and one still 'als Fehler markiert · Formatfehler'; observed the confirmation attached to the Formatfehler entry while Duplikat stays 'als Fehler markiert'. Two independent entries and the count '2 Einträge' match.
State: EM-UKA-0013 row Visual acuity 2024-03-29 with two flags, one confirmed.

### UIR-QUAL-033

**Result: pass**

Short: After PUT of a resolved 'corrected' flag for EM-UKA-0014 'Visual acuity (2023-08-21)': Status blue 'Behoben', Wert '0.39 decimal' struck through, Annotation italic 'im Quellsystem korrigiert — Wert im Quell-EHR berichtigt'

Steps (Chrome, admin): obtained a fresh access token in the page (POST /api/auth/refresh with the emd-csrf header); GET /api/data/quality-flags (68 flags, body {qualityFlags:[…]}); PUT /api/data/quality-flags with Bearer token and body {qualityFlags:[…the 68 existing…, {caseId:'pat-uka-014', parameter:'Visual acuity (2023-08-21)', errorType:'corrected', status:'resolved', id, flaggedAt, flaggedBy:'admin'}]} → 200 (69 flags afterwards). Deviation: the existing flags were sent along so the PUT did not drop the flags created by earlier items. Reloaded /quality, clicked EM-UKA-0014.
Observed: row 'Visual acuity 2023-08-21': Status 'Behoben' (bg oklch(0.97 0.014 254.6), text oklch(0.488 0.243 264.4) — blue); Wert '0.39 decimal' with text-decoration line-through; Annotation 'im Quellsystem korrigiert — Wert im Quell-EHR berichtigt' in font-style italic; Aktion shows a reset icon.
State: resolved 'corrected' flag on EM-UKA-0014 Visual acuity 2023-08-21.

### UIR-QUAL-034

**Result: pass**

Short: EM-UKA-0015 log '2 Einträge': 'Central retinal thickness (2023-12-09) — als korrekt bestätigt', 'Visual acuity (2023-12-09) — als Fehler markiert · Fehlend', each 'gemeldet von admin · 11.12.2026'; footer 'Nur-Lese-Protokoll. …'; no edit/delete control

Steps (Chrome, admin): /quality → EM-UKA-0015; flag on clean row 1 (Visual acuity 2023-12-09) → 'Fehlender Wert' → "Fehler melden"; "Bestätigen" on clean row 2 (Central retinal thickness 2023-12-09); expanded "Fallstatus & Prüfprotokoll".
Observed: heading pill '2 Einträge'; entries as quoted, each with 'gemeldet von admin · 11.12.2026' on the right; footer 'Nur-Lese-Protokoll. Beurteilung erfolgt ausschließlich oben in der Messwert-Liste.'; the only control inside the card is the button 'Als geprüft markieren' (case-level, UIR-QUAL-035) — no edit or delete control on the entries.
State: EM-UKA-0015 one row flagged 'Fehlender Wert', one confirmed.

### UIR-QUAL-035

**Result: pass**

Short: EM-UKA-0016 'Als geprüft markieren': Geprüft 3→4, Ungeprüft 236→235, green check icon, button 'Prüfung aufheben'; survives reload, listed under Prüfstatus 'Geprüft'; 'Prüfung aufheben' → 3 / 236, grey circle, 'Als geprüft markieren'

Steps (Chrome, admin): /quality — tiles read; clicked EM-UKA-0016 (grey lucide-circle icon); expanded "Fallstatus & Prüfprotokoll" → "Als geprüft markieren"; browser reload; funnel → Prüfstatus 'Geprüft'; reselected EM-UKA-0016, expanded the card → "Prüfung aufheben"; Prüfstatus back to 'Alle'.
Observed: before Ungeprüft '236 / 245', In Bearbeitung '6 / 245', Geprüft '3 / 245'. After marking: '235 / 245', '6 / 245', '4 / 245'; list icon 'lucide-circle-check text-green-500'; button 'Prüfung aufheben'. After reload: tiles 235/6/4; Prüfstatus 'Geprüft' → '4 gefiltert / 245 Fälle' (EM-UKA-0011, -0012, -0014, -0016; screenshot). After 'Prüfung aufheben': button 'Als geprüft markieren', tiles 236/6/3, list icon grey 'lucide-circle'.

### UIR-SET-002

**Result: pass**

Short: 'YAML exportieren' (header, top right) → settings.yaml with twoFactorEnabled, therapyInterrupterDays, thresholds, plausibility, dataSource, auth = displayed values; footer 'Einstellungen werden in settings.yaml geladen und gespeichert.'

Steps (Chrome, admin): sidebar "Einstellungen"; clicked "YAML exportieren" (top right of the page header, x 1636 / y 44 CSS px); download intercepted in the page and the blob read instead of opening a file; read the footer.
Observed: file name 'settings.yaml'; content begins 'twoFactorEnabled: false', 'therapyInterrupterDays: 120', 'therapyBreakerDays: 365', 'crtImplausibleThresholdUm: 400', 'dataSource: type: local …', 'auth: refreshTokenTtlMs: 28800000, refreshAbsoluteCapMs: 43200000, inactivityTimeoutMs: 600000, …', 'thresholds: criticalCrtUm: 400, criticalVisus: 0.1, criticalIopMmHg: 21, visusJump: 0.3', 'plausibility: visusMin 0, visusMax 2, crtMin 100, crtMax 800, iopMin 5, iopMax 40' — matching the page (2FA switch off, Unterbrecher 120, Abbrecher 365, Refresh 8 h, Max 12 h, thresholds and ranges as shown). Footer 'Einstellungen werden in settings.yaml geladen und gespeichert.'

### UIR-SET-003

**Result: pass**

Short: Unterbrecher 120 → 121, 'Speichern': green 'Einstellungen gespeichert' below the header from ~50 ms, gone at ~3050 ms without action; restored 120

Steps (Chrome, admin): Einstellungen → "Therapieunterbrecher-Schwellenwert (Tage)" 120 → 121 (keyboard) → "Speichern" of 'Therapieunterbrechung'; a 50-ms sampler logged the banner; then 121 → 120 → "Speichern" with the page scrolled to the top for the screenshot (settings.yaml therapyInterrupterDays 120).
Observed: banner 'Einstellungen gespeichert' (bg oklch(0.982 0.018 155.8), green) present at 51 ms, removed at 3051 ms — no interaction in between. In the second save the banner sits directly under the page header (h1 bottom 64 px, banner top 116 px; screenshot).
Side observation: the banner is rendered at the top of the page; with the page scrolled down to the 'Therapieunterbrechung' section (as in the first save) it was outside the viewport (y −237 px) and therefore not visible to the user.

### UIR-SET-004

**Result: pass**

Short: Blocked PUT /api/settings → red 'Einstellungen konnten nicht gespeichert werden: Failed to fetch' below the header; unblocked save → green 'Einstellungen gespeichert', red banner gone; restored 120

Steps (Chrome, admin) — adapted: the extension has no DevTools request blocking, so the page's fetch was wrapped to throw TypeError('Failed to fetch') for non-GET requests to /api/settings (equivalent to a blocked request); Unterbrecher 120 → 121 → "Speichern"; wrapper removed; "Speichern" again; afterwards 121 → 120 → "Speichern" (settings.yaml therapyInterrupterDays 120).
Observed: blocked request 'PUT /api/settings'; banner 'Einstellungen konnten nicht gespeichert werden: Failed to fetch' (bg oklch(0.971 0.013 17.4), red) directly under the header (screenshot). After unblocking: 'Einstellungen gespeichert' shown, red banner no longer present.

### UIR-SET-007

**Result: pass**

Short: Switch (role=switch) saves without 'Speichern': on → aria-checked true, amber text gone, green banner; off → aria-checked false, '⚠ Zwei-Faktor-Authentisierung ist deaktiviert. …' (amber), green banner

Steps (Chrome, admin): Einstellungen; the switch 'OTP-Prüfung bei Anmeldung' was already off from earlier items, so it was clicked on (mouse) and, 3.5 s later, off again; no "Speichern" button used; read role/aria-checked, banner and warning each time. settings.yaml afterwards twoFactorEnabled: false.
Observed: initially aria-checked 'false' with '⚠ Zwei-Faktor-Authentisierung ist deaktiviert. Anmeldung erfolgt nur mit Benutzername und Passwort.' (colour oklch(0.666 0.179 58.3), amber). Click → aria-checked 'true', warning removed, 'Einstellungen gespeichert' shown. Click → aria-checked 'false', role 'switch', warning back, 'Einstellungen gespeichert' shown (screenshot).
State: 2FA switch toggled on and off (two 'Einstellungen geändert' audit rows); ends off.

### UIR-SET-008

**Result: review**

Short: Switch click logged as 'admin · Einstellungen geändert · (empty) · 200' and kept by search 'twoFactorEnabled', hidden by 'zzzz'; but the newest row is the 'Audit-Log' access of opening Protokoll (16:19:04), the settings row is second (16:19:03)

Steps (Chrome, admin): Einstellungen → switch 'OTP-Prüfung bei Anmeldung' clicked once (off → on), 'Einstellungen gespeichert' appeared; sidebar "Protokoll"; Benutzer 'admin'; read the newest rows; typed 'twoFactorEnabled' into the search (placeholder 'Kohorten-Hash suchen…'); replaced it with 'zzzz'. Afterwards the switch was turned off again (settings.yaml twoFactorEnabled: false).
Observed: newest rows '16:19:04 | admin | Audit-Log | | 200' (the GET of the Protokoll page itself), '16:19:03 | admin | Einstellungen geändert | | 200', '16:18:48 | admin | Einstellungen geändert | | 200'. Search 'twoFactorEnabled' → 'Einträge: 23', all 'Einstellungen geändert' rows, the 16:19:03 row first (screenshot). Search 'zzzz' → the settings rows disappear; one unrelated row remains: '15:32:16 | admin | Fehler gemeldet | | 201' (the feedback report of UIR-DEPLOY-019 — its body contains the base64 screenshot, which apparently contains 'zzzz').
For the tester: "The newest row shows … 'Einstellungen geändert'" — it is the second row; the newest is the Audit-Log access caused by opening the page (cf. UIR-AUDIT-002). Everything else as expected.
State: 2FA switch on → off (two more 'Einstellungen geändert' rows).

### UIR-SET-009

**Result: pass**

Short: Status 'TOTP ist nicht eingerichtet…'; 'TOTP einrichten' → QR (192 px), scan hint, 10 recovery codes in a two-column amber box; '12345' → 'Ungültiger Code.'; valid code → QR gone, 'TOTP ist aktiv. Login erfordert …', green banner

Steps (Chrome, admin): Einstellungen → card 'Meine Authenticator-App (TOTP)'; "TOTP einrichten"; instead of an authenticator app the current 6-digit code was computed in the page from the otpauth secret of the enroll response (secret, QR and recovery codes are not recorded); entered '12345' → "Bestätigen"; entered the valid code → "Bestätigen". (A first enrollment was abandoned by a page reload to capture the enroll response; the second one was completed.)
Observed: status 'TOTP ist nicht eingerichtet. Klicken Sie auf "Einrichten", um eine Authenticator-App zu verknüpfen.'; after "TOTP einrichten": IMG alt 'TOTP QR' 192×192, hint 'Scannen Sie den QR-Code mit Ihrer Authenticator-App (Google Authenticator, 1Password, Authy …), geben Sie dann den ersten 6-stelligen Code ein …', 'Recovery-Codes (einmalig anzeigen)' with 10 codes in an amber box laid out in two grid columns, input placeholder '123456'. '12345' → 'Ungültiger Code.' (QR still shown). Valid code → QR removed, status 'TOTP ist aktiv. Login erfordert einen 6-stelligen Code oder einen Recovery-Code.', 'Einstellungen gespeichert', button 'Deaktivieren' (screenshot without QR/codes).

### UIR-SET-010

**Result: fail**

Short: Empty → 'Bitte aktuellen Code eingeben.' ok; wrong code 000000 → no 'Ungültiger Code.': POST /api/auth/totp/disable 401, refresh 401, user thrown to /login; after re-login with OTP the current code disables TOTP ('TOTP ist nicht eingerichtet…', banner, 'TOTP einrichten')

Steps (Chrome, admin, TOTP enrolled in UIR-SET-009): status 'TOTP ist aktiv…'; "Deaktivieren" with 'Aktueller Code' empty; typed '000000' → "Deaktivieren"; (thrown out, see below) login admin + OTP (code computed from the stored test secret inside the container, /data/users.json, with a helper script); Einstellungen → current code → "Deaktivieren".
Observed: step 3 'Bitte aktuellen Code eingeben.'. Step 4: the page navigated to /login (full load, username/password form). Audit: '15:20:51 admin POST /api/auth/totp/disable 401', '15:20:51 unauthenticated POST /api/auth/refresh 401', then GET /api/auth/config — i.e. the 401 for the wrong code was treated as an expired session and the refresh also failed. Login then required the OTP step ('Zwei-Faktor-Authentisierung: Bitte geben Sie den OTP-Code ein.'). Step 5 (after re-login): 'Einstellungen gespeichert', status 'TOTP ist nicht eingerichtet. …', button 'TOTP einrichten' (screenshot).
Expected vs observed: expected step 4 shows 'Ungültiger Code.'; observed a forced logout to /login without any message. Steps 3 and 5 as expected.

### UIR-SET-011

**Result: pass**

Short: 'Sitzungstoken-Gültigkeiten' in the TOTP card: two number fields 'Refresh-Token-Gültigkeit (Stunden)' 8 and 'Maximale Sitzungsdauer (Stunden)' 12 with hints, one 'Speichern'; no login-attempt/inactivity/warning field

Steps (Chrome, admin): Einstellungen → card 'Meine Authenticator-App (TOTP)' → sub-section 'Sitzungstoken-Gültigkeiten'; listed its inputs and buttons.
Observed: exactly two inputs type number — 'Refresh-Token-Gültigkeit (Stunden)' value 8, hint 'Mindestens 1 Stunde. Bestimmt, wie lange ein Refresh-Token gültig bleibt.'; 'Maximale Sitzungsdauer (Stunden)' value 12, hint 'Muss ≥ Refresh-TTL sein. Absolute Obergrenze der Sitzungsdauer.'; one 'Speichern' (the card's other button is 'TOTP einrichten'); no text 'Anmeldeversuche', 'Inaktivit…', 'Vorwarn…' in the card.
Side observation: the two inputs have no programmatic label (input.labels empty, no id) — the visible labels are not associated.

### UIR-SET-012

**Result: pass**

Short: Cap 4 (Refresh 8): field border red, role=alert 'Absolute Grenze muss ≥ Refresh-TTL sein.', 'Speichern' disabled (opacity 0.5); cap 12 → alert gone, Save enabled

Steps (Chrome, admin): Einstellungen → 'Sitzungstoken-Gültigkeiten'; 'Maximale Sitzungsdauer (Stunden)' 12 → 4 (keyboard, no save); read field, alert and the sub-section's "Speichern"; typed 12.
Observed with 4: field classes border-red-400 (border colour oklch(0.704 0.191 22.2)); role=alert 'Absolute Grenze muss ≥ Refresh-TTL sein.'; Speichern disabled=true, opacity 0.5 (screenshot). With 12: no alert, Speichern disabled=false. Nothing was saved.

### UIR-SET-013

**Result: pass**

Short: Fields showed 120 / 365; 90 / 300 + 'Speichern' → green 'Einstellungen gespeichert'; after reload 90 / 300

Steps (Chrome, admin): Einstellungen → 'Therapieunterbrechung'; read t / t'; typed 90 and 300 (keyboard); "Speichern" of this section; browser reload.
Observed: before 'Therapieunterbrecher-Schwellenwert (Tage) (t)' 120, 'Therapieabbrecher-Schwellenwert (Tage) (t′)' 365 (seed defaults; the volume is not fresh, earlier edits were restored to these values). After saving 'Einstellungen gespeichert', no alert. After reload 90 / 300 (screenshot).
State: therapy thresholds 90 / 300 (reset to defaults in UIR-SET-015).

### UIR-SET-014

**Result: pass**

Short: t 400 / t′ 365 → both inputs red, 'Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.', no banner, no PUT; cleared field (0) → same error; reload shows the previous 90 / 300

Steps (Chrome, admin; previous values 90 / 300 from UIR-SET-013): typed 400 and 365; "Speichern" of 'Therapieunterbrechung'; then cleared the Unterbrecher field (Delete → value 0) and saved again; browser reload. Instead of DevTools, the page's fetch was wrapped to log every non-GET request.
Observed: both inputs border-red-400 (oklch(0.704 0.191 22.2)); red text (oklch(0.577 0.245 27.3)) 'Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.'; no 'Einstellungen gespeichert'; logged non-GET requests: none (screenshot). Cleared field: value '0', same error, no request. After reload 90 / 300 — the values saved before this item (the item text names 120 / 365 because it assumes defaults).

### UIR-SET-015

**Result: pass**

Short: After 90 / CRT 410 / CRT Max 900 saved, 'Auf Standardwerte zurücksetzen' → green banner, fields 120/365, 400/0.1/21/0.3, 0–2/100–800/5–40; same after reload; server (host 0.0.0.0, dataDir /data, serveFrontend true) and stubs (1) intact

Steps (Chrome, admin): Einstellungen — Unterbrecher already 90 (saved again), CRT kritischer Schwellenwert 410 saved, CRT Maximum 900 saved (values set via the input setter + events, each "Speichern" → banner); clicked "Auf Standardwerte zurücksetzen" (no confirm dialog appeared); reload; container check `docker exec emd-registry sh -c 'grep -A3 "^server:" /data/settings.yaml; grep -c "^stubs:" /data/settings.yaml'` (emd-registry instead of emd-verify) plus the 4th line.
Observed: after the click 'Einstellungen gespeichert'; fields '120 365 | 400 0.1 21 0.3 | 0 2 100 800 5 40' (screenshot). After reload identical. Container: 'server:', 'host: 0.0.0.0', 'port: 3000', 'dataDir: /data', next line 'serveFrontend: true'; stubs count '1'.
Note: the breaker value 300 from UIR-SET-013 was also reset to 365 (it belongs to the same card).

### UIR-SET-016

**Result: pass**

Short: Defaults 400 / 0.1 / 21 / 0.3; CRT 410 + 'Speichern' → green banner; after reload 410; settings.yaml 'criticalCrtUm: 410'

Steps (Chrome, admin): Einstellungen → 'Klinische Schwellenwerte'; read the four fields; CRT 400 → 410 (keyboard) → "Speichern" of this section; reload; settings.yaml in the container volume.
Observed: 'CRT kritischer Schwellenwert (µm)' 400, 'Visus kritischer Schwellenwert' 0.1, 'IOD kritischer Schwellenwert (mmHg)' 21, 'Visus-Sprung Schwellenwert' 0.3; banner 'Einstellungen gespeichert'; after reload CRT 410 (screenshot); /data/settings.yaml 'criticalCrtUm: 410' under thresholds.
State: CRT critical 410 (restored in UIR-SET-017 to 400).

### UIR-SET-017

**Result: pass**

Short: Cleared CRT (0) + Speichern → all four inputs red, role=alert 'Ungültige Schwellenwerte. Bitte Eingaben prüfen.', no banner, no PUT; 400 + Speichern → error gone, 'Einstellungen gespeichert' (one PUT)

Steps (Chrome, admin; CRT was 410 from UIR-SET-016): page fetch wrapped to log non-GET requests; cleared 'CRT kritischer Schwellenwert (µm)' (Delete → value 0); "Speichern" of 'Klinische Schwellenwerte'; typed 400; "Speichern".
Observed: step 2 — CRT, Visus, IOD, Visus-Sprung inputs all border-red-400; role=alert 'Ungültige Schwellenwerte. Bitte Eingaben prüfen.' (oklch(0.577 0.245 27.3), red); no banner; no request logged (screenshot). Step 3 — no alert, 'Einstellungen gespeichert', exactly one 'PUT /api/settings'; settings.yaml criticalCrtUm 400.

### UIR-SET-018

**Result: pass**

Short: Defaults 0 / 2, 100 / 800, 5 / 40; CRT Maximum 900 + 'Speichern' → green banner; after reload 900

Steps (Chrome, admin): Einstellungen → 'Plausibilitätsbereiche'; read the six fields; 'CRT Maximum (µm)' 800 → 900 (keyboard) → "Speichern"; reload.
Observed: Visus 0 / 2, CRT 100 / 800, IOD 5 / 40; 'Einstellungen gespeichert'; after reload CRT Maximum 900 (screenshot).
State: CRT Maximum 900 (set to 600 in UIR-SET-020, restored 800 afterwards).

### UIR-SET-019

**Result: pass**

Short: Visus Minimum 2.5 (> Max 2) + Speichern → all six inputs red, role=alert 'Ungültige Plausibilitätsbereiche. Bitte Eingaben prüfen.', no banner; 0 + Speichern → error gone, 'Einstellungen gespeichert'

Steps (Chrome, admin): Einstellungen → 'Plausibilitätsbereiche'; 'Visus Minimum' 0 → 2.5 (keyboard) → "Speichern"; 2.5 → 0 → "Speichern".
Observed: step 2 — all six inputs border-red-400; role=alert 'Ungültige Plausibilitätsbereiche. Bitte Eingaben prüfen.'; no 'Einstellungen gespeichert' (screenshot). Step 3 — no alert, 'Einstellungen gespeichert', Visus Minimum 0 (the save also stored CRT Maximum 900 from UIR-SET-018, unchanged).

### UIR-SET-020

**Result: review**

Short: CRT Maximum 600 saved → Doku-Qualität table 'CRT 100 – 600 µm' (overview and UKA detail); Plausibilität card stays '100%' (and all site badges 100 %) although the bundles contain 8 CRT values in (600, 800] µm (max 632) — a drop would be below rounding

Steps (Chrome, admin): Dokumentationsqualität → Plausibilität noted (100 %); Einstellungen → 'CRT Maximum (µm)' 900 → 600 (keyboard) → "Speichern" ('Einstellungen gespeichert'); sidebar "Dokumentationsqualität"; expanded 'Plausibilitätsbereiche'; selected UKA for the detail panel. Data check: counted CRT observations (LOINC LP267955-5) in the image's bundles (docker exec node).
Observed: overview table 'CRT | 100 – 600 µm | LP267955-5' (screenshot); UKA detail 'CRT | 100 – 600 µm | LP267955-5'. Plausibilität card '100%' before and after; site badges all '100%'. Bundles: 1977 CRT values, 8 of them in (600, 800] µm, maximum 632 µm — so the share of implausible values changes by well under 0.5 % and the rounded percentages cannot show it.
For the tester: the range is applied (UIR-DOCQ-012 showed the recompute with 300 µm); whether "it drops" is met when the change is below the displayed precision needs your judgement.
State: CRT Maximum 600 → restored to 800 right after this item.

### UIR-SET-021

**Result: pass**

Short: Blaze radio → 'FHIR-Server URL' + 'Verbindung testen'; http://localhost:9/fhir committed on blur (banner); test → red 'Verbindung fehlgeschlagen — Cannot reach FHIR server at http://localhost:9/fhir/metadata: fetch failed'; 'Lokale Dateien' hides the URL field. Step 5 (real Blaze) not run: no Blaze server available

Steps (Chrome, admin): Einstellungen → 'Datenquelle' (radio 'Lokale Dateien' checked); clicked "FHIR-Server (Blaze)"; URL field: http://localhost:9/fhir (keyboard) + Tab (blur); "Verbindung testen"; step 5 skipped (no Blaze server in this setup — the item makes it conditional); URL set back to the default http://localhost:8080/fhir (blur) and "Lokale Dateien" clicked.
Observed: after the radio click 'Einstellungen gespeichert', field 'FHIR-Server URL' (value http://localhost:8080/fhir) and button 'Verbindung testen'. After blur banner shown again. Test result 'Verbindung fehlgeschlagen — Cannot reach FHIR server at http://localhost:9/fhir/metadata: fetch failed' in red (screenshot). After "Lokale Dateien": radio local checked, no URL field, no test button. settings.yaml: dataSource type local, blazeUrl http://localhost:8080/fhir.

### UIR-SET-022

**Result: not testable (no Blaze server)**

Short: No reachable Blaze with a second dataset in this setup. Unreachable branch only: Blaze at http://localhost:8080/fhir → Startseite without reload shows all KPIs 0, empty centre list, badge 'Alle aktiv', no error state; back to 'Lokale Dateien' → 6 / 245 without reload

Steps (Chrome, admin): the main path needs a reachable Blaze holding a different dataset — not available, so it was not run. Executed only the stated fallback: Einstellungen → "FHIR-Server (Blaze)" with the default URL http://localhost:8080/fhir (not reachable from the container); sidebar "Startseite" (no browser reload); GET /api/fhir/bundles from the page; back to Einstellungen → "Lokale Dateien"; sidebar "Startseite".
Observed (Blaze unreachable): Startseite KPIs '0 Angeschlossene Zentren / 0 online', '0 Pseudonymisierte Fälle', '0 Messwerte gesamt', '0 OCT-Aufnahmen', Datenvollzähligkeit '0 % 0 / 0 Patienten', centre list empty but badge 'Alle aktiv' (screenshot); /api/fhir/bundles → 200 with one empty searchset bundle (source http://localhost:8080/fhir) — no error state shown, no stale local data. After switching back: '6' centres, '245' cases without reload; settings.yaml dataSource type local.
For the tester: the item's fallback says the pages show "the loading error state" when Blaze is unreachable; observed an empty data set (zeros, 'Alle aktiv') instead — candidate observation, the main criterion needs a Blaze instance.

### UIR-SET-023

**Result: pass**

Short: Empty feedback/: '0 gemeldete(s) Problem(e)', button disabled (opacity 0.5, not-allowed, click → no download); after a report + reload '1 gemeldete(s) Problem(e)', button enabled

Steps (Chrome, admin): precondition prepared in the throwaway container — the three existing reports were moved from /data/feedback to /tmp/fb-bak (docker exec) so the directory was empty; Einstellungen → 'Issues exportieren'; mouse click on the button (download hook active); "Problem melden" → 'Registry-Run SET-023 Testmeldung' → "Absenden"; reload; afterwards the three reports were moved back (4 files now).
Observed: step 2 '0 gemeldete(s) Problem(e)', button disabled=true, opacity 0.5, cursor not-allowed; the click triggered no download (screenshot). Step 4 '1 gemeldete(s) Problem(e)', button enabled (screenshot blob 1797002892633, not stored).
State: feedback reports now 4 (incl. 'Registry-Run SET-023 Testmeldung').

### UIR-THEME-001

**Result: pass**

Short: Design trigger 'Hell' (sun + chevron) → popover above with menuitemradio Hell/Dunkel/System (Hell checked); 'Dunkel' → dark at once, menu closed, trigger 'Dunkel' + moon; reopen: only Dunkel aria-checked=true with check icon

Steps (Chrome, admin, Startseite, theme Hell): clicked the sidebar "Design" button (mouse); read the popover; clicked "Dunkel"; reopened the menu; Escape.
Observed: trigger text 'Hell' with lucide-sun and chevron-down, aria-haspopup 'menu'. Popover bottom edge above the trigger; exactly three role=menuitemradio 'Hell' (aria-checked true), 'Dunkel', 'System'; no other roles. After "Dunkel": html.dark set, menu closed, trigger 'Dunkel' with lucide-moon. Reopened: 'Hell' false, 'Dunkel' true with lucide-check, 'System' false (screenshot). There is no separate cycling button (the sidebar buttons are English/Design/Konto/Abmelden).
State: theme Dunkel.

### UIR-THEME-007

**Result: pass**

Short: Dunkel: all Analyse charts (5 Aggregiert, 3 panels Verläufe incl. IQR band, Behandlungsintervall, Responder) on dark cards oklch(0.278 …), grid #374151, ticks #9ca3af; tooltips bg rgb(31,41,55) with light text; Rohdaten table dark header/rows

Steps (Chrome, admin, theme Dunkel from UIR-THEME-001): Analyse → Aggregiert: read the background of each chart's card, grid stroke and tick fill; hovered the UKA bar; Verläufe: same for the three panels, opened "Diagramm-Anzeige" ('Streuband (IQR)' already ticked — 3 area layers drawn), closed it, hovered the OD panel; metric tabs "Behandlungsintervall" and "Responder" checked the same way; Visus again → "Rohdaten anzeigen".
Observed: Aggregiert 5 charts, all card bg oklch(0.278 0.033 256.8), grid '#374151', ticks '#9ca3af'; tooltip 'UKA Fälle: 35' bg rgb(31, 41, 55), text oklch(0.95 0.005 90) (screenshot blob 1797002945691). Verläufe 3 panels identical colours; tooltip 'Tage seit Baseline: 307 · IQR: -0,11 – -0,01 · Kohorten-Median Visus: -0,06' bg rgb(31, 41, 55); settings drawer bg oklch(0.278 …). Behandlungsintervall and Responder: all charts same dark colours, no card with a white/near-white background. Rohdaten: thead bg oklab(0.21 … / 0.4), rows transparent on the dark card, cell text oklch(0.967 …) (screenshot).

### UIR-THEME-008

**Result: pass**

Short: Dunkel, /case/pat-uka-001: header, timeline, 6 charts on dark cards (grid #374151, ticks #9ca3af), tooltip bg rgb(31,41,55) light text; Anamnese/Befunde/Medikation/OCT cards oklch(0.278 …), UE card dark red tint; no white element

Steps (Chrome, admin, theme Dunkel): opened /case/pat-uka-001 by URL (instead of via Kohortenbildung; same route); read the backgrounds of header, charts and cards; hovered a point of 'Visusverlauf und Netzhautdicke (CRT)'. The optional 'Alle Patienten' overlay was not opened.
Observed: header card bg oklch(0.278 0.033 256.8); 6 charts, all card bg oklch(0.278 …), grid '#374151', tick '#9ca3af'; tooltip '2.8.2024 · Visus (logMAR): 0,17 · CRT (µm): 416 µm' bg rgb(31, 41, 55), text oklch(0.95 …) (screenshot). Cards: Anamnese, Befunde, Medikation, OCT-Aufnahmen oklch(0.278 …); Unerwünschte Ereignisse oklab(0.408 0.097 0.076 / 0.3) (dark red tint). No div with a white background (rgb(255,255,255)/oklch(1 0 0)) taller than 20 px in main.

### UIR-THEME-009

**Result: pass**

Short: Dunkel: Datenqualität list, measurement table (thead oklch 0.373, text light) and OCT section dark; Doku-Qualität filter bar, cards (dark/tinted), centre chart (grid #374151, ticks #9ca3af), Plausibilitätsbereiche table and 'Zentrumsdetails — UKL' chart dark; no light-background element found

Steps (Chrome, admin, theme Dunkel): Datenqualität → flagged case EM-UKA-0006 → tab OCT-Aufnahmen, back to the table; Dokumentationsqualität → "Zeitraum" → read bar, cards, chart, expanded 'Plausibilitätsbereiche'; clicked the first centre row (UKL detail). Each step: searched main for any element taller than 20 px with a white or near-white background (oklch L > 0.9).
Observed: case list bg oklch(0.278 0.033 256.8); OCT viewer card oklch(0.278 …) (screenshot); measurement table on oklch(0.278 …), thead oklch(0.373 0.034 259.7), cell text oklch(0.95 …). Doku-Qualität: Zeitraum bar oklch(0.278 …); Vollzähligkeit card red-tinted oklab(0.396 0.127 0.061 / 0.3), other cards dark; chart grid '#374151', ticks '#9ca3af'; Plausibilitätsbereiche table on oklch(0.278 …); UKL detail chart oklch(0.278 …), grid '#374151'. Light-background search: none in every step. Chart tooltip in dark mode see UIR-DOCQ-013 (bg dark, measured then).

### UIR-THEME-010

**Result: review**

Short: Default after clearing emd-locale: German. EN sweep (10 pages, no reload): no German UI text except the Export button tooltip on Startseite 'Funktion noch nicht verfügbar'; doc-quality cards 'Completeness', 'Data Completeness', 'Plausibility', 'Overall Score'. DE sweep: no English label; cards Vollzähligkeit, Vollständigkeit, Plausibilität, Gesamtbewertung

Steps (Chrome, admin): removed localStorage 'emd-locale' (was 'de') and reloaded — UI German (sidebar 'KLINISCHER DEMONSTRATOR', 'Startseite' …; the session stayed logged in, after a later forced logout the login page and app came up in the stored locale). Sidebar "English"; visited without reload Startseite, Kohortenbildung, Analyse (Aggregiert + Trajectories), a case view (/case/pat-uka-001), Datenqualität, Dokumentationsqualität, Verwaltung, Protokoll, Einstellungen, Konto; then "Deutsch" and the same pages. On each page all visible text nodes of main plus placeholder/title/aria-label attributes were collected and matched against a German-word list (EN pass) or an English-word list (DE pass); data values (site names, pseudonyms, diagnoses, saved-search names, user names) were filtered out. The sidebar was checked in UIR-NAV-010.
Observed EN: German leftovers only '@title: Funktion noch nicht verfügbar' (Export button, Startseite) and the German terms deliberately given in parentheses in the doc-quality tooltips ('Completeness (Vollzähligkeit): …'); saved-search name 'AMD Test:Weiblich' (user data). Doc-quality card titles 'Completeness', 'Data Completeness', 'Plausibility', 'Overall Score'. Observed DE: no English label (only 'Export', which is also the German label); cards 'Vollzähligkeit', 'Vollständigkeit', 'Plausibilität', 'Gesamtbewertung'. Screenshot: Konto in DE after switching back.
For the tester: the word-list check is a heuristic, not a visual proof; the untranslated Export tooltip is a candidate observation ('heading, button, nav label, chart title' do not explicitly include tooltips).

### UIR-THEME-011

**Result: review**

Short: URL stays /doc-quality; 'Letztes Jahr' ↔ 'Last Year' stays active, centre UKC stays selected and detail open ('Zentrumsdetails — UKC' ↔ 'Center Details — UKC'); bar label 'Zeitraum:' ↔ 'Time Range:'. The centre select has no visible label in either language (no 'Center' label to check)

Steps (Chrome, admin): Dokumentationsqualität → "Zeitraum" → "Letztes Jahr"; header select → UKC; sidebar "English"; read URL, bar and select; "Deutsch"; read again.
Observed: DE before — URL '/doc-quality', active preset 'Letztes Jahr', select 'UKC', 'Zentrumsdetails — UKC', bar label 'Zeitraum:'. EN — URL '/doc-quality', active 'Last Year', select 'UKC' (first option 'All Centers'), 'Center Details — UKC', bar label 'Time Range:', header button 'Time Range', subtitle badge 'Last Year' (screenshot). DE after — identical to before.
For the tester: the expected label 'Center' for the centre select does not exist — the select has no visible label or aria-label in either language (its first option reads 'Alle Zentren' / 'All Centers'); everything else as expected.

### UIR-THEME-013

**Result: pass**

Short: body font-family 'Inter Variable', …; KPI .font-data '6' → 'JetBrains Mono Variable', …; countdown (.font-mono, 'Automatische Abmeldung in 00:27') → 'JetBrains Mono Variable'; both faces loaded (document.fonts)

Steps (Chrome, admin): Startseite; computed font-family of body and of the first .font-data KPI; document.fonts (loaded faces, check()); then left the tab idle ~7 min until the inactivity warning appeared and read the .font-mono countdown; moved the mouse to dismiss it. DevTools 'Rendered Fonts' is not available in the extension — document.fonts.status / check() used instead.
Observed: body '"Inter Variable", ui-sans-serif, system-ui, -apple-system, sans-serif'; KPI '6' '"JetBrains Mono Variable", ui-monospace, "SF Mono", Menlo, monospace'; loaded faces 'Inter Variable 100 900' (×2) and 'JetBrains Mono Variable 100 800'; check('16px "Inter Variable"') and check('16px "JetBrains Mono Variable"') true. Warning banner 'Sie werden in Kürze wegen Inaktivität abgemeldet. Bewegen Sie die Maus, um angemeldet zu bleiben. Automatische Abmeldung in 00:27' — the .font-mono element resolves to JetBrains Mono Variable (screenshot).
Side observations: (1) the 'Weitermachen' tile in DE lists an entry 'Outcomes / Outcomes' (English label, recorded during the EN sweep of UIR-THEME-010) next to 'Analyse / Analyse'. (2) This explains the recurring Chrome logouts of this run: page interactions driven by scripts do not count as user activity, so the 10-min inactivity logout fired (cf. UIR-ADMIN-026 note).

### UIR-TRAJ-001

**Result: pass**

Short: Tabs Visus (active), CRT, Behandlungsintervall, Responder; 'CRT' → metric=crt, OD y-title 'CRT-Veränderung zum Ausgangswert (µm)'; ArrowRight → Behandlungsintervall active/focused (metric=interval, tabIndex 0); ArrowLeft → CRT active/focused (metric=crt, tabIndex 0)

Steps (Chrome, admin, Dunkel): Analyse → "Verläufe" (/analysis?tab=trajectories); read the tab strip; clicked "CRT" (mouse, focuses it); ArrowRight; ArrowLeft (real key presses; repeated once with synthetic keydown to read the URL parameter, which the tool's output filter masks).
Observed: initial 'Visus' aria-selected, tabIndex 0, others −1; OD y-title 'Visus-Veränderung zum Ausgangswert (logMAR)'. After "CRT": metric 'crt', CRT selected (tabIndex 0, document.activeElement), OD y-title 'CRT-Veränderung zum Ausgangswert (µm)' (screenshot). ArrowRight: 'Behandlungsintervall' selected, activeElement with tabIndex 0, metric 'interval'. ArrowLeft: 'CRT' selected, activeElement, tabIndex 0, metric 'crt'.

### UIR-TRAJ-002

**Result: pass**

Short: 'Diagramm-Anzeige' title 'Anzeigeebenen & Achsen einstellen (Median, Einzelverläufe, Streupunkte, IQR-Band, Zeitachse)'; click → right drawer 'Einstellungen', aria-expanded true, aria-controls outcomes-settings-drawer; 'Kohorten vergleichen' → drawer 'Kohorten vergleichen'

Steps (Chrome, admin): Verläufe (Visus); hovered "Diagramm-Anzeige" 1 s (native tooltip = title attribute, not drawn in screenshots); clicked it; Escape; clicked "Kohorten vergleichen"; Escape.
Observed: title 'Anzeigeebenen & Achsen einstellen (Median, Einzelverläufe, Streupunkte, IQR-Band, Zeitachse)'; after the click aria-expanded 'true', aria-controls 'outcomes-settings-drawer', drawer heading 'Einstellungen' at the right edge (screenshot). "Kohorten vergleichen" → element #outcomes-compare-drawer with heading 'Kohorten vergleichen'.
Side observation: opening the compare drawer added '&cohorts=__all_patients__' to the URL.

### UIR-TRAJ-003

**Result: pass**

Short: 4 cards Patient:innen 245, Messungen gesamt 3.565, Messungen OD 1.836 ('86 ausgeschlossen'), Messungen OS 1.729 ('92 ausgeschlossen'); panels 'Rechtes Auge (OD)' '159 · 1836', 'Linkes Auge (OS)' '153 · 1729', 'OD + OS kombiniert' '245 · 3565' (grey)

Steps (Chrome, admin): Verläufe, Visus tab active, computing status gone; read the card row and the three panel headers.
Observed: cards 'Patient:innen 245', 'Messungen gesamt 3.565', 'Messungen OD 1.836 · 86 ausgeschlossen', 'Messungen OS 1.729 · 92 ausgeschlossen'; panels 'Rechtes Auge (OD)' subtitle '159 · 1836', 'Linkes Auge (OS)' '153 · 1729', 'OD + OS kombiniert' '245 · 3565', subtitle colour oklch(0.707 0.022 261) (grey). Screenshot from UIR-TRAJ-002 shows the same view.

### UIR-TRAJ-004

**Result: pass**

Short: 'Verläufe werden berechnet…' (role=status, italic) at 78 ms, panels from 262 ms, status gone at 537 ms; drawer opened during computation (182 ms) and 'Streuband (IQR)' unticked at once (click handler 80 ms)

Steps (Chrome, admin, all 245 cases, no ?cohort=): from tab Aggregiert a MutationObserver logged main's role=status elements and the presence of the OD panel; clicked "Verläufe"; 50 ms later clicked "Diagramm-Anzeige" and unticked "Streuband (IQR)" (DOM clicks, timed); afterwards re-ticked IQR.
Observed: t=78 ms status 'Verläufe werden berechnet…' (font-style italic), no panel; t=262 ms panels present; t=537 ms status removed. Opening the drawer took 182 ms, the checkbox click returned after 80 ms with checked false (screenshot: IQR unticked while charts render). No white card (dark theme; no light-background element).

### UIR-TRAJ-006

**Result: pass**

Short: After deleting emd.outcomesView.v1.* and reload: OD y-title 'Visus-Veränderung zum Ausgangswert (logMAR)'; drawer 'Tage seit Baseline' and 'Δ (Differenz zur Baseline)' selected, '120 Stützstellen'

Steps (Chrome, admin): removed session-storage key 'emd.outcomesView.v1.session' (the only key with that prefix) and reloaded /analysis?tab=trajectories (Visus); read the OD y-axis title; clicked "Diagramm-Anzeige".
Observed: OD y-axis text (SVG and data-ylabel) 'Visus-Veränderung zum Ausgangswert (logMAR)'; radios 'Tage seit Baseline' checked, 'Anzahl Behandlungen' not; 'Absolut (logMAR)' not, 'Δ (Differenz zur Baseline)' checked, 'Δ % (prozentuale Änderung)' not; slider caption '120 Stützstellen' (screenshot).

### UIR-TRAJ-007

**Result: pass**

Short: Δ % → all 3 y 'Visus-Veränderung zum Ausgangswert (%)'; + Anzahl Behandlungen → x 'Behandlung #'; CRT keeps settings ('CRT-Veränderung zum Ausgangswert (%)' / 'Behandlung #'); Absolut (µm) + Tage → 'Netzhautdicke (µm)' / 'Tag'; data-ylabel = visible title; info text on Ausgangswert/Δ/Δ %

Steps (Chrome, admin): Verläufe (Visus) → "Diagramm-Anzeige" → "Δ % (prozentuale Änderung)", then "Anzahl Behandlungen"; read the SVG axis titles of the three panels and [data-testid=outcomes-panel-*-ylabel]; read the info icon text above the y-axis (aria-describedby/title); metric tab "CRT"; drawer → "Absolut (µm)" and "Tage seit Baseline". Radios were clicked via DOM.
Observed: Δ % — OD/OS/combined y 'Visus-Veränderung zum Ausgangswert (%)', x 'Tag'; + Anzahl Behandlungen — x 'Behandlung #'. Info text 'Ausgangswert = erste Messung der jeweiligen Kennzahl je Auge. Δ zeigt die Differenz, Δ % die prozentuale Änderung zum Ausgangswert.' CRT — y 'CRT-Veränderung zum Ausgangswert (%)', x 'Behandlung #' (settings kept); CRT radios 'Absolut (µm)', 'Δ (µm zur Baseline)', 'Δ % (prozentuale Änderung)'. Absolut + Tage — y 'Netzhautdicke (µm)', x 'Tag' on all three panels (screenshot). data-ylabel equals the visible y title in every state.
State: outcomes view now CRT / Absolut / Tage (reset in UIR-TRAJ-014).

### UIR-TRAJ-009

**Result: pass**

Short: Single cohort: OD panel role=img, aria-label 'Rechtes Auge (OD) — 159 Patient:innen — Datenpunkt anklicken, um den Fall zu öffnen' (subtitle '159 · 1836'); compare with 'DR': 'Rechtes Auge (OD) — 159 Patient:innen' without hint

Steps (Chrome, admin): Verläufe (Visus, all patients); read [data-testid=outcomes-panel-od]; "Kohorten vergleichen" → ticked 'DR (N=19 Patient:innen)'; waited 4 s; read again.
Observed: step 1 role 'img', aria-label 'Rechtes Auge (OD) — 159 Patient:innen — Datenpunkt anklicken, um den Fall zu öffnen', subtitle '159 · 1836' (159 = 159). Step 2 (compare 'Alle Patienten' + 'DR', URL cohorts=__all_patients__,578c2cb4-…): aria-label 'Rechtes Auge (OD) — 159 Patient:innen' — hint absent (screenshot: two coloured medians, 'Einzelfallansicht nur ohne Kohortenvergleich').

### UIR-TRAJ-010

**Result: pass**

Short: Drawer sections X-Achse (2 radios), Y-Metrik (3), Anzeigeebenen (Median, Individuelle Kurven, Streupunkte, Streuband (IQR) + 'Fälle mit kritischen Werten hervorheben'), Interpolationsraster slider 20–300; Δ % → y '(%)'; drag left '20 Stützstellen', right '300 Stützstellen'

Steps (Chrome, admin): Verläufe (Visus, single cohort again via "Einzelne Kohorte anzeigen"); "Diagramm-Anzeige"; read the drawer; "Δ % (prozentuale Änderung)"; mouse-dragged the slider thumb fully left, then fully right.
Observed: section headings 'X-Achse', 'Y-Metrik', 'Anzeigeebenen', 'Interpolationsraster' (the last one read from the screenshot; the tool masked the text). Radios 'Tage seit Baseline', 'Anzahl Behandlungen' | 'Absolut (logMAR)', 'Δ (Differenz zur Baseline)', 'Δ % (prozentuale Änderung)'. Checkboxes 'Median', 'Individuelle Kurven', 'Streupunkte', 'Streuband (IQR)' and a fifth 'Fälle mit kritischen Werten hervorheben' (not listed in the item). Range input min 20, max 300, value 120. After Δ %: OD y-title 'Visus-Veränderung zum Ausgangswert (%)'. Drag left → '20 Stützstellen'; drag right → '300 Stützstellen' (screenshot).
Side observation: the amber 'Problem melden' tab at the right viewport edge overlaps the right end of the drawer's slider (the drag had to end under the tab).
State: outcomes view Visus / Δ % / 300 points (reset in UIR-TRAJ-014).

### UIR-TRAJ-011

**Result: pass**

Short: On open the 'Tage seit Baseline' radio is document.activeElement (ring visible); Space keeps it selected; Escape slides the drawer out (x = viewport width) and the button shows aria-expanded false

Steps (Chrome, admin): Verläufe (Visus); mouse click on "Diagramm-Anzeige"; no further click; Space; Escape.
Observed: activeElement INPUT type radio, label 'Tage seit Baseline', checked; focus ring visible in the zoom (the :focus-visible flag was false because the drawer was opened with the mouse). After Space still 'Tage seit Baseline' checked and focused. After Escape: drawer left edge at x 1854 (= viewport width, off-screen), button aria-expanded 'false'.

### UIR-TRAJ-012

**Result: pass**

Short: metric=interval → drawer body only italic 'Keine Einstellungen für dieses Intervall-Diagramm.' (0 inputs); footer link 'Auf Standard zurücksetzen' present

Steps (Chrome, admin): Verläufe → tab "Behandlungsintervall" (URL metric=interval; reached via the tab instead of typing the URL); "Diagramm-Anzeige".
Observed: drawer 'Einstellungen' contains 'Keine Einstellungen für dieses Intervall-Diagramm.' (font-style italic), no input element (no radio, checkbox or slider), footer 'Auf Standard zurücksetzen' (screenshot).

### UIR-TRAJ-013

**Result: pass**

Short: Drawer: 'Responder-Schwelle: Δvisus ≥ 5 Buchstaben @ 12 Monate' + number input (min 0); 15 → label '≥ 15'; OD + OS tooltip Non-Responder 11 / Partial 118 / Responder 73 → 1 / 189 / 12

Steps (Chrome, admin): Verläufe → tab "Responder" (metric=responder); hovered the 'OD + OS' bar group of 'Responder-Klassifikation'; "Diagramm-Anzeige" → number input 5 → 15 (keyboard); Escape; hovered the same group again.
Observed: before — tooltip 'OD + OS · Non-Responder: 11 · Partial: 118 · Responder: 73'. Drawer 'RESPONDER-SCHWELLE', 'Responder-Schwelle: Δvisus ≥ 5 Buchstaben @ 12 Monate', input type number value 5 min 0, hint 'Nur für aktive Kohorte, setzt sich bei Reload zurück.'; after typing 15 the label reads '… ≥ 15 Buchstaben @ 12 Monate' (zoom blob 1797003995960-zfiqcw). After — 'Non-Responder: 1 · Partial: 189 · Responder: 12'; bar heights changed accordingly (screenshot). Fewer Responder, more Partial; Non-Responder fell from 11 to 1 (Partial + Non-Responder together 129 → 190).
Side observation: in dark mode the hover cursor band behind the hovered bar group is light grey (screenshot), unlike the dark tooltip.

### UIR-TRAJ-014

**Result: review**

Short: Reset → 'Tage seit Baseline' + 'Absolut (logMAR)', '120 Stützstellen', Streupunkte unticked, y 'Visus (logMAR)'; stored JSON has layers {}, axisMode days, yMetric absolute, gridPoints 120 — but under key 'emd.outcomesView.v1.session', not 'emd.outcomesView.v1.__adhoc__' (absent)

Steps (Chrome, admin, all 245 cases): Verläufe (Visus) → "Diagramm-Anzeige" → 'Δ % (prozentuale Änderung)', 'Anzahl Behandlungen', ticked 'Streupunkte', slider set to 200 (value setter + events; with 'Anzahl Behandlungen' the drawer shows 'Bei „Anzahl Behandlungen“ ist das Raster auf ganze Behandlungszahlen festgelegt.'); "Auf Standard zurücksetzen"; read drawer and session storage.
Observed: before reset radios 'Anzahl Behandlungen', 'Δ % (prozentuale Änderung)', Streupunkte checked, slider value 200. After reset: 'Tage seit Baseline', 'Absolut (logMAR)' checked; '120 Stützstellen'; Median ✓, Individuelle Kurven ✗, Streupunkte ✗, Streuband (IQR) ✓; OD y-title 'Visus (logMAR)' (screenshot). Session storage: only key 'emd.outcomesView.v1.session' = {'yMetric':'absolute','layers':{},'axisMode':'days','metric':'visus','gridPoints':120,'highlightCritical':false}; 'emd.outcomesView.v1.__adhoc__' does not exist.
For the tester: the stored values match; the key name differs from the item text.

### UIR-TRAJ-015

**Result: pass**

Short: Saved search 'DR' (19) via violet 'Outcomes anzeigen' → Verläufe with all four layers ticked; each untick removes exactly its element on all 3 panels (median line / IQR area / individual curves / dots), re-tick restores it; panels never missing

Steps (Chrome, admin): instead of creating a new ≤30-case search, the existing saved search 'DR' (19 cases, from earlier items) was used — Kohortenbildung → "Gespeicherte Suchen" → violet icon 'Outcomes anzeigen' (text-violet-600) of 'DR' → /analysis?tab=trajectories&cohort=578c2cb4-…; "Diagramm-Anzeige"; Median off/on; IQR off, Streupunkte off, Individuelle Kurven off; IQR on, Streupunkte on, Individuelle Kurven on (DOM clicks). Counted per panel (OD, OS, combined): median line-curves, IQR areas, unclassed curve paths, scatter circles.
Observed: on arrival Median, Individuelle Kurven, Streupunkte, Streuband (IQR) all ticked; counts [median, iqr, curves, dots] OD [1,1,10,141], OS [1,1,13,166], combined [1,1,21,306]. Median off → median 0 on all panels, rest unchanged; on → 1. IQR off → iqr 0 only. Streupunkte off → dots 141/166/306 → 1 (one remaining circle), rest unchanged. Kurven off → curve paths 10/13/21 → 2. Re-ticking restored each count exactly; no panel disappeared in any state (screenshot: all layers on).

### UIR-TRAJ-017

**Result: not testable (data)**

Short: Steps 1–2 hold: cohort=does-not-exist → card 'Keine Patient:innen in dieser Kohorte' with link 'Zur Kohortenbildung' → /cohort. Step 3 not executable: every one of the 245 seeded patients has CRT (and Visus) observations, so no cohort without CRT can be saved

Steps (Chrome, admin): /analysis?tab=trajectories&cohort=does-not-exist (SPA navigation); read the card; clicked the link. Step 3: counted CRT (LP267955-5) and Visus (79880-1) observations per patient in the image's bundles (docker exec node).
Observed: card 'Keine Patient:innen in dieser Kohorte', text 'Passen Sie den Filter in der Kohortenbildung an oder wählen Sie eine andere gespeicherte Suche', link 'Zur Kohortenbildung' (screenshot) → pathname '/cohort'. Bundles: all six sites have 0 patients without CRT and 0 without Visus — the 'Keine CRT-Messungen in dieser Kohorte' / 'Keine Visus-Messungen …' cards cannot be produced with this data set.
Side observation: with the unknown cohort the Verläufe header reads 'Alle Patienten' / '0 Patient:innen · 0 Fälle' while the page header still says 'Aktive Kohorte: Alle Patienten', '245 Fälle in der aktuellen Kohorte'.

### UIR-TRAJ-018

**Result: pass**

Short: 245 cases, cleared session storage: 'Individuelle Kurven' and 'Streupunkte' unticked with notes 'Einzelverläufe bei großen Kohorten standardmäßig ausgeblendet' and 'Streupunkte bei Kohorten > 30 Patient:innen standardmäßig aus (Performance)'; ticking both draws curves and dots on all panels, the Einzelverläufe note disappears, the scatter advisory stays

Steps (Chrome, admin): removed 'emd.outcomesView.v1.*' from session storage; Verläufe without ?cohort= (245 cases); "Diagramm-Anzeige"; ticked "Individuelle Kurven" and "Streupunkte" (DOM clicks).
Observed: before — Median ✓, Individuelle Kurven ✗, Streupunkte ✗, Streuband (IQR) ✓; both notes shown under the checkboxes. After ticking — both checked; per panel OD/OS/combined 161/155/247 curve paths and 1837/1730/3566 dots drawn (screenshot); remaining note only 'Streupunkte bei Kohorten > 30 Patient:innen standardmäßig aus (Performance)'.
State: Streupunkte and Individuelle Kurven ticked (session).

### UIR-TRAJ-019

**Result: pass**

Short: Streupunkte ticked: dots stay through CRT → Visus (OD 1837 → 1029 on CRT → 1837); compare (Alle Patienten + DR + AMD-Test:Greifswald) draws dots per cohort colour (1836 / 140 / 185); back to single cohort dots still drawn (1837), checkbox still ticked

Steps (Chrome, admin, 245 cases, Streupunkte ticked from UIR-TRAJ-018; Individuelle Kurven unticked again): metric tab "CRT", then "Visus"; "Kohorten vergleichen" → ticked 'DR' and 'AMD-Test:Universitätsklinikum Greifswald'; "Einzelne Kohorte anzeigen"; reopened "Diagramm-Anzeige". Counted OD scatter circles.
Observed: OD dots 1837 (Visus) → 1029 (CRT) → 1837 (Visus). Compare mode OD dot fills: rgba(110,231,183,0.7) ×1836 (Alle Patienten, emerald), rgba(252,211,77,0.7) ×140 (DR, amber), rgba(103,232,249,0.7) ×185 (Greifswald, cyan). Single cohort again: 1837 dots; 'Streupunkte' checkbox checked (screenshot).

### UIR-TRAJ-023

**Result: pass**

Short: Stacked dots: 'Tage seit Baseline: 30 · Patient: EM-UKC-0015 · … -0,08 · Klicken öffnet die Einzelfallansicht', next dot 'Patient: EM-UKC-0026'; pointer cursor; tooltip gone off the plot; compare mode: closing line 'Einzelfallansicht nur ohne Kohortenvergleich'

Steps (Chrome, admin, Visus, 245 cases, Streupunkte ticked): located two OD dots at the same x 13 px apart (DOM positions) and hovered them one after the other (mouse); moved the mouse off the plot. Compare mode (Alle Patienten + DR) checked during UIR-TRAJ-024.
Observed: dot 1 tooltip 'Tage seit Baseline: 30 | Patient: EM-UKC-0015 | Visus-Veränderung zum Ausgangswert (logMAR): -0,08 | Klicken öffnet die Einzelfallansicht' (zoom), cursor 'pointer'; dot 2 'Tage seit Baseline: 31 | Patient: EM-UKC-0026 | … -0,2 | Klicken öffnet …' — pseudonym changes. Off the plot: no tooltip visible (only the hidden info-icon tooltips remain in the DOM). Compare mode: dot tooltip 'Tage seit Baseline: 170 · Patient: EM-UKM-0044 · Visus-Veränderung zum Ausgangswert (logMAR): -0,09 · Einzelfallansicht nur ohne Kohortenvergleich' (zoom blob 1797004305363-7djfbi, stored with UIR-TRAJ-024).

### UIR-TRAJ-024

**Result: review**

Short: One tooltip at a time; heading 'Tage seit Baseline: <n>'; hovered median point enlarged (r 4, white stroke 2); compare-mode median rows show only the hovered cohort ('DR · Median: -0,09 logMAR' or 'Alle Patienten · Median: -0,11 logMAR'), not one row per cohort

Steps (Chrome, admin, Visus, comparison Alle Patienten + DR active, Streupunkte + Individuelle Kurven ticked): hovered the OD panel at five places with the mouse (on the medians, between dots, empty area) and read all visible tooltip boxes and the active-dot attributes after each move. The single-cohort median row was read in UIR-THEME-007 ('Kohorten-Median Visus: -0,06'); the 'Anzahl Behandlungen' heading variant was not checked.
Observed: never more than one tooltip box. Dot near (x≈170 d): 'Tage seit Baseline: 170 · Patient: EM-UKM-0044 · … · Einzelfallansicht nur ohne Kohortenvergleich' (screenshot), active dot r 4, stroke '#fff', stroke-width 2. On the medians: 'Tage seit Baseline: 585 | DR · Median: -0,09 logMAR' and 'Tage seit Baseline: 478 | Alle Patienten · Median: -0,11 logMAR' — one row, for the cohort whose line is hovered. Empty area: no tooltip. The x-axis carries only the title 'Tag' and its tick labels.
For the tester: the item expects 'with a comparison active one row per cohort'; observed one row for the hovered cohort only.

### UIR-TRAJ-028

**Result: pass**

Short: Hovered dot tooltip 'Patient: EM-UKT-0024'; single click → /case/pat-ukt-024, header 'Pseudonym EM-UKT-0024'

Steps (Chrome, admin, Visus, single cohort 'Alle Patienten', Streupunkte ticked): hovered an OD dot (ring highlight) — tooltip 'Tage seit Baseline: 334 · Patient: EM-UKT-0024 · Visus-Veränderung zum Ausgangswert (logMAR): 0,15 · Klicken öffnet die Einzelfallansicht' (zoom); single mouse click on it.
Observed: URL '/case/pat-ukt-024', header 'Zurück | Pseudonym | EM-UKT-0024 | Alter: 67 Jahre | Weiblich | Universitätsklinikum Tübingen' — same pseudonym. The centre-restricted clause was not re-run here (forscher1 sees only UKA cases in Verläufe/Analyse, cf. UIR-LAND-012: 35 cases).
Side observation: the case view opened scrolled down (the page kept the previous scroll position; screenshot blob 1797004348681).

### UIR-TRAJ-031

**Result: pass**

Short: ?cohort=AMD-Test: first row 'Alle Patienten (N=245 Patient:innen)' ticked; 'AMD-Test (N=149 Patient:innen) · Basis-Kohorte (fest)' ticked+disabled; after DR + Checks Test (4 total) all unticked rows disabled; chevron hides the 6 sub-cohort rows; 'Einzelne Kohorte anzeigen' closes the drawer, cohorts= removed

Steps (Chrome, admin; saved searches: AMD-Test with six 'AMD-Test:<site>' sub-cohorts, AMD Test:Jung/Weiblich, Checks Test, DR): /analysis?tab=trajectories&cohort=<AMD-Test id>; "Kohorten vergleichen"; ticked 'DR' and 'Checks Test'; clicked the chevron left of 'AMD-Test' (mouse); "Einzelne Kohorte anzeigen".
Observed: rows '<Name> (N=<n> Patient:innen)'; 'Alle Patienten (N=245 Patient:innen)' ticked on opening (URL gained cohorts=<AMD-Test>,__all_patients__); 'AMD-Test (N=149 Patient:innen)· Basis-Kohorte (fest)' ticked and disabled. After the two ticks (4 selected: Alle Patienten, AMD-Test, Checks Test, DR) every unticked checkbox disabled (screenshot). Chevron (aria-label 'Untergruppe ausblenden', aria-expanded true → 'Untergruppe einblenden', false): visible rows only Alle Patienten, AMD Test:Jung, AMD Test:Weiblich, AMD-Test, Checks Test, DR. After "Einzelne Kohorte anzeigen": drawer at x = viewport width (closed), URL without cohorts=, cohort= kept.
Side observation: 'AMD Test:Jung' and 'AMD Test:Weiblich' are listed as top-level rows — their parent 'AMD Test' was deleted earlier in this run (UIR-COH block).

### UIR-TRAJ-032

**Result: pass**

Short: cohorts=DR,Checks Test: untick Checks Test → no checkbox disabled, URL cohorts=<DR> only, single-cohort layout (1 median); re-tick → 2 medians; + AMD-Test → 3 medians, drawer still usable

Steps (Chrome, admin): /analysis?tab=trajectories&cohorts=<DR id>,<Checks Test id> (no ?cohort=, SPA navigation); "Kohorten vergleichen"; unticked 'Checks Test'; read URL and view; ticked it again; ticked 'AMD-Test'. Counted OD median curves.
Observed: start 2 medians, ticked rows 'Checks Test', 'DR'. After untick: 0 disabled checkboxes, cohorts parameter only '578c2cb4…' (DR), OD panel 1 median, no 'N Kohorten verglichen' subtitle (single-cohort layout). Re-tick: 2 medians. + AMD-Test: 3 medians, subtitle '3 Kohorten verglichen · DR, Checks Test, AMD-Test', enabled checkboxes remain (screenshot).
Side observation: the Verläufe heading still reads 'Alle Patienten' while the compared cohorts are DR, Checks Test, AMD-Test (page header 'Aktive Kohorte: Alle Patienten').

### UIR-TRAJ-033

**Result: fail**

Short: Opening 'Kohorten vergleichen' from ?cohort=<AMD Test:Weiblich> auto-ticks 'Alle Patienten'; after ticking 'AMD Test:Jung' URL cohorts=<id1>,__all_patients__,<id2>, subtitle '3 Kohorten verglichen · AMD Test:Weiblich, Alle Patienten, AMD Test:Jung', 3 medians/legend rows (expected 2)

Steps (Chrome, admin): existing saved searches 'AMD Test:Weiblich' (id1) and 'AMD Test:Jung' (id2) used instead of saving new ones; /analysis?tab=trajectories&cohort=<id1> (as the violet 'Outcomes anzeigen' icon produces, cf. UIR-TRAJ-015); "Kohorten vergleichen"; ticked 'AMD Test:Jung'; Escape; read URL, subtitle, OD medians and legend.
Observed: URL cohorts='bee0a1ea…,__all_patients__,bf527043…'; subtitle '3 Kohorten verglichen · AMD Test:Weiblich, Alle Patienten, AMD Test:Jung'; OD median strokes '#6ee7b7' (emerald), '#fcd34d' (amber), '#67e8f9' (cyan); legend 'AMD Test:Weiblich (N=73 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)', 'AMD Test:Jung (N=73 Patient:innen)' (screenshot, dark theme).
Expected vs observed: expected URL cohorts=<id1>,<id2>, subtitle '2 Kohorten verglichen · <name1>, <name2>', two medians and two legend entries; observed a third cohort 'Alle Patienten' that the compare drawer ticks by itself when opened (same in UIR-TRAJ-002/-031).

### UIR-TRAJ-034

**Result: pass**

Short: Compare mode drawer note 'Streupunkte und Einzelkurven werden im Vergleichsmodus je Kohorte in ihrer Farbe angezeigt.'; Streupunkte → dots in cohort colours (emerald/amber/cyan), Individuelle Kurven → curves in the same colours (not grey); unticking removes both

Steps (Chrome, admin, comparison from UIR-TRAJ-033: AMD Test:Weiblich + Alle Patienten + AMD Test:Jung): "Diagramm-Anzeige"; ticked "Streupunkte", then "Individuelle Kurven", then unticked both (DOM clicks). Counted OD dots by fill and curve paths by stroke.
Observed: note text as quoted. Streupunkte on: dots rgba(110,231,183,0.7) ×650, rgba(252,211,77,0.7) ×1836, rgba(103,232,249,0.7) ×650 — same hues as the medians #6ee7b7 / #fcd34d / #67e8f9; no curves. + Individuelle Kurven: curve paths stroke #6ee7b7 ×46, #fcd34d ×159, #67e8f9 ×46. Both off: no dots, no curves (only the axis-related unclassed paths remain). Screenshot: compare view with dots (UIR-TRAJ-033).
Side observation: 'AMD Test:Weiblich' and 'AMD Test:Jung' give identical counts (73 patients, 650 OD dots, 46 curves each) — the two sub-cohorts seem to contain the same cases.

### UIR-TRAJ-035

**Result: pass**

Short: Direct load /analysis?tab=trajectories&compare=open: drawer 'Kohorten vergleichen' already open (x 1470–1854 of 1854) with hint 'Bis zu 4 Kohorten auswählen', no click

Steps (Chrome, admin): address-bar load of /analysis?tab=trajectories&compare=open; waited 3 s; no click.
Observed: #outcomes-compare-drawer at x 1470, width 384 (right edge = viewport 1854), heading 'Kohorten vergleichen', hint 'Bis zu 4 Kohorten auswählen' (screenshot). In this entry path 'Alle Patienten' is not pre-ticked (contrast with UIR-TRAJ-033, where opening the drawer via the button ticked it).

### UIR-TRAJ-036

**Result: review**

Short: Group aria-label 'Auge' (OD, OS, OD + OS); clicked button violet (oklch 0.491 0.27 292.6) with aria-pressed true, others false; bar heights change slightly (OD+OS 18/272/7, OD 20/276/7, OS 16/268/8 px) but 'Median 43d' stays the same for all three

Steps (Chrome, admin, 245 cases): Verläufe → tab "Behandlungsintervall" (metric=interval); read the 'Median <n>d' line and bar heights; clicked "OD", then "OS" in the group right of 'Behandlungsintervalle (Injektionsgaps)'.
Observed: role=group aria-label 'Auge'; initially 'OD + OS' aria-pressed true (violet), OD/OS false (oklch 0.373, grey). After OD: OD true/violet, others false; after OS: OS true/violet. Bar heights (first bins) 18,272,7 → 20,276,7 → 16,268,8 px. The text 'Median 43d' is identical for OD + OS, OD and OS (screenshot: OS).
For the tester: expected 'the bars and the Median <n>d text change with each click'; the median value did not change (possibly identical medians in this data set — cannot be decided from the UI).

### UIR-TRAJ-037

**Result: pass**

Short: metric=interval with cohorts DR + Checks Test: lines 'DR · Median 42 Tage', 'Checks Test · Median 44 Tage' with swatches (rgb(4,120,87) / rgb(180,83,9)); side-by-side bars per bin in the two colours; legend below lists 'Checks Test', 'DR'

Steps (Chrome, admin): /analysis?tab=trajectories&metric=interval&cohorts=<DR>,<Checks Test> (SPA navigation); scrolled to 'Behandlungsintervalle (Injektionsgaps)'; read the lines above the chart, swatches, legend; screenshot after 2.5 s (bar paths are not all readable in the DOM, the bars were checked in the screenshot).
Observed: above the chart 'DR · Median 42 Tage' and 'Checks Test · Median 44 Tage', each with a colour swatch (green rgb(4,120,87), amber rgb(180,83,9)); bins show paired green/amber bars; Recharts legend below 'Checks Test', 'DR' (screenshot). Header '2 Kohorten verglichen · DR, Checks Test'. Note: the eye toggle was still on 'OS' from UIR-TRAJ-036.

### UIR-TRAJ-038

**Result: pass**

Short: Single: grouped bars x OD / OS / OD + OS, legend Non-Responder #dc2626 / Partial #ca8a04 / Responder #16a34a, then 'Medianverlauf nach Bucket' with 3 lines (green/yellow/red); cohorts DR + Checks Test: one bordered small multiple each, header swatch + name in cohort colour + '(N=19)' / '(N=73)' (grey)

Steps (Chrome, admin): /analysis?tab=trajectories&metric=responder; read the card 'Responder-Klassifikation'; then …&metric=responder&cohorts=<DR>,<Checks Test> (SPA navigation).
Observed (single): first chart x labels 'OD', 'OS', 'OD + OS', axis 'Auge'; legend 'Non-Responder' #dc2626 (red), 'Partial' #ca8a04 (yellow), 'Responder' #16a34a (green); below it the sub-heading 'Medianverlauf nach Bucket' with three line curves stroked #16a34a, #ca8a04, #dc2626 (separation visible in the UIR-TRAJ-013 screenshot). With two cohorts: two bordered panels 'DR (N=19)' and 'Checks Test (N=73)', each with its own grouped bar chart and legend (screenshot); the header shows a coloured swatch and the name in the cohort colour (zoom: 'DR' green), '(N=…)' in grey oklch(0.551 0.027 264).
For the tester: '(N=<n>) in the cohort colour' — only the swatch and the name are coloured, the N is grey.

### UIR-TRAJ-039

**Result: pass**

Short: ℹ in the 'Responder' tab label and next to 'Responder-Klassifikation' both carry the native title 'Responder: Visus-Verbesserung ≥ 5 Buchstaben ETDRS oder CRT-Reduktion ≥ 10 % gegenüber Baseline'

Steps (Chrome, admin): /analysis?tab=trajectories&metric=responder; read the title attributes of the ℹ glyphs (tab label 'Responderℹ' and heading 'Responder-Klassifikationℹ'). Native tooltips are not drawn in extension screenshots, so the attribute was read instead of the rendered tooltip.
Observed: exactly two elements with a 'Responder:' title, both 'Responder: Visus-Verbesserung ≥ 5 Buchstaben ETDRS oder CRT-Reduktion ≥ 10 % gegenüber Baseline'.

### UIR-TRAJ-040

**Result: pass**

Short: CRT: columns Pseudonym/Auge/Datum/'CRT (µm)'/'Δ CRT (µm)', '1977 Messzeilen · identisch zum CSV-Export', outcomes-crt-2026-12-11.csv same header, 1977 rows; intervals/responder/cohort files with the listed headers and matching row counts; CSV without links; pseudonym → /case/pat-uka-001 'EM-UKA-0001', 'Zurück' → Verläufe (metric=crt)

Steps (Chrome, admin): for metric=crt, interval, responder and visus: Verläufe → "Rohdaten anzeigen" → read header/caption → "CSV exportieren (…)" (download intercepted, blob parsed); on metric=crt clicked the first pseudonym link (mouse), then "Zurück".
Observed:
- crt: th 'Pseudonym, Auge, Datum, CRT (µm), Δ CRT (µm)' (rendered uppercase: 'CRT (ΜM)', cf. UIR-COH-024); caption '1977 Messzeilen · identisch zum CSV-Export'; button 'CSV exportieren (CRT)'; file 'outcomes-crt-2026-12-11.csv', header "Pseudonym","Auge","Datum","CRT (µm)","Δ CRT (µm)", 1977 data rows.
- interval: 'outcomes-intervals-2026-12-11.csv', header Pseudonym, Auge, Lücken-Index, Tage (Lücke), Behandlungsdatum; 2993 rows = caption.
- responder: 'outcomes-responder-2026-12-11.csv', header Pseudonym, Auge, Responder-Bucket, Δ Visus (Buchstaben), Messdatum; 312 rows = caption.
- visus: 'outcomes-cohort-2026-12-11.csv' (Pseudonym, Auge, Datum, Tage seit Baseline, Behandlungsindex, Visus (logMAR), Snellen Zähler, Snellen Nenner), 3565 rows = caption.
- No CSV contains 'http' or '<a'; the table pseudonyms are links.
- Pseudonym 'EM-UKA-0001' → '/case/pat-uka-001', header 'Pseudonym | EM-UKA-0001' (screenshot; the case view opened scrolled down, cf. UIR-TRAJ-028); "Zurück" → '/analysis?tab=trajectories&metric=crt', tab Verläufe active.

### UIR-TRAJ-042

**Result: pass**

Short: No cohort: 'Alle Patienten' / '245 Patient:innen · 245 Fälle'; ?cohort=<AMD-Test>: 'AMD-Test' / '149 Patient:innen · 149 Fälle' (no 'Outcomes' prefix)

Steps (Chrome, admin): /analysis?tab=trajectories (no cohort) → heading + subtitle; /analysis?tab=trajectories&cohort=<AMD-Test id> (the item allows ?cohort= instead of 'Outcomes anzeigen') → heading + subtitle.
Observed: 'Alle Patienten' / '245 Patient:innen · 245 Fälle'; 'AMD-Test' / '149 Patient:innen · 149 Fälle' (screenshot). Patients and cases are equal because the seed has one case per patient, so p vs c cannot be distinguished with this data.

### UIR-TRAJ-043

**Result: pass**

Short: Hint above the charts: 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.' → with curves 'Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.' → compare 'Einzelfallansicht nur ohne Kohortenvergleich' → EN 'Click a curve or a measurement point to open the case view.'; 8 px above the charts in Visus and CRT

Steps (Chrome, admin): the 'Testkohorte (146 patients)' does not exist in this seed — used saved search 'AMD-Test' (149) via ?cohort=; read the line above the charts; "Diagramm-Anzeige" → ticked 'Individuelle Kurven'; "Kohorten vergleichen" → ticked 'DR'; "Einzelne Kohorte anzeigen"; sidebar "English"; back to "Deutsch"; metric tab "CRT".
Observed: step 1 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.'; step 2 'Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.'; step 3 'Einzelfallansicht nur ohne Kohortenvergleich'; step 4 'Click a curve or a measurement point to open the case view.'. The line ends 8 px above the OD panel in Visus (EN) and CRT (DE, screenshot).

### UIR-TRAJ-044

**Result: pass**

Short: 'Hilfe' → dialog 'Hilfe zu Verläufen' with sections 'Einzelfallansicht öffnen', 'Kohorten vergleichen', 'Diagramm-Anzeige', 'Rohdaten anzeigen' matching the observed behaviour; 6×Tab keeps focus inside (only 'Schließen'); Escape closes, focus back on the help button; EN 'Help on trajectories'

Steps (Chrome, admin, Verläufe): clicked "Hilfe" (aria-label 'Hilfe zu Verläufen', mouse); read the sections; Tab ×6; Escape; sidebar "English" → "Help" → read title and sections; closed; "Deutsch".
Observed: dialog 'Hilfe zu Verläufen' (screenshot). 'Einzelfallansicht öffnen': click on a curve or point opens the case view, requires individual curves or scatter points; alternatively a pseudonym under 'Rohdaten anzeigen'; in a comparison a chart click opens no case and raw data show only the base cohort — consistent with UIR-TRAJ-023/-028/-040/-043. 'Kohorten vergleichen': up to 4 cohorts in own colours, 'Einzelne Kohorte anzeigen' ends it (UIR-TRAJ-031). 'Diagramm-Anzeige': median, curves, points, IQR, time axis, Y metric, kept for the session (UIR-TRAJ-019). 'Rohdaten anzeigen' section present. Focus after 6 Tabs: BUTTON 'Schließen' inside the dialog (only focusable). Escape: dialog closed, activeElement 'Hilfe zu Verläufen'. EN: 'Help on trajectories' — 'Open the case view', 'Compare cohorts', 'Chart display', 'Show raw data'.

### UIR-TRAJ-045

**Result: fail**

Short: Ticks round (CRT Δ: x 0…1000, y -100/0/100; Visus: x 0…1000, y -1…1 step 0,5); curves/dots clipped to the plot; tooltips DE '-0,06', '0,35', '0,17' / EN '-0.06', '0.35', '0.17' — but the German 'Alter vs. Visus' chart shows the reference label 'Median: 0.35' with a decimal point

Steps (Chrome, admin): Verläufe → CRT → Y 'Δ (µm zur Baseline)' → read OD ticks; Visus → read ticks; ticked 'Individuelle Kurven' and compared every curve/dot/area bounding box with the plot grid of each panel; hovered a median point (DE, then EN); Aggregiert/Aggregate → 'Alter vs. Visus' point (EN, then DE) and its tick labels; case view /case/pat-uka-001 → Visus/CRT chart point (EN, then DE). The 'Alle Patienten' overlay in the case view was not opened.
Observed: CRT Δ x '0, 200, 400, 600, 800, 1000', y '-100, 0, 100'; Visus x '0, 250, 500, 750, 1000', y '-1, -0,5, 0, 0,5, 1' (whole numbers, ≤ 2 decimals). Clipping: all chart elements inside the grid or in clip-path groups; the only elements outside are the panel's ℹ icon (not a chart element). Tooltips: DE 'Tage seit Baseline: 299 | IQR: -0,11 – -0,01 | Kohorten-Median Visus: -0,06', EN 'Days since baseline: 307 | IQR: -0.11 – -0.01 | Cohort median visual acuity: -0.06' (zoom); Aggregiert EN 'Age: 51 yr | Visual acuity: 0.35', DE 'Alter: 51 J. | Visus: 0,35'; case view EN '8/2/2024 | Visual acuity (logMAR): 0.17 | CRT (µm): 416 µm', DE '2.8.2024 | Visus (logMAR): 0,17 | CRT (µm): 416 µm'. No thousands separators seen.
Expected vs observed: 'German shows decimal commas'; in DE the 'Alter vs. Visus' chart's reference-line label reads 'Median: 0.35' (decimal point) while its ticks read '0,25', '0,5', '0,75'.

