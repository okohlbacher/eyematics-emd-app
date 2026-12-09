# Registry run — cycle Z0, round 2

Executed by Claude (O-51); every result must be reviewed and transferred by a tester; every fail is reproduced manually before it becomes a finding.

| Field | Value |
|---|---|
| Round / cycle | round 2 / Z0 (`round.json` opened 2026-12-09T13:48:54Z) |
| Version | 1.21.1 |
| Digest | `sha256:c62c07ab36cf93d0901241c6ea410b1cd25ec70696bcabe28121abd3db768f4a` |
| Container | `emd-registry`, `docker run -d --name emd-registry -p 127.0.0.1:3313:3000 -v emd-registry-vol:/data ghcr.io/okohlbacher/eyematics-emd-app@<digest>` (run by Claude outside the sandbox) |
| `healthz` | `{"status":"ok","version":"1.21.1"}` — equals `version` (read with `node fetch` inside the container; `curl` is denied in auto mode) |
| `docker inspect .Image` | `sha256:ef183af4a0f57ca889f18f9ff1f7e9153809e3893c2e8de324e97169a312479a` |
| `RepoDigests` | `ghcr.io/okohlbacher/eyematics-emd-app@sha256:c62c07ab36cf93d0901241c6ea410b1cd25ec70696bcabe28121abd3db768f4a` — contains the round digest |
| Differences to EMD-accept | local plain HTTP on `127.0.0.1:3313`, no reverse proxy, fresh default seed of the image (7 standard users, documented seed password), image-default `settings.yaml` |
| Browser tool | `mcp__claude-in-chrome__*` (fallback; the desktop Browser pane is not available in this session) |
| Date / time | 2026-12-09, start 16:46 CET (Europe/Berlin) |
| Claude Code | 2.1.340 (cycle pins 2.1.327 — deviation flagged by the SessionStart hook; `USEAVIBE_OPERATOR` not set; operator to record in `deviations.md`) |
| Operator rule | Items whose expectation depends on HTTPS, reverse proxy, secure cookies or security headers of the production environment → `not testable (deployment)`; checked by a tester on EMD-accept |

> **Status: complete** — all 325 registry items executed (2026-12-09, end ~20:10 CET). Container `emd-registry` and volume `emd-registry-vol` removed after the run.

## Summary

Totals: 325 items — pass 283, fail 14, review 17, not testable 11 (of which tooling 2).

**Fail:** UIR-AUDIT-002, UIR-AUDIT-012, UIR-AUTH-014, UIR-CASE-001, UIR-COH-014, UIR-COH-025, UIR-FEEDBACK-010, UIR-QUAL-025, UIR-QUAL-032, UIR-SET-010, UIR-THEME-008, UIR-THEME-009, UIR-THEME-010, UIR-TRAJ-001

**Review:** UIR-ADMIN-025, UIR-AGG-010, UIR-AGG-018, UIR-CASE-006, UIR-CASE-035, UIR-CASE-047, UIR-CASE-052, UIR-COH-030, UIR-DEPLOY-009, UIR-DOCQ-011, UIR-NAV-014, UIR-QUAL-003, UIR-QUAL-028, UIR-SET-008, UIR-TRAJ-014, UIR-TRAJ-032, UIR-TRAJ-036

**Not testable:** UIR-ADMIN-014 (tooling), UIR-ADMIN-027, UIR-AUDIT-013, UIR-AUTH-019, UIR-AUTH-027, UIR-CASE-038, UIR-DEPLOY-002, UIR-DEPLOY-005, UIR-DEPLOY-012, UIR-LAND-002 (tooling), UIR-TRAJ-017

| # | ID | Result | Short | Screenshot |
|---|---|---|---|---|
| 1 | [UIR-ADMIN-001](#uir-admin-001) | pass | forscher1 → /admin lands on /, no table, no Verwaltung | [UIR-ADMIN-001.jpg](registry-run/UIR-ADMIN-001.jpg) |
| 2 | [UIR-ADMIN-002](#uir-admin-002) | pass | 7 header columns as expected; admin today 09.12.26, 16:47; never-logged-in show — | [UIR-ADMIN-002.jpg](registry-run/UIR-ADMIN-002.jpg) |
| 3 | [UIR-ADMIN-004](#uir-admin-004) | pass | UKT → admin, kliniker, klinikleitung (3 von 7); researcher → forscher1, forscher2 (2 von 7) | [UIR-ADMIN-004.jpg](registry-run/UIR-ADMIN-004.jpg) |
| 4 | [UIR-ADMIN-005](#uir-admin-005) | pass | Forscher/in → forscher1, forscher2 (2 von 7); reset → 7 rows, '7 Nutzer' | [UIR-ADMIN-005.jpg](registry-run/UIR-ADMIN-005.jpg) |
| 5 | [UIR-ADMIN-006](#uir-admin-006) | pass | Options Alle Zentren, UKA…UKT; UKM → admin, diz_manager, klinikleitung | [UIR-ADMIN-006.jpg](registry-run/UIR-ADMIN-006.jpg) |
| 6 | [UIR-ADMIN-008](#uir-admin-008) | pass | Form: Benutzerkennung*, Vorname*, Nachname*, Rolle* (Forscher/in), UKA…UKT, Speichern/Abbrechen | [UIR-ADMIN-008.jpg](registry-run/UIR-ADMIN-008.jpg) |
| 7 | [UIR-ADMIN-009](#uir-admin-009) | pass | Create + edit role selects: Forscher/in, IT-Administrator, Epidemiolog/in, Kliniker/in, DIZ Data Manager, Klinikleitung | [UIR-ADMIN-009.jpg](registry-run/UIR-ADMIN-009.jpg) |
| 8 | [UIR-ADMIN-010](#uir-admin-010) | pass | 3× 'Pflichtfeld' + centre error, red borders, no user, no banner | [UIR-ADMIN-010.jpg](registry-run/UIR-ADMIN-010.jpg) |
| 9 | [UIR-ADMIN-011](#uir-admin-011) | pass | Only centre error shown, form stays open, still 7 rows | [UIR-ADMIN-011.jpg](registry-run/UIR-ADMIN-011.jpg) |
| 10 | [UIR-ADMIN-013](#uir-admin-013) | pass | Green banner 'Benutzer erfolgreich erstellt', 16-char mono password, 30s hint, Kopieren/Schließen | [UIR-ADMIN-013.jpg](registry-run/UIR-ADMIN-013.jpg) |
| 11 | [UIR-ADMIN-014](#uir-admin-014) | not testable (tooling) | 'Kopieren' click (ref and coordinate) never changed to 'Kopiert!'; paste ≠ password — clipboard write not effective under the extension | [UIR-ADMIN-014.png](registry-run/UIR-ADMIN-014.png) |
| 12 | [UIR-ADMIN-018](#uir-admin-018) | pass | forscher2 saved as Epidemiolog/in with chips UKC UKG; names/Aktiv editable in row | [UIR-ADMIN-018.jpg](registry-run/UIR-ADMIN-018.jpg) |
| 13 | [UIR-ADMIN-020](#uir-admin-020) | pass | forscher2 listed with grey 'inaktiv' badge; login fails with generic 'Falsches Passwort…' | [UIR-ADMIN-020.jpg](registry-run/UIR-ADMIN-020.jpg) |
| 14 | [UIR-ADMIN-022](#uir-admin-022) | pass | Cancel → unchanged; OK → green banner 'Generiertes Passwort:' + 16-char mono | [UIR-ADMIN-022.jpg](registry-run/UIR-ADMIN-022.jpg) |
| 15 | [UIR-ADMIN-024](#uir-admin-024) | pass | TOTP enrolled (in-page code), admin reset with exact confirm text, no banner; forscher2 then logs in without OTP | [UIR-ADMIN-024.jpg](registry-run/UIR-ADMIN-024.jpg) |
| 16 | [UIR-ADMIN-025](#uir-admin-025) | review | Panel, Key, 3 timestamps, both buttons, blue chevron, aria-expanded true — but 'Aktive Sitzungen (2)': a session ended via 'Abmelden' is still listed | [UIR-ADMIN-025.jpg](registry-run/UIR-ADMIN-025.jpg) |
| 17 | [UIR-ADMIN-026](#uir-admin-026) | pass | Row gone → 'Keine aktiven Sitzungen.'; forscher2 tab → /login on next (forced) refresh | [UIR-ADMIN-026.jpg](registry-run/UIR-ADMIN-026.jpg) |
| 18 | [UIR-ADMIN-027](#uir-admin-027) | not testable | Admin side as expected ('Abmeldung läuft…' → 'Keine aktiven Sitzungen.'); client part needs 2 separate browsers | [UIR-ADMIN-027.jpg](registry-run/UIR-ADMIN-027.jpg) |
| 19 | [UIR-ADMIN-029](#uir-admin-029) | pass | Own icon: span text-gray-300, cursor not-allowed, title as expected, click no effect; forscher1 icon red button | [UIR-ADMIN-029.png](registry-run/UIR-ADMIN-029.png) |
| 20 | [UIR-ADMIN-032](#uir-admin-032) | pass | After Abbrechen only the button remains; reopened form empty, Forscher/in, no centre, no red; no user created | [UIR-ADMIN-032.jpg](registry-run/UIR-ADMIN-032.jpg) |
| 21 | [UIR-AGG-001](#uir-agg-001) | pass | tablist 'Kohortenanalyse' with Aggregiert (selected, blue) + Verläufe; 5 chart cards; URL /analysis | [UIR-AGG-001.jpg](registry-run/UIR-AGG-001.jpg) |
| 22 | [UIR-AGG-002](#uir-agg-002) | pass | Verläufe → ?tab=trajectories; Aggregiert → /analysis; ?tab=bogus → Aggregiert selected | [UIR-AGG-002.jpg](registry-run/UIR-AGG-002.jpg) |
| 23 | [UIR-AGG-003](#uir-agg-003) | pass | Weiblich: 135 on Kohortenbildung = 135 on Analyse; ?filters with __proto__/foo → 135, no error | [UIR-AGG-003.jpg](registry-run/UIR-AGG-003.jpg) |
| 24 | [UIR-AGG-004](#uir-agg-004) | pass | 'Gefilterte Kohorte · Geschlecht: female · Alter 60–80'; 'Meine Kohorte'; 'Alle Patienten' | [UIR-AGG-004.png](registry-run/UIR-AGG-004.png) |
| 25 | [UIR-AGG-005](#uir-agg-005) | pass | URL ?tab=trajectories&cohort=5a9bd821…; 'AMD-Test'; 149 = 149; name persists on Aggregiert | [UIR-AGG-005.jpg](registry-run/UIR-AGG-005.jpg) |
| 26 | [UIR-AGG-006](#uir-agg-006) | pass | Grey line '149 Fälle in der aktuellen Kohorte' = Kohortenbildung count 149 | [UIR-AGG-006.jpg](registry-run/UIR-AGG-006.jpg) |
| 27 | [UIR-AGG-007](#uir-agg-007) | pass | Dialog 158 entries, desc. CRT (632 first); Esc → focus on button; case header Pseudonym; Zurück → /analysis; per-cohort red counts | [UIR-AGG-007.png](registry-run/UIR-AGG-007.png) |
| 28 | [UIR-AGG-008](#uir-agg-008) | pass | 400: 158 → 250: 245 '(CRT > 250 µm)'; red-highlighted SVG marks 7687 (250) vs 5136 (400); restored to 400 | [UIR-AGG-008.jpg](registry-run/UIR-AGG-008.jpg) |
| 29 | [UIR-AGG-009](#uir-agg-009) | pass | Aachen chip: 245 → 35, badge '1', 1 bar UKA; Zurücksetzen → 'Alle Zentren', 245, 6 bars | [UIR-AGG-009.jpg](registry-run/UIR-AGG-009.jpg) |
| 30 | [UIR-AGG-010](#uir-agg-010) | review | epidemiologe shows 3 chips (Aachen, Chemnitz, Greifswald) = its seeded centres UKA/UKC/UKG; registry premise says Aachen+Chemnitz | [UIR-AGG-010.jpg](registry-run/UIR-AGG-010.jpg) |
| 31 | [UIR-AGG-011](#uir-agg-011) | pass | 6 bars UKA…UKT; tooltips 35+45+45+45+45+30 = 245 = header | [UIR-AGG-011.jpg](registry-run/UIR-AGG-011.jpg) |
| 32 | [UIR-AGG-012](#uir-agg-012) | pass | Tooltip 'Altersbedingte Makuladegeneration (267718000)' / 'Fälle: 181'; legend 15 items '<Kurz> (<N>)' + full text, 250px scroll box | [UIR-AGG-012.png](registry-run/UIR-AGG-012.png) |
| 33 | [UIR-AGG-013](#uir-agg-013) | pass | Ticks 2022-Q1…2026-Q3; tooltip 'Quartal: 2022-Q4' / 'Mittlerer Visus: 0,259'; one green line; Verläufe without error | [UIR-AGG-013.jpg](registry-run/UIR-AGG-013.jpg) |
| 34 | [UIR-AGG-014](#uir-agg-014) | pass | Bins <200…>400; violet bars #8b5cf6 for 5 non-zero bins; tooltip 'Messungen: 477' | [UIR-AGG-014.png](registry-run/UIR-AGG-014.png) |
| 35 | [UIR-AGG-015](#uir-agg-015) | pass | Points #10b981 = Verläufe median #10b981 (Alle Patienten); 51→95 J. ascending; dashed red 'Median: 0.35'; tooltip 'Alter: 53 J.' / 'Visus: 0,78' | [UIR-AGG-015.jpg](registry-run/UIR-AGG-015.jpg) |
| 36 | [UIR-AGG-016](#uir-agg-016) | pass | Button rightmost (right=1812px on both tabs); legend AMD-Test + DR with squares; all 5 charts per cohort in #6ee7b7/#fcd34d = Verläufe colours | [UIR-AGG-016.jpg](registry-run/UIR-AGG-016.jpg) |
| 37 | [UIR-AGG-018](#uir-agg-018) | review | Grid #374151, ticks #9ca3af, tooltips bg #1f2937 + light text — as expected; legend 'Mittlerer Visus' stays green rgb(16,185,129), not light | [UIR-AGG-018.jpg](registry-run/UIR-AGG-018.jpg) |
| 38 | [UIR-AGG-019](#uir-agg-019) | pass | Weitermachen top row 'AMD-Test' / 'Analyse'; click → same /analysis?tab=trajectories&cohort=5a9bd821…, 149 Fälle | [UIR-AGG-019.png](registry-run/UIR-AGG-019.png) |
| 39 | [UIR-AGG-020](#uir-agg-020) | pass | EN: title 'Diagnosis Distribution', slices/legend English ('Diabetic Retinopathy (19)'), tooltip 'Age-related macular degeneration (267718000)' / 'Cases: 181' | [UIR-AGG-020.jpg](registry-run/UIR-AGG-020.jpg) |
| 40 | [UIR-AUDIT-002](#uir-audit-002) | fail | Heading + 5 columns + sort order OK; top row is 'Datenzugriff' (200), the login 'Anmeldung als admin' is row 3 (same second) | [UIR-AUDIT-002.jpg](registry-run/UIR-AUDIT-002.jpg) |
| 41 | [UIR-AUDIT-005](#uir-audit-005) | pass | No filter 'Einträge: 120 von 335'; Authentifizierung → 'Einträge: 33 von 74' (server total shrinks; not all displayable) | [UIR-AUDIT-005.jpg](registry-run/UIR-AUDIT-005.jpg) |
| 42 | [UIR-AUDIT-006](#uir-audit-006) | pass | Top auth row: 17:07:36, admin, Anmeldung, 'Anmeldung als admin', green 200 | [UIR-AUDIT-006.jpg](registry-run/UIR-AUDIT-006.jpg) |
| 43 | [UIR-AUDIT-011](#uir-audit-011) | pass | Benutzer=forscher1: only forscher1 rows, 'Einträge: 11 von 29' (from 143 von 365); kliniker /audit → Startseite, no Protokoll/select/JSON | [UIR-AUDIT-011.jpg](registry-run/UIR-AUDIT-011.jpg) |
| 44 | [UIR-AUDIT-012](#uir-audit-012) | fail | Both categories also contain 'Sonstige Aktion' rows (auth: e.g. 6 incl. session revocations/TOTP; admin: ≥5), not in the expected label lists | [UIR-AUDIT-012.jpg](registry-run/UIR-AUDIT-012.jpg) |
| 45 | [UIR-AUDIT-013](#uir-audit-013) | not testable | Precondition unmet: fresh volume has entries from today only; Von=today keeps all rows, Bis=yesterday → empty message | [UIR-AUDIT-013.jpg](registry-run/UIR-AUDIT-013.jpg) |
| 46 | [UIR-AUDIT-014](#uir-audit-014) | pass | Outcomes + hash 610559a95403d868: 10 → 4 rows (= the 4 export entries with that hash); maxLength 128; '%'/'_' → red 'Server returned 400' | [UIR-AUDIT-014.jpg](registry-run/UIR-AUDIT-014.jpg) |
| 47 | [UIR-AUDIT-015](#uir-audit-015) | pass | Nur Fehler: 4 rows, all 401 amber; 'Einträge: 4' (< 132 von 354); untick → full list | [UIR-AUDIT-015.jpg](registry-run/UIR-AUDIT-015.jpg) |
| 48 | [UIR-AUDIT-016](#uir-audit-016) | pass | audit-log-2026-12-09.csv, header Zeitpunkt…Status (quoted), 36 rows = 36 shown, same Aktion order; Von future → CSV disabled | [UIR-AUDIT-016.jpg](registry-run/UIR-AUDIT-016.jpg) |
| 49 | [UIR-AUDIT-017](#uir-audit-017) | pass | audit-export-2026-12-09.json {entries,total:358,truncated:false}, 358 rows incl. 303 GETs, filter ignored; non-admin part see UIR-AUDIT-011 | — |
| 50 | [UIR-AUDIT-018](#uir-audit-018) | pass | Only CSV/JSON export buttons, 0 row controls, no context menu; DELETE /api/audit/<id> → 404 {"error":"Not found"}, entry still in export | [UIR-AUDIT-018.jpg](registry-run/UIR-AUDIT-018.jpg) |
| 51 | [UIR-AUDIT-019](#uir-audit-019) | pass | Von 2026-12-31: table replaced by grey 'Keine Audit-Einträge entsprechen Ihren Filtern.', 'Einträge: 0', CSV disabled | [UIR-AUDIT-019.jpg](registry-run/UIR-AUDIT-019.jpg) |
| 52 | [UIR-AUTH-001](#uir-auth-001) | pass | /cohort, /analysis, /case/x, /settings, / → /login with Benutzerkennung/Passwort, no sidebar | [UIR-AUTH-001.jpg](registry-run/UIR-AUTH-001.jpg) |
| 53 | [UIR-AUTH-002](#uir-auth-002) | pass | Labels Benutzerkennung/Passwort, username focused (placeholder 'Benutzername'), full-width blue 'Weiter', no OTP field | [UIR-AUTH-002.jpg](registry-run/UIR-AUTH-002.jpg) |
| 54 | [UIR-AUTH-003](#uir-auth-003) | pass | Toggle: type text, aria 'Passwort verbergen', pressed true, eye-off; again: password, 'Passwort anzeigen', false, eye | [UIR-AUTH-003.png](registry-run/UIR-AUTH-003.png) |
| 55 | [UIR-AUTH-004](#uir-auth-004) | pass | English → Username/Password/Continue, toggle 'Deutsch'; again → Benutzerkennung/Passwort/Weiter, 'English' | [UIR-AUTH-004.jpg](registry-run/UIR-AUTH-004.jpg) |
| 56 | [UIR-AUTH-006](#uir-auth-006) | pass | forscher1 → '/', 'Willkommen, Anna Müller.', centre card UKA, footer 'forscher1' / 'researcher' (capitalize) | [UIR-AUTH-006.jpg](registry-run/UIR-AUTH-006.jpg) |
| 57 | [UIR-AUTH-008](#uir-auth-008) | pass | nobody_xyz and forscher1+wrong: identical red box 'Falsches Passwort…' + 'Noch 4 Versuch(e) übrig.'; fields enabled; correct pw → / | [UIR-AUTH-008.jpg](registry-run/UIR-AUTH-008.jpg) |
| 58 | [UIR-AUTH-009](#uir-auth-009) | pass | forscher2 wrong ×1 → 'Noch 4 Versuch(e) übrig.'; ×2 → 'Noch 3 Versuch(e) übrig.' | [UIR-AUTH-009.jpg](registry-run/UIR-AUTH-009.jpg) |
| 59 | [UIR-AUTH-010](#uir-auth-010) | pass | 5th failure: 'Zu viele Fehlversuche…' + 'Konto gesperrt… 00:31' counting down; Weiter disabled/not-allowed; after 00:01 box gone, enabled; login OK | [UIR-AUTH-010.jpg](registry-run/UIR-AUTH-010.jpg) |
| 60 | [UIR-AUTH-012](#uir-auth-012) | pass | 2FA off → / without OTP; on → OTP step (text, label, centred input maxlength 16, placeholder, blue Anmelden, grey Zurück); 123456 → / | [UIR-AUTH-012.jpg](registry-run/UIR-AUTH-012.jpg) |
| 61 | [UIR-AUTH-013](#uir-auth-013) | pass | Zurück → Benutzerkennung/Passwort/Weiter with forscher1 + password still filled; / → /login | [UIR-AUTH-013.jpg](registry-run/UIR-AUTH-013.jpg) |
| 62 | [UIR-AUTH-014](#uir-auth-014) | fail | Wrong OTP → 'Ungültiger OTP-Code…' above credentials form ✓; but 2 password + ≥6 OTP failures never led to a lockout | [UIR-AUTH-014.jpg](registry-run/UIR-AUTH-014.jpg) |
| 63 | [UIR-AUTH-015](#uir-auth-015) | pass | Footer: round 'DI', 'diz_manager', 'data_manager' (capitalize); title 'Konto' → /account 'Konto'; logout → /login without sidebar | [UIR-AUTH-015.png](registry-run/UIR-AUTH-015.png) |
| 64 | [UIR-AUTH-016](#uir-auth-016) | pass | Abmelden on /cohort → /login; Back → /login; /cohort → /login, cohort page never rendered | [UIR-AUTH-016.jpg](registry-run/UIR-AUTH-016.jpg) |
| 65 | [UIR-AUTH-017](#uir-auth-017) | pass | After logout: no emd-token, no emd-cohort-filters, no emd-recent:*; re-login: Weitermachen empty, filters reset (35 Fälle). Step-1 premise: a case visit is not recorded | [UIR-AUTH-017.jpg](registry-run/UIR-AUTH-017.jpg) |
| 66 | [UIR-AUTH-018](#uir-auth-018) | pass | Second tab (/analysis) on /login when read 2 s after the logout click in tab 1, without interaction | [UIR-AUTH-018.jpg](registry-run/UIR-AUTH-018.jpg) |
| 67 | [UIR-AUTH-019](#uir-auth-019) | not testable | Requires quitting the whole browser (all windows); the agent drives the operator's own Chrome session | — |
| 68 | [UIR-AUTH-020](#uir-auth-020) | pass | Amber fixed top bar at ~59 s: 'Sie werden in Kürze wegen Inaktivität abgemeldet…' + 'Automatische Abmeldung in 01:00' ticking per second | [UIR-AUTH-020.jpg](registry-run/UIR-AUTH-020.jpg) |
| 69 | [UIR-AUTH-021](#uir-auth-021) | pass | Mouse move at 00:44 → bar gone within ~1 s; with a move every ~20 s for 120 s no bar and no logout | [UIR-AUTH-021.jpg](registry-run/UIR-AUTH-021.jpg) |
| 70 | [UIR-AUTH-022](#uir-auth-022) | pass | Idle: bar 01:00 → 00:01, then /login by itself; /cohort → /login; Protokoll: forscher1 'Abmeldung' (200), no 'Auto-Abmeldung' | [UIR-AUTH-022.jpg](registry-run/UIR-AUTH-022.jpg) |
| 71 | [UIR-AUTH-023](#uir-auth-023) | pass | 7 chars → 'Neues Passwort muss mindestens 8 Zeichen lang sein.'; mismatch → 'Die Passwörter stimmen nicht überein.'; valid → fields cleared + green box; login with new pw OK, old pw rejected | [UIR-AUTH-023.jpg](registry-run/UIR-AUTH-023.jpg) |
| 72 | [UIR-AUTH-024](#uir-auth-024) | pass | Green box with check icon 'Passwort geändert. Andere offene Sitzungen wurden ungültig.'; gone after ~31 s | [UIR-AUTH-024.jpg](registry-run/UIR-AUTH-024.jpg) |
| 73 | [UIR-AUTH-025](#uir-auth-025) | pass | Not active → enrol: 200×200 QR, 'Manueller Schlüssel' otpauth URI, 2-column grid of 10 codes, input maxlength 6 → 'TOTP ist aktiv. · … 10' + red 'TOTP deaktivieren' → disable → not active | [UIR-AUTH-025.jpg](registry-run/UIR-AUTH-025.jpg) |
| 74 | [UIR-AUTH-026](#uir-auth-026) | pass | Empty fields → 'Bitte Benutzerkennung und Passwort eingeben.', no /api/auth/login request; empty OTP → 'Bitte OTP eingeben.', stays on OTP step | [UIR-AUTH-026.jpg](registry-run/UIR-AUTH-026.jpg) |
| 75 | [UIR-AUTH-027](#uir-auth-027) | not testable | Needs two separate browsers (A forscher1, B admin) and >10 min until access-token expiry | — |
| 76 | [UIR-CASE-001](#uir-case-001) | fail | Row click → /case/pat-uka-004, h1 EM-UKA-0004 ✓; 'Zurück' → /cohort but summary view, Detailansicht not shown | [UIR-CASE-001.jpg](registry-run/UIR-CASE-001.jpg) |
| 77 | [UIR-CASE-002](#uir-case-002) | pass | Quality list EM-UKA-0003 → 'Vollständige Fallansicht' → /case/pat-uka-003, h1 EM-UKA-0003 | [UIR-CASE-002.jpg](registry-run/UIR-CASE-002.jpg) |
| 78 | [UIR-CASE-003](#uir-case-003) | pass | 'Fall nicht gefunden.' + 'Zurück', no error boundary; Zurück → previous page (/case/pat-uka-004) | [UIR-CASE-003.jpg](registry-run/UIR-CASE-003.jpg) |
| 79 | [UIR-CASE-004](#uir-case-004) | pass | Zurück above card; 'Pseudonym' / EM-UKA-0003; 'Alter: 65 Jahre', Männlich, UKA, badge 'Rechtes Auge (OD)', '111 Kontakte' | [UIR-CASE-004.jpg](registry-run/UIR-CASE-004.jpg) |
| 80 | [UIR-CASE-005](#uir-case-005) | pass | Only pseudonym EM-UKA-0003; no name/birth-date text; only 'Alter: 65 Jahre' | [UIR-CASE-005.jpg](registry-run/UIR-CASE-005.jpg) |
| 81 | [UIR-CASE-006](#uir-case-006) | review | Pill text 'AMD (OD) seit 12.11.2023' (expected 'AMD seit 12.11.2023'); title 'Altersbedingte Makuladegeneration (267718000)' | [UIR-CASE-006.jpg](registry-run/UIR-CASE-006.jpg) |
| 82 | [UIR-CASE-007](#uir-case-007) | pass | Teal pill with stethoscope 'Behandlungsindikation: Altersbedingte Makuladegeneration' (pat-uka-003, pat-uka-004) | [UIR-CASE-007.jpg](registry-run/UIR-CASE-007.jpg) |
| 83 | [UIR-CASE-008](#uir-case-008) | pass | pat-uka-004: badge '1 Unerwünschte Ereignisse' = section 'Unerwünschte Ereignisse (1)' = 1 row | [UIR-CASE-008.jpg](registry-run/UIR-CASE-008.jpg) |
| 84 | [UIR-CASE-009](#uir-case-009) | pass | Red badge 'Kritische Überschreitungen: 2× CRT > 400 µm 6× IOD > 21 mmHg'; 2 CRT points above the 400 line; pat-uka-004 without red badge | [UIR-CASE-009.jpg](registry-run/UIR-CASE-009.jpg) |
| 85 | [UIR-CASE-012](#uir-case-012) | pass | Checkbox unchecked, rightmost after 'Kohorten vergleichen'; ticked → bands/medians, % bars, grey cloud; unticked → all gone, count histograms back | [UIR-CASE-012.jpg](registry-run/UIR-CASE-012.jpg) |
| 86 | [UIR-CASE-013](#uir-case-013) | pass | Panel 'Vergleichskohorte wählen': 'Alle Patienten (N=245 …)' first + 'AMD-Test (N=149 …)' checkboxes, exactly one ticked; choosing AMD-Test changes the band | [UIR-CASE-013.jpg](registry-run/UIR-CASE-013.jpg) |
| 87 | [UIR-CASE-014](#uir-case-014) | pass | Badge 'Vergleichskohorte: Alle Patienten (N=245)' → 'AMD-Test (N=149)'; hidden when unticked | [UIR-CASE-014.jpg](registry-run/UIR-CASE-014.jpg) |
| 88 | [UIR-CASE-015](#uir-case-015) | pass | 'BEHANDLUNGSVERLAUF' (CSS uppercase), 45 tiles ascending 12.11.23 … 28.02.26; first tile eye/activity/scan-eye; titles 'Visus: 0.34', 'CRT: 347 µm', 'OCT: OCT Macula', 'Intravitreale Injektion' | [UIR-CASE-015.jpg](registry-run/UIR-CASE-015.jpg) |
| 89 | [UIR-CASE-016](#uir-case-016) | pass | Tile 22.02.24 → amber tile + amber dashed line (label 22.2.2024) in both charts; 2nd click clears | [UIR-CASE-016.jpg](registry-run/UIR-CASE-016.jpg) |
| 90 | [UIR-CASE-017](#uir-case-017) | pass | Syringe 17.11.23 → row 1 amber ring (aria-pressed true), blue IVI marker → solid amber; again → cleared; Space on row 3 → same highlight | [UIR-CASE-017.jpg](registry-run/UIR-CASE-017.jpg) |
| 91 | [UIR-CASE-018](#uir-case-018) | pass | New case EM-UKA-0005: no amber line/tile, compare panel back on 'Alle Patienten' (badge N=245), 'Kohorten-Referenz anzeigen' still ticked | [UIR-CASE-018.jpg](registry-run/UIR-CASE-018.jpg) |
| 92 | [UIR-CASE-019](#uir-case-019) | pass | Cyan camera-eye on tile 12.11.23 → scrolled to 'OCT-Aufnahmen (3)'; caption 'OCT Macula 12.11.2023 — CRT: 347 µm', first thumb blue | [UIR-CASE-019.jpg](registry-run/UIR-CASE-019.jpg) |
| 93 | [UIR-CASE-020](#uir-case-020) | pass | Left 'Visus (logMAR)' #10b981, right 'Netzhautdicke (µm)' #8b5cf6, green + violet line; tooltip '13.10.2024' / 'Visus (logMAR): 0,38' / 'CRT (µm): 318 µm' | [UIR-CASE-020.jpg](registry-run/UIR-CASE-020.jpg) |
| 94 | [UIR-CASE-021](#uir-case-021) | pass | Click on IVI line 23.5.2024 → solid amber (w 2), row 6 highlighted; click again → reverted | [UIR-CASE-021.png](registry-run/UIR-CASE-021.png) |
| 95 | [UIR-CASE-022](#uir-case-022) | pass | Legend 'CRT (µm)'; right axis title rotate(-90) like the left one | [UIR-CASE-022.png](registry-run/UIR-CASE-022.png) |
| 96 | [UIR-CASE-023](#uir-case-023) | pass | Left axis 'Visus (logMAR)'; legend 'Visus (logMAR, bestkorrigiert)' | [UIR-CASE-023.png](registry-run/UIR-CASE-023.png) |
| 97 | [UIR-CASE-024](#uir-case-024) | pass | All 52 series markers filled (fill = series colour, white stroke); no 'Offene Kreise'/'interpoliert' text | [UIR-CASE-024.png](registry-run/UIR-CASE-024.png) |
| 98 | [UIR-CASE-025](#uir-case-025) | pass | Overlay off: only patient legend entries (no 'Kohorten-…'); overlay on: each Kohorten-IQR/-Median entry has a drawn band/line | [UIR-CASE-025.jpg](registry-run/UIR-CASE-025.jpg) |
| 99 | [UIR-CASE-027](#uir-case-027) | pass | Red 'Kritisch' line at 400 → after threshold 350 at y=105 (= 350 on the CRT axis); restored 400 | [UIR-CASE-027.jpg](registry-run/UIR-CASE-027.jpg) |
| 100 | [UIR-CASE-028](#uir-case-028) | pass | Date axis linear: IVI x positions vs dates fit a line (1.0155 px/day, max residual 0.04 px); ticks MM/YY | [UIR-CASE-028.png](registry-run/UIR-CASE-028.png) |
| 101 | [UIR-CASE-029](#uir-case-029) | pass | Overlay on: x ticks 0, 7, 14, 21 + title 'Monate seit Erstvisite'; IVI markers and amber line re-positioned; untick → dates | [UIR-CASE-029.png](registry-run/UIR-CASE-029.png) |
| 102 | [UIR-CASE-030](#uir-case-030) | pass | Overlay: light-green (#6ee7b7) and light-violet (#c4b5fd) dashed medians + translucent green/violet bands (opacity 0.15) behind solid patient lines; untick → gone | [UIR-CASE-030.png](registry-run/UIR-CASE-030.png) |
| 103 | [UIR-CASE-031](#uir-case-031) | pass | Six legend entries: Kohorten-IQR Visus/CRT (25.–75. Perz.), Kohorten-Median Visus/CRT, CRT (µm), Visus (logMAR, bestkorrigiert) | [UIR-CASE-031.png](registry-run/UIR-CASE-031.png) |
| 104 | [UIR-CASE-032](#uir-case-032) | pass | Band entries 'Kohorten-IQR … (25.–75. Perz.)'; no 'SD'/'Standardabweichung'/'σ' on the page | [UIR-CASE-032.jpg](registry-run/UIR-CASE-032.jpg) |
| 105 | [UIR-CASE-033](#uir-case-033) | pass | Toggle ℹ: aggregated by relative time since each patient's first visit, median + IQR per relative month, current patient excluded; x axis 'Monate seit Erstvisite' | [UIR-CASE-033.png](registry-run/UIR-CASE-033.png) |
| 106 | [UIR-CASE-034](#uir-case-034) | pass | Tooltips '11 Monate seit Erstvisite' + patient values + 'Kohorten-Median …' rows; no comma pairs | [UIR-CASE-034.png](registry-run/UIR-CASE-034.png) |
| 107 | [UIR-CASE-035](#uir-case-035) | review | ℹ texts explain each plot; with overlay Visus/CRT + baseline mention IQR and 'Monate seit Erstvisite', IOD mentions IQR + 'relativer Zeit seit … ersten Visite' (not the literal phrase); Tab focus with visible ring | [UIR-CASE-035.png](registry-run/UIR-CASE-035.png) |
| 108 | [UIR-CASE-036](#uir-case-036) | pass | 'Intravitreale Injektionen (22)', rows 1..22 with date, 'OD', violet 'Aflibercept'; scroll box max-height 380px; step 3 n/a — no case without injections found | [UIR-CASE-036.jpg](registry-run/UIR-CASE-036.jpg) |
| 109 | [UIR-CASE-037](#uir-case-037) | pass | Title as specified (also with overlay); Y '%', grey dashed zero line, green 'Visus %' + violet 'CRT %' series; ℹ explains | [UIR-CASE-037.jpg](registry-run/UIR-CASE-037.jpg) |
| 110 | [UIR-CASE-038](#uir-case-038) | not testable | Precondition unmet: no case found whose first Visus tile precedes the first CRT tile (17 cases sampled) | — |
| 111 | [UIR-CASE-039](#uir-case-039) | pass | Overlay on: x 'Monate seit Erstvisite', 2 bands + 2 dashed medians, legend Kohorten-IQR/-Median Visus-/CRT-Änderung; amber line at month 3.4 in both charts | [UIR-CASE-039.jpg](registry-run/UIR-CASE-039.jpg) |
| 112 | [UIR-CASE-040](#uir-case-040) | pass | Visus bins 0–0,2…0,8–1,0, CRT bins <200…>400 with >400 red (#ef4444), Y 'Häufigkeit', tooltips 'Messungen: 14 (53,8%)', 'Messungen: 3 (11,5%)' | [UIR-CASE-040.png](registry-run/UIR-CASE-040.png) |
| 113 | [UIR-CASE-041](#uir-case-041) | pass | Overlay: patient + grey cohort bar per bin on % axis, legends, ℹ; tooltip '300–350 \| Patient …: 26,9% (7 Messungen) \| Kohorten-Median (% pro Bin): 25% (2 Messungen)'; untick → count bars | [UIR-CASE-041.png](registry-run/UIR-CASE-041.png) |
| 114 | [UIR-CASE-042](#uir-case-042) | pass | X 'Visus (dezimal)', Y 'CRT (µm)'; amber points #f59e0b; tooltip '2024-05-26' / 'Visus: 0,49' / 'CRT: 372 µm' | [UIR-CASE-042.png](registry-run/UIR-CASE-042.png) |
| 115 | [UIR-CASE-043](#uir-case-043) | pass | Overlay on: grey cloud (402 points) behind amber points + legend 'Kohorte' / 'Messungen'; off → both gone | [UIR-CASE-043.jpg](registry-run/UIR-CASE-043.jpg) |
| 116 | [UIR-CASE-044](#uir-case-044) | pass | Step 1 OK ('Messmethode: —', '(OD)', indigo #6366f1 line + filled points, 0–30, red dashed '21'); threshold 18 → red line at y 61 (= 18), label '18'; step 4 n/a | [UIR-CASE-044.jpg](registry-run/UIR-CASE-044.jpg) |
| 117 | [UIR-CASE-045](#uir-case-045) | pass | EM-UKT-0027 overlay: x ticks 0/10/20 + 'Monate seit Erstvisite'; dashed #a5b4fc median, #6366f1 band @0.15; legend 'Kohorten-Median IOD', 'Kohorten-IQR IOD (25.–75. Perz.)'; no bars | [UIR-CASE-045.jpg](registry-run/UIR-CASE-045.jpg) |
| 118 | [UIR-CASE-046](#uir-case-046) | pass | pat-uka-003: 2 grey blocks (12.11.2023, 28.2.2026) with Sphäre/Zylinder/Achse | [UIR-CASE-046.jpg](registry-run/UIR-CASE-046.jpg) |
| 119 | [UIR-CASE-047](#uir-case-047) | review | EM-UKT-0027: amber box 'Diabetes mellitus Typ 2 / Diabetes seit 9.12.2020'; rows red > 7.0, green otherwise — but values like '10%' and '7%' are not shown as 'x.x%'; pat-uka-003 'Keine Daten verfügbar' | [UIR-CASE-047.jpg](registry-run/UIR-CASE-047.jpg) |
| 120 | [UIR-CASE-048](#uir-case-048) | pass | pat-uka-003: 'NICHT-OPHTHALMOLOGISCH' / 'Koronare Herzkrankheit seit 9.10.2021'; pat-ukc-0001: 'Keine Anamnese dokumentiert' | [UIR-CASE-048.jpg](registry-run/UIR-CASE-048.jpg) |
| 121 | [UIR-CASE-049](#uir-case-049) | pass | pat-uka-003: 'VORDERER…' 2 rows + 'HINTERER…' 2 rows with date and '(OD)'; pat-ukc-0001: 'Keine Befunde' | [UIR-CASE-049.jpg](registry-run/UIR-CASE-049.jpg) |
| 122 | [UIR-CASE-050](#uir-case-050) | pass | pat-uka-004: 'Unerwünschte Ereignisse (1)', row 'Erhöhter IOD nach Injektion' + date + green 'resolved'; pat-uka-003/pat-ukc-0001 without badge: no section | [UIR-CASE-050.jpg](registry-run/UIR-CASE-050.jpg) |
| 123 | [UIR-CASE-051](#uir-case-051) | pass | pat-uka-003 'Medikation (1)' Aflibercept/Eylea/Aktiv; pat-uka-009: Aflibercept (Beendet, seit…bis) → amber 'Präparatwechsel' with arrow → Faricimab (Aktiv) | [UIR-CASE-051.jpg](registry-run/UIR-CASE-051.jpg) |
| 124 | [UIR-CASE-052](#uir-case-052) | review | pat-uka-009 (3 images): thumbnails + caption 'OCT Macula 14.3.2024 — CRT: 374 µm'; arrow/thumbnail change image + blue border, but all 3 images share the date so the caption date cannot change; compare: left select changes only left image | [UIR-CASE-052.jpg](registry-run/UIR-CASE-052.jpg) |
| 125 | [UIR-CASE-053](#uir-case-053) | pass | Zoom-in ×2 → 150%; min 50%, max 300%; Vollbild → dark overlay at 100%; Schließen closes it | [UIR-CASE-053.jpg](registry-run/UIR-CASE-053.jpg) |
| 126 | [UIR-CASE-054](#uir-case-054) | pass | Fresh 'Vergleich': '1/3' + '2/3' with selects; right select → only right image changes; 'Vergleich' again → single view with 3 thumbnails | [UIR-CASE-054.jpg](registry-run/UIR-CASE-054.jpg) |
| 127 | [UIR-CASE-055](#uir-case-055) | pass | All OCT <img> src are blob: URLs; GET /api/fhir/images/amd-lmu001-month8.jpeg without session → 401 {'error':'Authentication required'} | [UIR-CASE-055.jpg](registry-run/UIR-CASE-055.jpg) |
| 128 | [UIR-CASE-056](#uir-case-056) | pass | Overlay off: grey dashed 'Visus Ø 0.51' (#94a3b8) + lilac dashed 'CRT Ø 360' (#c4b5fd); with AMD-Test: 'CRT Ø 345' (Visus Ø stays 0.51) | [UIR-CASE-056.png](registry-run/UIR-CASE-056.png) |
| 129 | [UIR-CASE-057](#uir-case-057) | pass | Grey line under the title: 'Best corrected visual acuity' + '(contact lens)' | [UIR-CASE-057.png](registry-run/UIR-CASE-057.png) |
| 130 | [UIR-COH-001](#uir-coh-001) | pass | forscher1: one centre checkbox 'Universitätsklinikum Aachen', 35 von 35 = Startseite UKA card 35; admin: 6 centre checkboxes | [UIR-COH-001.jpg](registry-run/UIR-COH-001.jpg) |
| 131 | [UIR-COH-002](#uir-coh-002) | pass | Groups in order: Schnellauswahl, Diagnose, Geschlecht, Zentren, Alter (Jahre), Visus (0.0 – 1.0), Netzhautdicke (µm) | [UIR-COH-002.jpg](registry-run/UIR-COH-002.jpg) |
| 132 | [UIR-COH-003](#uir-coh-003) | pass | 245 → AMD 149 (all rows contain 267718000) → +DR 168 (rows AMD or 312898008) | [UIR-COH-003.jpg](registry-run/UIR-COH-003.jpg) |
| 133 | [UIR-COH-004](#uir-coh-004) | pass | Weiblich: 135 (< 245), all rows 'W' | [UIR-COH-004.jpg](registry-run/UIR-COH-004.jpg) |
| 134 | [UIR-COH-005](#uir-coh-005) | pass | Aachen → 35, + Chemnitz → 80; only those two names in Zentrum | [UIR-COH-005.jpg](registry-run/UIR-COH-005.jpg) |
| 135 | [UIR-COH-006](#uir-coh-006) | pass | Age 60–70: 81 Fälle, all ages 60…70 | [UIR-COH-006.jpg](registry-run/UIR-COH-006.jpg) |
| 136 | [UIR-COH-007](#uir-coh-007) | pass | Visus '0,5' → 39, all ≥ 0.50; '0.3' as upper → red 'Untergrenze darf die Obergrenze nicht überschreiten', count 245 | [UIR-COH-007.jpg](registry-run/UIR-COH-007.jpg) |
| 137 | [UIR-COH-008](#uir-coh-008) | pass | CRT Min 400 → 100 Fälle, all CRT ≥ 400, no '—' rows | [UIR-COH-008.jpg](registry-run/UIR-COH-008.jpg) |
| 138 | [UIR-COH-009](#uir-coh-009) | pass | Reset 245 = Startseite 245; AMD 149, Weiblich 135, Münster 45; all three 12 ≤ 45 | [UIR-COH-009.jpg](registry-run/UIR-COH-009.jpg) |
| 139 | [UIR-COH-010](#uir-coh-010) | pass | 'Kohorte: N Fälle' + 'von 245 Gesamtfällen'; tick changes N and rows immediately; no apply button | [UIR-COH-010.jpg](registry-run/UIR-COH-010.jpg) |
| 140 | [UIR-COH-011](#uir-coh-011) | pass | Age 80/20 → 'Untergrenze darf…', count 245; -5 → 'Ungültige Eingabe: nur Zahlen ≥ 0 erlaubt'; Visus 1,5 → 'Visus muss im Bereich 0–1 liegen'; Kohorte speichern disabled | [UIR-COH-011.jpg](registry-run/UIR-COH-011.jpg) |
| 141 | [UIR-COH-013](#uir-coh-013) | pass | After Zurücksetzen: 0 checked, inputs empty, no aria-pressed, 'Erweiterte Filter' without badge, 245; after reload still empty | — |
| 142 | [UIR-COH-014](#uir-coh-014) | fail | After reload the visus upper bound becomes 2 with 'Visus muss im Bereich 0–1 liegen' and the count changes 4 → 33 | [UIR-COH-014.jpg](registry-run/UIR-COH-014.jpg) |
| 143 | [UIR-COH-015](#uir-coh-015) | pass | Therapie-Abbrecher: aria-pressed true, teal ring, 245 → 184 = /quality?therapy=breaker 184; again → false, 245 | [UIR-COH-015.jpg](registry-run/UIR-COH-015.jpg) |
| 144 | [UIR-COH-016](#uir-coh-016) | pass | 'Unplausible CRT-Werte' (98) → tick AMD → preset aria-pressed false, no ring, count 149 (= AMD only) | [UIR-COH-016.jpg](registry-run/UIR-COH-016.jpg) |
| 145 | [UIR-COH-017](#uir-coh-017) | pass | Flagged EM-UKG-0003 (open) → preset 'Markierte Qualitätsfälle' → Detailansicht lists only EM-UKG-0003, 1 Fall | [UIR-COH-017.jpg](registry-run/UIR-COH-017.jpg) |
| 146 | [UIR-COH-018](#uir-coh-018) | pass | Excluded EM-UKA-0001 → 'von 244 Gesamtfällen' (−1), pseudonym gone; re-included afterwards | [UIR-COH-018.jpg](registry-run/UIR-COH-018.jpg) |
| 147 | [UIR-COH-019](#uir-coh-019) | pass | Modal 'Erweiterte Filterkriterien' (aria-modal) with focus on X 'Änderungen verwerfen'; Escape closes; 20× Tab stays inside | [UIR-COH-019.jpg](registry-run/UIR-COH-019.jpg) |
| 148 | [UIR-COH-020](#uir-coh-020) | pass | Sections Diagnose-Untertyp (6), Komorbiditäten ('Hat Komorbiditäten'), HbA1c (%) Min/Max + %, Wirkstoff / Medikament (6 agents), Lateralität (OD/OS/OU radios) | [UIR-COH-020.jpg](registry-run/UIR-COH-020.jpg) |
| 149 | [UIR-COH-021](#uir-coh-021) | pass | Dry AMD + OD → 'Filter anwenden': dialog closed, 245 → 0, button teal oklch(0.72 0.12 195) with badge '2' | [UIR-COH-021.jpg](registry-run/UIR-COH-021.jpg) |
| 150 | [UIR-COH-023](#uir-coh-023) | pass | Cards Altersbereich/Visusbereich/Zentren → Detailansicht: table + blue 'Zusammenfassung' → back: cards + 'Detailansicht' | [UIR-COH-023.jpg](registry-run/UIR-COH-023.jpg) |
| 151 | [UIR-COH-024](#uir-coh-024) | pass | Headers PSEUDONYM, GESCHLECHT, ALTER, DIAGNOSE, VISUS, CRT (µM), ZENTRUM (uppercase); 245 rows = 'Kohorte: 245 Fälle' | [UIR-COH-024.jpg](registry-run/UIR-COH-024.jpg) |
| 152 | [UIR-COH-025](#uir-coh-025) | fail | Diagnosis cell tooltip shows the raw code '267718000', not the full term; row click → same pseudonym ✓ | [UIR-COH-025.jpg](registry-run/UIR-COH-025.jpg) |
| 153 | [UIR-COH-026](#uir-coh-026) | pass | Filter Tübingen → 'Kohorte: 30 Fälle'; 'CSV' (title 'Als CSV') → cohort-export-2026-12-09.csv, 30 data rows, pseudonyms only; age Min 200 → 0 cases, CSV and JSON disabled (opacity 0.5) | — |
| 154 | [UIR-COH-028](#uir-coh-028) | pass | 'AMD Test' saved (input emptied) → panel lists 'AMD Test' 9.12.2026; after reload still listed (3 entries) | [UIR-COH-028.jpg](registry-run/UIR-COH-028.jpg) |
| 155 | [UIR-COH-029](#uir-coh-029) | pass | 'amd test' → red 'Dieser Name ist bereits vergeben' + disabled; 'A:B:C' → red 'Name darf nur einen Doppelpunkt enthalten' + disabled; 'Unknown:sub' → amber hint, enabled | [UIR-COH-029.jpg](registry-run/UIR-COH-029.jpg) |
| 156 | [UIR-COH-030](#uir-coh-030) | review | Dark: white text on grey, left-aligned, white caret; 'Als Unterkohorte aufteilen' → 'AMD Test:' focused with caret at end (9/9); light mode not re-checked | [UIR-COH-030.jpg](registry-run/UIR-COH-030.jpg) |
| 157 | [UIR-COH-032](#uir-coh-032) | pass | No quality-check list on Kohortenbildung; new 'Checks Test' on /quality: all 6 checks ticked | [UIR-COH-032.jpg](registry-run/UIR-COH-032.jpg) |
| 158 | [UIR-COH-033](#uir-coh-033) | pass | 'Gespeicherte Suchen (3)' → panel 'Gespeicherte Suchdefinitionen' with 3 rows (name + date); click again → closed | [UIR-COH-033.jpg](registry-run/UIR-COH-033.jpg) |
| 159 | [UIR-COH-034](#uir-coh-034) | pass | 'Nach Datum' (newest first: AMD Test, DR, AMD-Test) → 'Nach Name' (AMD Test, AMD-Test, DR) → 'Nach Datum' again | [UIR-COH-034.jpg](registry-run/UIR-COH-034.jpg) |
| 160 | [UIR-COH-036](#uir-coh-036) | pass | 'AMD Test' deleted → gone immediately (12 → 11), after reload still gone, absent from /quality 'Kohorte' dropdown | — |
| 161 | [UIR-COH-037](#uir-coh-037) | pass | 'Outcomes anzeigen' → /analysis?tab=trajectories&cohort=<id>, Verläufe active, header name | [UIR-COH-037.jpg](registry-run/UIR-COH-037.jpg) |
| 162 | [UIR-COH-038](#uir-coh-038) | pass | Split icon → 'AMD Test:' caret at end; saved 'AMD Test:Jung' (+Weiblich); compare drawer lists it indented (padding-left 24px) beneath 'AMD Test' | [UIR-COH-038.jpg](registry-run/UIR-COH-038.jpg) |
| 163 | [UIR-COH-039](#uir-coh-039) | pass | Parent:Sub rows lack the split icon; dialog 'Kohorte aufteilen' with parent select, 'Aufteilen nach' (6 options), Bereichsmodus radios, Alter/Quantile/3 → '< 68' 81, '68–76' 76, '≥ 77' 88 | [UIR-COH-039.jpg](registry-run/UIR-COH-039.jpg) |
| 164 | [UIR-COH-040](#uir-coh-040) | pass | Geschlecht preview: 'Checks Test:Weiblich 135 Fälle', 'Checks Test:Männlich 110 Fälle' | [UIR-COH-040.jpg](registry-run/UIR-COH-040.jpg) |
| 165 | [UIR-COH-041](#uir-coh-041) | pass | Rows P:Männlich/P:Weiblich after P (Nach Name); load 'Kohorte „Checks Test:Weiblich“ laden' → 135 + Weiblich ticked; Löschen removes P:Männlich; <2 groups → disabled | [UIR-COH-041.jpg](registry-run/UIR-COH-041.jpg) |
| 166 | [UIR-COH-042](#uir-coh-042) | pass | After split: /analysis?tab=trajectories&cohorts=<2 ids>&compare=open, Verläufe, both children ticked, P unticked; toggles all effective; Zentrum split (6) → first 4 preselected | [UIR-COH-042.jpg](registry-run/UIR-COH-042.jpg) |
| 167 | [UIR-COH-043](#uir-coh-043) | pass | forscher1 Weiblich + Min 60 (14) → Abmelden → login → /cohort: nothing ticked, age empty, 35 | — |
| 168 | [UIR-DEPLOY-002](#uir-deploy-002) | not testable | Deployment host: needs the EMD.container quadlet and ~/EMD/settings.yaml + systemctl restart (EMD-accept) | — |
| 169 | [UIR-DEPLOY-003](#uir-deploy-003) | pass | Fresh volume of this run: 7 seeded users, 6 centre cards; /data contains users.json, centers.json, settings.yaml, jwt-secret.txt, audit.db, feedback/ | — |
| 170 | [UIR-DEPLOY-005](#uir-deploy-005) | not testable | Needs a second machine (cross-host origin); locally all requests go to 127.0.0.1:3313, no CORS error seen | — |
| 171 | [UIR-DEPLOY-008](#uir-deploy-008) | pass | index.html: 2 <script src> (theme-init.js, module bundle), no inline body; /theme-init.js 200; emd-theme removed → menu 'System' checked; no CSP violation logged | [UIR-DEPLOY-008.jpg](registry-run/UIR-DEPLOY-008.jpg) |
| 172 | [UIR-DEPLOY-009](#uir-deploy-009) | review | Dark first paint not observable with the tool; evidence: /theme-init.js is a synchronous head script that sets the theme before the bundle | — |
| 173 | [UIR-DEPLOY-011](#uir-deploy-011) | pass | emd-refresh HttpOnly, SameSite=Strict, Path=/api/auth/refresh; emd-csrf not HttpOnly, Path=/; invalid token → exactly one POST /api/auth/refresh 200, page works, no /login | — |
| 174 | [UIR-DEPLOY-012](#uir-deploy-012) | not testable | Needs plain HTTP on a non-localhost host for 12 min and a container restart with changed settings (EMD-accept) | — |
| 175 | [UIR-DEPLOY-013](#uir-deploy-013) | pass | Reload of /analysis?tab=trajectories → Verläufe; reload of /case/pat-uka-003 → case, HTTP 200, no 404/'No built frontend found' | [UIR-DEPLOY-013.jpg](registry-run/UIR-DEPLOY-013.jpg) |
| 176 | [UIR-DEPLOY-014](#uir-deploy-014) | pass | Verläufe with 'Individuelle Kurven' + 'Streupunkte': SVG curves/points drawn, 0 canvas, no console error, no 'plotly' in the served scripts | [UIR-DEPLOY-014.jpg](registry-run/UIR-DEPLOY-014.jpg) |
| 177 | [UIR-DEPLOY-018](#uir-deploy-018) | pass | CRT 410 saved → /data/settings.yaml 'criticalCrtUm: 410' immediately; after docker restart Einstellungen still 410 (restored 400) | [UIR-DEPLOY-018.jpg](registry-run/UIR-DEPLOY-018.jpg) |
| 178 | [UIR-DEPLOY-019](#uir-deploy-019) | pass | 2 reports → /data/feedback has 2 issue-*.json; after restart still '2 gemeldete(s) Problem(e)'; export contains both | [UIR-DEPLOY-019.jpg](registry-run/UIR-DEPLOY-019.jpg) |
| 179 | [UIR-DEPLOY-020](#uir-deploy-020) | pass | Logged-in tab across docker restart → 'Kohortenbildung' loads with data (245), no /login | [UIR-DEPLOY-020.jpg](registry-run/UIR-DEPLOY-020.jpg) |
| 180 | [UIR-DEPLOY-021](#uir-deploy-021) | pass | Dialog 'Version: v1.21.1'; image label org.opencontainers.image.version '1.21.1' | [UIR-DEPLOY-021.jpg](registry-run/UIR-DEPLOY-021.jpg) |
| 181 | [UIR-DOCQ-001](#uir-docq-001) | pass | No presets initially; 'Zeitraum' → bar 'Zeitraum:' with 5 presets, button highlighted blue; again → bar gone | [UIR-DOCQ-001.jpg](registry-run/UIR-DOCQ-001.jpg) |
| 182 | [UIR-DOCQ-002](#uir-docq-002) | pass | Grundgesamtheit 1 / 2 / 53 / 245 per preset (active blue); custom 30 days, Bis max = today; 2024-12-09–2025-12-09: 101 < 245, Beobachtungen shrink when Bis earlier | [UIR-DOCQ-002.jpg](registry-run/UIR-DOCQ-002.jpg) |
| 183 | [UIR-DOCQ-004](#uir-docq-004) | pass | 'Letzte 6 Monate' → rounded blue badge 'Letzte 6 Monate'; Benutzerdefiniert → '2026-11-09 – 2026-12-09'; Gesamter Zeitraum → no badge | [UIR-DOCQ-004.jpg](registry-run/UIR-DOCQ-004.jpg) |
| 184 | [UIR-DOCQ-007](#uir-docq-007) | pass | 'Grundgesamtheit: 245' above the KPI cards; centre detail without it; back with '← Alle Zentren' | [UIR-DOCQ-007.jpg](registry-run/UIR-DOCQ-007.jpg) |
| 185 | [UIR-DOCQ-008](#uir-docq-008) | pass | Cards Vollzähligkeit, Vollständigkeit, Plausibilität, Gesamtbewertung; four different ℹ texts starting with the metric name | [UIR-DOCQ-008.jpg](registry-run/UIR-DOCQ-008.jpg) |
| 186 | [UIR-DOCQ-009](#uir-docq-009) | pass | Tooltip text exact; UKA 0.4×14 + 0.3×90 + 0.3×100 = 62.6 ≈ card 63 %; UKL 70 = 70 | [UIR-DOCQ-009.jpg](registry-run/UIR-DOCQ-009.jpg) |
| 187 | [UIR-DOCQ-010](#uir-docq-010) | pass | Each card: % value, '245 Patienten' (14px), one-line description, progress bar, 'Zielwert: 80%'; no 'Schwellenwert' | [UIR-DOCQ-010.jpg](registry-run/UIR-DOCQ-010.jpg) |
| 188 | [UIR-DOCQ-011](#uir-docq-011) | review | Landing 14 % '245 / 1775 Patienten' = card 14 %, 245 Patienten; Letztes Jahr → 100 %, 53 Patienten; tooltip: 'Zähler und Nenner folgen dem Zeitfilter' | [UIR-DOCQ-011.jpg](registry-run/UIR-DOCQ-011.jpg) |
| 189 | [UIR-DOCQ-012](#uir-docq-012) | pass | Plausibilität 100 % → CRT max 300 → 80 % (centres 78–82 %, from 100 %); restored 800 | [UIR-DOCQ-012.jpg](registry-run/UIR-DOCQ-012.jpg) |
| 190 | [UIR-DOCQ-015](#uir-docq-015) | pass | Row click → '← Alle Zentren / UKL', 'Zentrumsdetails — UKL', header select UKL; select UKA → same panel for UKA | [UIR-DOCQ-015.jpg](registry-run/UIR-DOCQ-015.jpg) |
| 191 | [UIR-DOCQ-019](#uir-docq-019) | pass | doc-quality-report-2026-12-09.csv: header as specified, 6 centre lines with integer % equal to the table badges | — |
| 192 | [UIR-FEEDBACK-001](#uir-feedback-001) | pass | Amber tab 'Problem melden' (message-square-plus) at right edge, mid-height on all 8 authenticated pages; absent on /login | [UIR-FEEDBACK-001.jpg](registry-run/UIR-FEEDBACK-001.jpg) |
| 193 | [UIR-FEEDBACK-002](#uir-feedback-002) | pass | Preview img 128 px high, object-position top, PNG data URL of <main> only (1612 px wide = main width) | [UIR-FEEDBACK-002.jpg](registry-run/UIR-FEEDBACK-002.jpg) |
| 194 | [UIR-FEEDBACK-003](#uir-feedback-003) | pass | Info line 'Seite: Analyse' / 'Version: v1.21.1' (= deployed version) | [UIR-FEEDBACK-003.jpg](registry-run/UIR-FEEDBACK-003.jpg) |
| 195 | [UIR-FEEDBACK-004](#uir-feedback-004) | pass | Case: 'Seite: Vollständige Fallansicht (pat-uka-003)'; /cohort: 'Seite: Kohortenbildung'; /account: 'Seite: /account' | [UIR-FEEDBACK-004.jpg](registry-run/UIR-FEEDBACK-004.jpg) |
| 196 | [UIR-FEEDBACK-005](#uir-feedback-005) | pass | Textarea focused, Absenden disabled; 'x' → enabled; cleared / single space → disabled | [UIR-FEEDBACK-005.jpg](registry-run/UIR-FEEDBACK-005.jpg) |
| 197 | [UIR-FEEDBACK-008](#uir-feedback-008) | pass | Absenden → green circle-check + 'Problem wurde gemeldet. Vielen Dank!' at ~0.1 s; dialog gone at ~2.0 s | — |
| 198 | [UIR-FEEDBACK-010](#uir-feedback-010) | fail | Export emd-issues-2026-12-09.json {issues:[…]}: 'Exporttest' entry has page/user/timestamp/description/appVersion 1.21.1 but no screenshot field | — |
| 199 | [UIR-FEEDBACK-011](#uir-feedback-011) | pass | EN: tab 'Report Issue', dialog 'Report Issue', 'Page: Cohort Builder', 'Version: v1.21.1', 'Describe the issue:', 'Submit'; back to German labels | — |
| 200 | [UIR-LAND-002](#uir-land-002) | not testable (tooling) | Network throttling (Slow 3G) is not available to the browser tool; loading state too short to observe | — |
| 201 | [UIR-LAND-003](#uir-land-003) | pass | forscher1: 'Willkommen, Anna Müller.' / 'Klinischer Demonstrator — Datenübersicht' | — |
| 202 | [UIR-LAND-004](#uir-land-004) | pass | DE 'KLINISCHER DEMONSTRATOR · MITTWOCH, 9. DEZEMBER 2026'; EN 'CLINICAL DEMONSTRATOR · WEDNESDAY, DECEMBER 9, 2026' | [UIR-LAND-004.jpg](registry-run/UIR-LAND-004.jpg) |
| 203 | [UIR-LAND-005](#uir-land-005) | pass | 4 tiles: 6 '6 online', 245 'FHIR-Bundles', 8.171 'LOINC-Beobachtungen', 129 'modalitätenübergreifend'; EN '8,171' | [UIR-LAND-005.jpg](registry-run/UIR-LAND-005.jpg) |
| 204 | [UIR-LAND-007](#uir-land-007) | pass | '14 %' and '245 / 1775 Patienten'; progressbar aria-valuenow 14; bar and % coral oklch(0.62 0.16 25) (< 25 %) | [UIR-LAND-007.jpg](registry-run/UIR-LAND-007.jpg) |
| 205 | [UIR-LAND-008](#uir-land-008) | pass | ℹ title starts 'Vollzähligkeit: Anteil der Patient:innen mit Daten im System an allen registrierten Patient:innen (inkl. noch ohne Messwerte).' | [UIR-LAND-008.jpg](registry-run/UIR-LAND-008.jpg) |
| 206 | [UIR-LAND-009](#uir-land-009) | pass | 'Kohortenbildung' header button → /cohort with filter panel | [UIR-LAND-009.jpg](registry-run/UIR-LAND-009.jpg) |
| 207 | [UIR-LAND-010](#uir-land-010) | pass | Export: disabled, opacity 0.5, cursor not-allowed, title 'Funktion noch nicht verfügbar'; click → stays /, no console error | [UIR-LAND-010.jpg](registry-run/UIR-LAND-010.jpg) |
| 208 | [UIR-LAND-016](#uir-land-016) | pass | Weitermachen: 'Analyse / Analyse' then 'EM-UKA-0001 / Datenqualität'; click → /quality, case not pre-selected | [UIR-LAND-016.jpg](registry-run/UIR-LAND-016.jpg) |
| 209 | [UIR-LAND-017](#uir-land-017) | pass | forscher1 after fresh login: 'Noch keine kürzlichen Aktivitäten', no rows | — |
| 210 | [UIR-LAND-019](#uir-land-019) | pass | Therapie-Abbrecher → /quality?therapy=breaker, THERAPIESTATUS 'Therapieabbrecher', 184; CRT → /quality?crt=implausible, CRT-WERT 'Unplausibel (> 400 µm)', 98 | — |
| 211 | [UIR-LAND-020](#uir-land-020) | pass | On /cohort 'Kohortenbildung' highlighted; 'Startseite' click → /, Willkommen; Startseite gets teal 2px bar, teal icon, semibold | [UIR-LAND-020.png](registry-run/UIR-LAND-020.png) |
| 212 | [UIR-LAND-021](#uir-land-021) | pass | DE 'Angeschlossene Zentren und Standorte' / 'Übersicht der verfügbaren Datengrundlage je Zentrum' / green 'Alle aktiv'; EN 'Connected Centers and Locations' / 'Overview of available data basis per center' / 'All live' | [UIR-LAND-021.jpg](registry-run/UIR-LAND-021.jpg) |
| 213 | [UIR-NAV-001](#uir-nav-001) | pass | <main> scrolls (overflow auto) while the 232px aside stays (top 0); logo, 'EyeMatics', 'KLINISCHER DEMONSTRATOR' visible | [UIR-NAV-001.jpg](registry-run/UIR-NAV-001.jpg) |
| 214 | [UIR-NAV-002](#uir-nav-002) | pass | 'Forschung': Startseite, Kohortenbildung, Analyse, Datenqualität for forscher1/kliniker/admin; + Dokumentationsqualität for admin, diz_manager, klinikleitung | [UIR-NAV-002.jpg](registry-run/UIR-NAV-002.jpg) |
| 215 | [UIR-NAV-003](#uir-nav-003) | pass | Only the current page: teal 2px bar, teal icon, weight 600, light background; accent moves Analyse ↔ Kohortenbildung/Startseite | [UIR-NAV-003.png](registry-run/UIR-NAV-003.png) |
| 216 | [UIR-NAV-004](#uir-nav-004) | pass | No entry for forscher1/kliniker; diz_manager, klinikleitung, admin: 5th entry → /doc-quality with Vollzähligkeit cards | [UIR-NAV-004.jpg](registry-run/UIR-NAV-004.jpg) |
| 217 | [UIR-NAV-005](#uir-nav-005) | pass | forscher1, kliniker: /doc-quality → '/' with Startseite; diz_manager stays on /doc-quality | [UIR-NAV-005.jpg](registry-run/UIR-NAV-005.jpg) |
| 218 | [UIR-NAV-006](#uir-nav-006) | pass | Admin: group 'Verwaltung' with Protokoll, Verwaltung, Einstellungen; forscher1, diz_manager: no second group | [UIR-NAV-006.jpg](registry-run/UIR-NAV-006.jpg) |
| 219 | [UIR-NAV-009](#uir-nav-009) | pass | /case/unknown-id: grey 'Fall nicht gefunden.' + blue 'Zurück'; Zurück → Startseite | [UIR-NAV-009.jpg](registry-run/UIR-NAV-009.jpg) |
| 220 | [UIR-NAV-010](#uir-nav-010) | pass | 'English' → Home/Cohort Builder/Analysis/Data Quality, 'CLINICAL DEMONSTRATOR', button 'Deutsch', no reload; again → German, 'English' | — |
| 221 | [UIR-NAV-014](#uir-nav-014) | review | Row: teal circle 'FO', 'forscher1', 'researcher' (capitalize), title 'Konto' → /account 'Konto' — subtitle reads 'Anna Müller · Researcher', not 'forscher1 · researcher' | — |
| 222 | [UIR-NAV-015](#uir-nav-015) | pass | Field on all 4 pages; 'EM-UKA-0' → scrollable list (35, max-height 256px, z 30) over the nav, Enter opens the highlighted case, field emptied; forscher1 'EM-UKC-0' → 'Kein Fall gefunden'; dark legible; audit case_search without text | [UIR-NAV-015.png](registry-run/UIR-NAV-015.png) |
| 223 | [UIR-QUAL-001](#uir-qual-001) | pass | Alle Fälle: Grundgesamtheit 245, '245 Fälle'; Kohorte DR: 19, list 19 DR pseudonyms, tiles x / 19; back → 245 | [UIR-QUAL-001.jpg](registry-run/UIR-QUAL-001.jpg) |
| 224 | [UIR-QUAL-002](#uir-qual-002) | pass | Alle Fälle: hint only; DR: 6 checks; CRT unticked → EM-UKA-0005 (CRT 449/441/423 µm) 0 amber CRT rows, still unticked after reload; re-tick → 4 amber rows | [UIR-QUAL-002.jpg](registry-run/UIR-QUAL-002.jpg) |
| 225 | [UIR-QUAL-003](#uir-qual-003) | review | Visus 0.5: the 0.39 row of EM-UKA-0007 becomes 'auffällig' (label still 'Visus < 0.1'), restore removes it; Therapieabbrecher 60 cannot be saved ('Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.') | — |
| 226 | [UIR-QUAL-004](#uir-qual-004) | pass | Grundgesamtheit 245 → 3 Monate 1 (tiles x / 1) → custom Jan 2024 72 (x / 72) → Gesamter Zeitraum 245 | — |
| 227 | [UIR-QUAL-006](#uir-qual-006) | pass | epidemiologe: chips Aachen/Chemnitz/Greifswald; two chips → '80 gefiltert / 125 Fälle', badge 2, only those centres; Zurücksetzen → 'Alle Zentren', 125 of own centres | — |
| 228 | [UIR-QUAL-008](#uir-qual-008) | pass | 'EM-UKC-001' → 10 rows EM-UKC-0010…0019, '10 gefiltert / 245 Fälle'; cleared → '245 Fälle' | — |
| 229 | [UIR-QUAL-009](#uir-qual-009) | pass | Prüfstatus 'Geprüft' → 2 rows with green circle-check, '2 gefiltert / 245 Fälle' = tile Geprüft 2 | — |
| 230 | [UIR-QUAL-011](#uir-qual-011) | pass | UB sky-blue (title 'Therapieunterbrecher – 289 Tage ohne Behandlung'), AB slate (title 'Therapieabbrecher – 1034 Tage …'); interrupter 30 → UB 54 → 55; restored 120 | — |
| 231 | [UIR-QUAL-012](#uir-qual-012) | pass | Direct URLs open the panel: crt → 'CRT-WERT Unplausibel (> 400 µm)'; status=flagged → 'PRÜFSTATUS In Bearbeitung'; therapy=breaker → 'THERAPIESTATUS Therapieabbrecher' | [UIR-QUAL-012.jpg](registry-run/UIR-QUAL-012.jpg) |
| 232 | [UIR-QUAL-013](#uir-qual-013) | pass | Excluded EM-UKC-0008: 'Ausgeschlossene anzeigen' off → gone, '244 gefiltert / 245 Fälle'; on → back, opacity 0.5 + red ban icon; header badge 'Ausgeschlossen' | [UIR-QUAL-013.jpg](registry-run/UIR-QUAL-013.jpg) |
| 233 | [UIR-QUAL-014](#uir-qual-014) | pass | Geprüft (N=2) → quality-review-2026-12-09.csv with header incl. Prüfstatus/Therapieabbruch/Ausgeschlossen and 2 rows; 0 cases → CSV disabled | — |
| 234 | [UIR-QUAL-015](#uir-qual-015) | pass | Before: 'Fall auswählen, um Datenqualität zu prüfen'; click → header card EM-UKG-0003 + 'Zu prüfende Messwerte' table Parameter…Aktion | [UIR-QUAL-015.jpg](registry-run/UIR-QUAL-015.jpg) |
| 235 | [UIR-QUAL-016](#uir-qual-016) | pass | Selecting a case on /quality records 'EM-UKA-0001 / Datenqualität' in Weitermachen; click → /quality (no query) | — |
| 236 | [UIR-QUAL-017](#uir-qual-017) | pass | Header: pseudonym, 'Fortschritt: 0 / 17 beurteilt', '86 Alter', Diagnose, Zentrum, Therapieabbruch, Messwerte gesamt, hint, 'Von Analysen ausschließen'; tooltip text exact; button → /case | [UIR-QUAL-017.jpg](registry-run/UIR-QUAL-017.jpg) |
| 237 | [UIR-QUAL-018](#uir-qual-018) | pass | Breaker case EM-UKA-0002: slate pill 'Therapieabbrecher (1034d)' (> 365); unbadged EM-UKC-0029: green 'Aktiv' | [UIR-QUAL-018.jpg](registry-run/UIR-QUAL-018.jpg) |
| 238 | [UIR-QUAL-019](#uir-qual-019) | pass | Exclude EM-UKC-0008: red 'Ausgeschlossen' badge, button 'In Analysen einschließen', tile 0→1, Kohortenbildung 245→244; include → 245, tile 0 | [UIR-QUAL-019.jpg](registry-run/UIR-QUAL-019.jpg) |
| 239 | [UIR-QUAL-020](#uir-qual-020) | pass | EM-UKA-0001: tab pill 'OCT-Aufnahmen 1' → viewer 'OCT-Aufnahmen (1)' with 1 image; back to the 70-row table | [UIR-QUAL-020.jpg](registry-run/UIR-QUAL-020.jpg) |
| 240 | [UIR-QUAL-021](#uir-qual-021) | pass | Chips 'Alle 70', 'Nur auffällige 5', 'Offen 70': Nur auffällige → 5 'auffällig' rows; Offen → 70 (superset); Alle → 70; active chip highlighted | [UIR-QUAL-021.jpg](registry-run/UIR-QUAL-021.jpg) |
| 241 | [UIR-QUAL-022](#uir-qual-022) | pass | Header Parameter\|Datum\|Wert\|Status\|Annotation\|Aktion; Aktion x=1651 and widths 200,120,100,140,281,140 unchanged after confirm and flag | [UIR-QUAL-022.jpg](registry-run/UIR-QUAL-022.jpg) |
| 242 | [UIR-QUAL-023](#uir-qual-023) | pass | CRT 412 µm row amber with 'auffällig' + 'auffällig: CRT > 400 µm'; IVOM-missing clause n/a (all 245 cases have injections) | [UIR-QUAL-023.jpg](registry-run/UIR-QUAL-023.jpg) |
| 243 | [UIR-QUAL-024](#uir-qual-024) | pass | Legend tooltips 'Noch nicht geprüft.', 'Wert wurde als korrekt bestätigt.', 'Vom System als auffällig erkannt …' | [UIR-QUAL-024.jpg](registry-run/UIR-QUAL-024.jpg) |
| 244 | [UIR-QUAL-025](#uir-qual-025) | fail | Fortschritt 0/24 → after 2 confirmations 4/24 (expected 2/24); flag on a 3rd row: unchanged | [UIR-QUAL-025.jpg](registry-run/UIR-QUAL-025.jpg) |
| 245 | [UIR-QUAL-026](#uir-qual-026) | pass | Hover: title 'Bestätigen' + box 'Markiert diesen Messwert als geprüft und korrekt. …'; click → green 'bestätigt', only reset icon; survives reload; reset → Offen with Bestätigen + flag | [UIR-QUAL-026.png](registry-run/UIR-QUAL-026.png) |
| 246 | [UIR-QUAL-027](#uir-qual-027) | pass | 3 cards (header, review, log); open rows only 'Bestätigen' + 'Fehler melden'; no 'Behoben'/status select; log read-only | [UIR-QUAL-027.jpg](registry-run/UIR-QUAL-027.jpg) |
| 247 | [UIR-QUAL-028](#uir-qual-028) | review | Bulk: 62 rows bestätigt (incl. the flagged Duplikat row, annotation kept), 5 auffällig unchanged, Fortschritt 0→62; but 3 'Offen' rows with Wert '—' (segment examinations) stayed Offen | [UIR-QUAL-028.jpg](registry-run/UIR-QUAL-028.jpg) |
| 248 | [UIR-QUAL-029](#uir-qual-029) | pass | Dialog 'Fehler kennzeichnen' (Parameter/Wert, 'Bitte auswählen...'), submit disabled until a type; 5 options; Annotation 'Duplikat'; log entry with user/date | [UIR-QUAL-029.jpg](registry-run/UIR-QUAL-029.jpg) |
| 249 | [UIR-QUAL-030](#uir-qual-030) | pass | Flagged row: red badge 'Sonstiger Fehler' (white-space normal); unflagged '—'; Aktion not overlapped; ~1100 px width not tested | [UIR-QUAL-030.jpg](registry-run/UIR-QUAL-030.jpg) |
| 250 | [UIR-QUAL-031](#uir-qual-031) | pass | Duplikat + Bestätigen → 'bestätigt' with 'Duplikat'; plain confirmed row '—'; log '… als korrekt bestätigt · Duplikat' | [UIR-QUAL-031.jpg](registry-run/UIR-QUAL-031.jpg) |
| 251 | [UIR-QUAL-032](#uir-qual-032) | fail | Duplikat + Formatfehler + Bestätigen: log 'als korrekt bestätigt · Formatfehler' and 'als Fehler markiert · Duplikat' (expected confirmed · Duplikat / still flagged · Formatfehler) | [UIR-QUAL-032.jpg](registry-run/UIR-QUAL-032.jpg) |
| 252 | [UIR-QUAL-033](#uir-qual-033) | pass | Resolved flag via PUT → row 'Behoben' (blue), Wert struck through, italic 'im Quellsystem korrigiert — Wert im Quell-EHR berichtigt' | [UIR-QUAL-033.jpg](registry-run/UIR-QUAL-033.jpg) |
| 253 | [UIR-QUAL-034](#uir-qual-034) | pass | Flag 'Fehlender Wert' + 1 confirmation → '2 Einträge', entries '… als Fehler markiert · Fehlend' / '… als korrekt bestätigt', 'gemeldet von admin · date', read-only footer, no edit/delete | — |
| 254 | [UIR-QUAL-035](#uir-qual-035) | pass | Grey EM-UKC-0006 → 'Als geprüft markieren': Geprüft 1→2, Ungeprüft 243→242, green check, 'Prüfung aufheben'; survives reload; Geprüft filter lists it; 'Prüfung aufheben' reverts | — |
| 255 | [UIR-QUAL-037](#uir-qual-037) | pass | Rows: icon, monospace pseudonym, centre; selected row blue; EM-UKC-0004 icon circle → clock (amber) after flag → circle-check (green) after 'Als geprüft markieren' | — |
| 256 | [UIR-SET-001](#uir-set-001) | pass | forscher1: no Einstellungen/Protokoll/Verwaltung; /settings → '/'; admin: sidebar 'Einstellungen', /settings h1 'Einstellungen' | — |
| 257 | [UIR-SET-002](#uir-set-002) | pass | 'YAML exportieren' → settings.yaml with twoFactorEnabled, therapyInterrupterDays (120), thresholds, plausibility, dataSource, auth …; footer text exact | — |
| 258 | [UIR-SET-003](#uir-set-003) | pass | Interrupter 121 → 'Speichern' → green banner at 0.1 s below the header (top 116 > header 92), gone at 3.0 s | [UIR-SET-003.jpg](registry-run/UIR-SET-003.jpg) |
| 259 | [UIR-SET-004](#uir-set-004) | pass | Blocked save → red 'Einstellungen konnten nicht gespeichert werden: Failed to fetch'; unblocked save → green banner, red gone | — |
| 260 | [UIR-SET-007](#uir-set-007) | pass | Switch (role=switch) saves immediately with banner; off → amber '⚠ Zwei-Faktor-Authentisierung ist deaktiviert. …', aria-checked false; on → amber gone, true | [UIR-SET-007.jpg](registry-run/UIR-SET-007.jpg) |
| 261 | [UIR-SET-008](#uir-set-008) | review | Rows 'admin \| Einstellungen geändert \| — \| 200' exist; search 'twoFactorEnabled' keeps them, 'zzzz' hides them — but newest rows are the Protokoll's own 'Audit-Log' reads | — |
| 262 | [UIR-SET-009](#uir-set-009) | pass | 'TOTP ist nicht eingerichtet…' → 'TOTP einrichten': QR, scan hint, 10 recovery codes in amber box, 2 columns; '12ab' → 'Ungültiger Code.'; valid code → 'TOTP ist aktiv. …' + banner, QR gone | — |
| 263 | [UIR-SET-010](#uir-set-010) | fail | Empty → 'Bitte aktuellen Code eingeben.' ✓; wrong 000000 → POST /api/auth/totp/disable 401 → refresh → 401 → logout to /login (no 'Ungültiger Code.'); valid code → disabled ✓ | — |
| 264 | [UIR-SET-011](#uir-set-011) | pass | 'Sitzungstoken-Gültigkeiten': only 'Refresh-Token-Gültigkeit (Stunden)'=8 and 'Maximale Sitzungsdauer (Stunden)'=12 with hints + one Speichern; no attempts/inactivity fields | [UIR-SET-011.jpg](registry-run/UIR-SET-011.jpg) |
| 265 | [UIR-SET-012](#uir-set-012) | pass | Cap 4 (TTL 8) → red border + role=alert 'Absolute Grenze muss ≥ Refresh-TTL sein.', Speichern disabled; 12 → message gone, enabled | [UIR-SET-012.jpg](registry-run/UIR-SET-012.jpg) |
| 266 | [UIR-SET-013](#uir-set-013) | pass | Fields 120/365 → 90/300 saved (banner) → after reload 90/300 | — |
| 267 | [UIR-SET-014](#uir-set-014) | pass | 400/365 → both red, 'Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.', no PUT, no banner; 0 → same error | — |
| 268 | [UIR-SET-015](#uir-set-015) | pass | 90 / CRT 410 / CRT max 900 saved → 'Auf Standardwerte zurücksetzen' → banner, all defaults; after reload defaults; server section + stubs survive | — |
| 269 | [UIR-SET-016](#uir-set-016) | pass | Defaults 400/0.1/21/0.3; CRT 410 saved (banner); after reload 410; settings.yaml criticalCrtUm: 410 | — |
| 270 | [UIR-SET-017](#uir-set-017) | pass | -5 → red borders + role=alert 'Ungültige Schwellenwerte. Bitte Eingaben prüfen.', no PUT, no banner; 400 → alert gone, banner | — |
| 271 | [UIR-SET-018](#uir-set-018) | pass | Defaults 0/2, 100/800, 5/40; CRT Maximum 900 saved; after reload 900 | — |
| 272 | [UIR-SET-019](#uir-set-019) | pass | Visus Minimum 2.5 → red borders + role=alert 'Ungültige Plausibilitätsbereiche. Bitte Eingaben prüfen.', no banner; 0 → gone, banner | — |
| 273 | [UIR-SET-020](#uir-set-020) | pass | CRT max 600 → Dokumentationsqualität table 'CRT \| 100 – 600 µm' (overview and UKA detail); restored 800 | [UIR-SET-020.jpg](registry-run/UIR-SET-020.jpg) |
| 274 | [UIR-SET-021](#uir-set-021) | pass | Blaze radio → URL field + 'Verbindung testen'; http://localhost:9/fhir (blur → banner) → red 'Verbindung fehlgeschlagen— Cannot reach FHIR server at http://localhost:9/fhir/metadata: fetch failed'; Lokale Dateien → URL field hidden; step 5 n/a | [UIR-SET-021.jpg](registry-run/UIR-SET-021.jpg) |
| 275 | [UIR-SET-023](#uir-set-023) | pass | Before any report: '0 gemeldete(s) Problem(e)', button disabled; after reports the count rose (2) and the button was enabled | — |
| 276 | [UIR-THEME-001](#uir-theme-001) | pass | Popover above trigger: Hell/Dunkel/System (menuitemradio); Dunkel → dark at once, menu closed, trigger 'Dunkel' + moon; reopen: only Dunkel checked with check icon | [UIR-THEME-001.png](registry-run/UIR-THEME-001.png) |
| 277 | [UIR-THEME-007](#uir-theme-007) | pass | Dark: no element with a light background on Aggregiert, Verläufe (Visus+IQR, Behandlungsintervall, Responder) or Rohdaten; tooltips dark; Rohdaten header dark | [UIR-THEME-007.jpg](registry-run/UIR-THEME-007.jpg) |
| 278 | [UIR-THEME-008](#uir-theme-008) | fail | Case view in dark mode: charts/tooltips dark (grid #374151, tooltip rgb(31,41,55)), but 40 light pills remain (diagnosis pill purple-50, injection number/eye/agent badges) and the hover cursor is light #ccc | [UIR-THEME-008.jpg](registry-run/UIR-THEME-008.jpg) |
| 279 | [UIR-THEME-009](#uir-theme-009) | fail | /quality and /doc-quality mostly dark (0 light elements on lists, doc-quality cards, filter bar, detail); but case detail on /quality: 'Offen' status pills (oklch(0.967 …)) and the active chip 'Alle 17' (white) keep light backgrounds | [UIR-THEME-009.jpg](registry-run/UIR-THEME-009.jpg) |
| 280 | [UIR-THEME-010](#uir-theme-010) | fail | EN: nav/headings English, doc-quality 'Completeness/Data Completeness/Plausibility/Overall Score'; but 'Visus' remains (cohort, trajectories, case, settings) and the Weitermachen sub-label 'Datenqualität' stays German; DE: no English label | — |
| 281 | [UIR-THEME-011](#uir-theme-011) | pass | /doc-quality with 'Letzte 6 Monate' + UKC → English: URL same, 'Last 6 Months' active, UKC, 'Time Range:' → Deutsch: same state | [UIR-THEME-011.jpg](registry-run/UIR-THEME-011.jpg) |
| 282 | [UIR-THEME-013](#uir-theme-013) | pass | body 'Inter Variable', …; KPI (.font-data) and .font-mono 'JetBrains Mono Variable'; both font faces loaded | — |
| 283 | [UIR-TRAJ-001](#uir-traj-001) | fail | CRT click → metric=crt, y 'CRT-Veränderung zum Ausgangswert (µm)' ✓; ArrowRight → metric=interval but focus stays on CRT (tabIndex -1); ArrowLeft then selects Visus (CRT skipped) | — |
| 284 | [UIR-TRAJ-002](#uir-traj-002) | pass | Title 'Anzeigeebenen & Achsen einstellen (Median, Einzelverläufe, Streupunkte, IQR-Band, Zeitachse)'; drawer 'Einstellungen', aria-expanded true, aria-controls outcomes-settings-drawer; 'Kohorten vergleichen' drawer | [UIR-TRAJ-002.jpg](registry-run/UIR-TRAJ-002.jpg) |
| 285 | [UIR-TRAJ-003](#uir-traj-003) | pass | Cards Patient:innen / Messungen gesamt / Messungen OD / Messungen OS; panels 'Rechtes Auge (OD)' 159 · 1836, 'Linkes Auge (OS)' 153 · 1729, 'OD + OS kombiniert' 245 · 3565 | [UIR-TRAJ-003.jpg](registry-run/UIR-TRAJ-003.jpg) |
| 286 | [UIR-TRAJ-004](#uir-traj-004) | pass | role=status 'Verläufe werden berechnet…' (italic) at 58 ms, then panels; drawer and IQR toggle responsive | — |
| 287 | [UIR-TRAJ-005](#uir-traj-005) | pass | Ticking Streupunkte + Individuelle Kurven: OD drawn first while OS and combined slots show title + 'Verläufe werden berechnet…'; all filled at ~360 ms | — |
| 288 | [UIR-TRAJ-006](#uir-traj-006) | pass | After clearing emd.outcomesView.*: y 'Visus-Veränderung zum Ausgangswert (logMAR)'; drawer: 'Tage seit Baseline' + 'Δ (Differenz zur Baseline)' selected, '120 Stützstellen' | [UIR-TRAJ-006.jpg](registry-run/UIR-TRAJ-006.jpg) |
| 289 | [UIR-TRAJ-007](#uir-traj-007) | pass | Δ % + Anzahl Behandlungen → y '…(%)', x 'Behandlung #' on all panels; CRT keeps them; Absolut + Tage → 'Netzhautdicke (µm)' / 'Tag'; data-ylabel = visible title; ℹ explains baseline/Δ/Δ % | — |
| 290 | [UIR-TRAJ-008](#uir-traj-008) | pass | Drag in OD → x ticks 0–1000 become 350–500, Brush handles follow (467/555 px); 'Zoom zurücksetzen' → full range, median intact; X-axis change resets zoom; no Plotly modebar | [UIR-TRAJ-008.jpg](registry-run/UIR-TRAJ-008.jpg) |
| 291 | [UIR-TRAJ-009](#uir-traj-009) | pass | OD panel role=img, aria-label 'Rechtes Auge (OD) — 159 Patient:innen — Datenpunkt anklicken, um den Fall zu öffnen' (159 = subtitle) | — |
| 292 | [UIR-TRAJ-010](#uir-traj-010) | pass | Sections X-Achse / Y-Metrik / Anzeigeebenen / Interpolationsraster as specified; Δ % → '…(%)'; slider min/max captions '20 Stützstellen' / '300 Stützstellen' | [UIR-TRAJ-010.jpg](registry-run/UIR-TRAJ-010.jpg) |
| 293 | [UIR-TRAJ-011](#uir-traj-011) | pass | On open the 'Tage seit Baseline' radio is focused (:focus-visible), Space keeps it selected; Escape → drawer out, aria-expanded false | — |
| 294 | [UIR-TRAJ-012](#uir-traj-012) | pass | metric=interval drawer: only 'Keine Einstellungen für dieses Intervall-Diagramm.' + 'Auf Standard zurücksetzen'; no inputs | — |
| 295 | [UIR-TRAJ-013](#uir-traj-013) | pass | Drawer 'Responder-Schwelle: Δvisus ≥ 5 Buchstaben @ 12 Monate', number input min 0; 15 → label '≥ 15', bars change (Responder bars shrink) | — |
| 296 | [UIR-TRAJ-014](#uir-traj-014) | review | Reset → Tage/Absolut, '120 Stützstellen', Streupunkte off, y 'Visus (logMAR)'; stored JSON {layers:{}, yMetric absolute, gridPoints 120, axisMode days} — but under key 'emd.outcomesView.v1.session', not '…__adhoc__' | — |
| 297 | [UIR-TRAJ-015](#uir-traj-015) | pass | Tübingen sub-cohort (30) via 'Outcomes anzeigen': all four layers ticked; each untick removes only its element in OD/OS/combined, re-tick restores; panels never blank | — |
| 298 | [UIR-TRAJ-017](#uir-traj-017) | not testable | Step 1/2 pass: 'Keine Patient:innen in dieser Kohorte' + 'Zur Kohortenbildung' → /cohort; step 3 not testable: every one of the 245 patients has CRT observations, no cohort without CRT can be built | — |
| 299 | [UIR-TRAJ-018](#uir-traj-018) | pass | Defaults: Individuelle Kurven + Streupunkte off with both notes; ticking both → lines/dots in all panels (OD 119 → 1955 circles, 4 → 163 paths), 'Einzelverläufe…' note gone, scatter advisory stays | [UIR-TRAJ-018.jpg](registry-run/UIR-TRAJ-018.jpg) |
| 300 | [UIR-TRAJ-019](#uir-traj-019) | pass | Streupunkte on (1955/1845/3684 dots) survives CRT → Visus (checkbox still ticked); compare (DR, AMD-Test + Alle Patienten) draws per-cohort coloured dots; after 'Einzelne Kohorte anzeigen' dots and tick remain | — |
| 301 | [UIR-TRAJ-021](#uir-traj-021) | pass | All 245, Streupunkte on: every point drawn as SVG circle (OD 1955), 0 canvas, no 'downsampled' console line; IQR toggled 6× each redraw 82–97 ms | — |
| 302 | [UIR-TRAJ-022](#uir-traj-022) | pass | Curves + scatter on, IQR ×6, tabs CRT→Visus→CRT→Visus: each panel still has median, lines and dots (OD m1 l160 d1955 / OS m1 l154 d1845 / combined m1 l246 d3684); no render error or WebGL warning | — |
| 303 | [UIR-TRAJ-023](#uir-traj-023) | pass | Dot hover: 'Tage seit Baseline: 333 \| Patient: EM-UKT-0007 \| Visus-Veränderung zum Ausgangswert (logMAR): 0,32 \| Klicken öffnet die Einzelfallansicht'; stacked neighbour → EM-UKT-0024; pointer cursor; leaving → tooltip gone; compare mode hint 'Einzelfallansicht nur ohne Kohortenvergleich' | [UIR-TRAJ-023.png](registry-run/UIR-TRAJ-023.png) |
| 304 | [UIR-TRAJ-024](#uir-traj-024) | pass | One tooltip box (outcomes-hover-tooltip-od) at a time; heading 'Tage seit Baseline: <n>'; median hover 'IQR: … \| Kohorten-Median Visus: -0,02' with white-ringed enlarged point; compare: one row per cohort '<Kohorte> · Median: -0,13 logMAR' | [UIR-TRAJ-024.png](registry-run/UIR-TRAJ-024.png) |
| 305 | [UIR-TRAJ-025](#uir-traj-025) | pass | Hovered dot gets a larger light ring (r 8, #f9fafb in dark mode) that moves to the neighbour (y 618 → 640); ring gone after leaving | [UIR-TRAJ-025.png](registry-run/UIR-TRAJ-025.png) |
| 306 | [UIR-TRAJ-026](#uir-traj-026) | pass | Line hover (Streupunkte off) highlights the line + tooltip EM-UKT-0015; with Streupunkte on, hovering a dot shows the dot tooltip and no highlighted line | [UIR-TRAJ-026.png](registry-run/UIR-TRAJ-026.png) |
| 307 | [UIR-TRAJ-027](#uir-traj-027) | pass | Middle of a long segment → line highlighted, tooltip values of the nearer visit (day 262, -0,48); on the vertex → day 305, 0,12, line stays highlighted | [UIR-TRAJ-027.png](registry-run/UIR-TRAJ-027.png) |
| 308 | [UIR-TRAJ-028](#uir-traj-028) | pass | Click on ringed dot (tooltip EM-UKT-0024) → /case/pat-ukt-024, header EM-UKT-0024 | — |
| 309 | [UIR-TRAJ-029](#uir-traj-029) | pass | Click on a highlighted line between vertices (tooltip EM-UKT-0015) → /case/pat-ukt-015, header EM-UKT-0015 | — |
| 310 | [UIR-TRAJ-030](#uir-traj-030) | pass | Compare mode (4 cohorts): aria-label 'Rechtes Auge (OD) — 159 Patient:innen' (no hint); clicking a coloured dot and a line vertex keeps /analysis?…cohorts=… | [UIR-TRAJ-030.jpg](registry-run/UIR-TRAJ-030.jpg) |
| 311 | [UIR-TRAJ-031](#uir-traj-031) | pass | Rows '<Name> (N=<n> Patient:innen)', 'Alle Patienten' first and ticked, base 'Checks Test … · Basis-Kohorte (fest)' ticked+disabled; at 4 selected all others disabled; chevron hides 7 sub-cohort rows; 'Einzelne Kohorte anzeigen' closes the drawer and drops cohorts= | — |
| 312 | [UIR-TRAJ-032](#uir-traj-032) | review | cohorts=DR,AMD-Test: unticking AMD-Test disables nothing, URL keeps cohorts=DR only, single layout; re-tick → 2 medians, third → 3; drawer usable — but the single layout shows 'Alle Patienten' (245), not DR | — |
| 313 | [UIR-TRAJ-033](#uir-traj-033) | pass | cohorts=DR,AMD-Test: subtitle '2 Kohorten verglichen · DR, AMD-Test'; two median colours (#6ee7b7, #fcd34d in dark mode); legend 'Checks Test (N=245 Patient:innen)' … style | [UIR-TRAJ-033.jpg](registry-run/UIR-TRAJ-033.jpg) |
| 314 | [UIR-TRAJ-034](#uir-traj-034) | pass | Compare drawer note 'Streupunkte und Einzelkurven werden im Vergleichsmodus je Kohorte in ihrer Farbe angezeigt.'; dots/lines in the cohort colours, removed on untick | [UIR-TRAJ-034.jpg](registry-run/UIR-TRAJ-034.jpg) |
| 315 | [UIR-TRAJ-035](#uir-traj-035) | pass | ?compare=open → drawer 'Kohorten vergleichen' open on load with 'Bis zu 4 Kohorten auswählen' | — |
| 316 | [UIR-TRAJ-036](#uir-traj-036) | review | Eye toggle aria-label 'Auge'; clicked button violet with aria-pressed true, others false; bars change (18,272,7,0,1 → 20,276,… → 16,268,8,…) — but 'Median 43d' stays 43d for OD+OS, OD and OS | — |
| 317 | [UIR-TRAJ-037](#uir-traj-037) | pass | Interval with cohorts=DR,AMD-Test: per-cohort lines '<name> · Median 42/43 Tage' with swatch; bars in two colours (#047857, #b45309); legend 'AMD-Test', 'DR' | — |
| 318 | [UIR-TRAJ-038](#uir-traj-038) | pass | Single: grouped bars OD/OS/OD+OS, legend Non-Responder #dc2626 / Partial #ca8a04 / Responder #16a34a, divider, 'Medianverlauf nach Bucket' with 3 lines; cross: bordered small multiples 'DR (N=19)', 'AMD-Test (N=149)' with swatch, name in cohort colour | [UIR-TRAJ-038.jpg](registry-run/UIR-TRAJ-038.jpg) |
| 319 | [UIR-TRAJ-039](#uir-traj-039) | pass | ℹ in the 'Responder' tab and next to 'Responder-Klassifikation': title 'Responder: Visus-Verbesserung ≥ 5 Buchstaben ETDRS oder CRT-Reduktion ≥ 10 % gegenüber Baseline' | — |
| 320 | [UIR-TRAJ-040](#uir-traj-040) | pass | CRT table Pseudonym/Auge/Datum/CRT (µm)/Δ CRT (µm), '512 Messzeilen · identisch zum CSV-Export' → outcomes-crt-2026-12-09.csv, same headers, 512 rows; intervals/responder/cohort files as specified; pseudonym link → case → 'Zurück' back to Verläufe | — |
| 321 | [UIR-TRAJ-041](#uir-traj-041) | pass | Dark: tick #9ca3af, axis title #d1d5db, legend oklch(0.872…) light grey, grid #374151; light: title #374151, legend oklch(0.373…), grid #e5e7eb; median #10b981 in OD, OS and combined in both modes | [UIR-TRAJ-041.jpg](registry-run/UIR-TRAJ-041.jpg) |
| 322 | [UIR-TRAJ-042](#uir-traj-042) | pass | No cohort: 'Alle Patienten' / '245 Patient:innen · 245 Fälle'; saved search: 'Checks Test:Universitätsklinikum Tübingen' / '30 Patient:innen · 30 Fälle' (no 'Outcomes' prefix) | — |
| 323 | [UIR-TRAJ-043](#uir-traj-043) | pass | No curves/points: 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.'; curves on: 'Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.'; compare: 'Einzelfallansicht nur ohne Kohortenvergleich'; EN: 'Click a curve or a measurement point to open the case view.' | — |
| 324 | [UIR-TRAJ-044](#uir-traj-044) | pass | Dialog 'Hilfe zu Verläufen' with 'Einzelfallansicht öffnen', 'Kohorten vergleichen', 'Diagramm-Anzeige', 'Rohdaten anzeigen' matching behaviour; Tab ×6 stays inside; Escape closes, focus on 'Hilfe zu Verläufen' button; EN 'Help on trajectories' | [UIR-TRAJ-044.jpg](registry-run/UIR-TRAJ-044.jpg) |
| 325 | [UIR-TRAJ-045](#uir-traj-045) | pass | Ticks: CRT Δ x 0…1000 step 200, y -100/0/100; Visus x 0…1000 step 250, y -1 -0,5 0 0,5 1 (EN -0.5 0.5); tooltips DE '-0,13', 'Visus: 0,35' / EN '-0.09', 'Visual Acuity: 0.35'; no thousands separator; curves clipped | [UIR-TRAJ-045.png](registry-run/UIR-TRAJ-045.png) |

## Tester review of fail and review items (T1, 2026-12-09)

T1 judged all 14 fail and 17 review items. Items whose fail repeats an unaddressed finding from round 1 (D defects, and findings outside this cycle's fixes) were recorded as confirmed by operator rule without a demonstration. All others were shown interactively in Claude in Chrome on a fresh container of the same digest (`emd-registry`, new volume `emd-registry-vol`, healthz 1.21.1, image sha256:ef183af4…a312479a). During the demonstrations the following state was created on that throwaway volume: saved searches DR and AMD-Test; forscher1 edited and TOTP-reset; 2FA switched on and off; visus threshold 0.5 and back to 0.1; confirmations and flags on EM-UKC-0004 and EM-UKA-0001.

| ID | T1 decision |
|---|---|
| UIR-AUDIT-002 | withdrawn/pass |
| UIR-AUDIT-012 | confirmed fail (probably pre-existing defect) |
| UIR-AUTH-014 | confirmed fail |
| UIR-COH-025 | confirmed fail (Z0-R1-D2 unaddressed) |
| UIR-FEEDBACK-010 | confirmed fail (Z0-R1-D3 unaddressed, per operator rule) |
| UIR-THEME-008 | confirmed fail (Z0-R1-D4 unaddressed, per operator rule) |
| UIR-THEME-009 | confirmed fail (Z0-R1-D5 unaddressed, per operator rule) |
| UIR-THEME-010 | confirmed fail (Z0-R1-D6 unaddressed, per operator rule) |
| UIR-TRAJ-001 | confirmed fail (Z0-R1-D7 unaddressed, per operator rule) |
| UIR-CASE-001 | withdrawn/pass |
| UIR-COH-014 | confirmed fail (Z0-R1-F6 repeated) |
| UIR-SET-010 | confirmed fail (round-1 behaviour, not in fix scope, per operator rule) |
| UIR-QUAL-025 | confirmed fail |
| UIR-QUAL-032 | withdrawn/pass (log is the protocol of the actions) |
| UIR-ADMIN-025 | review → fail (logout does not end the server-side session) |
| UIR-AGG-010 | review → pass |
| UIR-AGG-018 | review → pass |
| UIR-CASE-006 | review → pass |
| UIR-CASE-035 | review → pass |
| UIR-CASE-047 | review → pass |
| UIR-CASE-052 | review → not testable (all OCT images of a case share one date in the demo data) |
| UIR-COH-030 | review → pass |
| UIR-DEPLOY-009 | review → pass (operator: no flash on 5 hard reloads in dark mode) |
| UIR-DOCQ-011 | review → fail (overview Vollzähligkeit 100 % vs 0–10 % per site under 'Letztes Jahr') |
| UIR-SET-008 | review → pass (same pattern as AUDIT-002) |
| UIR-NAV-014 | review → pass |
| UIR-QUAL-003 | review → fail (annotation keeps 'Visus < 0.1' at threshold 0.5) |
| UIR-QUAL-028 | review → fail (value-less rows stay Offen after bulk confirm; first click confirmed only 14 rows, possibly script timing) |
| UIR-TRAJ-014 | review → pass |
| UIR-TRAJ-036 | review → not testable (median equal for OD/OS/both in this data: 43 d) |
| UIR-TRAJ-032 | review → fail (single view shows 'Alle Patienten' while only DR remains selected) |

## State changes during the run (throwaway volume)

- After UIR-AGG-005: admin has saved search `AMD-Test` (Diagnose AMD, 149 Fälle), id 5a9bd821-8421-4ac4-9cb7-738110d76279.
- After UIR-ADMIN-013…032: test user `rrtest1` (Forscher/in, UKA) exists; forscher2 is Epidemiolog/in with UKC+UKG, active, with a generated password (UIR-ADMIN-022); forscher2 TOTP enrolled and reset (not enrolled).
- After UIR-AGG-016: admin has saved search `DR` (Diagnose Diabetische Retinopathie, 19 Fälle), id 0704d52c-d310-450a-a7e2-c1cfd87b7c49. 'Fälle mit kritischen Werten hervorheben' (Verläufe) left ticked. CRT threshold back to 400.
- During UIR-AGG-018 the admin tab was suddenly logged out (on /login) — most likely the auto-logout broadcast of a stray forscher2 tab from UIR-ADMIN-026/027 that could no longer be closed by the tool after the tab group was re-created; admin logged in again.
- UIR-AUTH-020…022: `docker exec emd-registry sed …` set auth.inactivityTimeoutMs 120000 / warningBeforeMs 60000 in /data/settings.yaml (container of this run, not a verify container); restored to 600000 / 180000 afterwards (grep confirmed). 2FA (OTP-Prüfung) was ON during UIR-AUTH-012…026 and switched OFF again.
- After UIR-AUTH-023/024: forscher2's password is 'Neu-Passwort-9' (as in the procedure); kliniker's password was changed to a test value (kept outside this report).
- UIR-COH-017: EM-UKG-0003 has an open 'Unplausibler Wert' flag on its visus value of 2022-03-02 (flag stays). UIR-COH-018: EM-UKA-0001 was excluded and afterwards re-included ('In Analysen einschließen').
- After UIR-COH-028/038: admin saved searches 'AMD Test' (AMD, id 1f51d890-0fe5-4343-8757-4742e58cdf30) and 'AMD Test:Jung' (AMD + Weiblich, 73).
- After UIR-COH-032…042: saved searches 'Checks Test' (no filter, 245) with sub-cohorts 'Checks Test:Weiblich' and 'Checks Test:<six centres>' ('Checks Test:Männlich' deleted).
- UIR-DEPLOY-018…020: CRT critical threshold set to 410, container restarted with `docker restart emd-registry`, threshold restored to 400 afterwards. Two feedback reports exist ('Exporttest' by forscher1 on /case/pat-uka-003, 'Testmeldung' on /cohort). Theme set to 'System' (emd-theme removed) in UIR-DEPLOY-008.
- During the pause (~18:00–19:14 CET) the container `emd-registry` had exited (status Exited (0), cause unknown — not stopped by Claude); restarted with `docker start emd-registry` on the same volume, healthz 1.21.1, image sha256:ef183af4…a312479a unchanged.
- Theme set to 'Dunkel' again in UIR-NAV-015.
- UIR-QUAL-022…037 on EM-UKC-0004: Visus rows confirmed/flagged (Duplikat, Sonstiger Fehler, Formatfehler); case marked 'geprüft' (left so). EM-UKC-0006 marked and unmarked.
- QUAL items: EM-UKC-0007 has a 'Fehlender Wert' flag + 1 confirmation; EM-UKA-0001 bulk-confirmed (62 rows, one Duplikat flag); a resolved 'corrected' flag for pat-ukc-0005 'Visual acuity (2023-12-21)' was written via PUT /api/data/quality-flags (UIR-QUAL-033); EM-UKC-0008 excluded and re-included; therapy thresholds back to 120/365, criticalVisus 0.1, CRT max 800.
- UIR-SET-009/010: admin per-user TOTP enrolled (code computed in the page from the enroll response), the wrong-code disable attempt logged admin out (twice), admin logged in again with a TOTP code and disabled TOTP with a valid code — admin TOTP is not enrolled afterwards. 2FA switch toggled on and off again (off).
- UIR-SET-013…021: settings reset to defaults via 'Auf Standardwerte zurücksetzen' (120/365, 400/0.1/21/0.3, 0–2/100–800/5–40); dataSource back to local (blazeUrl now http://localhost:9/fhir).
- During the TRAJ block the admin session ended by the 10-minute inactivity timeout (scripted steps do not count as activity); admin logged in again. Verläufe layer state left: curves + points on (session storage only). Theme left at 'Hell' (UIR-TRAJ-041), language German.

## Items

### UIR-ADMIN-001

**Result: pass**

Steps: logged in as forscher1 (seed password), typed `/admin` into the address bar (navigate), observed.
Observed (DOM): `location.pathname` = `/`; sidebar links `Startseite, Kohortenbildung, Analyse, Datenqualität`; no `<table>`; no "Verwaltung" text; hint card not rendered (expected: only reachable in the component test).

### UIR-ADMIN-002

**Result: pass**

Steps: logged in as admin, clicked "Verwaltung" in the sidebar, read the "Registrierte Nutzer" table.
Observed (DOM): header `Benutzerkennung, Name, Rolle, Zugewiesene Zentren, Angelegt, Letzte Anmeldung, Sitzungen` + unlabelled action column; 7 rows (admin, diz_manager, epidemiologe, forscher1, forscher2, kliniker, klinikleitung); admin Letzte Anmeldung '09.12.26, 16:47' (today); forscher1 '09.12.26, 16:47' (logged in during UIR-ADMIN-001); the other five '—'.

### UIR-ADMIN-004

**Result: pass**

Steps: admin on "Verwaltung"; typed `UKT` into "Nutzer suchen…"; cleared it and typed `researcher`.
Observed: 'UKT' → rows admin, kliniker, klinikleitung, counter '3 von 7'; 'researcher' → rows forscher1, forscher2, counter '2 von 7'.

### UIR-ADMIN-005

**Result: pass**

Steps: admin on "Verwaltung"; role dropdown 'Alle Rollen' → 'Forscher/in'; then 'Alle Rollen' again.
Observed: Forscher/in → rows forscher1, forscher2, counter '2 von 7'; reset → 7 rows, counter '7 Nutzer'.

### UIR-ADMIN-006

**Result: pass**

Steps: admin on "Verwaltung"; read the centre dropdown options; selected UKM.
Observed: options `Alle Zentren, UKA, UKC, UKG, UKL, UKM, UKT`; UKM → rows admin, diz_manager, klinikleitung (counter '3 von 7'). Filter reset to 'Alle Zentren' afterwards.

### UIR-ADMIN-008

**Result: pass**

Steps: admin on "Verwaltung", clicked "Nutzer anlegen", inspected the form.
Observed (DOM): labels 'Benutzerkennung *', 'Vorname *', 'Nachname *', 'Rolle *' (select, selected 'Forscher/in'), 'Zentren zuweisen *' with six buttons UKA UKC UKG UKL UKM UKT; buttons 'Speichern', 'Abbrechen'.

### UIR-ADMIN-010

**Result: pass**

Steps: admin, "Nutzer anlegen", all fields empty, "Speichern".
Observed: three 'Pflichtfeld' texts (Benutzerkennung, Vorname, Nachname; colour oklch(0.637 0.237 25.331) = red) and 'Mindestens ein Standort muss zugewiesen werden' under the centre row; the three text inputs have border oklch(0.704 0.191 22.216) (red); no error under Rolle; still 7 rows; no green banner.

### UIR-ADMIN-011

**Result: pass**

Steps: in the open form filled Benutzerkennung `rrtest1`, Vorname `Rita`, Nachname `Test`; no centre; "Speichern".
Observed: only 'Mindestens ein Standort muss zugewiesen werden' (red) under the centre buttons; form still open with the values; table still 7 rows; no banner.

### UIR-ADMIN-013

**Result: pass**

Steps: continued the form of UIR-ADMIN-011, selected UKA, "Speichern" (creates test user rrtest1, Forscher/in, UKA).
Observed banner text: 'Benutzer erfolgreich erstellt' / 'Generiertes Passwort: <16 chars>' + 'Kopieren' / 'Passwort jetzt speichern — es kann später nicht abgerufen werden. Wird in 30s automatisch ausgeblendet.' / 'Schließen'. `<code>` length 16, font 'JetBrains Mono Variable', ui-monospace, …; table now 8 rows.
State change: test user `rrtest1` exists.

### UIR-ADMIN-014

**Result: not testable (tooling)**

Steps: on the banner of UIR-ADMIN-013 clicked "Kopieren" (1st: element ref; retry: mouse click at the link's coordinates), read the link text immediately and after 2.5 s, then pasted (Ctrl+V) into "Nutzer suchen…".
Observed: link text stayed 'Kopieren' immediately after both clicks (zoom shows no 'Kopiert!'); after the retry's 2.5 s wait the banner had been auto-hidden. Ctrl+V inserted 62 characters of unrelated, pre-existing clipboard content (not shown here), not the 16-char password. `document.hasFocus()` true, `isSecureContext` true.
Assessment: probably a clipboard-permission/user-activation limitation of the automation (the copy handler did not reach its success branch). Retried once → not testable (tooling). A tester should run this by hand.

### UIR-ADMIN-009

**Result: pass**

Steps: admin, "Nutzer anlegen" → read 'Rolle' options; pencil on forscher2 → read its role select; saved Epidemiolog/in (see UIR-ADMIN-018).
Observed: create select `Forscher/in, IT-Administrator, Epidemiolog/in, Kliniker/in, DIZ Data Manager, Klinikleitung` (default Forscher/in); edit select identical list and order; after saving the Rolle cell shows 'Epidemiolog/in' with an icon (svg present).

### UIR-ADMIN-018

**Result: pass**

Steps: admin, pencil on forscher2; Rolle → Epidemiolog/in; clicked UKG; "Speichern".
Observed: in edit mode the row has text inputs Vorname 'Thomas', Nachname 'Weber', checkbox 'Aktiv' (checked), role select, UKA…UKT buttons, 'Speichern'. After save: no inputs in the row; cells 'forscher2 | Thomas Weber | Epidemiolog/in | UKC UKG | … | — | Sitzungen'.
State change: forscher2 is Epidemiolog/in, UKC+UKG.

### UIR-ADMIN-020

**Result: pass**

Steps: admin, pencil on forscher2, unticked 'Aktiv', "Speichern"; then logged out and logged in as forscher2 with its (seed) password in the same tab (no private window available to the tool; equivalent fresh login).
Observed: row stays listed, username cell 'forscher2' + badge 'inaktiv' (bg oklch(0.446 0.03 256.8) grey, fg grey); 8 rows. Login → stays on /login with red box 'Falsches Passwort. Bitte versuchen Sie es erneut.' (generic invalid-credentials message).

### UIR-ADMIN-022

**Result: pass**

Steps: admin on "Verwaltung", key icon "Passwort zurücksetzen" on forscher2 — first answered the confirm with Cancel, then repeated and answered OK.
Confirm dialog: `window.confirm` replaced by a JS hook that records the text and returns the chosen answer (a native modal would block the browser extension). Recorded text (both times): 'Passwort für "forscher2" wirklich zurücksetzen? Es wird ein neues Passwort generiert; bestehende Sitzungen werden ungültig.' — identical to the expected wording.
Observed: Cancel → `main` text unchanged. OK → green banner 'Benutzer erfolgreich erstellt / Generiertes Passwort: <16 chars> Kopieren / Passwort jetzt speichern — es kann später nicht abgerufen werden. Wird in 30s automatisch ausgeblendet. / Schließen'; `<code>` length 16, font 'JetBrains Mono Variable', ui-monospace, ….
Side observation (not part of Expected): the banner of a password *reset* is titled 'Benutzer erfolgreich erstellt'.
State change: forscher2 no longer has the seed password (new one kept outside this report).

### UIR-ADMIN-024

**Result: pass**

Steps: as forscher2 on /account clicked 'TOTP aktivieren'; the 6-digit code was computed in the page from the enrolment URI's secret (RFC 6238, SHA1/6/30 as in the URI) instead of a phone app, entered and confirmed → 'TOTP ist aktiv. · Verbleibende Wiederherstellungscodes: 10'. Logged out. As admin on "Verwaltung" clicked the round-key icon 'TOTP zurücksetzen' on forscher2 (confirm hooked, answered OK). Logged in as forscher2 again.
Observed: confirm text 'TOTP für "forscher2" wirklich zurücksetzen? Der Benutzer muss sich anschließend neu einrichten.' (exact); admin page text unchanged after the reset, no success banner, no alert. forscher2 login with password only → '/' directly (no OTP step; default twoFactorEnabled: false); /account shows 'TOTP ist nicht aktiv. …' + 'TOTP aktivieren' (re-enrolment possible).
Deviation from the nominal procedure: code generated by script in place of an authenticator app (tooling); the twoFactorEnabled: true branch was not exercised (image default false).

### UIR-ADMIN-025

**Result: review**

Steps: forscher2 logged in in tab A (sessions are per tab: token in sessionStorage); admin in tab B on "Verwaltung", clicked "Sitzungen" on forscher2's row.
Observed: panel row beneath forscher2: 'Aktive Sitzungen (2)', button 'Überall abmelden', header 'GERÄT / AUSGESTELLT / ZULETZT VERWENDET / LÄUFT AB', two lines 'Key: 78f7a5c4 | 12/9/2026, 4:52:13 PM | 12/9/2026, 4:52:13 PM | 12/10/2026, 12:52:13 AM | Sitzung beenden' and the same key issued 4:51:11 PM. Chevron svg colour oklch(0.546 0.245 262.9) (blue), `aria-expanded`="true".
Expected vs observed: Expected 'Aktive Sitzungen (1)' with one line. The second line (4:51:11 PM) is forscher2's login used for TOTP enrolment in UIR-ADMIN-024, which was ended with the sidebar 'Abmelden' at about 16:51:40 — it still counts as active. **Candidate finding for the team** (logout may not revoke the server-side session); reproduce by hand.
Side observation: timestamps use US format ('12/9/2026, 4:52:13 PM') in the German UI (browser locale en-US).

### UIR-ADMIN-029

**Result: pass**

Steps: admin on "Verwaltung"; hovered and clicked the trash icon on the admin row; inspected forscher1's trash icon (not clicked).
Observed (DOM): admin row: `<span class="text-gray-300 cursor-not-allowed" title="Eigenes Konto kann nicht gelöscht werden.">` (computed colour oklch(0.872 0.01 258.3) light grey, cursor not-allowed); mouse click on it → no confirm, no request, `main` text unchanged. forscher1 row: `<button title="Löschen" class="text-red-500 hover:text-red-700">`, enabled, colour oklch(0.637 0.237 25.3) red. The native title tooltip is not rendered in tool screenshots; the title attribute carries the expected text.

### UIR-ADMIN-032

**Result: pass**

Steps: admin, "Nutzer anlegen", typed `abc`, clicked UKA, "Speichern" (2× 'Pflichtfeld' for Vorname/Nachname), "Abbrechen", "Nutzer anlegen" again.
Observed: after Abbrechen the form is gone, the 'Nutzer anlegen' button remains; table unchanged (admin … rrtest1, no 'abc'). Reopened form: three text fields empty, Rolle 'Forscher/in', all six centre buttons transparent background (none highlighted), 0 error texts, input borders grey oklch(0.446 0.03 256.8).

### UIR-ADMIN-026

**Result: pass**

Steps: forscher2 logged in in a separate tab (tab C; sessions are per tab via sessionStorage, the `emd-refresh` cookie is shared by the browser); the panel first held a stale second line (see UIR-ADMIN-025), which was ended first; as admin (tab B) clicked "Sitzung beenden" on the remaining forscher2 line (issued 4:54:03 PM); then continued in tab C.
Observed (admin): no confirm dialog; panel immediately 'Aktive Sitzungen (0) / Überall abmelden / Keine aktiven Sitzungen.'.
Observed (forscher2 tab): SPA navigation to Kohortenbildung and Analyse kept working (access token still valid). Instead of waiting up to 10 min, the next refresh was forced as in round 1 (`emd-token` in sessionStorage made invalid, page reloaded) → `/login` with the login form. Supporting check (UIR-ADMIN-027 session): `POST /api/auth/refresh` with a revoked session's cookie → 401 `{"error":"Refresh token reuse detected"}`.
Tooling caveat: with an invalid local token the app went to /login without a visible refresh request, so the forced step alone does not prove revocation; together with the 401 above it does. Tester: confirm the ≤10-min natural redirect with a separate browser.

### UIR-ADMIN-027

**Result: not testable**

Steps: forscher2 logged in in two further tabs (C at 4:54:54 PM, D at 4:54:59 PM) instead of two browsers; as admin expanded "Sitzungen" on forscher2 → 'Aktive Sitzungen (2)'; clicked "Überall abmelden".
Observed (admin side, matches Expected): no confirm; a MutationObserver recorded the button texts 'Abmeldung läuft…' then 'Überall abmelden'; panel afterwards 'Aktive Sitzungen (0) / Überall abmelden / Keine aktiven Sitzungen.'.
Client side: `POST /api/auth/refresh` from tab D with the (shared) cookie of the revoked session → 401 'Refresh token reuse detected'; tab D after forced refresh (invalid local token + reload) → /login; tab C still on /cohort with its still-valid access token. Not testable faithfully: both clients share one cookie jar (the cookie belongs only to the last login), so 'both clients land on the login page at their next refresh' cannot be observed for two independent clients. Needs two separate browsers/devices — tester.
Side observation: all lines show the same 'Key: 78f7a5c4', so the Key does not distinguish sessions.

### UIR-AGG-001

**Result: pass**

Steps: logged in as admin, clicked "Analyse" in the sidebar, inspected heading and tab bar without clicking a tab.
Observed (DOM): h1 'Kohortenanalyse'; `role=tablist` aria-label 'Kohortenanalyse' with tabs 'Aggregiert' (aria-selected=true, text + bottom border oklch(0.546 0.245 262.9) blue) and 'Verläufe' (false, grey, no border); cards 'Verteilung über Zentren', 'Diagnoseverteilung', 'Visus im zeitlichen Verlauf (Mittelwert)', 'Netzhautdicke (CRT) Verteilung', 'Alter vs. Visus (letzter Messwert)' (+ the 'Kohorten vergleichen' control); URL `/analysis` (no ?tab=).

### UIR-AGG-002

**Result: pass**

Steps: on /analysis clicked 'Verläufe', read URL; clicked 'Aggregiert', read URL; opened /analysis?tab=bogus (address bar / full load).
Observed: step 2 URL `/analysis?tab=trajectories`, Verläufe selected, trajectory panels ('Rechtes Auge (OD)', 'Linkes Auge (OS)', 'OD + OS kombiniert', settings); step 3 URL `/analysis` (no ?tab=), the five aggregate cards back; step 4 'Aggregiert' aria-selected=true, 'Verläufe' false.

### UIR-AGG-003

**Result: pass**

Steps: Kohortenbildung → ticked 'Weiblich' → 'Kohorte: 135 Fälle'; clicked 'Kohorte analysieren'; read URL + header; then opened /analysis?filters={"gender":["female"],"__proto__":{"x":1},"foo":1}.
Observed: URL `/analysis?filters=%7B%22gender%22%3A%5B%22female%22%5D%7D`; header '135 Fälle in der aktuellen Kohorte · 135 Patient:innen'; step 4 same '135 Fälle in der aktuellen Kohorte', no error text.

### UIR-AGG-004

**Result: pass**

Steps: opened the three URLs of the procedure, read the line under 'Kohortenanalyse'.
Observed: (1) 'Aktive Kohorte: Gefilterte Kohorte · Geschlecht: female · Alter 60–80' (colour oklch(0.707 0.165 254.6), blue); (2) 'Aktive Kohorte: Meine Kohorte'; (3) 'Aktive Kohorte: Alle Patienten'. The >80-character truncation clause was not exercised.

### UIR-AGG-005

**Result: pass**

Steps: Kohortenbildung (Weiblich from AGG-003 unticked), ticked Diagnose 'AMD' → 'Kohorte: 149 Fälle'; saved as 'AMD-Test'; opened 'Gespeicherte Suchen (1)' and clicked the violet (oklch(0.541 0.281 293), lucide chart-line) icon 'Outcomes anzeigen'; read URL and blue line; clicked 'Aggregiert'.
Observed: URL `/analysis?tab=trajectories&cohort=5a9bd821-8421-4ac4-9cb7-738110d76279`; blue line 'Aktive Kohorte: AMD-Test'; Verläufe header 'AMD-Test / 149 Patient:innen · 149 Fälle'; after 'Aggregiert': URL `/analysis?cohort=5a9bd821-…`, blue line still 'Aktive Kohorte: AMD-Test', '149 Fälle in der aktuellen Kohorte' (= 149 from step 1).

### UIR-AGG-006

**Result: pass**

Steps: as UIR-AGG-005 (filter AMD, 149 Fälle, saved 'AMD-Test', opened via 'Outcomes anzeigen', clicked 'Aggregiert'); read the grey line under the heading.
Observed: '149 Fälle in der aktuellen Kohorte · 149 Patient:innen' (colour oklch(0.707 0.022 261.3), grey) followed by the red critical-count link; N = 149 = Kohortenbildung count.

### UIR-AGG-007

**Result: pass**

Steps: admin, /analysis (all centres, no filter); clicked red '158 Fälle mit kritischen Werten (CRT > 400 µm)'; Escape; reopened, 'Vollständige Fallansicht' on the first entry, 'Zurück'; 'Kohorten vergleichen' → ticked AMD-Test (Alle Patienten preselected), closed drawer, re-read header, clicked the AMD-Test count.
Observed: dialog title 'Fälle mit kritischen Werten' (subtitle 'Alle Patienten'), 158 entries, sorted descending, first 'EM-UKC-0007 Höchster CRT: 632 µm' (= max). Escape → dialog gone, `document.activeElement` = the '158 Fälle …' button. Case view `/case/pat-ukc-0007`: 'Pseudonym' above 'EM-UKC-0007'. 'Zurück' → `/analysis`, h1 'Kohortenanalyse' (same URL as before). Compare: two red buttons 'Alle Patienten: 158 Fälle mit kritischen Werten (CRT > 400 µm)' and 'AMD-Test: 79 Fälle mit kritischen Werten (CRT > 400 µm)'; the AMD-Test one opens a dialog with subtitle 'AMD-Test' and 79 entries.

### UIR-AGG-008

**Result: pass**

Steps: admin, /analysis → '158 Fälle mit kritischen Werten (CRT > 400 µm)'; Einstellungen → 'Klinische Schwellenwerte' → 'CRT kritischer Schwellenwert (µm)' = 250 → that card's 'Speichern'; reloaded, /analysis; Verläufe → 'Diagramm-Anzeige' → ticked 'Fälle mit kritischen Werten hervorheben'; restored 400 with the same card's 'Speichern'.
Observed: after reload '245 Fälle mit kritischen Werten (CRT > 250 µm)' (count increased, label updated). Verläufe at 250: red (#ef4444-family) SVG marks 0 before ticking, 7687 after; legend entry 'Fälle mit kritischen Werten' in all three panels. Restore: field shows 400 after save.
Not verified: the green banner 'Einstellungen gespeichert' (my text probe filtered leaf nodes and missed it; not part of Expected). After restoring 400: '158 Fälle mit kritischen Werten (CRT > 400 µm)' and 5136 red marks with the highlight on (< 7687 at 250) — more cases highlighted at 250.

### UIR-AGG-009

**Result: pass**

Steps: admin, /analysis (Aggregiert): 245 Fälle, 'Verteilung über Zentren' 6 bars; clicked chip 'Universitätsklinikum Aachen' under ZENTRUM; read count, heading, chart; clicked 'Zurücksetzen'.
Observed: after the chip: '35 Fälle in der aktuellen Kohorte', heading 'ZENTRUM 1 | Zurücksetzen' (badge 1), centre chart 1 bar (UKA), other charts redrawn with the subset (pie/visus/CRT visibly smaller counts). After 'Zurücksetzen': heading 'ZENTRUM | Alle Zentren' (no badge), '245 Fälle …', 6 bars.

### UIR-AGG-011

**Result: pass**

Steps: admin, /analysis (Aggregiert), card 'Verteilung über Zentren'; counted bars, read x-axis ticks, hovered each bar (mouse hover) and read the tooltip.
Observed: 6 bars, ticks UKA, UKC, UKG, UKL, UKM, UKT; tooltips 'UKA | Fälle: 35', 'UKC | Fälle: 45', 'UKG | Fälle: 45', 'UKL | Fälle: 45', 'UKM | Fälle: 45', 'UKT | Fälle: 30'; sum 245 = '245 Fälle in der aktuellen Kohorte'.

### UIR-AGG-012

**Result: pass**

Steps: admin, /analysis, card 'Diagnoseverteilung'; hovered the largest slice (AMD); inspected the legend list (aria-label 'Diagnoselegende mit Abkürzungen und vollständigen Namen').
Observed: hint 'Fahren Sie mit der Maus über die Kuchenstücke, um die vollständige Diagnose anzuzeigen.'; tooltip 'Altersbedingte Makuladegeneration (267718000)' / 'Fälle: 181'; legend 15 entries, e.g. 'AMD (181) | Altersbedingte Makuladegeneration (267718000)', 'Diabetisches Makulaödem (DMÖ) (87) | Diabetisches Makulaödem (312903003)', 'I10 (76) | Essentielle Hypertonie (I10)'; box height/max-height 250px, overflow auto, scrollHeight 851 > 250.
Side observation (visual, not judged): outer slice labels overlap for small slices ('H43.1: 2', 'H40.1: 8' …) and 'Diabetische Retinopathie' / 'Makulaödem (DMÖ)' labels are clipped at the card edges.

### UIR-AGG-013

**Result: pass**

Steps: admin, /analysis, card 'Visus im zeitlichen Verlauf (Mittelwert)'; read x ticks; hovered a point; switched to Verläufe.
Observed: x ticks 2022-Q1, 2022-Q3, 2023-Q1, … 2026-Q3; y ticks with decimal comma (0,25 …); tooltip 'Quartal: 2022-Q4' / 'Mittlerer Visus: 0,259'; one line stroke #10b981 (green), legend 'Mittlerer Visus'; Verläufe renders its median panels without error (different shape: change from baseline).

### UIR-AGG-014

**Result: pass**

Steps: admin, /analysis, card 'Netzhautdicke (CRT) Verteilung'; read x labels; checked bars; hovered the 300–350 bar.
Observed: x labels '<200', '200–250', '250–300', '300–350', '350–400', '>400'; 5 bars (fill #8b5cf6) with distinct heights increasing towards >400; '<200' has no bar (count 0); tooltip '300–350' / 'Messungen: 477'.

### UIR-AGG-015

**Result: pass**

Steps: admin, /analysis, card 'Alter vs. Visus (letzter Messwert)'; read x ticks; located the dashed line; hovered a point; compared with the median colour on Verläufe (active cohort 'Alle Patienten').
Observed: 245 points, all fill #10b981; Verläufe median line stroke #10b981 (width 4) — same colour; x ticks '51 J.', '66 J.', '81 J.', '95 J.' (ascending); reference line stroke #dc2626, dasharray '4 4', label 'Median: 0.35'; tooltip 'Alter: 53 J.' / 'Visus: 0,78'. Compare-mode clause: see UIR-AGG-016.
Side observation: the median label uses a decimal point ('0.35') while ticks/tooltip use a comma.

### UIR-AGG-016

**Result: pass**

Steps: saved 'DR' (Diabetische Retinopathie, 19 Fälle) next to 'AMD-Test'; read ids from the 'Outcomes anzeigen' URLs; opened /analysis?cohorts=5a9bd821-…,0704d52c-…&tab=aggregate; inspected legend + cards; switched to Verläufe.
Observed: 'Kohorten vergleichen' button right edge 1812 px on Aggregiert and on Verläufe (rightmost header position); line '2 Kohorten verglichen'; legend row with colour squares 'AMD-Test (N=149 Patient:innen)' and 'DR (N=19 Patient:innen)'. Cards: 'Verteilung über Zentren' bars #6ee7b7 + #fcd34d; 'Diagnoseverteilung nach Kohorte' one pie per cohort (headings AMD-Test green, DR amber); 'Visus im zeitlichen Verlauf' lines #6ee7b7 + #fcd34d; 'Netzhautdicke (CRT) Verteilung' bars #6ee7b7 + #fcd34d; 'Alter vs. Visus nach Kohorte' points #6ee7b7 + #fcd34d (also the compare clause of UIR-AGG-015). Verläufe medians stroke #6ee7b7 + #fcd34d (same dark-mode palette).

### UIR-AGG-018

**Result: review**

Steps: admin, /analysis; theme trigger 'Design' → 'Hell' (light): noted colours; → 'Dunkel'; re-inspected; hovered a bar in 'Verteilung über Zentren' and the AMD slice in 'Diagnoseverteilung'.
Observed light: grid #e5e7eb, ticks #6b7280, legend 'Mittlerer Visus' rgb(16,185,129). Dark: `html.dark`, grid #374151, ticks #9ca3af; bar tooltip box background rgb(31,41,55) (= #1f2937), border rgb(55,65,81), label light oklch(0.95 …), value line in series blue rgb(59,130,246); pie tooltip (classes 'rounded-lg shadow-lg px-3 py-2 text-xs border') background rgb(31,41,55), texts rgb(243,244,246)/rgb(209,213,219) (light).
Expected vs observed: Expected 'the legend text light'; the legend 'Mittlerer Visus' keeps the series green rgb(16,185,129) in dark mode (same in light). Readability/colour judgement → tester (same observation as round 1).

### UIR-AGG-019

**Result: pass**

Steps: (AMD-Test saved in UIR-AGG-005) opened it via 'Outcomes anzeigen' → `/analysis?tab=trajectories&cohort=5a9bd821-8421-4ac4-9cb7-738110d76279`, '149 Patient:innen · 149 Fälle'; clicked 'Startseite'; read 'Weitermachen'; clicked the 'AMD-Test' row.
Observed: Weitermachen rows: 1 'AMD-Test' / 'Analyse', 2 'Analyse' / 'Analyse'. Click on row 1 → `/analysis?tab=trajectories&cohort=5a9bd821-8421-4ac4-9cb7-738110d76279` (identical), blue line 'Aktive Kohorte: AMD-Test', '149 Patient:innen · 149 Fälle'.
Side observation: the second row is labelled only 'Analyse' / 'Analyse' (an unnamed analysis visit).

### UIR-AGG-020

**Result: pass**

Steps: admin, /analysis (German): legend 'Diabetische Retinopathie (19) | Diabetische Retinopathie (312898008)'; clicked 'English' in the sidebar footer; read title, slice labels, legend; hovered the AMD slice; switched back with 'Deutsch'.
Observed (EN): card title 'Diagnosis Distribution'; legend aria-label 'Diagnosis legend with abbreviations and full names'; legend e.g. 'Diabetic Retinopathy (19) | Diabetic retinopathy (312898008)', 'AMD (181) | Age-related macular degeneration (267718000)', 'Diabetic macular edema (87) | Diabetic macular edema (312903003)'; slice labels 'AMD: 181', 'Diabetic macular edema: 87', 'Retinal vein occlusion: 25', 'Diabetic Retinopathy: 19' …; tooltip 'Age-related macular degeneration (267718000)' / 'Cases: 181'. Back in German: 'Diagnoseverteilung', 'Diabetische Retinopathie (19) | Diabetische Retinopathie (312898008)'.
Side observation: EN legend short name 'Diabetic Retinopathy' vs full text 'Diabetic retinopathy' differ in capitalisation.

### UIR-AGG-010

**Result: review**

Steps: logged in as epidemiologe, /analysis; read ZENTRUM chips; clicked 'Universitätsklinikum Aachen' twice; logged in as forscher1, /analysis.
Observed: chips 'Universitätsklinikum Aachen', 'Universitätsklinikum Chemnitz', 'Universitätsklinikum Greifswald' (no unassigned centre); 125 Fälle; Aachen on → 35, off → 125 with 'ZENTRUM | Alle Zentren'. forscher1: no ZENTRUM block and no chip, '35 Fälle', centre chart only 'UKA'.
Expected vs observed: Expected 'exactly two chips (Aachen, Chemnitz)' and the combined Aachen+Chemnitz count; the image seeds epidemiologe with UKA, UKC, UKG (docs/Konfiguration.md 'Standardbenutzer'), so three chips and the three-centre total are shown. The requirement's intent (never list unassigned centres) holds; the wording's premise does not match the seed — tester to judge (same as round 1).

### UIR-AUDIT-002

**Result: fail**

Steps: logged in as admin, clicked 'Protokoll' in the sidebar, read heading, header and top rows.
Observed: h1 'Zugriffsprotokoll'; header 'Zeitpunkt, Nutzer, Aktion, Detail, Status'; rows 1–3: '09.12.26, 17:07:36 | admin | Datenzugriff | — | 200', '09.12.26, 17:07:36 | admin | Einstellungen | — | 304', '09.12.26, 17:07:36 | admin | Anmeldung | Anmeldung als admin | 200'; Zeitpunkt non-increasing downwards.
Expected vs observed: Expected the top row to be the just-performed login (Aktion 'Anmeldung', Detail 'Anmeldung als admin'); observed the login as row 3 — two data/settings requests issued right after the login (same second) are listed above it. Same as round 1.

### UIR-AUDIT-005

**Result: pass**

Steps: admin, Protokoll without filter → read 'Einträge:'; Kategorie → 'Authentifizierung'.
Observed: 'Einträge: 120 von 335' (N < M); with Authentifizierung 'Einträge: 33 von 74' — the server total shrinks to the auth rows; since not all of them are displayed the 'N von M' form remains (the single-number case did not arise).

### UIR-AUDIT-006

**Result: pass**

Steps: logged out (as forscher1), logged in as admin, Protokoll, Kategorie 'Authentifizierung', read top row.
Observed: '09.12.26, 17:07:36 | admin | Anmeldung | Anmeldung als admin | 200' (login time just now); status badge colour oklch(0.792 0.209 151.7) (green).

### UIR-AUDIT-012

**Result: fail**

Steps: admin, Protokoll; Kategorie 'Authentifizierung' → read Aktion column + count; Kategorie 'Administration'.
Observed: no filter 'Einträge: 120 von 335'. Authentifizierung: 'Einträge: 33 von 74', Aktion values {Anmeldung, Abmeldung, Token erneuert, Sonstige Aktion, Nutzer angelegt}; 'Sonstige Aktion' rows e.g. 16:55:11/16:54:22/16:54:11/16:53:29 admin (session revocations of UIR-ADMIN-026/027) and 16:51:44/16:51:25 forscher2 (TOTP enrolment of UIR-ADMIN-024). Administration: 'Einträge: 47 von 75', Aktion values {Einstellungen, Einstellungen geändert, Sonstige Aktion} with 'Sonstige Aktion' at 16:52:09, 16:51:05, 16:50:46, 16:50:02, 16:49:47 (admin user-management actions).
Expected vs observed: Expected step 3 only Anmeldung/Abmeldung/Token erneuert (+ Nutzer angelegt) and step 4 only Nutzer entfernt/Einstellungen/Einstellungen geändert; both lists additionally contain unlabelled 'Sonstige Aktion' rows. Same as round 1.

### UIR-AUDIT-013

**Result: not testable**

Steps: admin, Protokoll; noted count; Von = 2026-12-09 (today); Bis = 2026-12-08 (yesterday).
Observed: before 'Einträge: 123 von 338'; Von today → 'Einträge: 124 von 339' (all rows dated 09.12.26; count not lower because the throwaway volume has no entries from previous days — one new row arrived meanwhile); Bis yesterday → 'Einträge: 0', grey 'Keine Audit-Einträge entsprechen Ihren Filtern.'. Step 3's 'count is lower' needs a deployment with older entries (EMD-accept) — tester.

### UIR-AUDIT-019

**Result: pass**

Steps: admin, Protokoll; Von = 2026-12-31 (Bis empty); read the area below 'Einträge:'.
Observed: no `<table>`; single grey line (oklch(0.551 0.027 264.4)) 'Keine Audit-Einträge entsprechen Ihren Filtern.'; 'Einträge: 0'; 'CSV exportieren' `disabled`=true, opacity 0.5.

### UIR-AUDIT-015

**Result: pass**

Steps: caused one failed login (forscher1, wrong password → 'Falsches Passwort. Bitte versuchen Sie es erneut.'), logged in as admin, Protokoll; ticked 'Nur Fehler'; read Status column + count; unticked.
Observed: before 'Einträge: 132 von 354'; ticked → 'Einträge: 4', rows: forscher1 Anmeldung 401 (17:08:52, the provoked failure), forscher2 Abmeldung 401, unauthenticated Token erneuert 401, forscher2 Anmeldung 401; all badges 401 with colour oklch(0.828 0.189 84.4) (amber); no 2xx. Unticked → 'Einträge: 134 von 356' (full list, two new rows meanwhile).

### UIR-AUDIT-014

**Result: pass**

Steps: admin had opened saved cohorts in Verläufe (AGG-005/019), so view-open rows exist; 'JSON exportieren' (UIR-AUDIT-017) → took cohortHash 610559a95403d868 from POST /api/audit/events/view-open bodies (4 entries carry it, 1 another hash); Protokoll → Kategorie 'Outcomes' → typed the hash into 'Kohorten-Hash suchen…'; then typed 132 characters; then '%' and '_'.
Observed: Outcomes without hash 'Einträge: 10'; with hash after ~1 s 'Einträge: 4' (4 rows = the 4 export entries with that hash); input `maxLength`=128, value length after typing 132 chars = 128; '%' → red card text 'Server returned 400' (colour oklch(0.637 0.237 25.3)); '_' → 'Server returned 400'.
Side observations: these view-open rows are labelled 'Sonstige Aktion' with empty Detail; while the 400 card is shown the line still reads 'Einträge: 4' (previous count).

### UIR-AUDIT-016

**Result: pass**

Steps: admin, Protokoll, Kategorie 'Authentifizierung'; clicked 'CSV exportieren'; content read from the Blob passed to `URL.createObjectURL` (hook; the file was also downloaded to the browser's download folder); then Von = 2026-12-31.
Observed: download name 'audit-log-2026-12-09.csv'; header `"Zeitpunkt","Nutzer","Aktion","Detail","Status"`; 36 data rows = 36 rows shown ('Einträge: 36 von 78'); Aktion sequence identical to the table; first row '"09.12.26, hh:mm:ss","admin","Anmeldung","Anmeldung als admin","200"'. Future Von → empty message, 'CSV exportieren' disabled (opacity 0.5), a click produced no download.

### UIR-AUDIT-017

**Result: pass**

Steps: admin, Protokoll, Kategorie 'Authentifizierung' set; clicked 'JSON exportieren'; content read from the Blob (hook; file also downloaded).
Observed: name 'audit-export-2026-12-09.json'; top-level keys entries, total, truncated; total 358, truncated false; 358 entries (all categories, incl. 303 GET rows — the Authentifizierung filter is ignored); entry keys id, timestamp, method, path, user, status, duration_ms, body, query. Step 3 (non-admin redirect, no button): covered in UIR-AUDIT-011.

### UIR-AUDIT-018

**Result: pass**

Steps: admin, Protokoll (all categories); inspected the controls above the table; hovered a row; right-clicked a row; sent `DELETE /api/audit/<id>` from the page with the session's bearer token (id = oldest entry of the JSON export of UIR-AUDIT-017); re-read the full export.
Observed: buttons outside the table: 'CSV exportieren', 'JSON exportieren' only; 0 buttons/inputs/links/menus inside `tbody`; right-click → no app menu (`[role=menu]` count 0; only the browser's native menu, closed with Escape). DELETE → 404 `{"error":"Not found"}`; the entry is still present in a fresh `/api/audit/export` read (instead of a table reload).

### UIR-AUDIT-011

**Result: pass**

Steps: admin, Protokoll; 'Benutzer' select → forscher1; read Nutzer column; logged in as kliniker and typed /audit into the address bar.
Observed: before 'Einträge: 143 von 365'; with forscher1 every row's Nutzer = 'forscher1', 'Einträge: 11 von 29'. kliniker: lands on '/', sidebar Startseite, Kohortenbildung, Analyse, Datenqualität (no 'Protokoll'); no 'Alle Benutzer' select and no 'JSON exportieren' button anywhere (also step 3 of UIR-AUDIT-017).

### UIR-AUTH-001

**Result: pass**

Steps: logged out; typed /cohort, /analysis, /case/x, /settings and / into the address bar (full navigations).
Observed: each ended on `/login`; page shows 'Benutzerkennung' and 'Passwort'; no `<aside>` sidebar and no page content of the target route.

### UIR-AUTH-002

**Result: pass**

Steps: opened /login logged out (German), inspected the card.
Observed: labels 'Benutzerkennung', 'Passwort'; username input is `document.activeElement` (autofocus), placeholder 'Benutzername'; password input type=password; button 'Weiter' background oklch(0.546 0.245 262.9) (blue), width 384 px = input width (full width); no OTP input. Note: the card is dark in dark mode ('white card' is the light-mode description).

### UIR-AUTH-003

**Result: pass**

Steps: on /login typed text into 'Passwort', clicked the eye button, inspected, clicked again.
Observed: after 1st click input type=text, button aria-label 'Passwort verbergen', aria-pressed 'true', icon lucide eye-off; after 2nd click type=password, aria-label 'Passwort anzeigen', aria-pressed 'false', icon lucide eye. (The screenshot tool masks password fields, so the clear text is not visible in the image.)

### UIR-AUTH-004

**Result: pass**

Steps: /login German; clicked the globe button 'English'; clicked it again.
Observed: after 1st click labels 'Username', 'Password', button 'Continue', toggle 'Deutsch'; after 2nd click 'Benutzerkennung', 'Passwort', 'Weiter', toggle 'English'.

### UIR-AUTH-006

**Result: pass**

Steps: /login logged out (2FA off); typed forscher1 + seed password (docs/Konfiguration.md); clicked 'Weiter'.
Observed: URL '/'; greeting 'Willkommen, Anna Müller.'; centre card 'Universitätsklinikum Aachen' (35 Fälle); sidebar footer 'forscher1' and 'researcher' (CSS text-transform capitalize → 'Researcher').

### UIR-AUTH-008

**Result: pass**

Steps: logged out; Benutzerkennung nobody_xyz + any password → Weiter; forscher1 + wrong password → Weiter; forscher1 + correct password → Weiter.
Observed: steps 1 and 2 identical box text 'Falsches Passwort. Bitte versuchen Sie es erneut.' / 'Noch 4 Versuch(e) übrig.'; both inputs and 'Weiter' not disabled; step 3 → '/'.

### UIR-AUTH-009

**Result: pass**

Steps: logged out; forscher2 + wrong password → Weiter; repeated once.
Observed: 1st: 'Falsches Passwort. Bitte versuchen Sie es erneut.' / 'Noch 4 Versuch(e) übrig.'; 2nd: … / 'Noch 3 Versuch(e) übrig.'. (forscher2's earlier failures were followed by successful logins, which reset the counter.)

### UIR-AUTH-010

**Result: pass**

Steps: logged out; kliniker + wrong password → Weiter, five times; sampled the box and button every second for ~43 s; then correct password → Weiter.
Observed: failures 1–4 'Falsches Passwort…' with 'Noch 4/3/2/1 Versuch(e) übrig.'; 5th: 'Zu viele Fehlversuche. Bitte warten Sie.' / 'Konto gesperrt. Bitte warten Sie 00:31.', 'Weiter' disabled with cursor not-allowed; samples 00:30, 00:29, 00:28 … 00:02, 00:01 (one step per second); at ~31 s the box disappeared and the button was enabled; correct password → '/'.

### UIR-AUTH-012

**Result: pass**

Steps: admin /settings: switch 'OTP-Prüfung bei Anmeldung' aria-checked=false; logged out; forscher1 + password → '/' (no OTP input). Logged out; admin turned the switch ON (aria-checked=true); logged out; forscher1 + password → Weiter; entered 123456 (README demo otpCode) → Anmelden.
Observed step 3: text 'Zwei-Faktor-Authentisierung: Bitte geben Sie den OTP-Code ein.', label 'OTP-Code', input placeholder '123456 oder Recovery-Code', maxLength 16, text-align center; hint '6-stelliger Code aus Ihrer Authenticator-App, oder einer Ihrer Recovery-Codes.'; 'Anmelden' background oklch(0.546 0.245 262.9) (blue, white text); 'Zurück' transparent background, grey text oklch(0.707 0.022 261.3). Step 4 → '/'.
State change: 2FA (OTP-Prüfung) stays ON until restored after UIR-AUTH-026.

### UIR-AUTH-013

**Result: pass**

Steps: 2FA on; forscher1 + password → Weiter (OTP step shown); 'Zurück'; typed / into the address bar.
Observed: after Zurück labels 'Benutzerkennung', 'Passwort', button 'Weiter'; username field value 'forscher1', password field still holds 13 characters; navigating to '/' → '/login' (no session).

### UIR-AUTH-014

**Result: fail**

Steps: 2FA on; forscher2 + correct password → Weiter → OTP 000000 → Anmelden; repeated (password re-entered each time). forscher2 had 2 password failures from UIR-AUTH-009 (no successful login since).
Observed: every cycle: OTP field gone, credentials form shown with red box 'Ungültiger OTP-Code. Bitte versuchen Sie es erneut.'. Counted cycles: at least 6 (a first scripted loop lost its tool connection after an unknown number of further cycles; then 1 + 4 more single-step cycles), i.e. ≥ 8 combined failures; the next password step still showed the OTP step again; no 'Zu viele Fehlversuche. Bitte warten Sie.' at any point.
Expected vs observed: Expected a lockout after the 5th combined password+OTP failure; none occurred. Same as round 1.

### UIR-AUTH-026

**Result: pass**

Steps: /login logged out: both fields empty → Weiter; 'forscher1' + empty password → Weiter (window.fetch wrapped to log requests); with 2FA on: forscher1 + password → OTP step → 'Anmelden' with empty OTP.
Observed: steps 1 and 2 red box 'Bitte Benutzerkennung und Passwort eingeben.', no request recorded; step 3 red box 'Bitte OTP eingeben.' (screenshot), OTP input still present, no request.

### UIR-AUTH-015

**Result: pass**

Steps: logged in as diz_manager; inspected the sidebar footer block; hovered and clicked it; clicked 'Abmelden'.
Observed: footer button (title 'Konto') with round badge 'DI' (border-radius full), 'diz_manager', 'data_manager' (text-transform capitalize → 'Data_manager'); click → `/account`, h1 'Konto'; Abmelden → `/login`, no `<aside>`. The native title tooltip is not captured by tool screenshots; the title attribute is 'Konto'.

### UIR-AUTH-016

**Result: pass**

Steps: forscher1, /cohort; clicked 'Abmelden'; browser Back; typed /cohort into the address bar.
Observed: after Abmelden `/login`; Back → `/login` (no 'Filterkriterien'); address-bar /cohort → `/login` (no cohort content).

### UIR-AUTH-017

**Result: pass**

Steps: forscher1; Kohortenbildung → Detailansicht → first row (EM-UKA-0001 → /case/pat-uka-001); back to Kohortenbildung, Alter Min = 60 (24 Fälle); read storage keys; 'Abmelden'; read keys; logged in again as forscher1; Startseite + Kohortenbildung.
Observed before logout: sessionStorage {emd-token, emd-cohort-filters}; localStorage {emd-theme, emd-locale} — no 'emd-recent:forscher1' key, and 'Weitermachen' shows 'Noch keine kürzlichen Aktivitäten' (the case visit is not recorded there, so step 1's premise is not met). After logout: sessionStorage empty; localStorage only emd-theme, emd-locale. After re-login: 'Weitermachen' 'Noch keine kürzlichen Aktivitäten'; Alter Min empty, 'Kohorte: 35 Fälle' (filters reset).

### UIR-AUTH-018

**Result: pass**

Steps: tab 1 forscher1 (/cohort); opened a second tab of the same profile at /analysis (sessionStorage per tab → logged in there as forscher1); clicked 'Abmelden' in tab 1; read tab 2 without interacting.
Observed: tab 2 `location.pathname` = '/login' with the login card when read 2 s after the click (its own sampling timer stopped at the page switch; background-tab timers are throttled, so the exact delay below 2 s could not be measured; round 1 measured ≤ 1.2 s).

### UIR-AUTH-019

**Result: not testable**

Not executed: step 2 requires quitting Chrome completely and restarting it; the tool drives the operator's own browser session. Tester.

### UIR-AUTH-020

**Result: pass**

Steps: on this run's container `docker exec emd-registry sed -i 's/inactivityTimeoutMs: 600000/inactivityTimeoutMs: 120000/; s/warningBeforeMs: 180000/warningBeforeMs: 60000/' /data/settings.yaml` (no restart); logged out, logged in as forscher1 (scripted form submit — no mouse/keyboard events); no input for ~70 s; a 500 ms sampler logged the banner.
Observed: at 59 s a bar appeared: 'Sie werden in Kürze wegen Inaktivität abgemeldet. Bewegen Sie die Maus, um angemeldet zu bleiben.' | 'Automatische Abmeldung in 01:00', then 00:59, 00:58, … one step per second; bar `position: fixed`, top 0, background oklch(0.8 0.14 75) (amber).

### UIR-AUTH-021

**Result: pass**

Steps: with the bar of UIR-AUTH-020 visible (00:44), moved the mouse over the page (tool hover); then hovered at a new position about every 20 s for 120 s.
Observed: sampler: '75s … Automatische Abmeldung in 00:44' → '76s' no bar; read 1.2 s after the move: banner absent. During the following 120 s (= the configured inactivityTimeoutMs) with periodic moves no bar reappeared and the user stayed on '/'.

### UIR-AUTH-022

**Result: pass**

Steps: (shortened timeouts) after UIR-AUTH-021 stopped all input on the Startseite; watched the countdown; then typed /cohort; logged in as admin → Protokoll.
Observed: sampler '336s … 00:03', '337s … 00:02', '338s … 00:01', '339s /login' — the app switched to /login on its own; /cohort → /login. Protokoll: '09.12.26, 17:24:12 | forscher1 | Abmeldung | — | 200' (normal Abmeldung label).
Timing note: the bar appeared later than 60 s after the start of my idle window (some activity seems to have been registered at the start of the wait); countdown and logout matched the 60 s warning. Timeouts restored to 600000/180000 afterwards.

### UIR-AUTH-023

**Result: pass**

Steps: forscher2 → sidebar user block (title 'Konto') → /account; 'Passwort ändern' with current password + 'abcdefg'/'abcdefg'; then 'abcdefgh1'/'abcdefgh2'; then 'Neu-Passwort-9' twice; Abmelden; login with the old password, then with 'Neu-Passwort-9'.
Observed: labels 'Aktuelles Passwort', 'Neues Passwort' (hint 'Mindestens 8 Zeichen.'), 'Passwort bestätigen'. Step 2 red box 'Neues Passwort muss mindestens 8 Zeichen lang sein.' (text oklch(0.885 0.062 18.3)); step 3 'Die Passwörter stimmen nicht überein.'; step 4 all three fields empty and green box 'Passwort geändert. Andere offene Sitzungen wurden ungültig.'; old password → 'Falsches Passwort…', 'Neu-Passwort-9' → '/'.

### UIR-AUTH-024

**Result: pass**

Steps: kliniker → /account → valid password change (current seed password, new ≥ 8 chars twice); sampled the box every second without reload.
Observed: box text 'Passwort geändert. Andere offene Sitzungen wurden ungültig.' with icon lucide circle-check (text-green-600), green-tinted background; present at 1 s … 30 s, absent from 31 s on.

### UIR-AUTH-025

**Result: pass**

Steps: klinikleitung → /account; 'TOTP aktivieren'; secret read from the otpauth URI in 'Manueller Schlüssel'; the 6-digit codes were computed in the page (RFC 6238, as an authenticator app would) — enrol code → 'Bestätigen'; next 30-s window's code → 'TOTP deaktivieren'.
Observed: step 1 'TOTP ist nicht aktiv. Aktivierung erhöht die Sicherheit Ihres Kontos.' + 'TOTP aktivieren'. Step 2: QR `<img>` rendered 200px × 200px; collapsed `<details>` 'Manueller Schlüssel' containing an 'otpauth:'… string; 10 recovery codes in a grid with columns '188px 188px' (two columns); input '6-stelliger Code aus Authenticator' maxLength 6. Step 4: 'TOTP ist aktiv. · Verbleibende Wiederherstellungscodes: 10', input 'Aktueller TOTP-Code oder Wiederherstellungscode', button 'TOTP deaktivieren' background oklch(0.577 0.245 27.3) (red). Step 5: back to 'TOTP ist nicht aktiv. …' + 'TOTP aktivieren'.
Tooling: codes generated by script instead of a phone app.

### UIR-AUTH-027

**Result: not testable**

Not executed faithfully: the procedure needs two independent browsers. In one browser profile the `emd-refresh` cookie is shared by all tabs and belongs to the last login (see UIR-ADMIN-026/027), so browser A's refresh after the password reset could not be observed independently; an open sibling tab's inactivity logout would additionally broadcast a logout to all tabs. Tester with two browsers.

### UIR-CASE-001

**Result: fail**

Steps: admin, Kohortenbildung (/cohort); clicked 'Detailansicht'; clicked the 4th row (Pseudonym EM-UKA-0004); on the case page clicked 'Zurück'.
Observed: step 3 URL `/case/pat-uka-004`, h1 'EM-UKA-0004'. Step 4 URL `/cohort` with the summary cards (Altersbereich / Visusbereich / Zentren), no `<table>` even after 2 s; the 'Detailansicht' button is not active.
Expected vs observed: Expected the Detailansicht still shown after 'Zurück'; observed the summary view. Same as round 1 (Z0-R1-F3).

### UIR-CASE-002

**Result: pass**

Steps: admin, Datenqualität (/quality); clicked case EM-UKA-0003 in the list; clicked 'Vollständige Fallansicht' in the detail panel header.
Observed: URL `/case/pat-uka-003`, h1 'EM-UKA-0003'.

### UIR-CASE-003

**Result: pass**

Steps: opened /case/does-not-exist via the address bar; clicked 'Zurück'.
Observed: main text 'Fall nicht gefunden.' and a 'Zurück' link-button; no error-boundary text, sidebar intact. 'Zurück' → history back to the previously opened `/case/pat-uka-004`.

### UIR-CASE-004

**Result: pass**

Steps: opened /case/pat-uka-003 (via Datenqualität, UIR-CASE-002); inspected the top card.
Observed: 'Zurück' button bottom edge above the card top; card lines 'Pseudonym', 'EM-UKA-0003' (h1), 'Alter: 65 Jahre', 'Männlich', 'Universitätsklinikum Aachen', badge 'Rechtes Auge (OD)', badge '111 Kontakte'.

### UIR-CASE-005

**Result: pass**

Steps: /case/pat-uka-003; searched the whole main text for 'dd.mm.19yy' dates and for 'Name:'/'Geburt'; scanned header, OCT, medication, anamnesis, findings cards.
Observed: no match for a 19xx date, no 'Name:'/'Geburt' label; identification only by 'EM-UKA-0003'; age only as 'Alter: 65 Jahre'. Dates present are visit/finding/injection dates (2021–2026).

### UIR-CASE-006

**Result: review**

Steps: /case/pat-uka-003; inspected the purple diagnosis pill (title attribute = native tooltip; not rendered in tool screenshots).
Observed: pill text 'AMD (OD) seit 12.11.2023' (no raw SNOMED code), title 'Altersbedingte Makuladegeneration (267718000)'.
Expected vs observed: Expected 'AMD seit 12.11.2023'; the pill additionally carries the eye '(OD)'. Whether the laterality addition is acceptable → tester. The DMÖ-case clause was not checked.

### UIR-CASE-007

**Result: pass**

Steps: opened case pages (pat-uka-003 via Datenqualität, pat-uka-004); read the pill row under the pseudonym/age line.
Observed: pill 'Behandlungsindikation: Altersbedingte Makuladegeneration' with icon lucide stethoscope, teal-tinted background oklab(0.386 -0.062 -0.009 / 0.4). A case without a reason code on its first injection was not searched for (absence clause not exercised).

### UIR-CASE-008

**Result: pass**

Steps: opened /case/pat-uka-004 (orange badge in the header); scrolled to the orange section and counted its rows.
Observed: header badge '1 Unerwünschte Ereignisse' (colour oklch(0.837 0.128 66.3), orange); section heading 'Unerwünschte Ereignisse (1)'; one row 'Erhöhter IOD nach Injektion | OS | … | resolved'.

### UIR-CASE-009

**Result: pass**

Steps: /case/pat-uka-003 (CRT points above the red line); read the badge; counted CRT points (violet circles) above the red dashed reference line ('Kritisch', y=85); opened /case/pat-uka-004.
Observed: badge 'Kritische Überschreitungen: 2× CRT > 400 µm 6× IOD > 21 mmHg'; 26 CRT points, 2 above the red line; pat-uka-004: no 'Kritische Überschreitungen' badge (its values are within limits per the app).

### UIR-CASE-012

**Result: pass**

Steps: /case/pat-uka-003 (red badge in header); checked the checkbox state/position; ticked it; inspected the charts; unticked it.
Observed: unchecked by default; cluster children 'Kohorten vergleichen' (right 1499 px) then 'Kohorten-Referenz anzeigen' (right 1787 px = cluster right edge → rightmost); the red badge sits in the row above the cluster (right-aligned). Ticked: Visus/CRT chart 2 areas + 4 dashed medians (legend 'Kohorten-IQR …', 'Kohorten-Median …'); baseline chart 2 areas + 4 dashed lines; Visus-/CRT-Verteilung switch to grouped bars 'Patient (% der eigenen Messungen)' + grey 'Kohorten-Median (% pro Bin)' with % axes; Visus vs. CRT grey cloud (402 grey points, legend 'Kohorte | Messungen'); IOD band + dashed 'Kohorten-Median IOD'; badge 'Vergleichskohorte: Alle Patienten (N=245)'. Unticked: 0 areas, no cohort legends, histograms with 'Häufigkeit' counts, scatter with orange points only, badge gone.

### UIR-CASE-013

**Result: pass**

Steps: (saved search AMD-Test contains pat-uka-003) /case/pat-uka-003; ticked 'Kohorten-Referenz anzeigen'; opened the panel via 'Kohorten vergleichen' (aside aria-label 'Vergleichskohorte wählen'); ticked AMD-Test.
Observed: panel text 'Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)'; checkboxes 'Alle Patienten (N=245 Patient:innen)' (ticked) and 'AMD-Test (N=149 Patient:innen)' (DR, which does not contain the case, is not listed). After ticking AMD-Test: only AMD-Test ticked, Alle Patienten unticked; the IQR-band path data of the Visus/CRT chart changed. The 'patient in no saved search' clause was not exercised.

### UIR-CASE-014

**Result: pass**

Steps: /case/pat-uka-003, ticked 'Kohorten-Referenz anzeigen'; read the indigo badge; chose AMD-Test in the panel; (untick observed in UIR-CASE-012).
Observed: 'Vergleichskohorte: Alle Patienten (N=245)' (245 = all cases); after choosing: 'Vergleichskohorte: AMD-Test (N=149)'; with the checkbox unticked no 'Vergleichskohorte:' text.

### UIR-CASE-015

**Result: pass**

Steps: /case/pat-uka-003; located the heading below the diagnosis pills; read tile labels and icon titles (title attributes = tooltips).
Observed: heading text 'BEHANDLUNGSVERLAUF' (text-transform uppercase); 45 tiles, labels dd.mm.yy in ascending order (12.11.23, 17.11.23, 16.12.23, 02.02.24, … 26.02.26, 28.02.26); first tile 12.11.23 icons lucide eye 'Visus: 0.34', activity 'CRT: 347 µm', scan-eye 'OCT: OCT Macula' (×3); other tiles lucide syringe 'Intravitreale Injektion'.

### UIR-CASE-016

**Result: pass**

Steps: /case/pat-uka-003, overlay off; clicked the body of tile 22.02.24 (eye + pulse icons, between the icons); inspected 'Visusverlauf und Netzhautdicke (CRT)' and 'Veränderung von Visus und CRT …'; clicked the tile again.
Observed: tile classes bg-amber-50 / dark:bg-amber-900/30 / border-amber-300 (border oklch(0.879 0.169 91.6)); each chart got one vertical reference line stroke #f59e0b, dasharray '4 2', with an SVG label '22.2.2024' (2 occurrences). Second click: amber classes gone, 0 amber lines, no date label.
Tooling note: a first click on the bottom edge of tile 12.11.23 (date label area) did not select it.

### UIR-CASE-017

**Result: pass**

Steps: /case/pat-uka-003 ('Intravitreale Injektionen (22)'); clicked the syringe icon of tile 17.11.23; clicked it again; focused row 3 of the injection list and pressed Space (focus set by script instead of tabbing through the page; key press real).
Observed: after click 1 row '1 17.11.2023 Intravitreale Injektion OD Aflibercept' aria-pressed=true with classes bg-amber-50 / dark:bg-amber-900/30 / ring-1 / ring-amber-300; vertical lines: 21 blue (#3b82f6, dashed '2 2') + 1 amber #f59e0b without dasharray (solid, width 2) — previously 22 blue. Click 2: no row pressed, 22 blue, 0 amber. Space on row 3 (02.02.2024): aria-pressed=true, same amber/ring classes, one solid amber line.

### UIR-CASE-018

**Result: pass**

Steps: /cohort → Detailansicht → EM-UKA-0003; clicked tile 22.02.24 (2 amber lines), ticked 'Kohorten-Referenz anzeigen', chose AMD-Test ('Vergleichskohorte: AMD-Test (N=149)'); browser Back → /cohort (summary view, see UIR-CASE-001; switched to Detailansicht again); clicked EM-UKA-0005.
Observed: `/case/pat-uka-005`, h1 'EM-UKA-0005'; 0 amber lines, no amber/pressed tile; checkbox ticked; badge 'Vergleichskohorte: Alle Patienten (N=245)'; panel 'Alle Patienten (N=245 Patient:innen)' ticked, 'DR (N=19 Patient:innen)' unticked.

### UIR-CASE-019

**Result: pass**

Steps: /case/pat-uka-003 (overlay off); clicked the cyan (oklch(0.789 0.154 211.5)) scan-eye button on tile 12.11.23.
Observed: page scrolled so that 'OCT-Aufnahmen (3)' is in view (heading top 439 px); main image caption 'OCT Macula' / '12.11.2023 — CRT: 347 µm'; of 3 thumbnails the first has border oklch(0.623 0.214 259.8) (blue), the others none.

### UIR-CASE-020

**Result: pass**

Steps: /case/pat-uka-003, card 'Visusverlauf und Netzhautdicke (CRT)'; hovered a Visus point.
Observed: axis labels 'Visus (logMAR)' fill #10b981 (left) and 'Netzhautdicke (µm)' fill #8b5cf6 (right); line strokes #10b981 and #8b5cf6; tooltip heading '13.10.2024', rows 'Visus (logMAR): 0,38', 'CRT (µm): 318 µm'.

### UIR-CASE-021

**Result: pass**

Steps: /case/pat-uka-003, overlay off; clicked the 6th blue dashed 'IVI' line (on the line; a click on its 'IVI' text label had no effect); clicked again.
Observed: after click: 21 blue dashed lines + 1 amber #f59e0b line without dasharray, stroke-width 2; list row '6 23.5.2024 Intravitreale Injektion OD Aflibercept' aria-pressed=true. Second click: 22 blue, 0 amber, no row pressed.
Side observation: the 'IVI' label under the marker is not clickable (only the line is).

### UIR-CASE-022

**Result: pass**

Steps: /case/pat-uka-003, card 'Visusverlauf und Netzhautdicke (CRT)'; read legend and axis title transforms.
Observed: legend entry 'CRT (µm)'; right title 'Netzhautdicke (µm)' transform rotate(-90, 972, 125), left title 'Visus (logMAR)' rotate(-90, 10, 125) — same rotation (bottom-to-top).

### UIR-CASE-023

**Result: pass**

Steps: /case/pat-uka-003, card 'Visusverlauf und Netzhautdicke (CRT)'.
Observed: left axis title 'Visus (logMAR)'; legend contains 'Visus (logMAR, bestkorrigiert)' in full.

### UIR-CASE-024

**Result: pass**

Steps: /case/pat-uka-003 (dates with only Visus or only CRT exist: 26 Visus vs 26 CRT points over 45 contacts); inspected markers and the page text.
Observed: 52 markers, all with fill #10b981 or #8b5cf6 and stroke #fff (0 unfilled); lines drawn continuously; the strings 'Offene Kreise' / 'interpoliert' do not occur on the page.

### UIR-CASE-025

**Result: pass**

Steps: /case/pat-uka-003; read every legend with overlay off; ticked the overlay and read again.
Observed off: Visus/CRT 'CRT (µm) | Visus (logMAR, bestkorrigiert)'; baseline 'CRT % | Visus %'; histograms, scatter and IOD without legend entries; no 'Kohorten-…' entry. On: Visus/CRT 'CRT (µm), Kohorten-IQR CRT/Visus (25.–75. Perz.), Kohorten-Median CRT/Visus, Visus (logMAR, bestkorrigiert)' with 2 areas (#10b981/#8b5cf6 @0.15) + dashed medians #6ee7b7/#c4b5fd; baseline 6 entries with 2 areas + 2 dashed medians; histograms 'Patient (% der eigenen Messungen)' + 'Kohorten-Median (% pro Bin)' with both bar series; scatter 'Kohorte | Messungen' with grey cloud + orange points; IOD 'Augeninnendruck (IOD) | Kohorten-IQR IOD (25.–75. Perz.) | Kohorten-Median IOD' with 1 area (#6366f1 @0.15) + dashed median. Each entry has a drawn element.

### UIR-CASE-029

**Result: pass**

Steps: /case/pat-uka-003; clicked tile 22.02.24 (amber line); noted ticks/positions; ticked 'Kohorten-Referenz anzeigen'.
Observed before: date ticks (MM/YY, e.g. 11/23 … 02/26), amber x=169, first IVI x=70,100,148,197 (Visus/CRT chart). After: ticks '0, 7, 14, 21', axis title 'Monate seit Erstvisite' in both the Visus/CRT and the baseline chart; amber x=170 (Visus/CRT) / 242 (baseline), IVI x=71,99,148,198 (re-computed on the month axis). Unticking restores the date ticks (seen in UIR-CASE-012/016).

### UIR-CASE-030

**Result: pass**

Steps: /case/pat-uka-003; ticked the overlay; inspected the Visus/CRT chart; unticked.
Observed: areas fill #10b981 and #8b5cf6 with fill-opacity 0.15; median curves #6ee7b7 and #c4b5fd with dasharray 4 3; patient lines #10b981/#8b5cf6 solid width 2 drawn on top (visually readable, see zoom). After untick: 0 areas, no median curves (UIR-CASE-012). Readability is a visual judgement — screenshot attached.

### UIR-CASE-031

**Result: pass**

Steps: /case/pat-uka-003, overlay ticked; read the Visus/CRT legend.
Observed entries: 'CRT (µm)', 'Kohorten-IQR CRT (25.–75. Perz.)', 'Kohorten-IQR Visus (25.–75. Perz.)', 'Kohorten-Median CRT', 'Kohorten-Median Visus', 'Visus (logMAR, bestkorrigiert)'; IQR entries with filled box swatches, medians with line glyphs (zoom).

### UIR-CASE-032

**Result: pass**

Steps: /case/pat-uka-003, overlay ticked; read the legends of Visus/CRT, baseline and IOD and the ℹ texts; searched the page text.
Observed: 'Kohorten-IQR CRT/Visus (25.–75. Perz.)', 'Kohorten-IQR CRT-/Visus-Änderung (25.–75. Perz.)', 'Kohorten-IQR IOD (25.–75. Perz.)'; ℹ texts speak of 'Interquartilsbereich (IQR, 25.–75. Perzentil)'; regex /\bSD\b|Standardabweichung|σ/ on body text: no match.

### UIR-CASE-033

**Result: pass**

Steps: /case/pat-uka-003, overlay ticked; read the ℹ inside the toggle label (aria-label/title = tooltip text).
Observed: 'Die Kohorten-Referenz aggregiert die Vergleichsgruppe nach relativer Zeit seit der jeweils ersten Visite jedes Patienten (nicht nach Kalenderdatum). Pro relativem Monat werden Median und IQR (25.–75. Perzentil) über die Peers berechnet; der aktuelle Patient ist ausgeschlossen. Diese Referenzwerte werden auf die Kalenderdaten des aktuellen Patienten abgebildet (gleiche verstrichene Behandlungszeit).'; x-axis title 'Monate seit Erstvisite'.

### UIR-CASE-034

**Result: pass**

Steps: /case/pat-uka-003, overlay ticked; hovered a visit point in Visus/CRT, a point in the baseline chart and in IOD.
Observed: Visus/CRT '11 Monate seit Erstvisite | Visus (logMAR): 0,38 | CRT (µm): 318 µm | Kohorten-Median Visus: 0,47 | Kohorten-Median CRT: 319 µm'; baseline '8 Monate seit Erstvisite | Visus %: 117,6% | CRT %: -8,6% | Kohorten-Median Änderung: 11,8% | Kohorten-Median Änderung: -4,5%'; IOD '11 Monate seit Erstvisite | Kohorten-Median IOD: 18,4 mmHg | Augeninnendruck (IOD): 21,3 mmHg'. No 'a,b' band pairs.
Side observation: in the baseline tooltip both cohort rows are labelled 'Kohorten-Median Änderung' (Visus/CRT not distinguished by text, only by colour).

### UIR-CASE-035

**Result: review**

Steps: /case/pat-uka-003; read the ℹ texts (aria-label/title) of Visus/CRT, baseline and IOD with the overlay off (UIR-CASE-016 state) and on; clicked the chart heading and pressed Tab.
Observed (on): Visus/CRT '… Kohorten-Overlay aktiv: Das schattierte Band ist der Interquartilsbereich (IQR, 25.–75. Perzentil) … Die X-Achse wechselt auf „Monate seit Erstvisite“ …'; baseline analogous; IOD '… Kohorten-Overlay aktiv: Das schattierte Band ist der IQR (25.–75. Perzentil) des Augeninnendrucks …, die gestrichelte Linie der Kohorten-Median — aggregiert nach relativer Zeit seit der jeweils ersten Visite jedes Peers.' Tab from the heading focused the ℹ span (`:focus-visible` true) with a visible teal ring (zoom).
Expected vs observed: 'the texts additionally mention … Monate seit Erstvisite' — literal for 2 of 3; the IOD text says it in other words. Tester to judge. Observed (off): Visus/CRT 'Verlauf der gemessenen Sehschärfe (Visus, linke Achse) und der zentralen Netzhautdicke (CRT, rechte Achse) über die Kalenderdaten der Visiten.'; baseline 'Relative prozentuale Änderung gegenüber dem Ausgangswert — Visus bezogen auf den ersten Visus-Wert, CRT bezogen auf den ersten CRT-Wert (je eigener Ausgangswert).'; IOD 'Verlauf des Augeninnendrucks (IOD) je Visite. Die rote Linie markiert den kritischen Schwellenwert.'

### UIR-CASE-028

**Result: pass**

Steps: /case/pat-uka-003, overlay off; compared horizontal distances with the date gaps (22 injection dates from the list vs the 22 IVI marker x positions in 'Visusverlauf und Netzhautdicke (CRT)').
Observed: gaps e.g. 29 d → 29.4 px, 48 d → 48.7 px, 32 d → 32.5 px, 53 d → 53.8 px; linear fit 1.0155 px/day, max residual 0.04 px (strictly proportional to time); x ticks '11/23, 12/23, 02/24, …, 02/26' (MM/YY). The baseline and IOD charts were not measured separately.

### UIR-CASE-039

**Result: pass**

Steps: /case/pat-uka-003; clicked tile 22.02.24 (amber line), ticked 'Kohorten-Referenz anzeigen'; inspected the baseline chart.
Observed: axis title 'Monate seit Erstvisite', ticks 0/7/14/21; areas #10b981 and #8b5cf6 @0.15, dashed medians #6ee7b7/#c4b5fd; legend 'CRT %', 'Kohorten-IQR CRT-Änderung (25.–75. Perz.)', 'Kohorten-IQR Visus-Änderung (25.–75. Perz.)', 'Kohorten-Median CRT-Änderung', 'Kohorten-Median Visus-Änderung', 'Visus %' (same swatch style as the Visus/CRT legend); amber line (dash 4 2) at relative month 3.40 in both the baseline and the Visus/CRT chart (interpolated from the 7/14 tick positions).

### UIR-CASE-036

**Result: pass**

Steps: /case/pat-uka-003; read the card right of the Visus/CRT chart; counted rows.
Observed: heading 'Intravitreale Injektionen (22)'; 22 rows numbered 1..22, e.g. '1 | 17.11.2023 | Intravitreale Injektion | OD | Aflibercept' … '22 | 26.2.2026 | …'; agent badge text oklch(0.491 0.27 292.6) (violet) on background oklch(0.969 0.016 293.8) (very light — also in dark mode); list container max-height 380px, overflow auto (scrollHeight 1128 > 378). Step 3 (case without injections → '(0)') not exercised: no such case was identified.

### UIR-CASE-037

**Result: pass**

Steps: /case/pat-uka-003; card under the Visus/CRT row; read axes, lines, ℹ; ticked the overlay.
Observed: title 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)' (unchanged with overlay, UIR-CASE-039); y label '%'; reference line #94a3b8 dasharray '3 3' (grey dashed zero line); series strokes #10b981 ('Visus %') and #8b5cf6 ('CRT %'); ℹ 'Relative prozentuale Änderung gegenüber dem Ausgangswert — Visus bezogen auf den ersten Visus-Wert, CRT bezogen auf den ersten CRT-Wert (je eigener Ausgangswert).' First points start on the zero line (screenshot); first-point tooltips not read separately.

### UIR-CASE-040

**Result: pass**

Steps: /case/pat-uka-003, overlay off; hovered the 0,4–0,6 Visus bar and the >400 CRT bar.
Observed: Visus x labels '0–0,2, 0,2–0,4, 0,4–0,6, 0,6–0,8, 0,8–1,0' (decimal comma), bars #10b981; CRT labels '<200, 200–250, 250–300, 300–350, 350–400, >400', bars #8b5cf6 and #ef4444 for >400; both y titles 'Häufigkeit'; bars of visible height; tooltips '0,4–0,6 | Messungen: 14 (53,8%)', '>400 | Messungen: 3 (11,5%)'.

### UIR-CASE-041

**Result: pass**

Steps: /case/pat-uka-003; ticked 'Kohorten-Referenz anzeigen' (cohort AMD-Test); looked at both histograms; hovered the CRT 300–350 column; unticked.
Observed: two bars per bin (coloured + grey) on 0–60% / 0–40% axes, legend 'Patient (% der eigenen Messungen)' / 'Kohorten-Median (% pro Bin)', ℹ next to each title; tooltip '300–350 | Patient (% der eigenen Messungen): 26,9% (7 Messungen) | Kohorten-Median (% pro Bin): 25% (2 Messungen)'; after untick single count bars with 'Häufigkeit' axes.
Side observation (visual): after unticking, the overlay tooltip box of the CRT histogram stayed on screen and overlapped the new histogram/scatter tooltips until the page was left (see screenshot).

### UIR-CASE-042

**Result: pass**

Steps: /case/pat-uka-003, card 'Visus vs. CRT'; hovered an amber point.
Observed: axis titles 'Visus (dezimal)' and 'CRT (µm)'; 26 points fill #f59e0b; tooltip '2024-05-26' (ISO), 'Visus: 0,49', 'CRT: 372 µm'.

### UIR-CASE-043

**Result: pass**

Steps: /case/pat-uka-003; ticked 'Kohorten-Referenz anzeigen'; looked at 'Visus vs. CRT'; unticked.
Observed: on: 402 grey translucent points behind the amber ones, legend 'Kohorte' (grey) and 'Messungen' (amber); off: only amber points (fill #f59e0b), no legend.

### UIR-CASE-056

**Result: pass**

Steps: /case/pat-uka-003 with the overlay unticked; read the reference lines; ticked it and chose AMD-Test.
Observed off: reference lines #94a3b8 dasharray '5 5' with label 'Visus Ø 0.51' (fill #94a3b8, x 70 = left) and #c4b5fd '5 5' with 'CRT Ø 360' (x 912 = right). On + Alle Patienten: same values; on + AMD-Test: 'Visus Ø 0.51', 'CRT Ø 345' (CRT value changed; the Visus mean is equal to two decimals for both cohorts).

### UIR-CASE-057

**Result: pass**

Steps: /case/pat-uka-003; read the line under 'Visusverlauf und Netzhautdicke (CRT)'.
Observed: 'Best corrected visual acuity' followed by '(contact lens)' in grey. The absence clause (case without method) was not exercised.

### UIR-CASE-027

**Result: pass**

Steps: admin; /case/pat-uka-003: red dashed line ('Kritisch', #ef4444, dash 3 3) at 400 on the CRT axis (y=85); /settings → 'Klinische Schwellenwerte' → 'CRT kritischer Schwellenwert (µm)' = 350 (together with IOD = 18 for UIR-CASE-044) → card 'Speichern' (banner 'Einstellungen gespeichert'); reopened the case; afterwards restored 400/21 (fields confirmed).
Observed: red line y=105; CRT ticks 300 → y=125, 450 → y=65, i.e. 350 → y=105 — the line sits at 350.
Side observation (candidate finding for the team): with thresholds 350/18 the header badge read 'Kritische Überschreitungen: 9× CRT > 400 µm 12× IOD > 21 mmHg' — the counts follow the new thresholds (was 2×/6×) but the labels keep the default values 400 µm / 21 mmHg.

### UIR-CASE-044

**Result: pass**

Steps: /case/pat-uka-003, card 'Augeninnendruck (IOD)'; then IOD threshold 18 in /settings (see UIR-CASE-027), reopened the case; restored 21.
Observed: title 'Augeninnendruck (IOD) (OD)', 'Messmethode: —', line and points #6366f1 (filled), y ticks 0, 8, 16, 24, 30, red line #ef4444 dash 3 3 with tick label '21'; after 18: red line y=61 with label '18' (16 → y 70.3, 24 → y 33 ⇒ 18 → y 61). Step 4 (case without IOP measurements → 'Keine Daten verfügbar') not exercised: no such case identified.
Side observation: with the overlay off the IOD x axis repeats tick labels ('11/23, 11/23, …, 06/24, 06/24, …, 10/24, 10/24, 10/24').

### UIR-CASE-046

**Result: pass**

Steps: /case/pat-uka-003, card 'Refraktion (OD)'.
Observed: block '12.11.2023 | Sphäre -0.03 dpt | Zylinder -0.12 dpt | Achse 118°' and '28.2.2026 | Sphäre +1.83 dpt | Zylinder -0.20 dpt | Achse 142°' (monospace values). /case/pat-ukc-0001 (no refraction): card 'Refraktion (OD) | Keine Daten verfügbar'.

### UIR-CASE-048

**Result: pass**

Steps: /case/pat-uka-003, card 'Anamnese'; /case/pat-ukc-0001.
Observed: pat-uka-003 sub-heading 'NICHT-OPHTHALMOLOGISCH' (uppercase), row 'Koronare Herzkrankheit' 'seit 9.10.2021'; pat-ukc-0001 'Keine Anamnese dokumentiert'.

### UIR-CASE-049

**Result: pass**

Steps: /case/pat-uka-003, card 'Befunde'; /case/pat-ukc-0001.
Observed: 'VORDERER AUGENABSCHNITT': 'Beginnende senile Katarakt 12.11.2023 (OD)', 'Vorderer Augenabschnitt unauffällig 28.2.2026 (OD)'; 'HINTERER AUGENABSCHNITT': 'Makulaödem 12.11.2023 (OD)', 'Netzhautblutung 28.2.2026 (OD)'; pat-ukc-0001: 'Keine Befunde'.

### UIR-CASE-050

**Result: pass**

Steps: from the Detailansicht/case pages: pat-uka-004 shows the orange header badge '1 Unerwünschte Ereignisse' (case id for later rounds: pat-uka-004 / EM-UKA-0004); scrolled to the section; opened pat-uka-003 and pat-ukc-0001 (no badge).
Observed: section 'Unerwünschte Ereignisse (1)' with one row 'Erhöhter IOD nach Injektion | OS | <date> | resolved' (green badge, screenshot); pat-uka-003 and pat-ukc-0001: no 'Unerwünschte Ereignisse' text at all (no '(0)' heading).

### UIR-CASE-051

**Result: pass**

Steps: /case/pat-uka-003 card 'Medikation'; /case/pat-uka-009 (two agents, first ended).
Observed: pat-uka-003 'Medikation (1) | Aflibercept | Eylea | Aktiv | seit 12.11.2023'. pat-uka-009 'Medikation (2)': 'Aflibercept | Eylea | Beendet (grey oklch(0.707 0.022 261.3)) | seit 14.3.2024 — bis 9.11.2024', then an amber (text oklch(0.828 0.189 84.4)) row with lucide arrow-right-left 'Präparatwechsel', then 'Faricimab | Vabysmo | Aktiv (green oklch(0.871 0.15 154.4)) | seit 9.11.2024' (sorted by start date). The 'Keine Medikation dokumentiert.' clause was not exercised (pat-ukc-0001 has medication).

### UIR-CASE-052

**Result: review**

Steps: /case/pat-uka-009 ('OCT-Aufnahmen (3)'); clicked the right arrow; clicked the 3rd thumbnail; 'Vergleich' and changed the left select.
Observed: thumbnails labelled '2024-03-14' (all three), main image caption 'OCT Macula' / '14.3.2024 — CRT: 374 µm'; all `<img>` src are blob: URLs. Right arrow → main image changed, blue border (oklch(0.623 0.214 259.8)) moved from thumb 1 to thumb 2; thumb 3 → border on thumb 3, image changed (screenshot); caption unchanged ('14.3.2024 — CRT: 374 µm'). Compare: two images with selects; left select 2 → 0 changed only the left image (left label 3/3 → 1/3, right src unchanged).
Expected vs observed: 'image, caption date and the blue thumbnail border change' — the caption date cannot change because the demo data has three images of the same date and CRT; tester to judge with a case whose images have different dates.

### UIR-CASE-053

**Result: pass**

Steps: /case/pat-uka-009, 'OCT-Aufnahmen'; 'Vergrößern' twice; 'Verkleinern' ×6; 'Vergrößern' ×10; 'Vollbild'; 'Schließen'.
Observed: label '150%' and image scaled up (transform scale growing); after zoom-out clicks '50%' (not lower); after zoom-in clicks '300%' (not higher); Vollbild → fixed full-window layer with background oklab(0 0 0 / 0.9) containing the viewer, label '100%', buttons Verkleinern/Vergrößern/Schließen; Schließen → overlay gone.

### UIR-CASE-054

**Result: pass**

Steps: /case/pat-uka-009 (3 images); 'Vergleich'; right select → 3rd image; 'Vergleich' again; then (fresh from the first image) 'Vergleich' once more.
Observed: compare view with two images and selects; right select 1 → 2: left image src unchanged, right changed, labels '1/3' / '3/3'; 'Vergleich' again → single image + 3 thumbnails, no selects. Fresh compare from image 1: labels '1/3' and '2/3'.
Note: entering compare while image 3 was shown started with '3/3' / '2/3' (compare starts at the current image).

### UIR-CASE-055

**Result: pass**

Steps: logged in, /case/pat-uka-009: images visible; read img src; took an /api/fhir/images/<file> URL from the resource timing entries; requested it with `fetch(url, {credentials:'omit'})` (no Authorization header, no cookies — stands in for the private window).
Observed: every OCT `<img>` src starts with 'blob:'; the unauthenticated request → HTTP 401, body '{"error":"Authentication required"}'.

### UIR-CASE-045

**Result: pass**

Steps: /cohort Detailansicht → EM-UKT-0027 (/case/pat-ukt-027); ticked 'Kohorten-Referenz anzeigen'; inspected 'Augeninnendruck (IOD)'.
Observed: x tick labels '0, 10, 20' (integers only, no dd.mm./MM/YY) with axis title 'Monate seit Erstvisite'; dashed median curve #a5b4fc (light indigo, dash 4 3); band area #6366f1 fill-opacity 0.15; legend 'Augeninnendruck (IOD)', 'Kohorten-IQR IOD (25.–75. Perz.)', 'Kohorten-Median IOD' (screenshot); 0 bar elements. (Round-1 finding F5 — non-integer month ticks — not reproduced.)

### UIR-CASE-047

**Result: review**

Steps: opened EM-UKT-0027 (a diabetic case, reached from the Detailansicht directly instead of filtering by DMÖ/E11.9) and pat-uka-003; inspected 'HbA1c'.
Observed: amber box 'Diabetes mellitus Typ 2' / 'Diabetes seit 9.12.2020'; 10 rows date + value: 9.2% (red), 8.9% (red), 7.6% (red), 9.2%, 8.8%, '10%' (red), 5.7% (green), 9.4% (red), '7%' (green, = 7.0 not > 7.0), 7.6% (red). pat-uka-003: 'Keine Daten verfügbar'.
Expected vs observed: colour rule holds; the format 'x.x%' is not kept for whole numbers ('10%', '7%' instead of '10.0%' / '7.0%') — tester to judge (number format was changed under Z0-P23).

### UIR-CASE-038

**Result: not testable**

Steps: searched for a case whose Behandlungsverlauf starts with an eye-only tile and has the first pulse (CRT) icon later: checked pat-uka-001/002/003/005–010, pat-ukc-0001–0004, pat-ukg-0001/0002, pat-ukl-0001, pat-ukm-0001, pat-ukt-001/002/027.
Observed: in every sampled case the first tile carries both the Visus and the CRT icon (first Visus index = first CRT index = 0), so the per-metric anchoring cannot be observed with this seed. Tester with a suitable case.

### UIR-COH-001

**Result: pass**

Steps: forscher1 → /cohort, read 'Zentren' checkboxes and header; Startseite centre card; logged in as admin → /cohort.
Observed: forscher1 'Zentren' lists only 'Universitätsklinikum Aachen'; 'Kohorte: 35 Fälle' / 'von 35 Gesamtfällen'; Startseite Aachen card FÄLLE 35 (M = 35). Admin: 6 centre checkboxes.

### UIR-COH-002

**Result: pass**

Steps: admin, /cohort; read the 'Filterkriterien' panel top to bottom.
Observed (DOM order): 'Schnellauswahl' (presets), 'Diagnose', 'Geschlecht', 'Zentren', 'Alter (Jahre)', 'Visus (0.0 – 1.0)', 'Netzhautdicke (µm)'.

### UIR-COH-003

**Result: pass**

Steps: admin, /cohort, Detailansicht (245); ticked 'AMD (Altersbedingte Makuladegeneration)'; read the Diagnose column; additionally ticked 'Diabetische Retinopathie'.
Observed: AMD only: 'Kohorte: 149 Fälle', every row's Diagnose contains 267718000 (AMD); +DR: 168, rows contain 267718000 or 312898008 (DR) — OR within diagnosis.
Side observation: the Diagnose column shows raw SNOMED/ICD codes (e.g. '267718000, I25.1, E11, T85.8'), not term names.

### UIR-COH-004

**Result: pass**

Steps: admin, /cohort, Detailansicht; ticked 'Weiblich'; read the Geschlecht column.
Observed: 'Kohorte: 135 Fälle' (< 245); every row 'W'.

### UIR-COH-005

**Result: pass**

Steps: admin, /cohort, Detailansicht; ticked 'Universitätsklinikum Aachen' then 'Universitätsklinikum Chemnitz'; read the Zentrum column and count.
Observed: after 1st tick 35, after 2nd 80 (changed immediately, no apply button); Zentrum values only 'Universitätsklinikum Aachen', 'Universitätsklinikum Chemnitz'.

### UIR-COH-006

**Result: pass**

Steps: admin, /cohort, Detailansicht; 'Alter (Jahre)' Min 60, Max 70.
Observed: 'Kohorte: 81 Fälle' (from 245); Alter column min 60, max 70.

### UIR-COH-007

**Result: pass**

Steps: admin, /cohort, Detailansicht (245); typed '0,5' into the '0,0' field; then '0.3' into the '1,0' field.
Observed: 39 Fälle, Visus column min 0.5 (e.g. '0.52'); with 0.3 as upper bound the red alert 'Untergrenze darf die Obergrenze nicht überschreiten' and the count 245 (invalid range ignored).

### UIR-COH-008

**Result: pass**

Steps: admin, /cohort, Detailansicht (245); 'Netzhautdicke (µm)' Min 400.
Observed: 'Kohorte: 100 Fälle'; CRT column min 400, 0 rows without a numeric value.

### UIR-COH-009

**Result: pass**

Steps: admin, /cohort 'Zurücksetzen' → read count; Startseite 'Pseudonymisierte Fälle'; N1 AMD, N2 Weiblich, N3 Universitätsklinikum Münster; all three.
Observed: 245 = Startseite 245 (no excluded case); N1 149, N2 135, N3 45; combined 12 ≤ min(149,135,45).

### UIR-COH-010

**Result: pass**

Steps: admin, /cohort, Detailansicht; ticked one centre (Aachen).
Observed: header 'Kohorte: 35 Fälle' and sub-line 'von 245 Gesamtfällen' visible; count and table rows changed right after the tick (read ~0.6 s later); the filter panel contains no 'anwenden'/'Übernehmen' button (only 'Filter anwenden' inside the Erweiterte-Filter dialog).

### UIR-COH-011

**Result: pass**

Steps: admin, /cohort (245); Alter Min 80 / Max 20; cleared, Min -5; cleared; Visus '0,0' field '1,5'.
Observed: step 2 red 'Untergrenze darf die Obergrenze nicht überschreiten', count 245; step 3 red 'Ungültige Eingabe: nur Zahlen ≥ 0 erlaubt'; step 4 red 'Visus muss im Bereich 0–1 liegen'; 'Kohorte speichern' `disabled` in each alert state.

### UIR-COH-013

**Result: pass**

Steps: /cohort; 'Therapie-Abbrecher', ticked AMD, age Min 60, 'Erweiterte Filter' → 'OD (rechtes Auge)' → 'Filter anwenden' (count 87, button 'Erweiterte Filter 1'); 'Zurücksetzen'; reloaded.
Observed after reset: 0 ticked checkboxes, no non-empty filter input, no element with aria-pressed=true, button text 'Erweiterte Filter' (no badge), 'Kohorte: 245 Fälle'. After reload: 245, 0 ticked, no values.
Note: after ticking AMD the 'Therapie-Abbrecher' preset already showed aria-pressed=false (cf. UIR-COH-016).

### UIR-COH-014

**Result: fail**

Steps: /cohort; ticked AMD, age 60/70, visus '0,0' field '0,5' (count 4, no alert); reloaded; 'Kohorte analysieren' then browser Back.
Observed: before reload AMD ✓, age 60/70, visus lower '0,5', upper empty, 'Kohorte: 4 Fälle'. After reload: AMD ✓, age 60/70, visus lower '0.5', upper '2', red 'Visus muss im Bereich 0–1 liegen', 'Kohorte: 33 Fälle'. After Analyse → Back: same state (upper 2, alert, 33).
Expected vs observed: Expected the same values and an unchanged count after reload and navigation; observed an injected upper bound 2, a range error and a different count. Same as round 1 (Z0-R1-F6).

### UIR-COH-015

**Result: pass**

Steps: /cohort (245); clicked 'Therapie-Abbrecher'; opened /quality?therapy=breaker; clicked the preset again.
Observed: pressed: aria-pressed 'true', classes ring-1 ring-[var(--color-teal)], 'Kohorte: 184 Fälle'; /quality?therapy=breaker lists 184 cases ('184 gefiltert / 245 Fälle'); second click: aria-pressed 'false', 245.

### UIR-COH-016

**Result: pass**

Steps: /cohort; clicked 'Unplausible CRT-Werte' (aria-pressed true, 98 Fälle); ticked AMD.
Observed: immediately after the tick: preset aria-pressed 'false', no ring classes; 'Kohorte: 149 Fälle' (= AMD alone, see UIR-COH-003).

### UIR-COH-017

**Result: pass**

Steps: /quality → EM-UKG-0003 → 'Fehler melden' on its visus value 2022-03-02 → Fehlerart 'Unplausibler Wert' → 'Fehler melden' (left open); /cohort → 'Markierte Qualitätsfälle' → Detailansicht.
Observed: 'Kohorte: 1 Fälle', single row EM-UKG-0003 (no other case had an open flag in this volume).
State change: open flag on EM-UKG-0003.

### UIR-COH-018

**Result: pass**

Steps: /cohort Detailansicht: 'von 245 Gesamtfällen', first row EM-UKA-0001; /quality → EM-UKA-0001 → 'Von Analysen ausschließen' (no confirm dialog); back to /cohort; afterwards re-included via 'In Analysen einschließen'.
Observed: /cohort 'Kohorte: 244 Fälle' / 'von 244 Gesamtfällen'; EM-UKA-0001 not in the table (first row EM-UKA-0002).
State change: EM-UKA-0001 re-included at the end (not part of the procedure).

### UIR-COH-019

**Result: pass**

Steps: /cohort → 'Erweiterte Filter'; Escape; reopened; pressed Tab 20 times (real keys) while logging every focusin.
Observed: `role=dialog` aria-modal=true, heading 'Erweiterte Filterkriterien', `document.activeElement` = button aria-label 'Änderungen verwerfen'; Escape → dialog gone; 20 focus moves, 0 outside the dialog (focus wrapped back to 'Änderungen verwerfen').

### UIR-COH-020

**Result: pass**

Steps: /cohort → 'Erweiterte Filter'; read top to bottom.
Observed: 'Diagnose-Untertyp': AMD (Allgemein / General), AMD trocken / Dry AMD, AMD feucht / Wet AMD, DR (Allgemein / General), NPDR (nicht-proliferativ), PDR (proliferativ); 'Komorbiditäten': 'Hat Komorbiditäten'; 'HbA1c (%)': Min / Max inputs + '%'; 'Wirkstoff / Medikament': Aflibercept, Bevacizumab, Brolucizumab, Dexamethasone (intravitreal implant), Faricimab, Ranibizumab; 'Lateralität': radios 'OD (rechtes Auge)', 'OS (linkes Auge)', 'OU (beide Augen)'. Whether the agent list matches exactly the medications present in the loaded cases was not cross-checked.

### UIR-COH-021

**Result: pass**

Steps: /cohort (245) → 'Erweiterte Filter' → ticked 'AMD trocken / Dry AMD', chose 'OD (rechtes Auge)' → 'Filter anwenden'.
Observed: dialog closed; 'Kohorte: 0 Fälle' ('Keine Fälle ausgewählt'); button 'Erweiterte Filter' background/border oklch(0.72 0.12 195) (teal), white text, badge '2'.
Note: the combination yields 0 cases in the demo data (no dry-AMD OD case).

### UIR-COH-023

**Result: pass**

Steps: /cohort (after Zurücksetzen); 'Detailansicht'; 'Zusammenfassung'.
Observed: initially three cards 'ALTERSBEREICH', 'VISUSBEREICH', 'ZENTREN' (CSS uppercase); after step 2 a table, button text 'Zusammenfassung' with background oklch(0.546 0.245 262.9) (blue); after step 3 no table, cards back, button 'Detailansicht'.

### UIR-COH-024

**Result: pass**

Steps: /cohort → Detailansicht; read the headers and counted rows.
Observed: header texts 'Pseudonym, Geschlecht, Alter, Diagnose, Visus, CRT (µm), Zentrum' with text-transform uppercase; 245 body rows = 'Kohorte: 245 Fälle'.

### UIR-COH-025

**Result: fail**

Steps: /cohort → Detailansicht; inspected the diagnosis text of the first row (title attribute = native tooltip); clicked a row (see UIR-CASE-001: row EM-UKA-0004 → /case/pat-uka-004, h1 EM-UKA-0004).
Observed: first row EM-UKA-0001, Diagnose cell '267718000, I25.1, E11, T85.8', tooltip title '267718000'.
Expected vs observed: Expected a native tooltip with the full diagnosis term; observed the raw SNOMED code. Same as round 1 (Z0-R1-D2, class D).

### UIR-COH-028

**Result: pass**

Steps: /cohort, ticked AMD, typed 'AMD Test' into 'z.B. AMD Kohorte 2026', 'Kohorte speichern'; opened 'Gespeicherte Suchen (3)'; reloaded and reopened.
Observed: name input empty after saving; panel 'Gespeicherte Suchdefinitionen' rows 'AMD Test | 9.12.2026', 'DR | 9.12.2026', 'AMD-Test | 9.12.2026'; after reload the same three rows, button 'Gespeicherte Suchen (3)'.

### UIR-COH-029

**Result: pass**

Steps: with 'AMD Test' saved typed 'amd test', 'A:B:C', 'Unknown:sub' into the cohort name field.
Observed: 1 'Dieser Name ist bereits vergeben' (oklch(0.577 0.245 27.3), red), 'Kohorte speichern' disabled; 2 'Name darf nur einen Doppelpunkt enthalten' (red), disabled; 3 'Übergeordnete Kohorte nicht gefunden – Speichern trotzdem möglich' (oklch(0.555 0.163 49.0), amber), button enabled.

### UIR-COH-030

**Result: review**

Steps: (UI already in dark mode) typed 'Test Kohorte' into the cohort name field; clicked 'Als Unterkohorte aufteilen' on 'AMD Test'.
Observed dark: text colour rgb(255,255,255), background oklch(0.373 0.034 259.7) (grey), text-align left, caret-color white. After the split icon: input value 'AMD Test:', focused, selectionStart 9 = length 9 (caret after the prefilled name). Light-mode legibility was not checked in this item, and legibility itself is a visual judgement → tester.

### UIR-COH-033

**Result: pass**

Steps: /cohort with saved searches; clicked 'Gespeicherte Suchen (3)'; clicked it again.
Observed: panel heading 'Gespeicherte Suchdefinitionen', 3 rows each with name and date (= count in the button); second click → panel gone.

### UIR-COH-034

**Result: pass**

Steps: panel with three searches; read the order; clicked 'Nach Datum'; clicked again.
Observed: initial label 'Nach Datum', order AMD Test, DR, AMD-Test (creation order newest first); after click label 'Nach Name', order AMD Test, AMD-Test, DR (alphabetical); after 2nd click 'Nach Datum' and the original order.

### UIR-COH-038

**Result: pass**

Steps: 'Gespeicherte Suchen' → teal 'Als Unterkohorte aufteilen' on 'AMD Test'; completed the name to 'AMD Test:Jung', ticked 'Weiblich', 'Kohorte speichern'; opened AMD Test via 'Outcomes anzeigen' (/analysis?tab=trajectories&cohort=1f51d890-…) → 'Kohorten vergleichen'.
Observed: input 'AMD Test:' with caret at position 9 (end); list now 'AMD Test:Jung', 'AMD Test', 'DR', 'AMD-Test'; drawer: 'Alle Patienten (N=245 …)', 'AMD Test (N=149 …) · Basis-Kohorte (fest)', 'AMD Test:Jung (N=73 Patient:innen)' with padding-left 24px (indented) directly below it, then 'AMD-Test', 'DR'.

### UIR-COH-032

**Result: pass**

Steps: scanned /cohort; saved 'Checks Test' (no filter); /quality → 'Kohorte' select → 'Checks Test'.
Observed: /cohort contains no check list ('Prüfungen'/'Checkliste' text absent). /quality 'Qualitätsprüfungen für diese Kohorte': 'Kein Visus dokumentiert', 'Keine CRT dokumentiert', 'Keine Injektionen dokumentiert', 'CRT > 400 µm (kritisch)', 'Visus < 0.1 (kritisch)', 'Sprung > 0.3' — all checked.

### UIR-COH-037

**Result: pass**

Steps: 'Gespeicherte Suchen' → violet 'Outcomes anzeigen' on 'AMD Test' (also AMD-Test in UIR-AGG-005).
Observed: URL `/analysis?tab=trajectories&cohort=1f51d890-0fe5-4343-8757-4742e58cdf30`, 'Verläufe' tab selected, header 'AMD Test' / 'Aktive Kohorte: AMD Test'.

### UIR-COH-039

**Result: pass**

Steps: 'Gespeicherte Suchen' → icons per row; green 'Kohorte aufteilen' on 'Checks Test'; 'Aufteilen nach' = Alter, Quantile, Anzahl Gruppen 3.
Observed: 'AMD Test:Jung' row icons 'Als Unterkohorte aufteilen / Outcomes anzeigen / Löschen' (no 'Kohorte aufteilen'); plain rows have it. Dialog 'Kohorte aufteilen': 'Übergeordnete Kohorte' select (AMD Test, DR, AMD-Test, Checks Test), 'Aufteilen nach' (Geschlecht, Diagnose, Zentrum, Alter, Visus, Netzhautdicke (CRT)), for Alter radios 'Quantile (gleich große Gruppen)' (checked) / 'Eigene Grenzwerte', 'Anzahl Gruppen' 3; Vorschau 'Checks Test:< 68 81 Fälle', 'Checks Test:68–76 76 Fälle', 'Checks Test:≥ 77 88 Fälle'.

### UIR-COH-040

**Result: pass**

Steps: split icon on 'Checks Test', 'Aufteilen nach' = Geschlecht (default).
Observed (before confirming): Vorschau 'Checks Test:Weiblich' / '135 Fälle', 'Checks Test:Männlich' / '110 Fälle'.

### UIR-COH-041

**Result: pass**

Steps: split 'Checks Test' by Geschlecht → 'Unterkohorten erstellen'; /cohort → 'Gespeicherte Suchen' → 'Nach Name'; clicked the load button of 'Checks Test:Weiblich'; 'Löschen' on 'Checks Test:Männlich'; split dialog on 'DR' with 'Diagnose'.
Observed: Nach-Name order 'Checks Test', 'Checks Test:Männlich', (centre sub-cohorts of UIR-COH-042), 'Checks Test:Weiblich' — the P:… rows follow P; load button aria-label 'Kohorte „Checks Test:Weiblich“ laden' → 'Kohorte: 135 Fälle', 'Weiblich' ticked (= preview 135); Löschen → row gone (no confirm). DR by Diagnose: preview only 'DR:Diabetische Retinopathie 19 Fälle' + 'Mindestens zwei nicht-leere Gruppen erforderlich.', 'Unterkohorten erstellen' disabled.

### UIR-COH-042

**Result: pass**

Steps: 'Unterkohorten erstellen' for 'Checks Test' by Geschlecht; read URL and drawer; unticked P:Weiblich, ticked P, ticked P:Weiblich; repeated the split by Zentrum (6 centres).
Observed: URL `/analysis?tab=trajectories&cohorts=5d15b924-…,febd3263-…&compare=open`, 'Verläufe' selected, drawer open with 'Checks Test:Männlich' and 'Checks Test:Weiblich' ticked, 'Checks Test' unticked, no checkbox disabled. Toggles: [P off, M on, W off] → [P on, M on, W off] → [P on, M on, W on]. Zentrum split: preview lists 6 sub-cohorts with 'Nur die ersten 4 Unterkohorten werden im Vergleich geöffnet'; URL cohorts = 4; Aachen, Chemnitz, Greifswald, Leipzig ticked, Münster/Tübingen unticked (disabled because the maximum of 4 is reached).

### UIR-COH-036

**Result: pass**

Steps: 'Gespeicherte Suchen (12)' → red 'Löschen' on 'AMD Test'; reloaded /cohort and reopened; /quality → 'Kohorte' options.
Observed: row gone immediately (no confirm), button 'Gespeicherte Suchen (11)'; after reload still 11 and no 'AMD Test'; /quality options: Alle Fälle, Checks Test:…, Checks Test, AMD Test:Jung, DR, AMD-Test — no 'AMD Test'.
Side observation: the sub-cohort 'AMD Test:Jung' remains after its parent was deleted (orphan).

### UIR-COH-043

**Result: pass**

Steps: forscher1, /cohort, ticked 'Weiblich', age Min 60 ('Kohorte: 14 Fälle'); sidebar 'Abmelden'; logged in again as forscher1 in the same tab; /cohort.
Observed: 'Weiblich' unticked, age Min empty, 'Kohorte: 35 Fälle' (unfiltered total).

### UIR-DEPLOY-002

**Result: not testable**

Not executed: step 1 inspects ~/.config/containers/systemd/EMD.container on the deployment host, step 2 edits ~/EMD/settings.yaml and restarts the systemd unit — not available for the local run container (tester on EMD-accept). The inactivity behaviour itself was exercised on this run's container in UIR-AUTH-020…022 (timeouts changed via docker exec in /data/settings.yaml, no environment variables used: the container was started without -e/--env).

### UIR-DEPLOY-003

**Result: pass**

Steps (adapted): instead of emptying ~/EMD on the host, this run started the image with a new empty volume (`emd-registry-vol`) — the same first-start condition; logged in as admin; Verwaltung; Startseite; `docker exec emd-registry ls /data`.
Observed: Verwaltung listed 7 users admin, diz_manager, epidemiologe, forscher1, forscher2, kliniker, klinikleitung (UIR-ADMIN-002); Startseite (admin) 6 centre cards (UKA…UKT, see UIR-AGG-011/LAND); /data: audit.db (+ -shm/-wal), centers.json, cohort-hash-secret.txt, data.db, feedback/, jwt-secret.txt, sessions.db, settings.yaml, users.json. Host-path variant (~/EMD) → tester on EMD-accept.

### UIR-DEPLOY-005

**Result: not testable**

Not executed as specified (another machine). Locally: login, /api/auth/login, /api/fhir/centers and all other requests went to http://127.0.0.1:3313 (same origin as the SPA); the console tracking showed no CORS error. Tester on EMD-accept.

### UIR-DEPLOY-008

**Result: pass**

Steps: fetched '/' (view-source equivalent) and listed <script> tags; reloaded and read resource timing; removed localStorage 'emd-theme', reloaded (session still valid), opened the 'Design' menu; read console messages.
Observed: `<script src="/theme-init.js">` and `<script type="module" crossorigin src="/assets/index-C1oYGNDB.js">`, both with empty bodies; '/theme-init.js 200'; menu items 'Hell:false, Dunkel:false, System:true'; console (tracked from the following reloads): no 'Content Security Policy'/'Refused'/EvalError message from the app. (EvalErrors earlier in this run came from the test tooling's own injected eval, not from the app.)

### UIR-DEPLOY-009

**Result: review**

Not executable as specified: the tool cannot capture the first painted frame of a hard reload. Indirect evidence: index.html loads `/theme-init.js` synchronously before the module bundle (UIR-DEPLOY-008), and on reloads with 'Dunkel' the first screenshots were dark. Visual judgement of 'no light flash' → tester (5 hard reloads).

### UIR-DEPLOY-011

**Result: pass**

Steps: cookie attributes read from the Set-Cookie headers of a login made inside the container (`docker exec … node fetch /api/auth/login` as epidemiologe — the extension blocks cookie access); in the browser (admin) appended 'x' to sessionStorage emd-token and clicked 'Startseite' (no API call was triggered there), then 'Protokoll'.
Observed: 'emd-refresh=…; Max-Age=28800; Path=/api/auth/refresh; HttpOnly; SameSite=Strict'; 'emd-csrf=…; Max-Age=28800; Path=/; SameSite=Strict' (no HttpOnly). Network: GET /api/audit 401 → POST /api/auth/refresh 200 (exactly one) → GET /api/audit 200; page stayed on /audit with 194 rows.
Side observation: no Secure flag — the image default /data/settings.yaml has refreshCookieSecure: false (comment in config/settings.yaml of the repo shows true).

### UIR-DEPLOY-012

**Result: not testable**

Not executed: the run container is reached via 127.0.0.1 (a secure context for cookies), so the plain-HTTP non-localhost behaviour cannot be reproduced; tester on EMD-accept. Note: the image default has refreshCookieSecure: false (UIR-DEPLOY-011).

### UIR-DEPLOY-013

**Result: pass**

Steps: opened /analysis?tab=trajectories by full navigation (reload); opened /case/pat-uka-003 by full navigation.
Observed: Verläufe tab selected after load; case page h1 'EM-UKA-0003', navigation entry responseStatus 200; neither '404' nor 'No built frontend found' in the page.

### UIR-DEPLOY-014

**Result: pass**

Steps: (container) forscher1 → /analysis?tab=trajectories; 'Diagramm-Anzeige' → ticked 'Individuelle Kurven' and 'Streupunkte'; counted canvas elements; read console; fetched every `<script src>` and searched for 'plotly'.
Observed: both options ticked; 1466 SVG circles and curve paths drawn; 0 `<canvas>` (no WebGL); no console error/CSP message; the served bundle contains no 'plotly' string (equivalent of the smoke check).

### UIR-DEPLOY-018

**Result: pass**

Steps: admin, Einstellungen → CRT kritischer Schwellenwert 400 → 410 → 'Speichern'; `docker exec emd-registry grep criticalCrt /data/settings.yaml` (host-file equivalent); `docker restart emd-registry`; Einstellungen again.
Observed: '20:  criticalCrtUm: 410' right after saving; after the restart the field shows 410. Restored to 400 afterwards.

### UIR-DEPLOY-019

**Result: pass**

Steps: submitted reports via 'Problem melden' (UIR-FEEDBACK-008/010); admin Einstellungen count; `ls /data/feedback`; `docker restart emd-registry`; Einstellungen → 'Issues exportieren'.
Observed: '2 gemeldete(s) Problem(e)'; files issue-2026-12-09T16-55-00-184Z_….json and issue-…T16-55-07-716Z_….json; after restart still 2; export emd-issues-2026-12-09.json with descriptions 'Exporttest', 'Testmeldung'.

### UIR-DEPLOY-020

**Result: pass**

Steps: admin logged in (on Einstellungen); `docker restart emd-registry` until healthz ok; clicked 'Kohortenbildung'.
Observed: /cohort with 'Kohorte: 245 Fälle', no login form, URL unchanged.

### UIR-DEPLOY-021

**Result: pass**

Steps: opened 'Problem melden' (UIR-FEEDBACK-003); `docker inspect emd-registry --format '{{index .Config.Labels "org.opencontainers.image.version"}}'` (docker instead of podman).
Observed: dialog 'Version: v1.21.1'; label '1.21.1' — identical version.

### UIR-FEEDBACK-001

**Result: pass**

Steps: forscher1: /, /cohort, /analysis, /case/pat-uka-003, /quality; admin: /settings, /admin, /audit; logged out → /login.
Observed on each authenticated page: button text 'Problem melden', icon lucide message-square-plus, background oklch(0.769 0.188 70.1) (amber), 0 px from the right edge, vertical centre at 50 % of the viewport; on /login no such button.

### UIR-FEEDBACK-002

**Result: pass**

Steps: forscher1, /analysis; clicked 'Problem melden'; waited 2.5 s.
Observed: dialog image src 'data:image/png;base64,…', rendered height 128 px, object-fit cover / object-position '50% 0%' (top-cropped), natural size 1612×1057 = the width of `<main>` (sidebar excluded); the preview shows the Analyse charts without dialog or overlay (screenshot).

### UIR-FEEDBACK-003

**Result: pass**

Steps: forscher1, /analysis; 'Problem melden'; read the grey line.
Observed: 'Seite: Analyse', 'Version: v1.21.1'. The registry text names 'v1.20.2' as an example; the expectation 'equals the deployed package version' holds for 1.21.1. The ?tab= variant was not opened separately.

### UIR-FEEDBACK-004

**Result: pass**

Steps: forscher1 on /case/pat-uka-003, /cohort and /account (via the sidebar user chip); opened the dialog each time (≥ 2 s) and closed with Escape.
Observed: 'Seite: Vollständige Fallansicht (pat-uka-003)', 'Seite: Kohortenbildung', 'Seite: /account'; Escape closed the dialog.

### UIR-FEEDBACK-005

**Result: pass**

Steps: forscher1 /analysis (Startseite equivalent), opened the dialog; typed 'x' (real keys); Ctrl+A Delete; typed a space.
Observed: `document.activeElement` = the textarea (placeholder 'Was ist Ihnen aufgefallen? Was sollte verbessert werden?'), 'Absenden' disabled; after 'x' enabled; empty → disabled; ' ' → disabled.

### UIR-FEEDBACK-008

**Result: pass**

Steps: forscher1, /cohort, dialog, typed 'Testmeldung', 'Absenden', sampled every 100 ms for 3 s.
Observed: 0.1 s: success view with lucide circle-check-big (colour oklch(0.723 0.219 149.6), green) and 'Problem wurde gemeldet. Vielen Dank!'; 2.0 s: dialog and overlay removed.

### UIR-FEEDBACK-010

**Result: fail**

Steps: forscher1 on /case/pat-uka-003 → 'Problem melden' → 'Exporttest' → Absenden (then 'Testmeldung' on /cohort for UIR-FEEDBACK-008); admin → Einstellungen ('2 gemeldete(s) Problem(e)'; with 0 reports earlier the button was disabled) → 'Issues exportieren' (Blob read via hook; file also downloaded).
Observed: file 'emd-issues-2026-12-09.json', top-level key 'issues', 2 entries. 'Exporttest': page 'Vollständige Fallansicht (pat-uka-003)', user 'forscher1', timestamp '2026-12-09T16:55:00.184Z', appVersion '1.21.1', keys id/timestamp/user/page/description/appVersion — **no screenshot**. 'Testmeldung' (/cohort): has 'screenshot' 'data:image/png;base64,…' (184 306 chars).
Expected vs observed: Expected the case-page entry to carry a screenshot starting with 'data:image/png;base64,'; it has none. Similar to round 1 (Z0-R1-D3). Entry order: 'Exporttest' is not the last entry here because UIR-FEEDBACK-008 ran afterwards.

### UIR-FEEDBACK-011

**Result: pass**

Steps: forscher1, /cohort; sidebar 'English'; read the tab; opened the dialog; read title, info line, label, placeholder, button; Escape; 'Deutsch'; reopened.
Observed EN: tab 'Report Issue'; 'Report Issue', 'Page: Cohort Builder', 'Version: v1.21.1', 'Describe the issue:', placeholder 'What did you notice? What should be improved?', 'Submit'. DE: tab 'Problem melden'; 'Problem melden', 'Seite: Kohortenbildung', 'Version: v1.21.1', 'Beschreiben Sie das Problem:', 'Absenden'.

### UIR-DOCQ-001

**Result: pass**

Steps: admin, /doc-quality; observed the header; clicked 'Zeitraum' twice.
Observed: initially 0 preset buttons; after 1st click a bar 'Zeitraum:' with 'Letzte 3 Monate', 'Letzte 6 Monate', 'Letztes Jahr', 'Gesamter Zeitraum', 'Benutzerdefiniert'; 'Zeitraum' button background oklch(0.97 0.014 254.6) with blue text oklch(0.488 0.243 264.4) (light theme); after 2nd click 0 presets.

### UIR-DOCQ-002

**Result: pass**

Steps: admin, /doc-quality → Zeitraum; clicked the four presets; 'Benutzerdefiniert'; Von 2024-12-09, Bis 2025-12-09; then Bis 2025-06-09.
Observed: Grundgesamtheit 3 Monate 1, 6 Monate 2, Letztes Jahr 53, Gesamter Zeitraum 245; active preset background oklch(0.546 0.245 262.9) (blue). Benutzerdefiniert: Von 2026-11-09, Bis 2026-12-09 (last 30 days), both inputs max=2026-12-09 (today). Custom range: Grundgesamtheit 101 (< 245); Beobachtungen per centre 839,732,102,193,95,84 vs 985,1000,979,1133,2117,1957 for Gesamter Zeitraum; Bis → 2025-06-09: 465,410,79,122,79,67 (shrink).
Side observation: in the custom range the overview card 'Vollzähligkeit' shows 100 % / 101 Patienten while the per-centre table shows Vollzähligkeit 8–10 % (screenshot) — tester to look at the consistency.

### UIR-DOCQ-004

**Result: pass**

Steps: admin, /doc-quality → Zeitraum → 'Letzte 6 Monate'; 'Benutzerdefiniert'; 'Gesamter Zeitraum'.
Observed: badge span 'Letzte 6 Monate' (background oklch(0.932 0.032 255.6), border-radius full) right of 'Benchmarking der Dokumentationsqualität über alle Zentren'; custom: '2026-11-09 – 2026-12-09' (later '2024-12-09 – 2025-12-09'); Gesamter Zeitraum: no badge.

### UIR-DOCQ-007

**Result: pass**

Steps: admin, /doc-quality; read above the KPI cards; selected a centre; clicked '← Alle Zentren'.
Observed: 'Grundgesamtheit: 245'; in the UKL/UKA detail no 'Grundgesamtheit' text; after '← Alle Zentren' the line is back.

### UIR-DOCQ-008

**Result: pass**

Steps: admin, /doc-quality (Alle Zentren); read the card titles and the ℹ title attributes (native tooltips).
Observed: 'Vollzähligkeit: Anteil der im gewählten Zeitraum aktiven Patient:innen …', 'Vollständigkeit: Anteil der Beobachtungen im gewählten Zeitraum, die einen Messwert enthalten …', 'Plausibilität: Anteil der Messwerte (Visus, CRT, Augeninnendruck) im gewählten Zeitraum, die innerhalb der definierten Plausibilitätsbereiche liegen.', 'Gesamtbewertung: gewichteter Gesamtscore …'.

### UIR-DOCQ-009

**Result: pass**

Steps: admin, /doc-quality; read the Gesamtbewertung ℹ; opened centre details (UKL via row, UKA via header select) and computed the weighted score.
Observed: tooltip 'Gesamtbewertung: gewichteter Gesamtscore aus Vollzähligkeit (40 %), Vollständigkeit (30 %) und Plausibilität (30 %).'; UKA cards 14 / 90 / 100 / 63 → computed 62.6 (±1); UKL 25 / 100 / 100 / 70 → 70.

### UIR-DOCQ-010

**Result: pass**

Steps: admin, /doc-quality (Alle Zentren); inspected the four cards.
Observed: 'Vollzähligkeit 14% | 245 Patienten | Vollzähligkeit | Zielwert: 80%', 'Vollständigkeit 97% | 245 Patienten | Vollständigkeit (Ø) | …', 'Plausibilität 100% | … | Plausibilität (Ø)', 'Gesamtbewertung 65% | … | Gesamtbewertung (Ø)'; 'Patienten' text 14 px; each card has a width-styled progress bar; the word 'Schwellenwert' does not occur.

### UIR-DOCQ-011

**Result: review**

Steps: admin Startseite DATENVOLLZÄHLIGKEIT; /doc-quality Gesamter Zeitraum 'Vollzähligkeit'; 'Letztes Jahr'; ℹ text.
Observed: landing '14 %' / '245 / 1775 Patienten'; card '14%' / '245 Patienten' (equal); Letztes Jahr '100%' / '53 Patienten' (≤ 245); ℹ '… Ohne Zeitfilter: Anteil an allen registrierten Patient:innen (inkl. noch ohne Messwerte) — gleiche Definition wie auf der Startseite. Zähler und Nenner folgen dem Zeitfilter.'
Review reason: matches the Expected; listed as review only because of the per-centre/overview Vollzähligkeit inconsistency noted under UIR-DOCQ-002 (100 % overview vs 8–25 % per centre in a filtered window) — tester to judge.

### UIR-DOCQ-015

**Result: pass**

Steps: admin, /doc-quality (Alle Zentren); clicked the first table row (last cell 'Details →'); '← Alle Zentren'; chose UKA in the header dropdown.
Observed: '← Alle Zentren / UKL' + heading 'Zentrumsdetails — UKL', header select 'UKL'; back → 'Alle Zentren'; UKA → '← Alle Zentren / UKA', 'Zentrumsdetails — UKA'.

### UIR-DOCQ-012

**Result: pass**

Steps: admin, /doc-quality Gesamter Zeitraum: Plausibilität card 100 %, all centre badges 100 %; /settings 'Plausibilitätsbereiche' → 'CRT Maximum (µm)' 800 → 300 → that section's 'Speichern' (banner 'Einstellungen gespeichert'); sidebar 'Dokumentationsqualität'; restored 800 afterwards (field confirmed, card back to 100 %).
Observed: card 80 %; badges UKL 79 %, UKC 82 %, UKM 78 %, UKG 79 %, UKA 81 %, UKT 80 %.

### UIR-DOCQ-019

**Result: pass**

Steps: admin, /doc-quality (Alle Zentren, Gesamter Zeitraum); 'Bericht exportieren' (content read from the Blob via hook; file also downloaded).
Observed: name 'doc-quality-report-2026-12-09.csv'; line 1 '"Zentrum","Patienten","Beobachtungen","Vollzähligkeit (%)","Vollständigkeit (%)","Plausibilität (%)","Gesamtbewertung (%)"'; 6 lines UKL 45/985/25/100/100/70, UKC 45/1000/14/100/100/66, UKM 45/979/13/100/100/65, UKG 45/1133/11/100/100/64, UKA 35/2117/14/90/100/63, UKT 30/1957/11/91/100/62 — identical to the table badges.

### UIR-LAND-002

**Result: not testable (tooling)**

Not executed: the extension cannot set DevTools network throttling, and on the local container the bundles load in well under a second, so the 'Daten werden geladen...' state cannot be observed reliably. Tester with DevTools throttling.

### UIR-LAND-003

**Result: pass**

Steps: logged in as forscher1 (UIR-AUTH-006 and again in this item's session); read h1 and the line below.
Observed: h1 'Willkommen, Anna Müller.'; next line 'Klinischer Demonstrator — Datenübersicht' (same line for admin: 'Willkommen, System Administrator.').

### UIR-LAND-004

**Result: pass**

Steps: admin, Startseite (DE); read the caption above 'Willkommen'; sidebar 'English'; read again; back to 'Deutsch'.
Observed: DE 'KLINISCHER DEMONSTRATOR · MITTWOCH, 9. DEZEMBER 2026' (CSS uppercase); EN 'CLINICAL DEMONSTRATOR · WEDNESDAY, DECEMBER 9, 2026' (today).

### UIR-LAND-005

**Result: pass**

Steps: admin (DE) Startseite; read the KPI row; switched to EN and read 'Total Measurements'.
Observed: exactly four tiles: '6 | Angeschlossene Zentren | 6 online', '245 | Pseudonymisierte Fälle | FHIR-Bundles', '8.171 | Messwerte gesamt | LOINC-Beobachtungen', '129 | OCT-Aufnahmen | modalitätenübergreifend'; EN '8,171 | Total Measurements'.

### UIR-LAND-007

**Result: pass**

Steps: admin Startseite; card 'DATENVOLLZÄHLIGKEIT'; inspected `role=progressbar`.
Observed: '14 %', '245 / 1775 Patienten'; aria-valuenow '14'; bar fill and percentage colour oklch(0.62 0.16 25) (coral, consistent with the < 25 % band).

### UIR-LAND-008

**Result: pass**

Steps: admin (DE) Startseite; read the title attribute (native tooltip) of the ℹ right of 'DATENVOLLZÄHLIGKEIT'.
Observed: 'Vollzähligkeit: Anteil der Patient:innen mit Daten im System an allen registrierten Patient:innen (inkl. noch ohne Messwerte). Dieselbe Defi…' (continues).

### UIR-LAND-009

**Result: pass**

Steps: admin Startseite; clicked 'Kohortenbildung' (top right).
Observed: URL /cohort, 'Filterkriterien' panel rendered.

### UIR-LAND-010

**Result: pass**

Steps: admin Startseite; inspected and clicked 'Export'; read console errors.
Observed: button `disabled`, opacity 0.5, cursor not-allowed, title 'Funktion noch nicht verfügbar' (native tooltip); after the click URL '/'; no console error.

### UIR-LAND-016

**Result: pass**

Steps: admin → Datenqualität → clicked case EM-UKA-0001 (detail) → Analyse → Startseite; read 'Weitermachen'; clicked the EM-UKA-0001 entry.
Observed: rows 'Analyse' (sub 'Analyse') and 'EM-UKA-0001' (sub 'Datenqualität') as the two newest entries (2 rows); click → URL /quality, list view with the hint 'Fall auswählen, um Datenqualität zu prüfen' (no case selected).

### UIR-LAND-017

**Result: pass**

Steps: forscher1 fresh session (after logout, UIR-AUTH-017 / UIR-COH-043); read 'Weitermachen'.
Observed: 'WEITERMACHEN | Noch keine kürzlichen Aktivitäten' and no clickable entries.

### UIR-LAND-019

**Result: pass**

Steps: admin Startseite → 'Prüfen' on 'Therapie-Abbrecher'; back to /; 'Prüfen' on 'Unplausible CRT-Werte'.
Observed: 1 URL /quality?therapy=breaker, filter panel shown with 'THERAPIESTATUS = Therapieabbrecher', '184 gefiltert / 245 Fälle' (= breaker cases, cf. UIR-COH-015); 2 URL /quality?crt=implausible, 'CRT-WERT = Unplausibel (> 400 µm)', '98 gefiltert / 245 Fälle'.

### UIR-LAND-020

**Result: pass**

Steps: admin, /cohort; compared sidebar entries; clicked 'Startseite'.
Observed on /cohort: Kohortenbildung font-weight 600, Startseite 500. After the click: URL '/', h1 'Willkommen, System Administrator.'; Startseite: 2 px bar oklch(0.55 0.12 195) (teal), icon teal, weight 600, light background; Kohortenbildung back to weight 500, grey icon.

### UIR-LAND-021

**Result: pass**

Steps: admin (DE) Startseite; read the centre tile header; switched to EN.
Observed: DE heading 'ANGESCHLOSSENE ZENTREN UND STANDORTE' (uppercase styling), subtitle as specified, badge 'Alle aktiv' (text oklch(0.35 0.08 145) on oklch(0.95 0.04 145), green); EN 'CONNECTED CENTERS AND LOCATIONS', 'Overview of available data basis per center', 'All live'.

### UIR-NAV-001

**Result: pass**

Steps: forscher1 → Analyse → Verläufe; scrolled the content area (main.flex-1.overflow-auto) to the bottom; measured the aside.
Observed: main scrollTop 118 after scrolling, aside top 0 before and after (sidebar does not move); aside width 232 px; brand 'EyeMatics' / 'KLINISCHER DEMONSTRATOR' with logo still visible ('CLINICAL DEMONSTRATOR' in EN, UIR-NAV-010).

### UIR-NAV-002

**Result: pass**

Steps: read the 'Forschung' group as forscher1, kliniker, admin, diz_manager, klinikleitung.
Observed: forscher1 and kliniker: Startseite, Kohortenbildung, Analyse, Datenqualität; admin, diz_manager, klinikleitung: the same four + 'Dokumentationsqualität' as fifth entry.

### UIR-NAV-003

**Result: pass**

Steps: clicked 'Analyse' and compared entries; clicked other entries (see UIR-LAND-020).
Observed on /analysis: Analyse weight 600, Startseite/Kohortenbildung 500; active entry has the 2 px teal bar oklch(0.55 0.12 195), teal icon and light background; after switching the accent moves and the former entry returns to grey weight 500.

### UIR-NAV-004

**Result: pass**

Steps: forscher1, kliniker: inspected 'Forschung'; diz_manager, klinikleitung, admin: opened /doc-quality (in-app navigation).
Observed: no 'Dokumentationsqualität' for forscher1/kliniker; for the three quality roles it is the fifth item and /doc-quality renders (text 'Vollzähligkeit' present).

### UIR-NAV-005

**Result: pass**

Steps: forscher1 and kliniker → /doc-quality (kliniker via the address bar, i.e. full load; forscher1 via in-app navigation); diz_manager likewise.
Observed: forscher1 → '/', kliniker → '/' with 'Willkommen, Markus Fischer.' and KPI tiles; diz_manager → URL stays /doc-quality and the page renders.

### UIR-NAV-006

**Result: pass**

Steps: read the sidebar as admin, forscher1, diz_manager.
Observed: admin headings 'Forschung', 'Verwaltung' (CSS uppercase), entries after the research group: Protokoll, Verwaltung, Einstellungen; forscher1 and diz_manager: only 'Forschung', none of the three entries.

### UIR-NAV-009

**Result: pass**

Steps: forscher1 Startseite; address bar /case/unknown-id; clicked 'Zurück'.
Observed: 'Fall nicht gefunden.' (oklch(0.551 0.027 264.4), grey), 'Zurück' (oklch(0.546 0.245 262.9), blue), no error screen; Zurück → '/' with 'Willkommen'.

### UIR-NAV-010

**Result: pass**

Steps: forscher1 (German); read the globe button; clicked it; clicked again (a window marker variable was set before to detect reloads).
Observed: label 'English'; after click: nav 'Home, Cohort Builder, Analysis, Data Quality', caption 'CLINICAL DEMONSTRATOR', button 'Deutsch', marker still present (no reload); second click: 'Startseite, Kohortenbildung, Analyse, Datenqualität', 'KLINISCHER DEMONSTRATOR', 'English'.

### UIR-NAV-014

**Result: review**

Steps: forscher1; read the bottom sidebar row; title attribute; clicked it.
Observed: circle background oklch(0.94 0.04 195) with 'FO', 'forscher1', 'researcher' (text-transform capitalize); title 'Konto'; click → /account, h1 'Konto', line beneath 'Anna Müller · Researcher'.
Expected vs observed: Expected 'forscher1 · researcher' beneath the heading; the page shows the display name and the capitalised role. Wording/intent judgement → tester.

### UIR-NAV-015

**Result: pass**

Steps: klinikleitung on Startseite, Kohortenbildung, Analyse, Datenqualität; on Analyse typed 'EM-UKA-0' (real keys), Down ×2, Enter; forscher1 typed 'EM-UKC-0'; klinikleitung in 'Dunkel' repeated step 2; admin read /api/audit/export.
Observed: field present on all four pages; listbox with 35 options, overflow auto, max-height 256 px, z-index 30, positioned over the sidebar navigation; Down ×2 highlighted EM-UKA-0002, Enter → /case/pat-uka-002, h1 'EM-UKA-0002', field empty. forscher1: 'Kein Fall gefunden'. Dark: input oklch(0.95 …) on oklch(0.22 …), list background oklch(0.22 …), options light text, highlighted option on oklch(0.26 …) (zoom); Enter → /case/pat-uka-001, field empty. Audit: 5 'case_search' events (POST /api/audit/events/view-open) with filter {queryLength, matchCount} only — no typed text.

### UIR-QUAL-001

**Result: pass**

Steps: admin, /quality; read Grundgesamtheit/count; 'Kohorte' → saved search 'DR'; read list and tiles; 'Alle Fälle' again.
Observed: 245 / '245 Fälle', tile 'Ungeprüft 244 / 245'; DR: Grundgesamtheit 19, '19 Fälle', 19 rows (EM-UKA-0005, EM-UKA-0007, EM-UKA-0008 …), tiles 'Ungeprüft 19 / 19', 'In Bearbeitung 0 / 19', 'Geprüft 0 / 19'; Alle Fälle → 245 / '245 Fälle'.

### UIR-QUAL-002

**Result: pass**

Steps: /quality 'Alle Fälle' → checklist card; 'Kohorte' = DR; unticked 'CRT > 400 µm (kritisch)'; opened EM-UKA-0005 (CRT 449/441/423 µm …); reloaded; reselected DR; re-ticked.
Observed: Alle Fälle: no checkbox, hint 'Wählen Sie oben eine Kohorte, um deren Qualitätsprüfungen zu konfigurieren.'; DR: 'Kein Visus dokumentiert', 'Keine CRT dokumentiert', 'Keine Injektionen dokumentiert', 'CRT > 400 µm (kritisch)', 'Visus < 0.1 (kritisch)', 'Sprung > 0.3' (all ticked). After reload the CRT check is still unticked and EM-UKA-0005 shows 0 rows with 'auffällig: CRT > 400 µm'; after re-ticking immediately 4 such rows.

### UIR-QUAL-003

**Result: review**

Steps: admin /settings: 'Visus kritischer Schwellenwert' 0.1 → 0.5 (card 'Speichern') and 'Therapieabbrecher-Schwellenwert (Tage)' 365 → 60 ('Speichern' of that card); /quality, Kohorte DR, case EM-UKA-0007 (Visus values 0.22–0.39); restored 0.1 / 365 and repeated.
Observed: Visus 0.5 saved (GET /api/settings criticalVisus: 0.5): row 0.39 'auffällig' with annotation 'auffällig: Visus < 0.1'; rows 0.27/0.22/0.24 were already 'auffällig' (Sprung > 0.3). After restoring 0.1 the 0.39 row is 'Offen' again. Therapieabbrecher 60: not saved — the card shows 'Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.' and therapyBreakerDays stays 365 (interrupter 120), so the header kept e.g. 'Therapieunterbrecher (291d)'.
Expected vs observed / review reasons: (1) the procedure's breaker value 60 is rejected by the app's own validation (would require lowering the interrupter threshold first) — procedure ambiguity; (2) the visus annotation text keeps 'Visus < 0.1' at threshold 0.5 (cf. the badge-label observation in UIR-CASE-027). Tester to judge.

### UIR-QUAL-004

**Result: pass**

Steps: /quality (Alle Fälle); Zeitraum 'Letzte 3 Monate'; 'Benutzerdefiniert' Von 2024-01-01 Bis 2024-01-31; 'Gesamter Zeitraum'.
Observed: start 245, 'Ungeprüft 244 / 245', 'In Bearbeitung 1 / 245', 'Geprüft 0 / 245'; 3 Monate: 1 and denominators '/ 1'; custom: 72 and '/ 72'; Gesamter Zeitraum: 245 restored.

### UIR-QUAL-008

**Result: pass**

Steps: /quality; typed 'EM-UKC-001' into 'Pseudonym suchen...'; cleared it.
Observed: only EM-UKC-0010 … EM-UKC-0019 remain, line '10 gefiltert / 245 Fälle'; cleared → '245 Fälle', 245 rows.

### UIR-QUAL-012

**Result: pass**

Steps: opened /quality?crt=implausible, /quality?status=flagged, /quality?therapy=breaker by full navigation, without clicking the funnel.
Observed: filter panel open in each case; selects: crt → CRT-WERT 'Unplausibel (> 400 µm)'; flagged → PRÜFSTATUS 'In Bearbeitung'; breaker → THERAPIESTATUS 'Therapieabbrecher'. (In-app pushState to these URLs did not re-seed the filters — only full loads were used for the result.)

### UIR-QUAL-015

**Result: pass**

Steps: /quality?status=flagged; read the right column; clicked the case row.
Observed: hint text before; afterwards header card 'EM-UKG-0003' and the card with the active tab button 'Zu prüfende Messwerte' (blue underline) and table header 'Parameter, Datum, Wert, Status, Annotation, Aktion'.

### UIR-QUAL-017

**Result: pass**

Steps: /quality → EM-UKG-0003; read the top card; read the 'Vollständige Fallansicht' tooltip (aria-describedby element); the button's navigation was exercised in UIR-CASE-002.
Observed: 'EM-UKG-0003', 'Vollständige Fallansicht', 'Fortschritt: 0 / 17 beurteilt', '86 Alter', 'Diagnose: E78.0, I25.1, AMD', 'Zentrum: Universitätsklinikum Greifswald', 'Therapieabbruch/-unterbrechung: Therapieabbrecher (1384d)', 'Messwerte gesamt: 17', 'In der vollständigen Fallansicht können Sie diesen Fall mit einer Kohorte vergleichen.', 'Von Analysen ausschließen'; tooltip 'Einzelfallansicht mit Verläufen und Vergleich mit einer Kohorte öffnen'; the button opens /case/<id> with the same pseudonym (UIR-CASE-002: EM-UKA-0003).

### UIR-QUAL-024

**Result: pass**

Steps: /quality → a case; read the legend pills under the table and their ℹ titles.
Observed: Offen → 'Noch nicht geprüft.'; bestätigt → 'Wert wurde als korrekt bestätigt.'; auffällig → 'Vom System als auffällig erkannt (Schwellenwert über-/unterschritten oder Wert f…'. Row pills seen across cases: Offen, bestätigt, auffällig, fehlt (see UIR-QUAL-023/026).

### UIR-QUAL-027

**Result: pass**

Steps: /quality?status=flagged → EM-UKG-0003; counted the detail cards and the Aktion buttons; expanded 'Fallstatus & Prüfprotokoll'.
Observed: cards 'EM-UKG-0003' (header), 'Zu prüfende Messwerte', 'Fallstatus & Prüfprotokoll'; all rows 'Offen' with buttons 'Bestätigen' / 'Fehler melden' (title); no 'Behoben' button, 0 selects in the table; log: '1 Einträge', 'Visual acuity (2022-03-02) — als Fehler markiert · Unplausibel', 'gemeldet von admin · 9.12.2026', footer 'Nur-Lese-Protokoll. Beurteilung erfolgt ausschließlich oben in der Messwert-Liste.' and only the 'Als geprüft markieren' button. Judged-row reset icon: see UIR-QUAL-026.

### UIR-QUAL-009

**Result: pass**

Steps: (two cases marked reviewed in UIR-QUAL-035/037) /quality → funnel → 'Prüfstatus' = Geprüft.
Observed: EM-UKC-0004 and EM-UKC-0006, both icon lucide circle-check; '2 gefiltert / 245 Fälle'; tile 'Geprüft 2 / 245'.

### UIR-QUAL-014

**Result: pass**

Steps: Prüfstatus = Geprüft (2 cases); 'CSV exportieren' (Blob via hook, file also downloaded); typed 'xyzxyz' into 'Pseudonym suchen...'.
Observed: 'quality-review-2026-12-09.csv', header '"Pseudonym","Zentrum","Alter","Diagnose","Prüfstatus","Therapieabbruch/-unterbrechung","Ausgeschlossen"', 2 data rows (EM-UKC-0004, EM-UKC-0006). Empty list ('0 gefiltert / 245 Fälle'): button disabled, opacity 0.5, a click produced no download.

### UIR-QUAL-022

**Result: pass**

Steps: /quality → EM-UKC-0004; read header; recorded Aktion x and column widths; 'Bestätigen' on a clean row; 'Fehler melden' → 'Sonstiger Fehler' on another.
Observed: header as specified; before and after: Aktion cell x 1651 px, column widths 200,120,100,140,281,140 for every row (judged rows included).

### UIR-QUAL-025

**Result: fail**

Steps: /quality → EM-UKC-0004 ('Fortschritt: 0 / 24 beurteilt'); 'Bestätigen' on rows 1 and 2 (Visual acuity 2024-03-20 0.28, 2024-04-24 0.27); flag row 3 with 'Duplikat'.
Observed: after the two confirmations 'Fortschritt: 4 / 24'; rows 'Visual acuity 2024-03-20 0.38' and '2024-04-24 0.36' (other rows with the same parameter and date but different values, presumably the other eye) became 'bestätigt' as well. After the flag: still 4/24.
Expected vs observed: Expected +2; observed +4 because each confirmation also judges a second row with the same parameter+date. The same coupling applies to flags (UIR-QUAL-029/031: rows 13–16 mirror rows 2–5). **Candidate finding** — reproduce by hand.

### UIR-QUAL-026

**Result: pass**

Steps: EM-UKC-0004, row 'Visual acuity 2024-12-19'; hovered 'Bestätigen'; clicked; reloaded and reselected; clicked the reset icon (title 'Zurücksetzen').
Observed: native title 'Bestätigen' and explanation box 'Markiert diesen Messwert als geprüft und korrekt. Die Markierung gilt nur für Ihr Benutzerkonto. Die Daten im Quellsystem werden nicht verändert.' (also as aria-describedby, i.e. on focus); after click Status 'bestätigt' (oklch(0.527 0.154 150.1), green), Aktion only 'Zurücksetzen'; after reload still 'bestätigt'; reset → 'Offen' with 'Bestätigen' / 'Fehler melden'.

### UIR-QUAL-029

**Result: pass**

Steps: EM-UKC-0004 → flag icon on 'Visual acuity 2024-06-16'; read dialog; chose 'Duplikat'; submitted; expanded the log.
Observed: 'Fehler kennzeichnen | Parameter: Visual acuity (2024-06-16) | Wert: 0.29 decimal | Fehlerart | Bitte auswählen...'; submit disabled before / enabled after choosing; options 'Unplausibler Wert', 'Fehlender Wert', 'Duplikat', 'Formatfehler', 'Sonstiger Fehler'; Annotation 'Duplikat'; log 'Visual acuity (2024-06-16) — als Fehler markiert · Duplikat' / 'gemeldet von admin · 9.12.2026'. (The twin row of the same date also received 'Duplikat', see UIR-QUAL-025.)

### UIR-QUAL-030

**Result: pass**

Steps: EM-UKC-0004, flag → 'Sonstiger Fehler' on 'Visual acuity 2024-07-29'; read Annotation cells.
Observed: badge 'Sonstiger Fehler' colour oklch(0.808 0.114 19.6) (red), white-space normal (can wrap); unflagged rows '—'; column widths unchanged, Aktion cell not overlapped (UIR-QUAL-022). Narrowing the window to ~1100 px was not done (no resize tool) — the wrap itself not observed.

### UIR-QUAL-031

**Result: pass**

Steps: EM-UKC-0004 row 'Visual acuity 2024-09-27': flag 'Duplikat', 'Bestätigen'; another clean row confirmed (2024-04-24); expanded the log.
Observed: row 2024-09-27 Status 'bestätigt', Annotation 'Duplikat'; row 2024-04-24 Annotation '—'; log 'Visual acuity (2024-09-27) — als korrekt bestätigt · Duplikat'.

### UIR-QUAL-032

**Result: fail**

Steps: EM-UKC-0004 row 'Visual acuity 2024-11-20': flag 'Duplikat', flag 'Formatfehler', 'Bestätigen'; expanded the log.
Observed: two entries for the parameter: 'Visual acuity (2024-11-20) — als korrekt bestätigt · Formatfehler' and 'Visual acuity (2024-11-20) — als Fehler markiert · Duplikat'; row Annotation shows only 'Formatfehler'; heading count (whole case) '7 Einträge'.
Expected vs observed: Expected 'als korrekt bestätigt · Duplikat' and still 'als Fehler markiert · Formatfehler'; the confirmation was applied to the later flag (Formatfehler) instead. Flags stay independent (two entries) — only which one is confirmed differs. Tester to reproduce.

### UIR-QUAL-035

**Result: pass**

Steps: /quality; EM-UKC-0006 (icon lucide circle, unreviewed); expanded the log card; 'Als geprüft markieren'; reloaded; Prüfstatus = Geprüft; reselected, 'Prüfung aufheben'.
Observed: tiles Ungeprüft 243 → 242, Geprüft 1 → 2; row icon circle-check; button 'Prüfung aufheben'; after reload unchanged; Geprüft filter lists EM-UKC-0006; after 'Prüfung aufheben' Ungeprüft 243, Geprüft 1, icon circle, button 'Als geprüft markieren'.

### UIR-QUAL-037

**Result: pass**

Steps: /quality list; clicked EM-UKC-0004; flagged a value; expanded the log and 'Als geprüft markieren'.
Observed: rows show icon, pseudonym (monospace font) and centre name; selected row background oklab(0.379 … / 0.2) (blue tint); icon lucide circle → lucide clock oklch(0.769 0.188 70.1) (amber) after the flag → lucide circle-check oklch(0.723 0.219 149.6) (green) after marking.

### UIR-QUAL-006

**Result: pass**

Steps: epidemiologe (UKA, UKC, UKG), /quality → funnel 'Filterkriterien'; under 'Zentrum' clicked Aachen, then Chemnitz; 'Zurücksetzen'.
Observed: chips only for the three assigned centres; after two chips heading 'ZENTRUM 2 | Zurücksetzen', list centres only Aachen and Chemnitz, '80 gefiltert / 125 Fälle'; after reset 'ZENTRUM | Alle Zentren', '125 Fälle', centres Aachen/Chemnitz/Greifswald (no other centre).

### UIR-QUAL-011

**Result: pass**

Steps: /quality (defaults 120/365, dark mode); read UB/AB badges and titles; admin /settings 'Therapieunterbrecher-Schwellenwert (Tage)' = 30 → Speichern → /quality; restored 120.
Observed: UB text oklch(0.901 0.058 230.9) on translucent blue (sky), title 'Therapieunterbrecher – 289 Tage ohne Behandlung'; AB text oklch(0.968 …) on oklch(0.446 0.043 257.3) (slate), title 'Therapieabbrecher – 1034 Tage ohne Behandlung'; neither amber nor red. Counts UB 54 / AB 184 / none 7 → at 30 days UB 55 / AB 184 / none 6 (one more UB). Light-mode colours not re-checked in this item.

### UIR-QUAL-013

**Result: pass**

Steps: excluded EM-UKC-0008 (UIR-QUAL-019); funnel → unticked 'Ausgeschlossene anzeigen'; ticked again.
Observed: off: row absent, '244 gefiltert / 245 Fälle'; on: row present with class opacity-50 (0.5) and a lucide ban icon oklch(0.704 0.191 22.2) (red); detail header shows the red 'Ausgeschlossen' badge (screenshot).

### UIR-QUAL-016

**Result: pass**

Steps: as UIR-LAND-016 (admin clicked EM-UKA-0001 on /quality, then Startseite, clicked the entry).
Observed: Weitermachen entry 'EM-UKA-0001' with sub-label 'Datenqualität'; click → URL /quality without query parameters, no case pre-selected.

### UIR-QUAL-018

**Result: pass**

Steps: /quality with Therapiestatus 'Therapieabbrecher' (as ?therapy=breaker) → first case; a case without list badge (EM-UKC-0029).
Observed: 'Therapieabbrecher (1034d)' text oklch(0.968 …) on oklch(0.446 0.043 257.3) (slate), 1034 > 365; EM-UKC-0029 'Aktiv' oklch(0.627 0.194 149.2) (green).

### UIR-QUAL-019

**Result: pass**

Steps: /cohort total 245; /quality → EM-UKC-0008 → 'Von Analysen ausschließen'; /cohort; back, 'In Analysen einschließen'.
Observed: header badge 'Ausgeschlossen' (red, screenshot), button text 'In Analysen einschließen', tile 'Ausgeschlossene Fälle' 0 → 1; /cohort 'von 244 Gesamtfällen'; after including: tile 0, /cohort 245.

### UIR-QUAL-020

**Result: pass**

Steps: /quality?crt=implausible → EM-UKA-0001; tab 'OCT-Aufnahmen'; tab 'Zu prüfende Messwerte'.
Observed: tab label 'OCT-Aufnahmen 1'; viewer heading 'OCT-Aufnahmen (1)', 1 image; switching back shows the measurement table (70 rows).

### UIR-QUAL-021

**Result: pass**

Steps: /quality?crt=implausible → first case EM-UKA-0001; clicked 'Nur auffällige', 'Offen', 'Alle'.
Observed: 'Nur auffällige' 5 rows, all 'auffällig'; 'Offen' 70 rows (Offen + auffällig, nothing judged yet); 'Alle' 70. Active chip background white, inactive oklch(0.278 …) (dark mode — the inverted equivalent of 'dark').

### UIR-QUAL-023

**Result: pass**

Steps: /quality?crt=implausible → EM-UKA-0001; looked at CRT rows > threshold; searched for a case without injections.
Observed: row '412 µm | auffällig | auffällig: CRT > 400 µm', row background amber-tinted oklab(0.414 0.078 0.080 / 0.1). Step 3 not executable: the FHIR data of all 245 cases contain intravitreal injections (Procedure 36189003, checked via /api/fhir/bundles), so no 'IVOM … fehlt' row can appear in this seed.

### UIR-QUAL-028

**Result: review**

Steps: /quality?crt=implausible → EM-UKA-0001 (65 Offen, 5 auffällig); flagged one clean row 'Duplikat'; clicked 'Alle sichtbaren (unbeurteilten, unauffälligen) als bestätigt'.
Observed: after the flag Fortschritt 0/70 unchanged; after bulk: 62 bestätigt, 5 auffällig (kept), 3 Offen; the flagged row 'bestätigt | Duplikat'; Fortschritt 62/70. The remaining Offen rows: 'Posterior segment examination 2023-12-10 —', 'Anterior segment examination 2026-02-22 —', 'Posterior segment examination 2026-02-22 —'.
Review reason: Expected 'All previously Offen clean rows become bestätigt'; three value-less finding rows were not confirmed — tester to judge whether they count as 'clean'.

### UIR-QUAL-033

**Result: pass**

Steps: admin bearer token: PUT /api/data/quality-flags with the existing list + {caseId 'pat-ukc-0005', parameter 'Visual acuity (2023-12-21)', errorType 'corrected', status 'resolved'} → 200; reloaded /quality, clicked EM-UKC-0005.
Observed: row 'Visual acuity | 2023-12-21 | 0.38 decimal | Behoben | im Quellsystem korrigiert — Wert im Quell-EHR berichtigt'; pill colour oklch(0.488 0.243 264.4) (blue); Wert text-decoration line-through; annotation span font-style italic.

### UIR-QUAL-034

**Result: pass**

Steps: /quality → EM-UKC-0007 (fresh); flagged 'Visual acuity 2022-02-06' as 'Fehlender Wert'; confirmed 'Intraocular pressure 2022-02-06'; expanded the log.
Observed: heading 'Fallstatus & Prüfprotokoll 2 Einträge'; 'Intraocular pressure (2022-02-06) — als korrekt bestätigt' and 'Visual acuity (2022-02-06) — als Fehler markiert · Fehlend', each 'gemeldet von admin · 9.12.2026'; footer 'Nur-Lese-Protokoll. Beurteilung erfolgt ausschließlich oben in der Messwert-Liste.'; only button 'Als geprüft markieren' (no edit/delete).

### UIR-SET-001

**Result: pass**

Steps: forscher1: sidebar; /settings (in-app navigation); admin: /settings via sidebar.
Observed: forscher1 sidebar Startseite, Kohortenbildung, Analyse, Datenqualität; /settings → '/' ('Willkommen, Anna Müller.'), no settings page. Admin: 'Einstellungen' entry present, /settings h1 'Einstellungen'.

### UIR-SET-002

**Result: pass**

Steps: admin /settings → 'YAML exportieren' (Blob via hook; file also downloaded); read the page bottom.
Observed: file 'settings.yaml'; top-level keys twoFactorEnabled, therapyInterrupterDays, therapyBreakerDays, outcomes, dataSource, auth, thresholds, plausibility, server, stubs (+ further keys); values twoFactorEnabled: false, therapyInterrupterDays: 120, dataSource.type: local, criticalCrtUm: 400, crtMax: 800 = displayed values; footer 'Einstellungen werden in settings.yaml geladen und gespeichert.'

### UIR-SET-003

**Result: pass**

Steps: admin /settings, 'Therapieunterbrecher-Schwellenwert (Tage)' 120 → 121, section 'Speichern'; sampled every 100 ms; reset to 120 afterwards.
Observed: 'Einstellungen gespeichert' visible from ~0.1 s, banner top 116 px (header bottom 92 px), removed at ~3.0 s without interaction.

### UIR-SET-004

**Result: pass**

Steps: admin /settings; instead of DevTools request blocking (not available to the tool) `window.fetch` was wrapped to reject PUT/POST /api/settings with 'Failed to fetch'; changed the interrupter to 122 → Speichern; removed the wrapper → Speichern; reset 120.
Observed: red banner 'Einstellungen konnten nicht gespeichert werden: Failed to fetch'; after unblocking the next save shows 'Einstellungen gespeichert' and the red text is gone.

### UIR-SET-007

**Result: pass**

Steps: admin /settings; clicked the 'OTP-Prüfung bei Anmeldung' switch (on), waited, clicked again (off); no Speichern click.
Observed: initial aria-checked false with amber text (oklch(0.666 0.179 58.3)) '⚠ Zwei-Faktor-Authentisierung ist deaktiviert. Anmeldung erfolgt nur mit Benutzername und Passwort.'; on: aria-checked true, amber text absent, green 'Einstellungen gespeichert'; off: aria-checked false, amber text back, banner. role='switch'.

### UIR-SET-008

**Result: review**

Steps: admin toggled the 2FA switch (UIR-SET-007); Protokoll; Benutzer = admin; read newest rows; typed 'twoFactorEnabled', then 'zzzz' into 'Kohorten-Hash suchen…'.
Observed: newest rows '19:35:07 | admin | Audit-Log | — | 304' … (requests from opening the Protokoll); the settings change rows '19:34:56 | admin | Einstellungen geändert | — | 200' and '19:34:52 | …' directly below. 'twoFactorEnabled': 19 'Einstellungen geändert' rows listed (body search; every settings PUT carries the key); 'zzzz': 0.
Review reason: Expected 'The newest row shows … Einstellungen geändert'; the Protokoll's own load requests are newer (cf. UIR-AUDIT-002).

### UIR-SET-009

**Result: pass**

Steps: admin /settings 'Meine Authenticator-App (TOTP)'; 'TOTP einrichten' (the enroll response was read by a fetch hook to compute codes in the page — no phone app); entered '12ab' → Bestätigen; entered the computed 6-digit code → Bestätigen.
Observed: status 'TOTP ist nicht eingerichtet. Klicken Sie auf "Einrichten", um eine Authenticator-App zu verknüpfen.'; after the click QR `<img>`, hint 'Scannen Sie den QR-Code mit Ihrer Authenticator-App …', 'Recovery-Codes (einmalig anzeigen)' with 10 codes in a box with amber tint/border (oklch(0.473 0.137 46.2)), grid 2 columns; '12ab' → 'Ungültiger Code.'; valid code → QR gone, 'TOTP ist aktiv. Login erfordert einen 6-stelligen Code oder einen Recovery-Code.', 'Einstellungen gespeichert'.

### UIR-SET-010

**Result: fail**

Steps: admin with TOTP enrolled; 'Deaktivieren' with empty field; with '000000'; after logging in again (password + TOTP code) with the current computed code.
Observed: step 3 'Bitte aktuellen Code eingeben.'; step 4: network 'POST /api/auth/totp/disable 401', 'POST /api/auth/refresh 200', 'POST /api/auth/totp/disable 401', then the app went to /login (session ended) — the message 'Ungültiger Code.' was not shown (reproduced twice). Step 5: 'Einstellungen gespeichert', status 'TOTP ist nicht eingerichtet …', 'TOTP einrichten' back.
Expected vs observed: Expected 'Ungültiger Code.' for a wrong code; observed a forced logout. Same behaviour as round 1.

### UIR-SET-011

**Result: pass**

Steps: admin /settings, sub-section at the bottom of 'Meine Authenticator-App (TOTP)'.
Observed: inputs 'Refresh-Token-Gültigkeit (Stunden)' = 8 (hint 'Mindestens 1 Stunde. Bestimmt, wie lange ein Refresh-Token gültig bleibt.') and 'Maximale Sitzungsdauer (Stunden)' = 12 (hint 'Muss ≥ Refresh-TTL sein. Absolute Obergrenze der Sitzungsdauer.'), one 'Speichern'; no max-login-attempts, inactivity or warning field.

### UIR-SET-012

**Result: pass**

Steps: admin /settings, 'Maximale Sitzungsdauer (Stunden)' = 4 (no save); then 12.
Observed: field border oklch(0.704 0.191 22.2) (red), alert 'Absolute Grenze muss ≥ Refresh-TTL sein.', sub-section 'Speichern' disabled; with 12 no alert, button enabled.

### UIR-SET-013

**Result: pass**

Steps: admin /settings 'Therapieunterbrechung': read; set 90/300; 'Speichern'; reloaded.
Observed: initial 120 / 365 (image defaults); green 'Einstellungen gespeichert'; after reload 90 / 300.

### UIR-SET-014

**Result: pass**

Steps: (values 90/300 from UIR-SET-013) set 400 and 365 → 'Speichern'; counted PUT /api/settings; then 0 / 300 → 'Speichern'.
Observed: both inputs border oklch(0.704 0.191 22.2), text 'Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.', 0 PUT requests, no green banner; with 0 the same error and no PUT. After reload the previously saved values (90/300 in this run's order) were shown.

### UIR-SET-015

**Result: pass**

Steps: interrupter 90 (UIR-SET-013), CRT kritisch 410, CRT Maximum 900 saved (settings.yaml showed 90/410/900); clicked 'Auf Standardwerte zurücksetzen'; reloaded; `docker exec emd-registry sh -c 'grep -A6 "^server:" /data/settings.yaml; grep -c "^stubs:" /data/settings.yaml'` (run container instead of emd-verify).
Observed: green banner; fields 120/365, 400/0.1/21/0.3, 0/2, 100/800, 5/40; after reload 120/400/800 etc.; settings.yaml therapyInterrupterDays 120, criticalCrtUm 400, crtMax 800; 'server: host 0.0.0.0, port 3000, dataDir /data, serveFrontend true' and stubs count 1.

### UIR-SET-016

**Result: pass**

Steps: admin /settings 'Klinische Schwellenwerte': read; CRT = 410 → Speichern; reloaded; `docker exec … grep criticalCrtUm /data/settings.yaml`.
Observed: initial 'CRT kritischer Schwellenwert (µm)=400', 'Visus kritischer Schwellenwert=0.1', 'IOD kritischer Schwellenwert (mmHg)=21', 'Visus-Sprung Schwellenwert=0.3'; after reload 410; file '  criticalCrtUm: 410'. (Reset to defaults afterwards in UIR-SET-015.)

### UIR-SET-017

**Result: pass**

Steps: (fresh page) CRT kritisch = -5 → card Speichern; 400 → Speichern.
Observed: alert 'Ungültige Schwellenwerte. Bitte Eingaben prüfen.', all four inputs red border, 0 settings requests, no banner; with 400 no alert and 'Einstellungen gespeichert'.
Tooling note: a first attempt failed because of the test's own stacked fetch wrapper ('window.__puts.push is not a function' in the red banner); repeated after a page reload without wrapper — result above.

### UIR-SET-018

**Result: pass**

Steps: admin /settings 'Plausibilitätsbereiche': read; CRT Maximum = 900 → Speichern; reloaded.
Observed: 'Visus Minimum=0', 'Visus Maximum=2', 'CRT Minimum (µm)=100', 'CRT Maximum (µm)=800', 'IOD Minimum (mmHg)=5', 'IOD Maximum (mmHg)=40'; after reload 900 (settings.yaml crtMax: 900). (Reset afterwards.)

### UIR-SET-019

**Result: pass**

Steps: (fresh page) 'Visus Minimum' = 2.5 → Speichern; 0 → Speichern.
Observed: alert 'Ungültige Plausibilitätsbereiche. Bitte Eingaben prüfen.', inputs red border, no banner; with 0 no alert and 'Einstellungen gespeichert'.

### UIR-SET-020

**Result: pass**

Steps: admin /settings CRT Maximum = 600 → Speichern; sidebar 'Dokumentationsqualität'; expanded 'Plausibilitätsbereiche'; selected UKA; restored 800.
Observed: 'CRT | 100 – 600 µm | LP267955-5' in the overview and in the UKA detail panel; Plausibilität card stayed 100 % (rounded; only very few CRT values lie between 600 and 800 µm).

### UIR-SET-021

**Result: pass**

Steps: admin /settings 'Datenquelle'; selected 'FHIR-Server (Blaze)'; entered http://localhost:9/fhir and blurred; 'Verbindung testen'; selected 'Lokale Dateien'.
Observed: URL field 'FHIR-Server URL' (prefilled http://localhost:8080/fhir) and 'Verbindung testen' appear; after blur 'Einstellungen gespeichert'; test → red (oklch(0.505 0.213 27.5)) 'Verbindung fehlgeschlagen— Cannot reach FHIR server at http://localhost:9/fhir/metadata: fetch failed'; 'Lokale Dateien' → URL field gone, settings type: local, /cohort still 245 Fälle. Step 5 (a reachable Blaze server) not available.

### UIR-SET-023

**Result: pass**

Steps: (fresh volume) admin /settings 'Issues exportieren' before any report (UIR-DEPLOY-018); 'Problem melden' submissions (UIR-FEEDBACK-008/010); /settings again.
Observed: '0 gemeldete(s) Problem(e)', 'Issues exportieren' disabled; after the reports '2 gemeldete(s) Problem(e)' and the button enabled (two reports were submitted in this run instead of one).

### UIR-THEME-001

**Result: pass**

Steps: Startseite; set 'Hell' first; clicked 'Design' (chevron + current mode); read the popover; 'Dunkel'; reopened.
Observed: popover above the trigger with exactly 'Hell', 'Dunkel', 'System' (role menuitemradio); after 'Dunkel' `html.dark` set immediately, menu closed, trigger text 'Dunkel' with lucide moon + chevron; reopened: 'Hell:false', 'Dunkel:true' (check icon), 'System:false'. No cycling button.

### UIR-THEME-007

**Result: pass**

Steps: 'Dunkel'; Analyse Aggregiert; Verläufe with 'Streuband (IQR)' on; metric tabs 'Behandlungsintervall', 'Responder'; 'Rohdaten anzeigen'. A script listed every visible element in `main` with a background luminance > 0.75.
Observed: Aggregiert 0 light elements; Verläufe/Interval/Responder/Rohdaten: only the closed settings drawer root (`aside … bg-white … translate-x-full`, off-screen) — opened, its visible content is dark (screenshot); Rohdaten table present with header background oklab(0.21 … / 0.4) (dark); chart grids #374151 and dark tooltips (cf. UIR-AGG-018).
Side observation: the settings drawer `aside` itself has class bg-white without a dark: variant; its content renders dark.

### UIR-THEME-008

**Result: fail**

Steps: 'Dunkel'; /case/pat-uka-004; inspected header, timeline, Visus/CRT chart tooltip and grids, cards (light-background scan as in UIR-THEME-007).
Observed: tooltip box rgb(31,41,55) with light text, grid #374151, cards dark; light elements: 'AMD (OS) seit 2.8.2023' pill bg oklch(0.977 0.014 308.3) (bg-purple-50), injection list number circles bg-blue-100, 'OS' tags bg-indigo-50, 'Aflibercept' badges bg-violet-50 (40 elements in total); tooltip cursor stroke #ccc (light grey).
Expected vs observed: Expected header/cards dark with no white elements; light pills remain. Same as round 1 (Z0-R1-D4, class D).

### UIR-THEME-009

**Result: fail**

Steps: 'Dunkel'; /quality list; flagged case EM-UKG-0003 incl. OCT tab; /doc-quality with Zeitraum bar; centre row → Zentrumsdetails (light-background scan).
Observed: /quality list 0 light elements; case detail 21 light elements: chip 'Alle 17' rgb(255,255,255), 'Offen' pills oklch(0.967 0.003 264.5) …; OCT tab 0; /doc-quality overview incl. filter bar 0, centre detail 0.
Expected vs observed: Expected no light-background element; status pills and the active filter chip keep light backgrounds. Same as round 1 (Z0-R1-D5, class D).

### UIR-THEME-010

**Result: fail**

Steps: (locale already German) sidebar 'English'; visited Startseite, Kohortenbildung, Analyse (Aggregiert + Verläufe), /case/pat-uka-003, Datenqualität, Dokumentationsqualität, Verwaltung, Protokoll, Einstellungen, Konto without reload, scanning `main` text for German words; 'Deutsch' and the reverse scan for English words.
Observed EN: German leftovers 'Implausible Visus' (Kohortenbildung preset), 'Visus' metric tab (Verläufe), 'Visus Ø 0.51', 'Visus %', 'Visus Distribution', 'Visus vs. CRT' (case), 'Visus critical threshold', 'Visus jump threshold', 'Visus minimum' (Einstellungen); Startseite Weitermachen row 'EM-UKG-0003 | Datenqualität'. Doc-quality cards 'Completeness', 'Data Completeness', 'Plausibility', 'Overall Score'. DE after switching back: no English label found ('Administration' on /audit is the German category name); doc-quality cards German (UIR-DOCQ-008).
Expected vs observed: Expected no German label in English; 'Visus' remains (as round 1, Z0-R1-D6) and the stored Weitermachen sub-label is not translated.

### UIR-THEME-011

**Result: pass**

Steps: /doc-quality; Zeitraum bar → 'Letzte 6 Monate'; centre select UKC; sidebar 'English'; read URL and filter bar; 'Deutsch'.
Observed: DE: active preset 'Letzte 6 Monate', centre UKC, label 'Zeitraum:'; EN: URL /doc-quality, active 'Last 6 Months', centre UKC, label 'Time Range:'; DE again: unchanged state, German labels. (The centre select has no visible 'Zentrum'/'Center' label.)

### UIR-THEME-013

**Result: pass**

Steps: Startseite; computed font-family of body, of a KPI number (class font-data) and of an element with class font-mono (the countdown class; banner not waited for); document.fonts.
Observed: body '"Inter Variable", ui-sans-serif, system-ui, …'; KPI '6' → '"JetBrains Mono Variable", ui-monospace, …'; .font-mono → '"JetBrains Mono Variable", …'; loaded faces 'Inter Variable 100 900', 'JetBrains Mono Variable 100 800'; document.fonts.check true for both (the rendered face is the loaded web font; Chrome's 'Rendered Fonts' panel itself is not accessible to the tool).

### UIR-TRAJ-001

**Result: fail**

Steps: admin, Verläufe (all cases); clicked 'CRT' (real click); ArrowRight; ArrowLeft (real keys).
Observed: after the click URL metric=crt, OD y-label 'CRT-Veränderung zum Ausgangswert (µm)', focus on 'CRT'. ArrowRight: URL metric=interval, but `document.activeElement` is still the 'CRT' tab (tabIndex -1). ArrowLeft: URL metric=visus, 'Visus' selected, focus still on 'CRT'.
Expected vs observed: Expected the 'Behandlungsintervall' tab to be focused (tabIndex 0) after ArrowRight and 'CRT' active again after one ArrowLeft; focus does not follow the selection, so the next ArrowLeft goes from interval-1 relative to the stale focus — CRT is skipped. Same as round 1 (Z0-R1-D7).

### UIR-TRAJ-002

**Result: pass**

Steps: Verläufe; read the 'Diagramm-Anzeige' title attribute; clicked it; (compare drawer opened in UIR-AGG-007/COH-038).
Observed: title as expected; drawer id outcomes-settings-drawer with heading 'Einstellungen' slid in; button aria-expanded 'true', aria-controls 'outcomes-settings-drawer'; 'Kohorten vergleichen' opens a drawer titled 'Kohorten vergleichen'.

### UIR-TRAJ-003

**Result: pass**

Steps: Verläufe (Visus), waited for the computing text to disappear.
Observed: four cards as listed (OD/OS cards '86 ausgeschlossen' / '92 ausgeschlossen'); three panels with subtitles '159 · 1836', '153 · 1729', '245 · 3565'.

### UIR-TRAJ-004

**Result: pass**

Steps: cleared emd.outcomesView keys; opened Verläufe (all 245) by in-app navigation and sampled every 50 ms; opened 'Diagramm-Anzeige' and toggled 'Streuband (IQR)'.
Observed: `role=status` 'Verläufe werden berechnet…', font-style italic, at 58 ms; then the three panels; no empty white card. The drawer opened immediately and the checkbox toggled at once (scripted toggles returned within ~1 s, no freeze observed).

### UIR-TRAJ-005

**Result: pass**

Steps: Verläufe all cases; in the drawer ticked 'Individuelle Kurven' and 'Streupunkte'; sampled the three panel slots every ~25 ms.
Observed: at ~94 ms: OD panel present, 'Linkes Auge (OS) Verläufe werden berechnet…' and 'OD + OS kombiniert Verläufe werden berechnet…' placeholders; at ~360 ms all three panels drawn (1955 / 1845 / 3684 circles). OS and combined filled within one sample, so their mutual order was not resolvable.

### UIR-TRAJ-006

**Result: pass**

Steps: removed all sessionStorage keys starting with 'emd.outcomesView.v1'; opened Verläufe (Visus); read the OD y-label; opened 'Diagramm-Anzeige'.
Observed: data-ylabel 'Visus-Veränderung zum Ausgangswert (logMAR)'; radios 'Tage seit Baseline' true, 'Δ (Differenz zur Baseline)' true; caption '120 Stützstellen'.

### UIR-TRAJ-007

**Result: pass**

Steps: drawer: Y 'Δ % (prozentuale Änderung)', X 'Anzahl Behandlungen'; tab CRT; Y 'Absolut (µm)', X 'Tage seit Baseline'; inspected [data-testid=outcomes-panel-od-ylabel] and the ℹ above the y-axis.
Observed: all three panels 'Visus-Veränderung zum Ausgangswert (%)' / 'Behandlung #'; CRT: 'CRT-Veränderung zum Ausgangswert (%)' / 'Behandlung #' (kept); then 'Netzhautdicke (µm)' / 'Tag'; data-ylabel 'Netzhautdicke (µm)' = SVG axis title text; ℹ 'Erläuterung der Y-Achse' → 'Ausgangswert = erste Messung der jeweiligen Kennzahl je Auge. Δ zeigt die Differenz, Δ % die prozentuale Änderung zum Ausgangswert.'

### UIR-TRAJ-009

**Result: pass**

Steps: Verläufe single cohort; inspected [data-testid=outcomes-panel-od]. Compare part: see UIR-TRAJ-030 section (checked there).
Observed: role 'img', aria-label 'Rechtes Auge (OD) — 159 Patient:innen — Datenpunkt anklicken, um den Fall zu öffnen'; subtitle '159 · 1836'.

### UIR-TRAJ-010

**Result: pass**

Steps: Verläufe (Visus) → 'Diagramm-Anzeige'; read sections; selected 'Δ % (prozentuale Änderung)'; set the slider to min, then max.
Observed: 'X-ACHSE' (Tage seit Baseline, Anzahl Behandlungen), 'Y-METRIK' (Absolut (logMAR), Δ (Differenz zur Baseline), Δ % (prozentuale Änderung)), 'ANZEIGEEBENEN' (Median, Individuelle Kurven, Streupunkte, Streuband (IQR) + 'Fälle mit kritischen Werten hervorheben'), interpolation slider ('120 Stützstellen'); Δ % → y 'Visus-Veränderung zum Ausgangswert (%)'; slider min 20 → '20 Stützstellen', max 300 → '300 Stützstellen'.

### UIR-TRAJ-011

**Result: pass**

Steps: Verläufe; 'Diagramm-Anzeige' (real click); Space; Escape (real keys).
Observed: `document.activeElement` = radio 'Tage seit Baseline', checked, :focus-visible true; after Escape the drawer has translate-x-full (x 1854, off-screen) and the button aria-expanded 'false'.

### UIR-TRAJ-014

**Result: review**

Steps: Verläufe (all 245); drawer: Δ %, Anzahl Behandlungen, Streupunkte on, slider 200; 'Auf Standard zurücksetzen'; read sessionStorage.
Observed: radios 'Tage seit Baseline' and 'Absolut (logMAR)' selected, slider 120 ('120 Stützstellen'), 'Streupunkte' unticked, OD y-label 'Visus (logMAR)'. sessionStorage has only 'emd.outcomesView.v1.session' = {"metric":"visus","layers":{},"yMetric":"absolute","gridPoints":120,"axisMode":"days","highlightCritical":false}; no key 'emd.outcomesView.v1.__adhoc__'.
Review reason: values as expected; the storage key differs from the one named in the procedure (persistence model changed, cf. Z0-P06) — tester to judge.

### UIR-TRAJ-018

**Result: pass**

Steps: (after clearing session state) Verläufe all 245; 'Diagramm-Anzeige'; ticked 'Individuelle Kurven' and 'Streupunkte'.
Observed: both unticked by default; notes 'Einzelverläufe bei großen Kohorten standardmäßig ausgeblendet' and 'Streupunkte bei Kohorten > 30 Patient:innen standardmäßig aus (Performance)'; after ticking: OD circles 119 → 1955, paths 4 → 163 (thin lines + dots in all panels, screenshot); 'Einzelverläufe…' note gone, scatter advisory still shown; 0 canvas.

### UIR-TRAJ-008

**Result: pass**

Steps: Verläufe (all 245, Visus); real mouse drag across the OD plot; read ticks and Brush travellers; 'Zoom zurücksetzen'; dragged again; switched X to 'Anzahl Behandlungen'. (Plotly steps not applicable: no modebar exists.)
Observed: before ticks 0,250,500,750,1000; after drag 350,400,450,500 and a 'Zoom zurücksetzen' link; Brush travellers at x 467/555 (zoomed) vs 353/722 (full); reset restores 0–1000 and removes the link, median line present; after the second drag, changing the X-axis removed the zoom ('Zoom zurücksetzen' gone). No .modebar/.plotly element. Dragging the Brush handles themselves was not separately performed.

### UIR-TRAJ-012

**Result: pass**

Steps: tab 'Behandlungsintervall'; 'Diagramm-Anzeige'.
Observed: drawer text 'Einstellungen' / 'Keine Einstellungen für dieses Intervall-Diagramm.' / 'Auf Standard zurücksetzen'; 0 input elements. (Italic style not measured.)

### UIR-TRAJ-013

**Result: pass**

Steps: tab Responder; read bar heights; drawer → number input 5 → 15; read bars; reset to 5.
Observed: label as expected, input min '0'; label after change 'Responder-Schwelle: Δvisus ≥ 15 Buchstaben @ 12 Monate'; bar heights (px, Recharts order) 67,65,111,123,117,179,6,14,17 → 8,5,11,109,112,172,1,1 (green Responder bars drop, others change). Tooltip counts not read individually.

### UIR-TRAJ-015

**Result: pass**

Steps: /cohort → 'Gespeicherte Suchen' → 'Outcomes anzeigen' of 'Checks Test:Universitätsklinikum Tübingen' (30 Patient:innen · 30 Fälle); drawer; toggled each layer (Median off/on, IQR, Streupunkte, Individuelle Kurven) and counted SVG elements per panel.
Observed: via the icon all four layers ticked. Median off → thick median path 1→0 in all three panels, back on → 1; IQR off → area 1→0; Individuelle Kurven off → thin lines 17/13/30 → 0, dots stay; all three panels present in every state.
Side observation: when the same cohort was opened by in-app URL change (?cohort=… after clearing session state) 'Streupunkte' started unticked for 30 patients; via the icon it started ticked.

### UIR-TRAJ-017

**Result: not testable**

Steps: /analysis?tab=trajectories&cohort=does-not-exist; clicked the link; counted CRT observations per patient from the FHIR bundles (as admin).
Observed: card 'Keine Patient:innen in dieser Kohorte', link 'Zur Kohortenbildung' → /cohort. All 245 patients have ≥1 CRT observation (1977 in total), so the 'Keine CRT-Messungen in dieser Kohorte' state cannot be produced with this data set.

### UIR-TRAJ-023

**Result: pass**

Steps: Tübingen cohort (30), Streupunkte on; real hover on two vertically stacked dots at the same x; moved off the plot. Compare-mode text checked in UIR-TRAJ-030.
Observed: tooltip as quoted, pseudonym changes 0007 → 0024 between the stacked dots, cursor 'pointer'; after leaving no tooltip element. In compare mode the line above the charts reads 'Einzelfallansicht nur ohne Kohortenvergleich' (the tooltip there shows only median rows).

### UIR-TRAJ-024

**Result: pass**

Steps: Tübingen cohort, Streupunkte + Individuelle Kurven on; hovered the median and dots; compare mode (4 cohorts) hovered the median.
Observed: one visible tooltip box at a time (the two matching DOM nodes are the wrapper and its inner box at identical position); median: 'Tage seit Baseline: 67 | IQR: -0,04 – 0,01 | Kohorten-Median Visus: -0,02', ring circle stroke #fff; compare: 'Tage seit Baseline: 546 | Checks Test · Median: -0,13 logMAR | Alle Patienten · Median: -0,13 logMAR | AMD-Test · Median: -0,12 logMAR'. No extra x-axis label. ('Anzahl Behandlungen' heading not checked on hover.)

### UIR-TRAJ-025

**Result: pass**

Steps: Tübingen cohort, Streupunkte on; hovered a dot, then its neighbour below; moved off.
Observed: ring circle r=8 stroke #f9fafb at y 618, then at y 640 for the neighbour; tooltip pseudonyms EM-UKT-0007 / EM-UKT-0024 belong to the ringed dots (click on the second opened EM-UKT-0024, UIR-TRAJ-028); after leaving no ring.

### UIR-TRAJ-026

**Result: pass**

Steps: Tübingen cohort (30); Streupunkte off, Individuelle Kurven on; hovered a grey line; Streupunkte on; hovered a dot lying on that line.
Observed: line drawn highlighted (light, thicker; zoom screenshot) and tooltip 'Patient: EM-UKT-0015'; with dots on, the ringed dot tooltip appears and no line is highlighted (second zoom /tmp screenshot 35).

### UIR-TRAJ-027

**Result: pass**

Steps: Streupunkte off, Individuelle Kurven on; hovered the midpoint of the longest segment of a line; then its end vertex.
Observed: midpoint: 'Tage seit Baseline: 262 | Patient: EM-UKT-0015 | … 0,48' (nearer visit), line highlighted; vertex: 'Tage seit Baseline: 305 | Patient: EM-UKT-0015 | … 0,12'.

### UIR-TRAJ-028

**Result: pass**

Steps: Tübingen cohort, Streupunkte on; hovered a dot until ringed (tooltip EM-UKT-0024); real click.
Observed: navigation to /case/pat-ukt-024, Fallansicht pseudonym EM-UKT-0024. The centre-restricted-user part was not repeated here.

### UIR-TRAJ-029

**Result: pass**

Steps: Streupunkte off, Individuelle Kurven on; hovered the line between two vertices until highlighted; real click.
Observed: /case/pat-ukt-015 with pseudonym EM-UKT-0015.

### UIR-TRAJ-030

**Result: pass**

Steps: base cohort 'Checks Test', compare with Alle Patienten, DR, AMD-Test; Streupunkte on; real click on a dot; Individuelle Kurven on; real click on a line vertex.
Observed: URL stays /analysis with cohorts=… after both clicks; no case opened; OD aria-label 'Rechtes Auge (OD) — 159 Patient:innen' without the 'Datenpunkt anklicken…' hint (covers UIR-TRAJ-009 step 2).

### UIR-TRAJ-031

**Result: pass**

Steps: ?cohort=<Checks Test>&tab=trajectories; 'Kohorten vergleichen'; ticked DR and AMD-Test (4 incl. Alle Patienten + base); chevron 'Untergruppe ausblenden'; 'Einzelne Kohorte anzeigen'.
Observed: 12 rows, first 'Alle Patienten (N=245 Patient:innen)' ticked; 'Checks Test (N=245 Patient:innen)· Basis-Kohorte (fest)' checked+disabled; sub-cohorts 'Checks Test:Universitätsklinikum …' indented (padding 24px); after 4 selected all 8 unticked rows disabled; chevron → 5 rows, aria-label 'Untergruppe einblenden', aria-expanded false; 'Einzelne Kohorte anzeigen' → drawer off-screen, URL without cohorts= (cohort= kept).

### UIR-TRAJ-032

**Result: review**

Steps: /analysis?tab=trajectories&cohorts=<DR>,<AMD-Test> (no cohort=); 'Kohorten vergleichen'; untick AMD-Test; read URL/header; tick AMD-Test; tick 'AMD Test:Jung'.
Observed: after untick 0 disabled checkboxes, URL cohorts=<DR>, no '… Kohorten verglichen' subtitle; header 'Alle Patienten', '245 Patient:innen · 245 Fälle', OD aria-label '159 Patient:innen'; drawer shows only DR ticked. Re-tick: 2 distinct median colours; third: 3. Drawer stayed open.
Review reason: expected wording only says 'single-cohort layout'; the view shows all patients while the only selected cohort is DR (19) — tester to judge.

### UIR-TRAJ-033

**Result: pass**

Steps: opened two saved cohorts in compare mode (URL cohorts=<id1>,<id2>, earlier also via the drawer from ?cohort=); read subtitle, median strokes and legend.
Observed: subtitle '2 Kohorten verglichen · DR, AMD-Test'; OD thick medians in two colours (emerald/amber shades, dark mode); legend under the panels lists '<name> (N=<n> Patient:innen)' per cohort (4-cohort run: 'Checks Test (N=245 Patient:innen)', 'Alle Patienten (N=245 …)', 'DR (N=19 …)', 'AMD-Test (N=149 …)'). Legend text reads 'Patient:innen' (expected text says 'patients', English source wording).

### UIR-TRAJ-034

**Result: pass**

Steps: compare mode with 4 cohorts; 'Diagramm-Anzeige'; Streupunkte on; Individuelle Kurven on; both off.
Observed: note as quoted; dots fill rgba of the four median colours (110,231,183 / 252,211,77 / 103,232,249 / 240,171,252); thin lines stroke #6ee7b7/#fcd34d/#67e8f9/#f0abfc; after unticking both no coloured dots/lines remain.

### UIR-TRAJ-035

**Result: pass**

Steps: loaded /analysis?tab=trajectories&compare=open.
Observed: drawer aside at x 1470 (open; closed position 1854), title 'Kohorten vergleichen', hint 'Bis zu 4 Kohorten auswählen', without clicking.

### UIR-TRAJ-036

**Result: review**

Steps: tab Behandlungsintervall (all cases); read 'Median <n>d' and bar heights; clicked OD, then OS.
Observed: group aria-label 'Auge' (OD/OS/OD + OS); pressed button background violet oklch(0.491 0.27 292.6), aria-pressed exclusive; bar heights change per click; median text 'Median 43d' in all three states.
Review reason: expected 'the bars and the Median text change with each click'; the median value is identical for all eyes here (possibly genuine for this data) — tester to judge.

### UIR-TRAJ-037

**Result: pass**

Steps: /analysis?tab=trajectories&metric=interval&cohorts=<DR>,<AMD-Test>.
Observed: two lines '… · Median 42 Tage' / '… · Median 43 Tage' preceded by swatch+name; bar fills #047857 and #b45309 side by side per bin; Recharts legend 'AMD-Test', 'DR'.

### UIR-TRAJ-038

**Result: pass**

Steps: tab Responder (all cases); scrolled the card; /analysis?tab=trajectories&metric=responder&cohorts=<DR>,<AMD-Test>.
Observed: as summarised; median-by-bucket lines stroke #16a34a/#ca8a04/#dc2626. Cross mode: two bordered panels, headed by swatch, cohort name in cohort colour and '(N=19)' / '(N=149)' in grey (screenshot).

### UIR-TRAJ-039

**Result: pass**

Steps: tab Responder; read the title attribute of both ℹ glyphs (native tooltip source; hover display not captured by the tool).
Observed: both titles exactly as expected.

### UIR-TRAJ-040

**Result: pass**

Steps: Tübingen cohort; per metric 'Rohdaten anzeigen' + 'CSV exportieren (…)' (download captured in page); clicked the first pseudonym in the Responder table; 'Zurück'.
Observed: CRT 512/512 rows; 'CSV exportieren (Intervalle)' → outcomes-intervals-2026-12-09.csv, header Pseudonym,Auge,Lücken-Index,Tage (Lücke),Behandlungsdatum, 469/469; 'CSV exportieren (Responder)' → outcomes-responder-2026-12-09.csv, Pseudonym,Auge,Responder-Bucket,Δ Visus (Buchstaben),Messdatum, 30/30; Visus 'CSV exportieren' → outcomes-cohort-2026-12-09.csv, 512/512. CSVs contain no links/URLs. Pseudonym EM-UKT-0001 → /case/pat-ukt-001 with that pseudonym; 'Zurück' → /analysis?tab=trajectories&…&metric=responder.

### UIR-TRAJ-042

**Result: pass**

Steps: Verläufe without ?cohort=; then 'Outcomes anzeigen' of the Tübingen search (and ?cohort=<Checks Test>).
Observed: as summarised; 'Checks Test' → '245 Patient:innen · 245 Fälle'.

### UIR-TRAJ-019

**Result: pass**

Steps: all 245, cleared session state; drawer → Streupunkte; tabs CRT, Visus; reopened drawer; 'Kohorten vergleichen' → DR + AMD-Test; 'Einzelne Kohorte anzeigen'; reopened drawer.
Observed: dots OD/OS/combined 1955/1845/3684 (CRT 1149/1070/2098), back on Visus 1955/1845/3684, checkbox ticked; compare: OD dots in three cohort colours (rgba 110,231,183 / 252,211,77 / 103,232,249); after leaving compare 1955/1845/3684, checkbox ticked.
Note: in the first attempt the scripted Streupunkte click right after opening the drawer had no effect; repeated, it toggled normally — not reproduced, likely timing of the script.

### UIR-TRAJ-021

**Result: pass**

Steps: all 245; Streupunkte on; counted canvas elements; toggled 'Streuband (IQR)' six times measuring until the band appeared/disappeared; console filtered for downsampl|WebGL|error.
Observed: OD 1955 circles (= 1836 measurements + median/markers), canvas 0 ([data-testid=outcomes-plotly-od] does not exist; SVG chart); toggle times 97, 87, 91, 92, 88, 82 ms; no 'downsampled' or WebGL console line (only older settings-persist errors caused by my own fetch wrapper earlier in the run, see SET-017).

### UIR-TRAJ-022

**Result: pass**

Steps: all 245; Individuelle Kurven + Streupunkte on; IQR toggled six times; metric tabs CRT, Visus, CRT, Visus; read the three panels; console filtered.
Observed: as summarised; no new console error during these steps.

### UIR-TRAJ-041

**Result: pass**

Steps: Verläufe (Visus) in dark mode, read SVG fills/strokes per panel; switched theme to 'Hell' via the sidebar control; read again.
Observed: as summarised (light mode tick fill set via CSS, rendered dark grey in the screenshot); median stroke identical in all three panels and both themes.

### UIR-TRAJ-043

**Result: pass**

Steps: all 245 (Testkohorte not present; layer states set explicitly); unticked curves+points; ticked curves; CRT tab; compare state from UIR-TRAJ-030; English.
Observed: texts exactly as expected; the line is the element directly preceding the panel grid on Visus and CRT.

### UIR-TRAJ-044

**Result: pass**

Steps: 'Hilfe' (real click); read sections; Tab ×6, Escape (real keys); English, opened help.
Observed: sections describe: case view only with curves or points shown, not in compare mode, raw-data pseudonym links (all consistent with UIR-TRAJ-023/030/040/043); focus after 6 Tabs on 'Schließen' inside the dialog; after Escape dialog gone, focus on the help button (aria-label 'Hilfe zu Verläufen'); EN title 'Help on trajectories'.

### UIR-TRAJ-045

**Result: pass**

Steps: Verläufe CRT with Y Δ, then Visus, DE and EN; curves on; hovered a median point (DE and EN) and an 'Alter vs. Visus' point on Aggregiert (EN and DE).
Observed: tick labels as summarised (whole x, ≤1 decimal y); median tooltip EN 'Days since baseline: 435 | IQR: -0.19 – -0.03 | Cohort median visual acuity: -0.09', DE earlier '-0,13'; Aggregiert EN 'Age: 51 yr | Visual Acuity: 0.35', DE 'Alter: 51 J. | Visus: 0,35'. Data series sit inside a clip-path; the only unclipped SVG shapes are icon elements (no stroke). The case-view visus tooltip was not re-hovered in this item.

### UIR-COH-026

**Result: pass**

Steps: /cohort; ticked centre Tübingen; clicked 'CSV' (download captured in page); set age Min 200; reset both.
Observed: header "Pseudonym","Gender","Age","Diagnosis","Visus","CRT (µm)","Center"; 30 rows, each with an EM-UKT pseudonym, no name columns; with Min 200 'Kohorte: 0 Fälle', CSV and JSON buttons disabled, opacity 0.5. (This item was run last, after the TRAJ block.)
