# Registry run — cycle Z0, round 1

Executed by Claude (O-51); every result must be reviewed and transferred by a tester; every fail is reproduced manually before it becomes a finding.

| Field | Value |
|---|---|
| Round / cycle | round 1 / Z0 (`round.json` opened 2026-11-25T09:51:13Z) |
| Version | 1.21.0 |
| Digest | `sha256:793cb22ac5925fbcbb3f7378f0cfb96e272b2628e61cd915e771673c54d70860` |
| Container | `emd-registry`, `docker run -d -p 127.0.0.1:3313:3000 -v emd-registry-vol:/data ghcr.io/okohlbacher/eyematics-emd-app@<digest>` (started by the operator via `!`) |
| `healthz` | `{"status":"ok","version":"1.21.0"}` — equals `version` |
| `docker inspect .Image` | `sha256:42197e521de786fa85bdef51fde32a40b8d7234fa7ec98bfda644f8dcb3e62cd` |
| `RepoDigests` | `ghcr.io/okohlbacher/eyematics-emd-app@sha256:793cb22ac5925fbcbb3f7378f0cfb96e272b2628e61cd915e771673c54d70860` — contains the round digest |
| Differences to EMD-accept | local plain HTTP on `127.0.0.1:3313`, no reverse proxy, fresh default seed of the image (7 standard users, `changeme2025!`), image-default `settings.yaml` |
| Browser tool | `mcp__claude-in-chrome__*` (fallback; the desktop Browser pane was not available in this session) |
| Date / time | 2026-11-25, start 14:41 CET (Europe/Berlin) |
| Claude Code | 2.1.332 (cycle pins 2.1.327 — deviation flagged by the SessionStart hook; operator to record in `deviations.md`) |
| Host access | Docker is not reachable from the agent's sandbox: steps that run commands on the host/container (`docker exec`, restart, `ls ~/EMD`) are `not testable (host access)` |
| Operator rule | Items whose expectation depends on HTTPS, reverse proxy, secure cookies or security headers of the production environment → `not testable (deployment)`; checked by a tester on EMD-accept |

## State changes during the run (throwaway volume)

- After UIR-ADMIN-013: test user `rrtest1` (Forscher/in, UKA) exists.
- After UIR-ADMIN-029 (agent error, see item): forscher1 deleted and re-created with seed names/role/centre (Anna Müller, Forscher/in, UKA) but a generated password and "Angelegt" = 25.11.2026.
- After UIR-ADMIN-032: forscher2 restored to Forscher/in, UKC, active; its password is the one generated in UIR-ADMIN-022.
- After UIR-QUAL-028/033: EM-UKA-0001 has 65 confirmations + 1 Duplikat flag; EM-UKA-0004 has an API-created "resolved/corrected" flag; EM-UKA-0005/-0006 carry the flags/confirmations of UIR-QUAL-032/-034.
- After UIR-SET-009/-010: admin has per-user TOTP enrolled; the secret was lost when the wrong-code disable attempt logged the session out (UIR-SET-010), so admin login was blocked. The operator then ran `docker exec emd-registry node -e …` removing `totpSecret`/`totpEnabled`/`recoveryCodeHashes` from the admin entry in `/data/users.json` (tokenVersion +1); output `admin totp cleared`. SET-011…023 and THEME-010 ran as admin afterwards; admin TOTP is not enrolled at the end.
- Settings at the end: image defaults again (120/365, 400/0.1/21/0.3, 0–2/100–800/5–40, 2FA off, data source local, session 8/12 h).
- Item order: SET-011…023 and THEME-010 were executed last (after THEME/TRAJ) because of the admin lockout.
- THEME/TRAJ items were run as `klinikleitung` (admin unavailable). That user now has six saved searches: AMD/F (73), AMD/M (76) with sub-cohorts AMD/M:UKA and AMD/M:UKC (14 each), UKA/F (19), DR (19); its theme is "Dunkel", language German.
- Screenshots are stored as `.jpg`/`.png` as delivered by the browser tool (not converted to `.png`).

## Summary

**Totals (325 items):** pass 264 · fail 14 · review 25 · not testable 22

| Item | Result | Observed (short) | Screenshot |
|---|---|---|---|
| UIR-ADMIN-001 | pass | forscher1 → /admin lands on /, no table, no Verwaltung | [UIR-ADMIN-001.jpg](registry-run/UIR-ADMIN-001.jpg) |
| UIR-ADMIN-002 | pass | 7 header columns as expected; admin today 25.11.26, 14:42; never-logged-in show — | [UIR-ADMIN-002.jpg](registry-run/UIR-ADMIN-002.jpg) |
| UIR-ADMIN-004 | pass | UKT → admin, kliniker, klinikleitung (3 von 7); researcher → forscher1, forscher2 (2 von 7) | [UIR-ADMIN-004.jpg](registry-run/UIR-ADMIN-004.jpg) |
| UIR-ADMIN-005 | pass | Forscher/in → forscher1, forscher2 (2 von 7); reset → 7 rows, '7 Nutzer' | [UIR-ADMIN-005.jpg](registry-run/UIR-ADMIN-005.jpg) |
| UIR-ADMIN-006 | pass | Options Alle Zentren, UKA…UKT; UKM → admin, diz_manager, klinikleitung | [UIR-ADMIN-006.jpg](registry-run/UIR-ADMIN-006.jpg) |
| UIR-ADMIN-008 | pass | Form: Benutzerkennung*, Vorname*, Nachname*, Rolle* (Forscher/in), UKA…UKT, Speichern/Abbrechen | [UIR-ADMIN-008.jpg](registry-run/UIR-ADMIN-008.jpg) |
| UIR-ADMIN-009 | pass | Create + edit role selects: Forscher/in, IT-Administrator, Epidemiolog/in, Kliniker/in, DIZ Data Manager, Klinikleitung | [UIR-ADMIN-009.jpg](registry-run/UIR-ADMIN-009.jpg) |
| UIR-ADMIN-018 | pass | forscher2 saved as Epidemiolog/in with chips UKC UKG; names/Aktiv editable in row | [UIR-ADMIN-018.jpg](registry-run/UIR-ADMIN-018.jpg) |
| UIR-ADMIN-010 | pass | 3× 'Pflichtfeld' + centre error, red borders, no user, no banner | [UIR-ADMIN-010.jpg](registry-run/UIR-ADMIN-010.jpg) |
| UIR-ADMIN-011 | pass | Only centre error shown, form stays open, still 7 rows | [UIR-ADMIN-011.jpg](registry-run/UIR-ADMIN-011.jpg) |
| UIR-ADMIN-013 | pass | Green banner 'Benutzer erfolgreich erstellt', 16-char mono password, 30s hint, Kopieren/Schließen | [UIR-ADMIN-013.jpg](registry-run/UIR-ADMIN-013.jpg) |
| UIR-ADMIN-014 | pass | 2nd attempt: 'Kopiert!' then 'Kopieren' after ~2 s; pasted text = displayed password (16 chars) | [UIR-ADMIN-014.png](registry-run/UIR-ADMIN-014.png) |
| UIR-ADMIN-022 | pass | Cancel → unchanged; OK → green banner 'Generiertes Passwort:' + 16-char mono | [UIR-ADMIN-022.jpg](registry-run/UIR-ADMIN-022.jpg) |
| UIR-ADMIN-020 | pass | forscher2 listed with grey 'inaktiv' badge; login fails with generic 'Falsches Passwort…' | [UIR-ADMIN-020.jpg](registry-run/UIR-ADMIN-020.jpg) |
| UIR-ADMIN-024 | not testable | Step 1 needs TOTP enrolment with a real authenticator app | — |
| UIR-ADMIN-025 | pass | 'Aktive Sitzungen (1)', Key 8 chars, 3 timestamps, both buttons; chevron blue, aria-expanded true | [UIR-ADMIN-025.jpg](registry-run/UIR-ADMIN-025.jpg) |
| UIR-ADMIN-026 | pass | Row gone → 'Keine aktiven Sitzungen.'; forscher2 tab → /login on next refresh (refresh forced) | [UIR-ADMIN-026.jpg](registry-run/UIR-ADMIN-026.jpg) |
| UIR-ADMIN-027 | not testable | Admin side as expected ('Abmeldung läuft…' → 'Keine aktiven Sitzungen.'); client part needs 2 separate browsers | [UIR-ADMIN-027.jpg](registry-run/UIR-ADMIN-027.jpg) |
| UIR-ADMIN-029 | pass | Own icon: span text-gray-300, cursor not-allowed, title as expected, click no effect; forscher1 icon red button | [UIR-ADMIN-029.jpg](registry-run/UIR-ADMIN-029.jpg) |
| UIR-ADMIN-032 | pass | After Abbrechen only the button remains; reopened form empty, Forscher/in, no centre, no red; no user created | [UIR-ADMIN-032.jpg](registry-run/UIR-ADMIN-032.jpg) |
| UIR-AGG-001 | pass | tablist 'Kohortenanalyse' with Aggregiert (selected, blue) + Verläufe; 5 chart cards; URL /analysis | [UIR-AGG-001.jpg](registry-run/UIR-AGG-001.jpg) |
| UIR-AGG-002 | pass | Verläufe → ?tab=trajectories; Aggregiert → /analysis; ?tab=bogus → Aggregiert selected | [UIR-AGG-002.jpg](registry-run/UIR-AGG-002.jpg) |
| UIR-AGG-003 | pass | Weiblich: 135 on Kohortenbildung = 135 on Analyse; ?filters with __proto__/foo → 135, no error | [UIR-AGG-003.jpg](registry-run/UIR-AGG-003.jpg) |
| UIR-AGG-004 | pass | 'Gefilterte Kohorte · Geschlecht: female · Alter 60–80'; 'Meine Kohorte'; 'Alle Patienten' | [UIR-AGG-004.png](registry-run/UIR-AGG-004.png) |
| UIR-AGG-005 | pass | URL ?tab=trajectories&cohort=768c1a4d…; 'AMD-Test'; 73 = 73; name persists on Aggregiert | [UIR-AGG-005.jpg](registry-run/UIR-AGG-005.jpg) |
| UIR-AGG-006 | pass | Grey line '73 Fälle in der aktuellen Kohorte' = Kohortenbildung count 73 | [UIR-AGG-006.jpg](registry-run/UIR-AGG-006.jpg) |
| UIR-AGG-007 | pass | Dialog 158 entries, desc. CRT (632 first); Esc → focus on button; case header Pseudonym; Zurück → /analysis; per-cohort red counts | [UIR-AGG-007.jpg](registry-run/UIR-AGG-007.jpg) |
| UIR-AGG-008 | pass | 400: 158 → 250: 245 '(CRT > 250 µm)'; red-highlighted SVG elements 5136 (400) vs 7687 (250); restored to 400 | [UIR-AGG-008.jpg](registry-run/UIR-AGG-008.jpg) |
| UIR-AGG-009 | pass | Aachen chip: 245 → 35, badge '1', 1 bar UKA; Zurücksetzen → 'Alle Zentren', 245, 6 bars | [UIR-AGG-009.jpg](registry-run/UIR-AGG-009.jpg) |
| UIR-AGG-010 | review | epidemiologe shows 3 chips (Aachen, Chemnitz, Greifswald) = its seeded centres UKA/UKC/UKG; registry premise says Aachen+Chemnitz | [UIR-AGG-010.jpg](registry-run/UIR-AGG-010.jpg) |
| UIR-AGG-011 | pass | 6 bars UKA…UKT; tooltips 35+45+45+45+45+30 = 245 = header | [UIR-AGG-011.jpg](registry-run/UIR-AGG-011.jpg) |
| UIR-AGG-012 | pass | Tooltip 'Altersbedingte Makuladegeneration (267718000)' / 'Fälle: 181'; legend 15 items '<Kurz> (<N>)' + full text, 250px scroll box | [UIR-AGG-012.jpg](registry-run/UIR-AGG-012.jpg) |
| UIR-AGG-013 | pass | Ticks 2022-Q1…2026-Q3; tooltip 'Quartal: 2022-Q3' / 'Mittlerer Visus: 0,259'; one green line; Verläufe without error | [UIR-AGG-013.jpg](registry-run/UIR-AGG-013.jpg) |
| UIR-AGG-014 | pass | Bins <200…>400; 5 violet bars (heights ∝ counts, <200 = 0); tooltip 'Messungen: 359' | [UIR-AGG-014.jpg](registry-run/UIR-AGG-014.jpg) |
| UIR-AGG-015 | review | Points fill #10b981 (green), Expected 'Orange points'; axis 51→95 J. ascending; dashed red 'Median: 0.35'; tooltip 'Alter: 53 J.' / 'Visus: 0,78' | [UIR-AGG-015.jpg](registry-run/UIR-AGG-015.jpg) |
| UIR-AGG-016 | pass | Button rightmost (right=1812px on both tabs); legend AMD-Test + DR with squares; all 5 charts per cohort in #047857/#b45309 = Verläufe colours | [UIR-AGG-016.jpg](registry-run/UIR-AGG-016.jpg) |
| UIR-AGG-018 | review | Grid #374151, ticks #9ca3af, tooltips bg #1f2937 + light text — as expected; legend 'Mittlerer Visus' stays green rgb(16,185,129), not light | [UIR-AGG-018.jpg](registry-run/UIR-AGG-018.jpg) |
| UIR-AGG-019 | pass | Weitermachen top row 'AMD-Test' / 'Analyse'; click → same /analysis?tab=trajectories&cohort=768c1a4d…, 73 Fälle | [UIR-AGG-019.jpg](registry-run/UIR-AGG-019.jpg) |
| UIR-AGG-020 | pass | EN: title 'Diagnosis Distribution', slices/legend English ('Diabetic Retinopathy (19)'), tooltip 'Age-related macular degeneration (267718000)' / 'Cases: 181' | [UIR-AGG-020.jpg](registry-run/UIR-AGG-020.jpg) |
| UIR-AUDIT-002 | fail | Heading + 5 columns + sort order OK; top row is 'Datenzugriff' (304), the login 'Anmeldung als admin' is row 3 (same second) | [UIR-AUDIT-002.jpg](registry-run/UIR-AUDIT-002.jpg) |
| UIR-AUDIT-005 | pass | No filter 'Einträge: 127 von 377'; Authentifizierung → 'Einträge: 24 von 53' (server total shrinks; not all displayable) | [UIR-AUDIT-005.jpg](registry-run/UIR-AUDIT-005.jpg) |
| UIR-AUDIT-006 | pass | Top auth row: 15:03:59, admin, Anmeldung, 'Anmeldung als admin', green 200 | [UIR-AUDIT-006.jpg](registry-run/UIR-AUDIT-006.jpg) |
| UIR-AUDIT-012 | fail | Both categories also contain 'Sonstige Aktion' rows (auth: 2 session revocations; admin: 6), not in the expected label lists | [UIR-AUDIT-012.jpg](registry-run/UIR-AUDIT-012.jpg) |
| UIR-AUDIT-013 | not testable | Precondition unmet: fresh volume has entries from today only; step 4 (Von today, Bis yesterday) shows the empty message | [UIR-AUDIT-013.jpg](registry-run/UIR-AUDIT-013.jpg) |
| UIR-AUDIT-019 | pass | Von 2026-12-31: table replaced by grey 'Keine Audit-Einträge entsprechen Ihren Filtern.', 'Einträge: 0', CSV disabled | [UIR-AUDIT-019.jpg](registry-run/UIR-AUDIT-019.jpg) |
| UIR-AUDIT-015 | pass | Nur Fehler: 7 rows, all 401 amber; 'Einträge: 7 von 13' (< 136 von 386); untick → full list | [UIR-AUDIT-015.jpg](registry-run/UIR-AUDIT-015.jpg) |
| UIR-AUDIT-016 | pass | audit-log-2026-11-25.csv, header Zeitpunkt…Status (quoted), 24 rows = 24 shown, same Aktion order; empty filter → CSV disabled | [UIR-AUDIT-016.png](registry-run/UIR-AUDIT-016.png) |
| UIR-AUDIT-017 | pass | audit-export-2026-11-25.json {entries,total:392,truncated:false}, 392 rows incl. 348 GETs, filter ignored; non-admin part see UIR-AUDIT-011 | — |
| UIR-AUDIT-014 | pass | Outcomes + hash 671de2b89d20ebcb: 9 → 3 rows (= the 3 export entries with that hash); maxLength 128; '%' → red 'Server returned 400' | [UIR-AUDIT-014.jpg](registry-run/UIR-AUDIT-014.jpg) |
| UIR-AUDIT-018 | not testable | Steps 2–3 hold (only CSV/JSON export buttons, 0 row controls, no context menu); step 4 DELETE not sent — blocked by the agent's permission gate | — |
| UIR-AUDIT-011 | pass | Benutzer=forscher1: only forscher1 rows, 'Einträge: 13 von 37' (from 130 von 380); kliniker /audit → Startseite, no Protokoll/select | [UIR-AUDIT-011.jpg](registry-run/UIR-AUDIT-011.jpg) |
| UIR-AUTH-001 | pass | /cohort, /analysis, /case/x, /settings, / → /login with Benutzerkennung/Passwort, no sidebar | [UIR-AUTH-001.jpg](registry-run/UIR-AUTH-001.jpg) |
| UIR-AUTH-002 | pass | Labels Benutzerkennung/Passwort, username focused (placeholder 'Benutzername'), full-width blue 'Weiter', no OTP field | [UIR-AUTH-002.jpg](registry-run/UIR-AUTH-002.jpg) |
| UIR-AUTH-003 | pass | Toggle: type text, aria 'Passwort verbergen', pressed true, eye-off; again: password, 'Passwort anzeigen', false, eye | [UIR-AUTH-003.png](registry-run/UIR-AUTH-003.png) |
| UIR-AUTH-004 | pass | English → Username/Password/Continue, toggle 'Deutsch'; again → Benutzerkennung/Passwort/Weiter, 'English' | [UIR-AUTH-004.jpg](registry-run/UIR-AUTH-004.jpg) |
| UIR-AUTH-006 | pass | forscher1 → '/', 'Willkommen, Anna Müller.', centre card UKA, footer 'forscher1 Researcher' (re-created password, see note) | [UIR-AUTH-006.jpg](registry-run/UIR-AUTH-006.jpg) |
| UIR-AUTH-008 | pass | nobody_xyz and forscher1+wrong: identical red box 'Falsches Passwort…' + 'Noch 4 Versuch(e) übrig.'; fields enabled; correct pw → / | [UIR-AUTH-008.jpg](registry-run/UIR-AUTH-008.jpg) |
| UIR-AUTH-016 | pass | Abmelden on /cohort → /login; Back → /login; /cohort → /login, cohort page never rendered | [UIR-AUTH-016.jpg](registry-run/UIR-AUTH-016.jpg) |
| UIR-AUTH-017 | pass | After logout: no emd-token, no emd-cohort-filters, no emd-recent:*; re-login: Weitermachen empty, filters reset (35 Fälle). Step-1 premise: a case visit is not recorded | [UIR-AUTH-017.jpg](registry-run/UIR-AUTH-017.jpg) |
| UIR-AUTH-018 | pass | Second tab (/analysis) is on /login ≤1.2 s after logout in tab 1, without interaction | [UIR-AUTH-018.jpg](registry-run/UIR-AUTH-018.jpg) |
| UIR-AUTH-019 | not testable | Requires quitting the whole browser (all windows); the agent drives the operator's own Chrome session | — |
| UIR-AUTH-009 | pass | forscher2 wrong ×1 → 'Noch 4 Versuch(e) übrig.'; ×2 → 'Noch 3 Versuch(e) übrig.' | [UIR-AUTH-009.jpg](registry-run/UIR-AUTH-009.jpg) |
| UIR-AUTH-026 | pass | Empty fields → 'Bitte Benutzerkennung und Passwort eingeben.', no /api/auth/login request; empty OTP → 'Bitte OTP eingeben.', stays on OTP step | [UIR-AUTH-026.jpg](registry-run/UIR-AUTH-026.jpg) |
| UIR-AUTH-010 | pass | 5th failure: 'Zu viele Fehlversuche…' + 'Konto gesperrt… 00:32' counting down; Weiter disabled/not-allowed; at 00:00 box gone, enabled; login OK | [UIR-AUTH-010.jpg](registry-run/UIR-AUTH-010.jpg) |
| UIR-AUTH-024 | pass | Green box with icon 'Passwort geändert. Andere offene Sitzungen wurden ungültig.'; gone after ~31 s | [UIR-AUTH-024.jpg](registry-run/UIR-AUTH-024.jpg) |
| UIR-AUTH-015 | pass | Footer: round 'DI', 'diz_manager', 'data_manager' (capitalize); title 'Konto' → /account 'Konto'; logout → /login without sidebar | [UIR-AUTH-015.png](registry-run/UIR-AUTH-015.png) |
| UIR-AUTH-023 | pass | 7 chars → 'Neues Passwort muss mindestens 8 Zeichen lang sein.'; mismatch → 'Die Passwörter stimmen nicht überein.'; valid → fields cleared + green box; login with new pw OK, old pw 401 | [UIR-AUTH-023.jpg](registry-run/UIR-AUTH-023.jpg) |
| UIR-AUTH-012 | pass | 2FA off → / without OTP; on → OTP step (text, label, centred input maxlength 16, placeholder, blue Anmelden, grey Zurück); 123456 → / | [UIR-AUTH-012.jpg](registry-run/UIR-AUTH-012.jpg) |
| UIR-AUTH-013 | pass | Zurück → Benutzerkennung/Passwort/Weiter with forscher1 + password still filled; / → /login | [UIR-AUTH-013.jpg](registry-run/UIR-AUTH-013.jpg) |
| UIR-AUTH-014 | fail | Wrong OTP → 'Ungültiger OTP-Code…' above credentials form ✓; but 6 password+wrong-OTP cycles never led to a lockout | [UIR-AUTH-014.jpg](registry-run/UIR-AUTH-014.jpg) |
| UIR-AUTH-020 | not testable | Step 1 needs 'docker exec … sed' on /data/settings.yaml (host access); no UI field for the timeouts | — |
| UIR-AUTH-021 | not testable | Depends on the shortened timeouts of UIR-AUTH-020 (host access) | — |
| UIR-AUTH-022 | not testable | Depends on auth.inactivityTimeoutMs 120000 in settings.yaml (host access) | — |
| UIR-AUTH-025 | not testable | Steps 3–5 need codes from a real authenticator app | — |
| UIR-AUTH-027 | not testable | Needs two separate browsers (A forscher1, B admin) and >10 min until access-token expiry | — |
| UIR-CASE-001 | fail | Row click → /case/pat-uka-004, h1 EM-UKA-0004 ✓; 'Zurück' → /cohort but summary view, Detailansicht not shown | [UIR-CASE-001.jpg](registry-run/UIR-CASE-001.jpg) |
| UIR-CASE-002 | pass | Quality list EM-UKA-0003 → 'Vollständige Fallansicht' → /case/pat-uka-003, h1 EM-UKA-0003 | [UIR-CASE-002.jpg](registry-run/UIR-CASE-002.jpg) |
| UIR-CASE-003 | pass | 'Fall nicht gefunden.' + 'Zurück', no error boundary; Zurück → previous page (/case/pat-uka-003) | [UIR-CASE-003.jpg](registry-run/UIR-CASE-003.jpg) |
| UIR-CASE-004 | pass | Zurück above card; 'Pseudonym' / EM-UKA-0003; 'Alter: 65 Jahre', Männlich, UKA, badge 'Rechtes Auge (OD)', '111 Kontakte' | [UIR-CASE-004.jpg](registry-run/UIR-CASE-004.jpg) |
| UIR-CASE-005 | pass | Only pseudonym EM-UKA-0003; no name/birth-date text; only 'Alter: 65 Jahre'; date-like strings are visit/OCT dates | [UIR-CASE-005.jpg](registry-run/UIR-CASE-005.jpg) |
| UIR-CASE-009 | pass | Red badge 'Kritische Überschreitungen: 2× CRT > 400 µm 6× IOD > 21 mmHg'; 2 CRT points above the 400 line; pat-uka-004 without red badge | [UIR-CASE-009.jpg](registry-run/UIR-CASE-009.jpg) |
| UIR-CASE-015 | pass | 'Behandlungsverlauf' (CSS uppercase), 135 dated tiles ascending, first tile 12.11.23 with eye/activity/scan-eye icons; titles 'Visus: 0.34', 'CRT: 347 µm', 'OCT: OCT Macula', 'Intravitreale Injektion' | [UIR-CASE-015.jpg](registry-run/UIR-CASE-015.jpg) |
| UIR-CASE-020 | pass | Left 'Visus (logMAR)' #10b981, right 'Netzhautdicke (µm)' #8b5cf6, green + violet line; tooltip '13.7.2024' / 'Visus (logMAR): 0,13' / 'CRT (µm): 317 µm' | [UIR-CASE-020.jpg](registry-run/UIR-CASE-020.jpg) |
| UIR-CASE-022 | pass | Legend 'CRT (µm)'; right axis title rotate(-90) like the left one | [UIR-CASE-022.jpg](registry-run/UIR-CASE-022.jpg) |
| UIR-CASE-023 | pass | Left axis 'Visus (logMAR)'; legend 'Visus (logMAR, bestkorrigiert)' | [UIR-CASE-023.jpg](registry-run/UIR-CASE-023.jpg) |
| UIR-CASE-024 | pass | All 52 series markers filled (fill = series colour, white stroke); no 'Offene Kreise'/'interpoliert' text | [UIR-CASE-024.jpg](registry-run/UIR-CASE-024.jpg) |
| UIR-CASE-057 | pass | Grey line under the title: 'Best corrected visual acuity' + '(contact lens)' | [UIR-CASE-057.jpg](registry-run/UIR-CASE-057.jpg) |
| UIR-CASE-036 | pass | 'Intravitreale Injektionen (22)', rows 1..22 with date, 'OD', violet 'Aflibercept'; step 3 n/a — no seeded case without injections | [UIR-CASE-036.jpg](registry-run/UIR-CASE-036.jpg) |
| UIR-CASE-040 | pass | Visus bins 0–0,2…0,8–1,0, CRT bins <200…>400 with >400 red (#ef4444), Y 'Häufigkeit', tooltips 'Messungen: 14 (53,8%)', 'Messungen: 3 (11,5%)' | [UIR-CASE-040.jpg](registry-run/UIR-CASE-040.jpg) |
| UIR-CASE-042 | pass | X 'Visus (dezimal)', Y 'CRT (µm)'; amber points #f59e0b; tooltip '2024-05-26' / 'Visus: 0,49' / 'CRT: 372 µm' | [UIR-CASE-042.jpg](registry-run/UIR-CASE-042.jpg) |
| UIR-CASE-044 | not testable | Step 1 OK ('Messmethode: —', '(OD)', indigo #6366f1 line, 0–30, red dashed '21'); step 3: red line moves to y 61 (=18), label '18' ✓; step 4 n/a (all cases have IOP) | [UIR-CASE-044.jpg](registry-run/UIR-CASE-044.jpg) |
| UIR-CASE-046 | pass | pat-uka-003: 2 grey blocks (12.11.2023, 28.2.2026) with Sphäre/Zylinder/Achse; pat-ukc-0001: 'Keine Daten verfügbar' | [UIR-CASE-046.jpg](registry-run/UIR-CASE-046.jpg) |
| UIR-CASE-048 | pass | pat-uka-003: 'NICHT-OPHTHALMOLOGISCH' / 'Koronare Herzkrankheit seit 9.10.2021'; pat-ukc-0001: 'Keine Anamnese dokumentiert' | [UIR-CASE-048.jpg](registry-run/UIR-CASE-048.jpg) |
| UIR-CASE-049 | pass | pat-uka-003: 'VORDERER…' 2 rows + 'HINTERER…' 2 rows with date and '(OD)'; pat-ukc-0001: 'Keine Befunde' | [UIR-CASE-049.jpg](registry-run/UIR-CASE-049.jpg) |
| UIR-CASE-051 | pass | pat-uka-003 'Medikation (1)' Aflibercept/Eylea/Aktiv; pat-uka-009: Aflibercept (Beendet, seit…bis) → amber 'Präparatwechsel' with arrow → Faricimab (Aktiv) | [UIR-CASE-051.jpg](registry-run/UIR-CASE-051.jpg) |
| UIR-CASE-052 | pass | pat-uka-009 (3 images): thumbnails + caption 'OCT Macula / 14.3.2024 — CRT: 374 µm'; arrow/thumbnail change image + blue border; compare: left select changes only left image | [UIR-CASE-052.jpg](registry-run/UIR-CASE-052.jpg) |
| UIR-CASE-053 | pass | Zoom-in ×2 → 150% (scale 1.5); min 50%, max 300%; Vollbild → dark full-window overlay at 100%; Schließen closes it | [UIR-CASE-053.jpg](registry-run/UIR-CASE-053.jpg) |
| UIR-CASE-054 | pass | Fresh 'Vergleich': '1/3' + '2/3' with selects; right select → only right image changes; 'Vergleich' again → single view with 3 thumbnails | [UIR-CASE-054.jpg](registry-run/UIR-CASE-054.jpg) |
| UIR-CASE-055 | pass | All OCT <img> src are blob: URLs; GET /api/fhir/images/amd-uka003-baseline.jpeg without session → 401 {'error':'Authentication required'} | [UIR-CASE-055.jpg](registry-run/UIR-CASE-055.jpg) |
| UIR-CASE-019 | pass | Cyan camera-eye on tile 12.11.23 → scrolled to 'OCT-Aufnahmen'; caption 'OCT Macula 12.11.2023 — CRT: 347 µm', first thumb blue | [UIR-CASE-019.jpg](registry-run/UIR-CASE-019.jpg) |
| UIR-CASE-012 | pass | Checkbox unchecked, rightmost after 'Kohorten vergleichen'; ticked → bands/medians, % bars, grey cloud; unticked → all gone, count histograms back | [UIR-CASE-012.jpg](registry-run/UIR-CASE-012.jpg) |
| UIR-CASE-025 | pass | Overlay off: only patient legend entries (no 'Kohorten-…'); overlay on: each Kohorten-IQR/-Median entry has a drawn band/line | [UIR-CASE-025.jpg](registry-run/UIR-CASE-025.jpg) |
| UIR-CASE-030 | pass | Overlay on: green and violet translucent bands + dashed medians behind patient lines; off: removed | [UIR-CASE-030.jpg](registry-run/UIR-CASE-030.jpg) |
| UIR-CASE-031 | pass | Overlay legend: 6 entries — Kohorten-IQR Visus/CRT (25.–75. Perz.), Kohorten-Median Visus/CRT, plus 2 patient series | [UIR-CASE-031.jpg](registry-run/UIR-CASE-031.jpg) |
| UIR-CASE-032 | pass | Band entries 'Kohorten-IQR … (25.–75. Perz.)'; no 'SD', 'Standardabweichung' or 'σ' in page text or any title | [UIR-CASE-032.jpg](registry-run/UIR-CASE-032.jpg) |
| UIR-CASE-033 | pass | Toggle ℹ: aggregated by relative time since each patient's first visit (not calendar), median + IQR per relative month, current patient excluded; X axis 'Monate seit Erstvisite' | [UIR-CASE-033.jpg](registry-run/UIR-CASE-033.jpg) |
| UIR-CASE-034 | pass | Tooltips '9,4 Monate seit Erstvisite' + patient values + 'Kohorten-Median Visus/CRT', 'Kohorten-Median Änderung', 'Kohorten-Median IOD'; no value pairs | [UIR-CASE-034.jpg](registry-run/UIR-CASE-034.jpg) |
| UIR-CASE-035 | pass | Off: 3 short plot explanations; on: + IQR (25.–75. Perzentil) and 'Monate seit Erstvisite'; icons tabIndex 0 with 2px teal focus ring | [UIR-CASE-035.png](registry-run/UIR-CASE-035.png) |
| UIR-CASE-041 | pass | Overlay on: green/violet patient + grey cohort bar per bin, 0–60 % / 0–40 % axis, legend, ℹ; tooltip '53,8% (14 Messungen)' / '8,5% (1 Messungen)'; off: count bars return | [UIR-CASE-041.png](registry-run/UIR-CASE-041.png) |
| UIR-CASE-043 | pass | Overlay on: grey translucent cloud behind amber points + legend 'Kohorte'/'Messungen'; off: both gone | [UIR-CASE-043.jpg](registry-run/UIR-CASE-043.jpg) |
| UIR-CASE-037 | pass | Y '%', dashed grey zero line (#94a3b8), green 'Visus %' + violet 'CRT %' both 0 % at 12.11.2023; ℹ explains; title unchanged with overlay | [UIR-CASE-037.jpg](registry-run/UIR-CASE-037.jpg) |
| UIR-CASE-038 | not testable | No seeded case has its first CRT later than its first Visus measurement | — |
| UIR-CASE-016 | pass | Tile click → 1 amber tile + amber dashed line labelled '22.2.2024' in both charts; second click clears | [UIR-CASE-016.jpg](registry-run/UIR-CASE-016.jpg) |
| UIR-CASE-017 | pass | Syringe → list row 1 amber (bg-amber-50, ring-amber-300) + chart IVI marker solid amber (#f59e0b, width 2); again → cleared; Tab + Space on row 3 → highlighted | [UIR-CASE-017.jpg](registry-run/UIR-CASE-017.jpg) |
| UIR-CASE-021 | pass | IVI marker click → solid amber 2px line + list row 6 (23.5.2024) highlighted; click again → reverted | [UIR-CASE-021.jpg](registry-run/UIR-CASE-021.jpg) |
| UIR-CASE-029 | pass | Overlay on: x ticks 0, 7, 14, 21, 27,6 + 'Monate seit Erstvisite'; amber highlight and IVI markers stay drawn on the month axis; off → MM/YY | [UIR-CASE-029.jpg](registry-run/UIR-CASE-029.jpg) |
| UIR-CASE-039 | pass | Overlay + highlight: baseline x 'Monate seit Erstvisite', 2 bands, 4 Kohorten-…-Änderung entries; amber line present in both charts | [UIR-CASE-039.jpg](registry-run/UIR-CASE-039.jpg) |
| UIR-CASE-013 | pass | Panel radios: 'Alle Patienten (N=245 Patient:innen)' first, 'UKA-Kohorte (N=35 Patient:innen)'; choosing it changes bands + Ø; without a matching search only 'Alle Patienten' | [UIR-CASE-013.jpg](registry-run/UIR-CASE-013.jpg) |
| UIR-CASE-014 | pass | Badge 'Vergleichskohorte: Alle Patienten (N=245)' (indigo); after choosing → 'Vergleichskohorte: UKA-Kohorte (N=35)'; unticked → no badge | [UIR-CASE-014.jpg](registry-run/UIR-CASE-014.jpg) |
| UIR-CASE-018 | fail | New case: no amber tile/line ✓, 'Alle Patienten' selected ✓, but 'Kohorten-Referenz anzeigen' is unticked | [UIR-CASE-018.jpg](registry-run/UIR-CASE-018.jpg) |
| UIR-CASE-056 | pass | Overlay off: grey dashed 'Visus Ø 0.51' + lilac dashed 'CRT Ø 360'; with UKA-Kohorte: lines stay, 'Visus Ø 0.34' / 'CRT Ø 324' | [UIR-CASE-056.jpg](registry-run/UIR-CASE-056.jpg) |
| UIR-CASE-006 | review | Pill reads 'AMD (OD) seit 12.11.2023' (eye side inserted), title 'Altersbedingte Makuladegeneration (267718000)'; DMÖ: 'Diabetisches Makulaödem (DMÖ) (OS) seit …' | [UIR-CASE-006.png](registry-run/UIR-CASE-006.png) |
| UIR-CASE-007 | pass | Teal pill with lucide-stethoscope 'Behandlungsindikation: Diabetische Retinopathie' (pat-uka-005) / '…: Altersbedingte Makuladegeneration' (pat-uka-003); 'absent' case n/a in seed | [UIR-CASE-007.jpg](registry-run/UIR-CASE-007.jpg) |
| UIR-CASE-008 | pass | pat-uka-001: badge '1 Unerwünschte Ereignisse' = heading 'Unerwünschte Ereignisse (1)' = 1 row | [UIR-CASE-008.jpg](registry-run/UIR-CASE-008.jpg) |
| UIR-CASE-050 | pass | pat-uka-001: 1 row with event, date, green 'resolved'; pat-ukc-0003 (no badge): no AE section at all | [UIR-CASE-050.jpg](registry-run/UIR-CASE-050.jpg) |
| UIR-CASE-047 | pass | pat-uka-005: amber box 'Diabetes mellitus Typ 1 / Diabetes seit 19.7.2013'; rows '7.2%' red, '6%' green; pat-uka-003 'Keine Daten verfügbar' | [UIR-CASE-047.jpg](registry-run/UIR-CASE-047.jpg) |
| UIR-CASE-045 | fail | Overlay IOD: band #6366f1 15 %, dashed #a5b4fc median, legend ✓, no bars ✓, 'Monate seit Erstvisite' ✓ — but x ticks are non-integer (3,4 / 6,1 / 8,6 / 12,5 …) | [UIR-CASE-045.jpg](registry-run/UIR-CASE-045.jpg) |
| UIR-CASE-028 | pass | pat-ukt-027 overlay off: px per day constant (1.256–1.272) across gaps of 78–119 days; x ticks MM/YY | [UIR-CASE-028.jpg](registry-run/UIR-CASE-028.jpg) |
| UIR-CASE-027 | pass | Red dashed 'Kritisch' line: y 85 (=400) → y 105 (=350 on the CRT axis) after setting 350; restored to 400 | [UIR-CASE-027.jpg](registry-run/UIR-CASE-027.jpg) |
| UIR-COH-002 | pass | Below 'Schnellauswahl': Diagnose, Geschlecht, Zentren, Alter (Jahre), Visus (0.0 – 1.0), Netzhautdicke (µm) in that order | [UIR-COH-002.jpg](registry-run/UIR-COH-002.jpg) |
| UIR-COH-003 | pass | 245 → AMD 149 (all rows contain 267718000) → +DR 168 (rows AMD or DR, 19 DR-only) | [UIR-COH-003.jpg](registry-run/UIR-COH-003.jpg) |
| UIR-COH-004 | pass | Weiblich only → all 135 rows 'W', 135 < 245 | [UIR-COH-004.jpg](registry-run/UIR-COH-004.jpg) |
| UIR-COH-005 | pass | Chemnitz → 45, + Münster → 90; ZENTRUM column only those two | [UIR-COH-005.jpg](registry-run/UIR-COH-005.jpg) |
| UIR-COH-010 | pass | 'Kohorte: N Fälle' + 'von 245 Gesamtfällen' visible; N and rows change on the tick (245 → 45); no apply button | [UIR-COH-010.jpg](registry-run/UIR-COH-010.jpg) |
| UIR-COH-023 | pass | Cards Altersbereich/Visusbereich/Zentren → table + blue 'Zusammenfassung' → cards + 'Detailansicht' | [UIR-COH-023.jpg](registry-run/UIR-COH-023.jpg) |
| UIR-COH-024 | pass | Headers PSEUDONYM, GESCHLECHT, ALTER, DIAGNOSE, VISUS, CRT (ΜM), ZENTRUM (uppercase); 245 rows = 'Kohorte: 245 Fälle' | [UIR-COH-024.jpg](registry-run/UIR-COH-024.jpg) |
| UIR-COH-006 | pass | Alter 60–70 → 'Kohorte: 81 Fälle', ages min 60, max 70 | [UIR-COH-006.jpg](registry-run/UIR-COH-006.jpg) |
| UIR-COH-007 | pass | '0,5' → 39 rows, min Visus 0.50; then '0.3' in upper field → red 'Untergrenze darf die Obergrenze nicht überschreiten', count back to 245 | [UIR-COH-007.jpg](registry-run/UIR-COH-007.jpg) |
| UIR-COH-008 | pass | CRT Min 400 → 100 rows, all CRT ≥ 400, no '—' | [UIR-COH-008.jpg](registry-run/UIR-COH-008.jpg) |
| UIR-COH-011 | pass | 80/20 → red range alert + count 245; -5 → 'Ungültige Eingabe: nur Zahlen ≥ 0 erlaubt'; 1,5 → 'Visus muss im Bereich 0–1 liegen'; save disabled while alert, enabled after clearing | [UIR-COH-011.jpg](registry-run/UIR-COH-011.jpg) |
| UIR-COH-014 | fail | After reload the visus upper field shows '2' (was empty) with red 'Visus muss im Bereich 0–1 liegen'; count 4 → 33; same after Analyse + Back | [UIR-COH-014.jpg](registry-run/UIR-COH-014.jpg) |
| UIR-COH-009 | pass | No filter 245 = Startseite 245; AMD 149, Weiblich 135, Aachen 35; all three 13 ≤ 35 | [UIR-COH-009.jpg](registry-run/UIR-COH-009.jpg) |
| UIR-COH-013 | pass | Zurücksetzen: no checkbox, empty inputs, no aria-pressed preset, 'Erweiterte Filter' without badge, 245; still empty after reload | [UIR-COH-013.jpg](registry-run/UIR-COH-013.jpg) |
| UIR-COH-015 | pass | Therapie-Abbrecher: aria-pressed true + teal ring-1, 245 → 182 = 182 cases on /quality?therapy=breaker; again → false, 245 | [UIR-COH-015.png](registry-run/UIR-COH-015.png) |
| UIR-COH-016 | pass | Unplausible CRT-Werte pressed (98); ticking AMD → aria-pressed false, no ring, count 149 = AMD only | [UIR-COH-016.png](registry-run/UIR-COH-016.png) |
| UIR-COH-019 | pass | Modal 'Erweiterte Filterkriterien' (aria-modal), X 'Änderungen verwerfen' focused; Escape closes; 22× Tab: all focus events inside the dialog | [UIR-COH-019.jpg](registry-run/UIR-COH-019.jpg) |
| UIR-COH-020 | pass | Diagnose-Untertyp (6), Komorbiditäten ('Hat Komorbiditäten'), HbA1c (%) Min/Max %, Wirkstoff (6 agents), Lateralität radios OD/OS/OU | [UIR-COH-020.jpg](registry-run/UIR-COH-020.jpg) |
| UIR-COH-021 | pass | AMD trocken + OD → dialog closed, 245 → 0, button teal (oklch(0.55 0.12 195)) with badge '2' | [UIR-COH-021.png](registry-run/UIR-COH-021.png) |
| UIR-COH-025 | fail | Diagnosis tooltip (title) is the raw code '267718000', not the full term; row click → /case/pat-uka-001, h1 EM-UKA-0001 ✓ | [UIR-COH-025.png](registry-run/UIR-COH-025.png) |
| UIR-COH-026 | pass | Weiblich (135) → cohort-export-2026-11-25.csv with 135 data rows, pseudonyms only; age Min 200 → 0 Fälle, CSV + JSON disabled (opacity 0.5) | [UIR-COH-026.jpg](registry-run/UIR-COH-026.jpg) |
| UIR-COH-028 | pass | Saved 'AMD Test' → listed with '25.11.2026' (also after reload); name input empty after saving | [UIR-COH-028.jpg](registry-run/UIR-COH-028.jpg) |
| UIR-COH-033 | pass | Panel 'Gespeicherte Suchdefinitionen' with 4 rows (name + date) = '(4)'; second click closes it | [UIR-COH-033.jpg](registry-run/UIR-COH-033.jpg) |
| UIR-COH-034 | pass | 'Nach Datum' (newest first: AMD Test, UKA-Kohorte, DR, AMD-Test) → click → 'Nach Name' alphabetical (AMD Test, AMD-Test, DR, UKA-Kohorte) → click → back | [UIR-COH-034.jpg](registry-run/UIR-COH-034.jpg) |
| UIR-COH-029 | pass | 'amd test' → red 'Dieser Name ist bereits vergeben', disabled; 'A:B:C' → red 'Name darf nur einen Doppelpunkt enthalten', disabled; 'Unknown:sub' → amber '…nicht gefunden – Speichern trotzdem möglich', enabled | [UIR-COH-029.jpg](registry-run/UIR-COH-029.jpg) |
| UIR-COH-037 | pass | Outcomes anzeigen on 'AMD Test' → /analysis?tab=trajectories&cohort=0a8187c0…, Verläufe selected, 'Aktive Kohorte: AMD Test' | [UIR-COH-037.jpg](registry-run/UIR-COH-037.jpg) |
| UIR-COH-038 | pass | Prefill 'AMD Test:' focused, caret at 9/9; + 'Jung' + Weiblich → 'AMD Test:Jung' listed; compare drawer: AMD Test:Jung indented (24px) under 'AMD Test' | [UIR-COH-038.png](registry-run/UIR-COH-038.png) |
| UIR-COH-039 | pass | Parent:Sub row 'AMD Test:Jung' has no split icon; modal 'Kohorte aufteilen' with parent select, 6 split options, Bereichsmodus radios; Alter/Quantile/3 → '< 71' 49, '71–78' 46, '≥ 79' 54 | [UIR-COH-039.jpg](registry-run/UIR-COH-039.jpg) |
| UIR-COH-040 | pass | Geschlecht preview: 'AMD Test:Weiblich 73 Fälle', 'AMD Test:Männlich 76 Fälle' before confirm | [UIR-COH-040.jpg](registry-run/UIR-COH-040.jpg) |
| UIR-COH-041 | pass | Split DR by Geschlecht → 'DR:Männlich', 'DR:Weiblich' right after 'DR' (Nach Name); load DR:Weiblich → DR + Weiblich, 13 = preview; Löschen removes DR:Männlich; <2 groups → create disabled | [UIR-COH-041.jpg](registry-run/UIR-COH-041.jpg) |
| UIR-COH-042 | pass | After split: /analysis?tab=trajectories&cohorts=<2 ids>&compare=open, Verläufe, both children ticked, DR unticked; toggles all effective; Zentrum split (6) → only first 4 preselected | [UIR-COH-042.jpg](registry-run/UIR-COH-042.jpg) |
| UIR-COH-032 | pass | No quality checklist on Kohortenbildung; new cohort 'Checks Test' on Datenqualität → all 6 check checkboxes ticked | [UIR-COH-032.jpg](registry-run/UIR-COH-032.jpg) |
| UIR-COH-017 | pass | Flagged EM-UKA-0003 (open, 'Unplausibel'); preset 'Markierte Qualitätsfälle' → 1 row EM-UKA-0003, 'Kohorte: 1 Fälle' = 1 case with open flag | [UIR-COH-017.jpg](registry-run/UIR-COH-017.jpg) |
| UIR-COH-018 | pass | M 245 → 244 after excluding the first row EM-UKA-0001 on /quality; EM-UKA-0001 absent from the table (re-included afterwards) | [UIR-COH-018.jpg](registry-run/UIR-COH-018.jpg) |
| UIR-COH-030 | review | Light: left-aligned, text oklch(0.21…) on transparent/white; dark: left-aligned, white on oklch(0.373…) grey; caret at end; 'Als Unterkohorte aufteilen' → 'DR:' caret 3/3 | [UIR-COH-030.png](registry-run/UIR-COH-030.png) |
| UIR-COH-036 | pass | Löschen on 'AMD Test' → gone immediately (13 → 12), still gone after reload, absent from the Datenqualität 'Kohorte' dropdown | [UIR-COH-036.jpg](registry-run/UIR-COH-036.jpg) |
| UIR-COH-001 | pass | forscher1: one centre checkbox 'Universitätsklinikum Aachen', 'von 35 Gesamtfällen' = UKA card 35; admin: six centre checkboxes | [UIR-COH-001.jpg](registry-run/UIR-COH-001.jpg) |
| UIR-COH-043 | pass | forscher1: Weiblich + Min 60 → 14; logout/login → no checkbox, age empty, 'Kohorte: 35 Fälle' | [UIR-COH-043.jpg](registry-run/UIR-COH-043.jpg) |
| UIR-DEPLOY-002 | not testable | Host steps (Quadlet unit grep, edit ~/EMD/settings.yaml, systemctl restart) — host access | — |
| UIR-DEPLOY-003 | not testable | Step 1 empties the host volume and restarts; step 5 'ls ~/EMD' — host access; fresh-seed state was altered by this run | — |
| UIR-DEPLOY-005 | not testable | Operator rule: depends on the production origin/port behind the reverse proxy; also needs a second machine | — |
| UIR-DEPLOY-012 | not testable | Operator rule: depends on refreshCookieSecure / plain HTTP on a non-localhost host (secure cookies) | — |
| UIR-DEPLOY-018 | not testable | Steps 3–4 need 'grep … ~/EMD/settings.yaml' and a container restart — host access | — |
| UIR-DEPLOY-019 | not testable | Steps 3–4 need 'ls ~/EMD/feedback/' and a container restart — host access | — |
| UIR-DEPLOY-020 | not testable | Step 2 needs 'docker restart' of the container — host access | — |
| UIR-DEPLOY-021 | not testable | Step 2 needs 'docker/podman inspect' for the image label — host access; UI side: see FEEDBACK items | — |
| UIR-DEPLOY-008 | pass | index.html: 2 <script src> (theme-init.js, index-…js), no inline body; /theme-init.js 200; theme menu after deleting emd-theme: 'System' checked; no CSP console message | [UIR-DEPLOY-008.jpg](registry-run/UIR-DEPLOY-008.jpg) |
| UIR-DEPLOY-009 | review | theme-init.js is a blocking <script> in <head> (no defer/async), so the theme class is set before first paint — the 'no flash' itself is a visual judgement | — |
| UIR-DEPLOY-011 | review | emd-refresh not readable by JS (HttpOnly ✓), emd-csrf readable (HttpOnly ✗ ✓); invalid token + reload → exactly one POST /api/auth/refresh 200, page stays; SameSite/Path not observable | [UIR-DEPLOY-011.jpg](registry-run/UIR-DEPLOY-011.jpg) |
| UIR-DEPLOY-013 | pass | Reload of /analysis?tab=trajectories → Verläufe tab, HTTP 200; reload of /case/pat-uka-003 → case page, HTTP 200; no 404/'No built frontend' | [UIR-DEPLOY-013.jpg](registry-run/UIR-DEPLOY-013.jpg) |
| UIR-DEPLOY-014 | pass | Verläufe with Individuelle Kurven + Streupunkte: SVG curves/points drawn (394/391/674 circles), 0 <canvas>, no Plotly; no EvalError/CSP message | [UIR-DEPLOY-014.jpg](registry-run/UIR-DEPLOY-014.jpg) |
| UIR-DOCQ-001 | pass | No preset bar initially; 'Zeitraum' → bar 'Zeitraum:' with 5 presets, button blue (bg-blue-50/border-blue-300/text-blue-700); again → bar gone | [UIR-DOCQ-001.jpg](registry-run/UIR-DOCQ-001.jpg) |
| UIR-DOCQ-002 | pass | Presets highlighted; Grundgesamtheit 1 / 2 / 53 / 245; Benutzerdefiniert prefilled 2026-10-26…2026-11-25 (max today); 2024-11-25…2025-11-25 → 103, Beobachtungen 2077 < 8171; Bis earlier → 1227 | [UIR-DOCQ-002.jpg](registry-run/UIR-DOCQ-002.jpg) |
| UIR-DOCQ-004 | pass | 'Letzte 6 Monate' → blue rounded badge right of subtitle; Benutzerdefiniert → '2026-10-26 – 2026-11-25'; Gesamter Zeitraum → no badge | [UIR-DOCQ-004.png](registry-run/UIR-DOCQ-004.png) |
| UIR-DOCQ-008 | pass | Cards Vollzähligkeit, Vollständigkeit, Plausibilität, Gesamtbewertung; each ℹ title starts with the metric name, four different definitions | [UIR-DOCQ-008.jpg](registry-run/UIR-DOCQ-008.jpg) |
| UIR-DOCQ-010 | pass | Each card: %, '245 Patienten' (14px), description (Vollzähligkeit / Vollständigkeit (Ø) / Plausibilität (Ø) / Gesamtbewertung (Ø)), progress bar, 'Zielwert: 80%'; no 'Schwellenwert' | [UIR-DOCQ-010.jpg](registry-run/UIR-DOCQ-010.jpg) |
| UIR-DOCQ-011 | pass | Startseite '14 %' / '245 / 1775 Patienten' = Vollzähligkeit 14% / 245 Patienten; Letztes Jahr → 53 Patienten (≤ 245), 100%; ℹ says 'Zähler und Nenner folgen dem Zeitfilter.' | [UIR-DOCQ-011.jpg](registry-run/UIR-DOCQ-011.jpg) |
| UIR-DOCQ-007 | pass | Overview 'Grundgesamtheit: 245'; centre detail: no Grundgesamtheit line; '← Alle Zentren' → line back | [UIR-DOCQ-007.jpg](registry-run/UIR-DOCQ-007.jpg) |
| UIR-DOCQ-009 | pass | Tooltip 'Gesamtbewertung: gewichteter Gesamtscore aus Vollzähligkeit (40 %), Vollständigkeit (30 %) und Plausibilität (30 %).'; UKA 0.4·14+0.3·90+0.3·100 = 62.6 ≈ 63 %; UKL 70 = 70 % | [UIR-DOCQ-009.jpg](registry-run/UIR-DOCQ-009.jpg) |
| UIR-DOCQ-015 | pass | Row UKL → '← Alle Zentren / UKL' + 'Zentrumsdetails — UKL', dropdown 'UKL'; back + dropdown UKA → same panel for UKA | [UIR-DOCQ-015.jpg](registry-run/UIR-DOCQ-015.jpg) |
| UIR-DOCQ-019 | pass | doc-quality-report-2026-11-25.csv; header as expected; 6 centre lines with integer % = table badges | [UIR-DOCQ-019.jpg](registry-run/UIR-DOCQ-019.jpg) |
| UIR-DOCQ-012 | pass | CRT Maximum 800 → 300: Plausibilität 100% → 80%; per-centre badges 100% → 78–82%; restored to 800 | [UIR-DOCQ-012.jpg](registry-run/UIR-DOCQ-012.jpg) |
| UIR-FEEDBACK-002 | pass | On /analysis (Aggregiert): preview img data:image/png, 128 px high, object-position top, shows <main> only (no dialog/overlay/sidebar) | [UIR-FEEDBACK-002.png](registry-run/UIR-FEEDBACK-002.png) |
| UIR-FEEDBACK-003 | pass | Info line 'Seite: Analyse' + 'Version: v1.21.0' (= deployed version); same label with ?tab=trajectories | [UIR-FEEDBACK-003.jpg](registry-run/UIR-FEEDBACK-003.jpg) |
| UIR-FEEDBACK-005 | pass | Textarea focused + Absenden disabled; 'x' → enabled; cleared → disabled; single space → disabled | [UIR-FEEDBACK-005.jpg](registry-run/UIR-FEEDBACK-005.jpg) |
| UIR-FEEDBACK-004 | pass | Case: 'Seite: Vollständige Fallansicht (pat-uka-003)'; /cohort: 'Seite: Kohortenbildung'; /account: 'Seite: /account' | [UIR-FEEDBACK-004.jpg](registry-run/UIR-FEEDBACK-004.jpg) |
| UIR-FEEDBACK-008 | pass | Absenden → green check + 'Problem wurde gemeldet. Vielen Dank!' (~0.5 s); dialog gone ~2 s later by itself | [UIR-FEEDBACK-008.png](registry-run/UIR-FEEDBACK-008.png) |
| UIR-FEEDBACK-011 | pass | EN: tab/title 'Report Issue', 'Page: Cohort Builder', 'Version: v1.21.0', 'Describe the issue:', 'Submit'; DE again: 'Problem melden', 'Seite: Kohortenbildung', 'Absenden' | [UIR-FEEDBACK-011.jpg](registry-run/UIR-FEEDBACK-011.jpg) |
| UIR-FEEDBACK-001 | pass | Amber fixed tab 'Problem melden' (icon, right edge 0 px, mid-height 529/1057) on /, /cohort, /analysis, /case, /quality (forscher1) and /settings, /admin, /audit (admin); absent on /login | [UIR-FEEDBACK-001.jpg](registry-run/UIR-FEEDBACK-001.jpg) |
| UIR-FEEDBACK-010 | fail | emd-issues-2026-11-25.json {issues:[2]}; last entry page/user/timestamp/description/appVersion 1.21.0 ✓ — but no 'screenshot' field (case-page report) | [UIR-FEEDBACK-010.jpg](registry-run/UIR-FEEDBACK-010.jpg) |
| UIR-LAND-002 | not testable | Needs DevTools network throttling (Slow 3G) to observe the loading state; locally the bundles load too fast | — |
| UIR-LAND-003 | pass | forscher1 (seed names Anna Müller): h1 'Willkommen, Anna Müller.', below 'Klinischer Demonstrator — Datenübersicht' | [UIR-LAND-003.jpg](registry-run/UIR-LAND-003.jpg) |
| UIR-LAND-004 | pass | DE 'KLINISCHER DEMONSTRATOR · MITTWOCH, 25. NOVEMBER 2026'; EN 'CLINICAL DEMONSTRATOR · WEDNESDAY, NOVEMBER 25, 2026' | [UIR-LAND-004.jpg](registry-run/UIR-LAND-004.jpg) |
| UIR-LAND-005 | pass | 4 tiles: 6 'Angeschlossene Zentren' (6 online), 245 'Pseudonymisierte Fälle' (FHIR-Bundles), 8.171 'Messwerte gesamt' (LOINC-Beobachtungen), 129 'OCT-Aufnahmen' (modalitätenübergreifend); EN 8,171 | [UIR-LAND-005.jpg](registry-run/UIR-LAND-005.jpg) |
| UIR-LAND-007 | pass | '14 %' + '245 / 1775 Patienten'; progressbar aria-valuenow 14 (max 100); bar and % coral oklch(0.62 0.16 25) (< 25 %) | [UIR-LAND-007.jpg](registry-run/UIR-LAND-007.jpg) |
| UIR-LAND-008 | pass | ℹ title: 'Vollzähligkeit: Anteil der Patient:innen mit Daten im System an allen registrierten Patient:innen (inkl. noch ohne Messwerte). …' | [UIR-LAND-008.jpg](registry-run/UIR-LAND-008.jpg) |
| UIR-LAND-017 | pass | forscher1 fresh session: 'Weitermachen' shows 'Noch keine kürzlichen Aktivitäten', no rows | [UIR-LAND-017.jpg](registry-run/UIR-LAND-017.jpg) |
| UIR-LAND-021 | pass | DE 'Angeschlossene Zentren und Standorte' / 'Übersicht der verfügbaren Datengrundlage je Zentrum' / green 'Alle aktiv'; EN 'Connected Centers and Locations' / 'Overview of available data basis per center' / 'All live' | [UIR-LAND-021.jpg](registry-run/UIR-LAND-021.jpg) |
| UIR-LAND-009 | pass | Header button 'Kohortenbildung' → /cohort with 'Filterkriterien' panel | [UIR-LAND-009.png](registry-run/UIR-LAND-009.png) |
| UIR-LAND-010 | pass | Export: disabled, opacity 0.5, cursor not-allowed, title 'Funktion noch nicht verfügbar'; click → URL stays '/', no console error | [UIR-LAND-010.png](registry-run/UIR-LAND-010.png) |
| UIR-LAND-020 | pass | On /cohort 'Kohortenbildung' aria-current + bold; Startseite click → '/', 'Willkommen…', Startseite bold with teal bar oklch(0.55 0.12 195), Kohortenbildung normal | [UIR-LAND-020.png](registry-run/UIR-LAND-020.png) |
| UIR-LAND-016 | pass | Weitermachen: 'Analyse / Analyse', 'EM-UKA-0001 / Datenqualität' (2 newest); pseudonym → /quality list, no case preselected | [UIR-LAND-016.jpg](registry-run/UIR-LAND-016.jpg) |
| UIR-LAND-019 | pass | Therapie-Abbrecher Prüfen → /quality?therapy=breaker, THERAPIESTATUS 'Therapieabbrecher', 182 gefiltert; CRT Prüfen → /quality?crt=implausible, CRT-WERT 'Unplausibel (> 400 µm)', 98 gefiltert | [UIR-LAND-019.jpg](registry-run/UIR-LAND-019.jpg) |
| UIR-NAV-003 | pass | Active item: teal bar + teal icon oklch(0.55 0.12 195), weight 600, light bg; others weight 500, grey icon, no bar; accent moves Analyse → Kohortenbildung | [UIR-NAV-003.png](registry-run/UIR-NAV-003.png) |
| UIR-NAV-010 | pass | Label 'English' → click: Home / Cohort Builder / Analysis / Data Quality, caption 'Clinical Demonstrator' (uppercase), button 'Deutsch', no reload → click: German again, 'English' | [UIR-NAV-010.jpg](registry-run/UIR-NAV-010.jpg) |
| UIR-NAV-001 | pass | forscher1 Verläufe: <main> scrolls (overflow-auto), aside stays at top 0, 232 px wide; logo, 'EyeMatics', 'Klinischer Demonstrator' (uppercase) visible | [UIR-NAV-001.jpg](registry-run/UIR-NAV-001.jpg) |
| UIR-NAV-009 | pass | forscher1 from Startseite → /case/unknown-id: grey 'Fall nicht gefunden.' + blue 'Zurück'; Zurück → Startseite | [UIR-NAV-009.jpg](registry-run/UIR-NAV-009.jpg) |
| UIR-NAV-014 | fail | Row: teal 'FO', 'forscher1', 'researcher' (capitalize) ✓, title 'Konto' ✓; /account heading 'Konto' ✓ but sub-line 'Anna Müller · Researcher' instead of 'forscher1 · researcher' | [UIR-NAV-014.jpg](registry-run/UIR-NAV-014.jpg) |
| UIR-NAV-002 | pass | Forschung = Startseite, Kohortenbildung, Analyse, Datenqualität for forscher1 and kliniker; admin (+ diz_manager, klinikleitung) additionally 'Dokumentationsqualität' 5th | [UIR-NAV-002.jpg](registry-run/UIR-NAV-002.jpg) |
| UIR-NAV-004 | pass | No entry for forscher1/kliniker; 5th entry for diz_manager, klinikleitung, admin; click → /doc-quality with Vollzähligkeit/… cards | [UIR-NAV-004.jpg](registry-run/UIR-NAV-004.jpg) |
| UIR-NAV-005 | pass | /doc-quality: forscher1 → '/' (Willkommen, Anna Müller.), kliniker → '/' (Willkommen, Markus Fischer.), diz_manager stays on /doc-quality | [UIR-NAV-005.jpg](registry-run/UIR-NAV-005.jpg) |
| UIR-NAV-006 | pass | admin: 'Verwaltung' group with Protokoll, Verwaltung, Einstellungen; forscher1 and diz_manager: no second group, none of the entries | [UIR-NAV-006.jpg](registry-run/UIR-NAV-006.jpg) |
| UIR-NAV-015 | pass | Field on all 4 pages; list (absolute, z 30, max-h 256px, scroll) → Enter opens EM-UKA-0002, field empty; forscher1 'EM-UKC-0' → 'Kein Fall gefunden'; dark: light text on dark; audit case_search rows without typed text | [UIR-NAV-015.jpg](registry-run/UIR-NAV-015.jpg) |
| UIR-QUAL-001 | pass | Alle Fälle: 245 / tiles x/245; 'UKA-Kohorte' → only EM-UKA-* (35), Grundgesamtheit 35, tiles 34/35, 1/35, 0/35; back → 245 | [UIR-QUAL-001.jpg](registry-run/UIR-QUAL-001.jpg) |
| UIR-QUAL-002 | pass | Alle Fälle: only hint; cohort: 6 checks; CRT unticked → 0 amber CRT rows on EM-UKA-0003, still unticked after reload; re-tick → 2 rows back | [UIR-QUAL-002.jpg](registry-run/UIR-QUAL-002.jpg) |
| UIR-QUAL-015 | pass | Placeholder 'Fall auswählen, um Datenqualität zu prüfen' → click → header card with pseudonym + 'Zu prüfende Messwerte' with columns Parameter\|Datum\|Wert\|Status\|Annotation\|Aktion | [UIR-QUAL-015.jpg](registry-run/UIR-QUAL-015.jpg) |
| UIR-QUAL-017 | pass | Header: pseudonym, 'Fortschritt: 0 / 89 beurteilt', '65 Alter', 'Diagnose:', 'Zentrum:', 'Therapieabbruch/-unterbrechung:', 'Messwerte gesamt: 89', hint, 'Von Analysen ausschließen'; 'Vollständige Fallansicht' description as expected → /case/pat-uka-003 | [UIR-QUAL-017.jpg](registry-run/UIR-QUAL-017.jpg) |
| UIR-QUAL-024 | pass | Legend ℹ titles: 'Noch nicht geprüft.', 'Wert wurde als korrekt bestätigt.', 'Vom System als auffällig erkannt (…) – noch nicht beurteilt.'; pills Offen / bestätigt / auffällig / fehlt in use | [UIR-QUAL-024.jpg](registry-run/UIR-QUAL-024.jpg) |
| UIR-QUAL-027 | pass | Detail column: 3 cards (header, review, collapsed log); every open row: 'Bestätigen' + 'Fehler melden' only; no 'Behoben', no status select | [UIR-QUAL-027.jpg](registry-run/UIR-QUAL-027.jpg) |
| UIR-QUAL-020 | pass | EM-UKA-0003 tab 'OCT-Aufnahmen 3' → viewer with 3 thumbnails; back to 'Zu prüfende Messwerte' → table (89 rows) | [UIR-QUAL-020.jpg](registry-run/UIR-QUAL-020.jpg) |
| UIR-QUAL-022 | pass | Header Parameter\|Datum\|Wert\|Status\|Annotation\|Aktion; Aktion cell x = 1651 px and column widths 200,120,100,140,281,140 unchanged after Bestätigen and after flag 'Sonstiger Fehler' | [UIR-QUAL-022.jpg](registry-run/UIR-QUAL-022.jpg) |
| UIR-QUAL-025 | pass | Fortschritt 0/19 → 2 Bestätigen → 2/19 → flag 'Duplikat' on a third row → 2/19 unchanged | [UIR-QUAL-025.jpg](registry-run/UIR-QUAL-025.jpg) |
| UIR-QUAL-029 | pass | Dialog 'Fehler kennzeichnen' with Parameter/Wert; 'Bitte auswählen...'; submit disabled until chosen; options as expected; Duplikat → Annotation 'Duplikat', log line '… — als Fehler markiert · Duplikat \| gemeldet von admin · 25.11.2026' | [UIR-QUAL-029.jpg](registry-run/UIR-QUAL-029.jpg) |
| UIR-QUAL-030 | pass | Flag 'Sonstiger Fehler' → red badge (text-red-600, bg-red-50, border-red-200) in Annotation, white-space normal (wraps), inside the 281 px cell; unflagged rows '—' | [UIR-QUAL-030.jpg](registry-run/UIR-QUAL-030.jpg) |
| UIR-QUAL-031 | pass | Duplikat + Bestätigen → 'bestätigt', Annotation still 'Duplikat'; other confirmed row Annotation '—'; log '… — als korrekt bestätigt · Duplikat' | [UIR-QUAL-031.jpg](registry-run/UIR-QUAL-031.jpg) |
| UIR-QUAL-009 | pass | Prüfstatus 'Geprüft' → 1 row (EM-UKA-0002, green circle-check), '1 gefiltert / 245 Fälle', N = 1 = Geprüft tile | [UIR-QUAL-009.jpg](registry-run/UIR-QUAL-009.jpg) |
| UIR-QUAL-014 | pass | Geprüft (N = 1) → quality-review-2026-11-25.csv, header incl. Prüfstatus, Therapieabbruch/-unterbrechung, Ausgeschlossen, 1 data row; 0 cases → CSV exportieren disabled, no download | [UIR-QUAL-014.png](registry-run/UIR-QUAL-014.png) |
| UIR-QUAL-037 | pass | Rows: icon + monospace pseudonym + centre; clicked row blue (bg-blue-50); icon grey circle → amber clock after flag → green check after 'Als geprüft markieren' | [UIR-QUAL-037.jpg](registry-run/UIR-QUAL-037.jpg) |
| UIR-QUAL-026 | pass | Hover: title 'Bestätigen' + explanation box text as expected; click → 'bestätigt', Aktion only reset; survives reload; reset (title 'Zurücksetzen') → 'Offen' + Bestätigen/flag | [UIR-QUAL-026.png](registry-run/UIR-QUAL-026.png) |
| UIR-QUAL-035 | pass | EM-UKA-0004 (grey circle): mark → Geprüft 1→2, Ungeprüft 243→242, green check, 'Prüfung aufheben'; after reload Geprüft filter lists it; aufheben → 243/1, button back | [UIR-QUAL-035.jpg](registry-run/UIR-QUAL-035.jpg) |
| UIR-QUAL-032 | fail | confirm attaches to latest flag type (Formatfehler), Duplikat stays 'als Fehler markiert' | [UIR-QUAL-032.jpg](registry-run/UIR-QUAL-032.jpg) |
| UIR-QUAL-034 | pass | 2 Einträge, entry texts/footer as expected, no edit/delete controls | [UIR-QUAL-034.jpg](registry-run/UIR-QUAL-034.jpg) |
| UIR-QUAL-004 | pass | 245 → 1 (3 Monate) → 50 (Juni 2025) → 245 | — |
| UIR-QUAL-008 | review | search narrows correctly; literal 3-char input 'EM-' matches all, no 'gefiltert' line | [UIR-QUAL-008.jpg](registry-run/UIR-QUAL-008.jpg) |
| UIR-QUAL-012 | pass | panel open; CRT/Prüfstatus/Therapiestatus seeded from URL | [UIR-QUAL-012.jpg](registry-run/UIR-QUAL-012.jpg) |
| UIR-QUAL-018 | pass | breaker pill slate 'Therapieabbrecher (1020d)'; unbadged case green 'Aktiv' | [UIR-QUAL-018.jpg](registry-run/UIR-QUAL-018.jpg) |
| UIR-QUAL-016 | pass | entry 'EM-UKC-0029 / Datenqualität'; click → /quality without params | [UIR-QUAL-016.jpg](registry-run/UIR-QUAL-016.jpg) |
| UIR-QUAL-021 | pass | Alle 70 / Nur auffällige 5 / Offen 70; active chip dark | [UIR-QUAL-021.jpg](registry-run/UIR-QUAL-021.jpg) |
| UIR-QUAL-023 | review | CRT part pass; IVOM 'fehlt' part not reachable — every seeded case has Procedure resources | [UIR-QUAL-023.jpg](registry-run/UIR-QUAL-023.jpg) |
| UIR-QUAL-028 | pass | 65 clean rows (incl. Duplikat-flagged) bestätigt; 5 amber unchanged; Fortschritt 0→65/70 | [UIR-QUAL-028.jpg](registry-run/UIR-QUAL-028.jpg) |
| UIR-QUAL-013 | pass | unticked: 244 gefiltert / 245, case hidden; ticked: back, opacity-50 + red ban icon, badge in header | [UIR-QUAL-013.jpg](registry-run/UIR-QUAL-013.jpg) |
| UIR-QUAL-019 | pass | exclude: badge, button label, tile 0→1, cohort 245→244; include restores | [UIR-QUAL-019.jpg](registry-run/UIR-QUAL-019.jpg) |
| UIR-QUAL-011 | pass | UB sky / AB slate with correct tooltips; UB 56→57 after interrupter 30 d | [UIR-QUAL-011.jpg](registry-run/UIR-QUAL-011.jpg) |
| UIR-QUAL-003 | review | Visus 0.5 → rows amber, restored → gone; breaker 60 rejected by validation (interrupter 120 must be smaller) | [UIR-QUAL-003.jpg](registry-run/UIR-QUAL-003.jpg) |
| UIR-QUAL-033 | pass | blue 'Behoben' pill, Wert line-through, italic upstream note | [UIR-QUAL-033.jpg](registry-run/UIR-QUAL-033.jpg) |
| UIR-QUAL-006 | pass | epidemiologe: 2 chips → 80 gefiltert / 125 (UKA+UKC), badge 2; reset → Alle Zentren, 125 (UKA/UKC/UKG) | [UIR-QUAL-006.jpg](registry-run/UIR-QUAL-006.jpg) |
| UIR-SET-001 | pass | forscher1: no admin entries, /settings → /; admin: entry + page 'Einstellungen' | [UIR-SET-001.jpg](registry-run/UIR-SET-001.jpg) |
| UIR-SET-002 | pass | download 'settings.yaml' with expected keys/current values; footer text present | [UIR-SET-002.jpg](registry-run/UIR-SET-002.jpg) |
| UIR-SET-003 | pass | green banner below header, visible 3.0 s (polled every 50 ms) | [UIR-SET-003.jpg](registry-run/UIR-SET-003.jpg) |
| UIR-SET-004 | pass | blocked save → red 'Einstellungen konnten nicht gespeichert werden: Failed to fetch'; unblocked → green, red gone | [UIR-SET-004.jpg](registry-run/UIR-SET-004.jpg) |
| UIR-SET-007 | pass | switch saves immediately; off → amber warning, aria-checked=false; on → no warning, true | [UIR-SET-007.jpg](registry-run/UIR-SET-007.jpg) |
| UIR-SET-008 | pass | row 'admin \| Einstellungen geändert \| (empty) \| 200' at switch time; body search twoFactorEnabled keeps it, zzzz → 0 rows | [UIR-SET-008.jpg](registry-run/UIR-SET-008.jpg) |
| UIR-SET-009 | pass | QR + amber 2-col recovery codes; 5-digit → 'Ungültiger Code.'; valid code → 'TOTP ist aktiv…', QR gone, green banner | [UIR-SET-009.jpg](registry-run/UIR-SET-009.jpg) |
| UIR-SET-010 | fail | wrong code (000000) on 'Deaktivieren' logs the admin out to /login instead of showing 'Ungültiger Code.' | — |
| UIR-THEME-001 | pass | 3 menuitemradio Hell/Dunkel/System; Dunkel → dark at once, menu closes, trigger 'Dunkel'+moon, only Dunkel checked | [UIR-THEME-001.jpg](registry-run/UIR-THEME-001.jpg) |
| UIR-THEME-007 | review | all charts/tooltips/Rohdaten dark; no IOD chart exists on 'Aggregiert' to inspect | [UIR-THEME-007.jpg](registry-run/UIR-THEME-007.jpg) |
| UIR-THEME-008 | review | cards/charts/tooltips dark; light pills remain (header 'AMD (OD) seit …' bg-purple-50, injection badges) and bar hover cursor #ccc | [UIR-THEME-008.jpg](registry-run/UIR-THEME-008.jpg) |
| UIR-THEME-009 | review | doc-quality fully dark incl. filter bar, cards, charts, tooltip, detail; /quality table dark but status pills 'Offen'/'auffällig' and inactive chip 'Alle' have light backgrounds | [UIR-THEME-009.jpg](registry-run/UIR-THEME-009.jpg) |
| UIR-THEME-011 | pass | URL stays /doc-quality, 'Letzte 6 Monate'/'Last 6 Months' + UKM kept both ways, no reload | [UIR-THEME-011.jpg](registry-run/UIR-THEME-011.jpg) |
| UIR-TRAJ-006 | pass | fresh tab (no emd.outcomesView keys): y 'Visus-Veränderung zum Ausgangswert (logMAR)', Tage + Δ selected, 120 Stützstellen | [UIR-TRAJ-006.jpg](registry-run/UIR-TRAJ-006.jpg) |
| UIR-TRAJ-018 | pass | 245 cases: curves/dots off with both notes; ticking adds lines+dots on all panels, 'Einzelverläufe…' note gone, scatter advisory stays | [UIR-TRAJ-018.jpg](registry-run/UIR-TRAJ-018.jpg) |
| UIR-TRAJ-021 | pass | SVG dot clouds (OD 1955 / OS 1845 / combined 3684 circles), 0 canvas, IQR toggle redraw 100–136 ms, no 'downsampled' log | [UIR-TRAJ-021.jpg](registry-run/UIR-TRAJ-021.jpg) |
| UIR-TRAJ-022 | pass | after 6 IQR toggles + CRT→Visus→CRT→Visus all panels keep median, area, lines, dots; console only Recharts size warnings | — |
| UIR-TRAJ-001 | fail | ArrowRight activates Behandlungsintervall (metric=interval, tabIndex 0) but focus stays on CRT (tabIndex -1); ArrowLeft then goes to Visus | [UIR-TRAJ-001.jpg](registry-run/UIR-TRAJ-001.jpg) |
| UIR-TRAJ-012 | pass | interval drawer: only italic 'Keine Einstellungen für dieses Intervall-Diagramm.' + 'Auf Standard zurücksetzen' | [UIR-TRAJ-012.jpg](registry-run/UIR-TRAJ-012.jpg) |
| UIR-TRAJ-036 | review | eye toggle (aria-label 'Auge', violet + aria-pressed) and bars change; 'Median 43d' identical for OD+OS, OD and OS | [UIR-TRAJ-036.jpg](registry-run/UIR-TRAJ-036.jpg) |
| UIR-TRAJ-013 | pass | label ≥ 5 → ≥ 15; OD+OS Responder 73→12, Partial 118→189, Non-Responder 11→1 | [UIR-TRAJ-013.jpg](registry-run/UIR-TRAJ-013.jpg) |
| UIR-TRAJ-039 | pass | both ℹ glyphs carry title 'Responder: Visus-Verbesserung ≥ 5 Buchstaben ETDRS oder CRT-Reduktion ≥ 10 % gegenüber Baseline' | [UIR-TRAJ-039.jpg](registry-run/UIR-TRAJ-039.jpg) |
| UIR-TRAJ-002 | pass | title text correct; drawer 'Einstellungen' with aria-expanded=true / aria-controls=outcomes-settings-drawer; 'Kohorten vergleichen' drawer opens | [UIR-TRAJ-002.jpg](registry-run/UIR-TRAJ-002.jpg) |
| UIR-TRAJ-011 | review | focus lands on 'Tage seit Baseline', Space keeps it, Escape closes (aria-expanded=false); no visible focus ring after mouse-opening | [UIR-TRAJ-011.jpg](registry-run/UIR-TRAJ-011.jpg) |
| UIR-TRAJ-003 | pass | 4 cards Patient:innen 245 / Messungen gesamt 3.565 / OD 1.836 (86 ausgeschlossen) / OS 1.729 (92 ausgeschlossen); panels OD/OS/combined with '159 · 1836', '153 · 1729', '245 · 3565' | [UIR-TRAJ-003.jpg](registry-run/UIR-TRAJ-003.jpg) |
| UIR-TRAJ-004 | pass | role=status italic 'Verläufe werden berechnet…' first, panels replace it (OD at ~1 s, all at ~1.4 s); drawer + IQR untick during build react immediately | — |
| UIR-TRAJ-005 | pass | after ticking dots+curves OD draws first (125 ms) while OS and OD+OS show 'Verläufe werden berechnet…' cards, then fill in at 393/473 ms | — |
| UIR-TRAJ-010 | pass | sections X-Achse/Y-Metrik/Anzeigeebenen/Interpolationsraster with expected controls; Δ % → y '(%)'; slider 20 / 300 Stützstellen | [UIR-TRAJ-010.jpg](registry-run/UIR-TRAJ-010.jpg) |
| UIR-TRAJ-007 | pass | Δ % + Behandlungen → '(%)' / 'Behandlung #' on all panels; CRT keeps settings; Absolut + Tage → 'Netzhautdicke (µm)' / 'Tag'; data-ylabel = visible title | [UIR-TRAJ-007.jpg](registry-run/UIR-TRAJ-007.jpg) |
| UIR-TRAJ-014 | review | reset restores Tage/Absolut/120/Streupunkte off, y 'Visus (logMAR)'; stored JSON as expected but under key 'emd.outcomesView.v1.session' (no '…__adhoc__' key) | [UIR-TRAJ-014.jpg](registry-run/UIR-TRAJ-014.jpg) |
| UIR-TRAJ-023 | pass | single tooltip 'Tage seit Baseline: n \| Patient: … \| Visus (logMAR): … \| Klicken öffnet die Einzelfallansicht'; pseudonym changes between stacked dots; gone off-plot | [UIR-TRAJ-023.jpg](registry-run/UIR-TRAJ-023.jpg) |
| UIR-TRAJ-025 | pass | hovered dot gets a 16 px hollow ring (stroke #f9fafb in dark mode), ring jumps to the neighbour, vanishes off-plot | — |
| UIR-TRAJ-028 | pass | click on ringed dot (EM-UKM-0033) → /case/pat-ukm-0033, header 'EM-UKM-0033' | [UIR-TRAJ-028.jpg](registry-run/UIR-TRAJ-028.jpg) |
| UIR-TRAJ-024 | pass | always ≤1 tooltip; heading 'Tage seit Baseline: n' / 'Anzahl Behandlungen: n'; median row 'Kohorten-Median Visus: …'; median point white-ringed; no x-axis label | — |
| UIR-THEME-013 | pass | body 'Inter Variable', KPI .font-data and countdown .font-mono 'JetBrains Mono Variable'; both faces loaded | [UIR-THEME-013.jpg](registry-run/UIR-THEME-013.jpg) |
| UIR-TRAJ-035 | pass | ?compare=open → drawer 'Kohorten vergleichen' with 'Bis zu 4 Kohorten auswählen' open on load | [UIR-TRAJ-035.jpg](registry-run/UIR-TRAJ-035.jpg) |
| UIR-TRAJ-044 | pass | dialog 'Hilfe zu Verläufen' with the 4 sections; focus stays inside; Escape returns focus to Hilfe; EN 'Help on trajectories' | [UIR-TRAJ-044.jpg](registry-run/UIR-TRAJ-044.jpg) |
| UIR-TRAJ-040 | pass | CRT table/CSV identical (1977 rows, outcomes-crt-2026-11-25.csv); intervals/responder/cohort CSVs with expected headers; pseudonym link → case, Zurück → Verläufe | [UIR-TRAJ-040.jpg](registry-run/UIR-TRAJ-040.jpg) |
| UIR-TRAJ-008 | review | drag-zoom, brush follow/narrow and 'Zoom zurücksetzen' verified, no Plotly modebar; reset-on-axis-change not verifiable (tool drags only zoomed once in 5 attempts) | [UIR-TRAJ-008.jpg](registry-run/UIR-TRAJ-008.jpg) |
| UIR-TRAJ-045 | review | ticks round, curves clipped, DE comma / EN point; but IQR bound shown as '-0' and English tooltip 'Age: 62 J.' | [UIR-TRAJ-045.jpg](registry-run/UIR-TRAJ-045.jpg) |
| UIR-TRAJ-041 | fail | median is emerald #10b981 in all three panels in light and dark mode — no blue/red/violet eye colours; axis/legend/grid do switch correctly | [UIR-TRAJ-041.jpg](registry-run/UIR-TRAJ-041.jpg) |
| UIR-TRAJ-033 | pass | subtitle '2 Kohorten verglichen · AMD/F, AMD/M'; two thick medians (emerald/amber, dark-mode tints #6ee7b7/#fcd34d); legend 'AMD/F (N=73 Patient:innen)', 'AMD/M (N=76 Patient:innen)' | [UIR-TRAJ-033.jpg](registry-run/UIR-TRAJ-033.jpg) |
| UIR-TRAJ-042 | review | headings/subtitles correct ('Alle Patienten' / '245 Patient:innen · 245 Fälle'; 'AMD/F' / '73 Patient:innen · 73 Fälle'), but in dark mode the heading text has the background colour and is invisible | [UIR-TRAJ-042.jpg](registry-run/UIR-TRAJ-042.jpg) |
| UIR-TRAJ-009 | pass | single cohort: role=img, aria-label 'Rechtes Auge (OD) — 46 Patient:innen — Datenpunkt anklicken, um den Fall zu öffnen' (subtitle 46 · 650); compare: label ends after count | [UIR-TRAJ-009.jpg](registry-run/UIR-TRAJ-009.jpg) |
| UIR-TRAJ-034 | pass | note shown; dots and thin lines in each cohort's colour (#6ee7b7 / #fcd34d), not grey; removed when unticked | [UIR-TRAJ-034.jpg](registry-run/UIR-TRAJ-034.jpg) |
| UIR-TRAJ-030 | pass | compare AMD/F+AMD/M: clicks on a patient dot and on a curve keep /analysis?…cohorts=…; aria-label without hint; dot tooltip ends 'Einzelfallansicht nur ohne Kohortenvergleich' | — |
| UIR-TRAJ-031 | pass | rows/labels/lock as expected; at 4 selected the rest disabled; chevron hides sub-cohorts; 'Einzelne Kohorte anzeigen' closes drawer, URL loses cohorts= | [UIR-TRAJ-031.jpg](registry-run/UIR-TRAJ-031.jpg) |
| UIR-TRAJ-032 | review | no checkbox disabled, URL keeps cohorts=<AMD/F>, re-tick → 2 then 3 medians, drawer usable; but the single-cohort view after unticking shows 'Alle Patienten' (245), not AMD/F | [UIR-TRAJ-032.jpg](registry-run/UIR-TRAJ-032.jpg) |
| UIR-TRAJ-037 | pass | per-cohort lines 'AMD/F · Median 44 Tage' / 'AMD/M · Median 43 Tage' with swatches, side-by-side bars in two colours, legend AMD/F, AMD/M | [UIR-TRAJ-037.jpg](registry-run/UIR-TRAJ-037.jpg) |
| UIR-TRAJ-038 | review | single: grouped OD/OS/OD+OS bars, legend Responder/Partial/Non-Responder green/yellow/red, divider, 'Medianverlauf nach Bucket' 3 lines; compare: bordered small multiple per cohort with swatch, name, '(N=…)' — name/N not in cohort colour | [UIR-TRAJ-038.jpg](registry-run/UIR-TRAJ-038.jpg) |
| UIR-TRAJ-015 | review | each untick removes exactly its element on all 3 panels and re-tick restores, panels never blank; but on opening, 'Streupunkte' was not ticked (session setting from earlier items) | [UIR-TRAJ-015.jpg](registry-run/UIR-TRAJ-015.jpg) |
| UIR-TRAJ-026 | pass | UKA/F (19): hovered grey line thickens (#9ca3af, width 1.5→3.75) with patient tooltip EM-UKA-0017; restored when moving away; with dots on, dot tooltip and no thickened line | — |
| UIR-TRAJ-027 | review | mid-segment hover thickens the line and names the nearer visit (689 d); moving onto that visit keeps it; moving onto the other vertex (peak) switched to the median tooltip and the line lost emphasis | — |
| UIR-TRAJ-029 | pass | hovered/thickened curve EM-UKA-0017 clicked → /case/pat-uka-017 with header 'EM-UKA-0017' | [UIR-TRAJ-029.jpg](registry-run/UIR-TRAJ-029.jpg) |
| UIR-TRAJ-017 | review | unknown cohort → 'Keine Patient:innen in dieser Kohorte' + link 'Zur Kohortenbildung' (→ /cohort); title invisible in dark mode; no CRT-free cohort possible with seed data (step 3 not testable) | [UIR-TRAJ-017.jpg](registry-run/UIR-TRAJ-017.jpg) |
| UIR-TRAJ-019 | pass | Streupunkte stays ticked and drawn across CRT/Visus, per-cohort coloured dots in compare, still drawn/ticked after 'Einzelne Kohorte anzeigen' | [UIR-TRAJ-019.jpg](registry-run/UIR-TRAJ-019.jpg) |
| UIR-TRAJ-043 | pass | hint texts per state as specified (DE/EN, compare), directly above the panel grid in Visus and CRT | [UIR-TRAJ-043.jpg](registry-run/UIR-TRAJ-043.jpg) |
| UIR-SET-011 | pass | 'Sitzungstoken-Gültigkeiten' in TOTP card: exactly two number fields 8/12 with hints + one 'Speichern' | [UIR-SET-011.jpg](registry-run/UIR-SET-011.jpg) |
| UIR-SET-012 | pass | cap 4 < 8 → red border + role=alert 'Absolute Grenze muss ≥ Refresh-TTL sein.', Speichern disabled; 12 → message gone, enabled | [UIR-SET-012.jpg](registry-run/UIR-SET-012.jpg) |
| UIR-SET-013 | pass | 120/365 shown; 90/300 saved with green banner + PUT; after reload 90/300; restored to 120/365 | — |
| UIR-SET-014 | pass | 400/365 and 0/365: both inputs red + 'Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.', no PUT, no new banner; reload 120/365 | [UIR-SET-014.jpg](registry-run/UIR-SET-014.jpg) |
| UIR-SET-016 | pass | defaults 400/0.1/21/0.3; CRT 410 saved (banner), reload 410, thresholds.criticalCrtUm: 410 | — |
| UIR-SET-018 | pass | defaults 0/2, 100/800, 5/40; CRT Maximum 900 saved (banner), reload 900 | — |
| UIR-SET-015 | pass | after 90/410/900 the reset restores all defaults immediately (banner) and persisted after reload; server/stubs sections survive (checked via API instead of docker exec) | — |
| UIR-SET-017 | pass | empty CRT → 4 red inputs + role=alert 'Ungültige Schwellenwerte. Bitte Eingaben prüfen.', no PUT/banner; 400 → error gone, PUT + banner | [UIR-SET-017.jpg](registry-run/UIR-SET-017.jpg) |
| UIR-SET-019 | pass | Visus Minimum 2.5 > 2 → 6 red inputs + role=alert 'Ungültige Plausibilitätsbereiche. Bitte Eingaben prüfen.', no PUT/banner; 0 → saved with banner | [UIR-SET-019.jpg](registry-run/UIR-SET-019.jpg) |
| UIR-SET-020 | pass | CRT max 600 → doc-quality table 'CRT 100 – 600 µm' (overview and UKC detail); UKC Plausibilität 99 %; restored to 800 | [UIR-SET-020.jpg](registry-run/UIR-SET-020.jpg) |
| UIR-SET-021 | pass | Blaze → URL field + 'Verbindung testen'; localhost:9 → red 'Verbindung fehlgeschlagen — Cannot reach FHIR server at http://localhost:9/fhir/metadata: fetch failed'; Lokale Dateien hides field (step 5 n/a) | [UIR-SET-021.jpg](registry-run/UIR-SET-021.jpg) |
| UIR-SET-023 | not testable | precondition 'empty feedback/ directory' not met — 2 issues reported earlier in this run; section shows '2 gemeldete(s) Problem(e)', button enabled | [UIR-SET-023.jpg](registry-run/UIR-SET-023.jpg) |
| UIR-THEME-010 | review | DE default after clearing emd-locale; EN/DE switch instant on all pages incl. doc-quality card titles; in English the term 'Visus' remains (metric tab 'Visus', case charts 'Visus Distribution', 'Visus vs. CRT') | [UIR-THEME-010.jpg](registry-run/UIR-THEME-010.jpg) |
<!-- SUMMARY-END -->

## Items

### UIR-ADMIN-001

**Result: pass**

Steps: logged in as forscher1 (`changeme2025!`), typed `/admin` into the address bar (navigate), observed.
Observed (DOM): `location.pathname` = `/`; sidebar links `Startseite, Kohortenbildung, Analyse, Datenqualität`; no `<table>`; no "Verwaltung" text; hint card not rendered (expected: only reachable in the component test).

### UIR-ADMIN-002

**Result: pass**

Steps: logged in as admin, clicked "Verwaltung" in the sidebar, read the header row of "Registrierte Nutzer".
Observed (DOM): headers `Benutzerkennung, Name, Rolle, Zugewiesene Zentren, Angelegt, Letzte Anmeldung, Sitzungen` (+ unlabeled action column); 7 rows (admin, diz_manager, epidemiologe, forscher1, forscher2, kliniker, klinikleitung); counter "7 Nutzer".
admin row: Letzte Anmeldung "25.11.26, 14:42" (browser clock 14:42 CET); forscher1 "25.11.26, 14:41" (logged in for UIR-ADMIN-001); diz_manager, epidemiologe, forscher2, kliniker, klinikleitung "—".

### UIR-ADMIN-004

**Result: pass**

Steps: as admin on "Verwaltung", typed `UKT` into "Nutzer suchen…"; cleared the field (Ctrl+A, Delete) and typed `researcher`.
Observed (DOM): after `UKT` rows `admin, kliniker, klinikleitung`, counter "3 von 7"; after `researcher` rows `forscher1, forscher2`, counter "2 von 7".

### UIR-ADMIN-005

**Result: pass**

Steps: as admin on "Verwaltung" (search empty), selected "Forscher/in" in the role dropdown (default "Alle Rollen"; set via `form_input`), then "Alle Rollen" again.
Observed (DOM): with Forscher/in rows `forscher1, forscher2`, counter "2 von 7"; after reset 7 rows, counter "7 Nutzer".

### UIR-ADMIN-006

**Result: pass**

Steps: as admin on "Verwaltung", read the options of the centre dropdown (default "Alle Zentren"), selected UKM (`form_input`).
Observed (DOM): options `Alle Zentren, UKA, UKC, UKG, UKL, UKM, UKT`; after UKM rows `admin, diz_manager, klinikleitung`, counter "3 von 7". Filter reset to "Alle Zentren" afterwards.

### UIR-ADMIN-008

**Result: pass**

Steps: as admin on "Verwaltung", clicked "Nutzer anlegen", inspected the form.
Observed (DOM): labels `Benutzerkennung *`, `Vorname *`, `Nachname *`, `Rolle *`, `Zentren zuweisen *`; three empty text inputs; role select preselected "Forscher/in"; toggle buttons `UKA UKC UKG UKL UKM UKT` in one row under "Zentren zuweisen *"; buttons "Speichern" and "Abbrechen".

### UIR-ADMIN-009

**Result: pass**

Steps: as admin, "Nutzer anlegen" → read "Rolle" options; pencil ("Bearbeiten") on forscher2 → read its role select options. The save part was executed in UIR-ADMIN-018 (same edit row).
Observed (DOM): create form select: `Forscher/in, IT-Administrator, Epidemiolog/in, Kliniker/in, DIZ Data Manager, Klinikleitung`; forscher2 edit select: identical list and order. After saving (UIR-ADMIN-018) the Rolle cell shows "Epidemiolog/in" with an icon (`svg` present in the cell).

### UIR-ADMIN-018

**Result: pass**

Steps: as admin on "Verwaltung", pencil on forscher2; set Rolle "Epidemiolog/in", clicked "UKG", clicked "Speichern".
Observed (DOM): edit row offered text inputs `Thomas`, `Weber`, checkbox "Aktiv" (checked), role select and UKA…UKT toggles (screenshot of UIR-ADMIN-009); after save the row left edit mode and reads "forscher2 Thomas Weber Epidemiolog/in UKC UKG 1.2.2025 — Sitzungen".
State change: forscher2 is now Epidemiolog/in with UKC+UKG for the rest of this run (throwaway volume).

### UIR-ADMIN-010

**Result: pass**

Steps: as admin, "Nutzer anlegen", all fields empty, clicked "Speichern".
Observed (DOM): red texts "Pflichtfeld" under Benutzerkennung, Vorname, Nachname (3×), no error under Rolle; "Mindestens ein Standort muss zugewiesen werden" under the centre row; the three inputs have class `border-red-400` (computed `oklch(0.704 0.191 22.216)`); table still 7 rows; no "erfolgreich" banner.

### UIR-ADMIN-011

**Result: pass**

Steps: as admin, "Nutzer anlegen", filled Benutzerkennung `rrtest1`, Vorname `Reg`, Nachname `Run`, no centre selected, clicked "Speichern".
Observed (DOM): only red text "Mindestens ein Standort muss zugewiesen werden" under the centre buttons; form still open (inputs present); table rows unchanged (7, no rrtest1).

### UIR-ADMIN-013

**Result: pass**

Steps: as admin, "Nutzer anlegen": `rrtest1` / `Reg` / `Run`, Forscher/in, UKA, "Speichern" (the creation of UIR-ADMIN-012); read the banner above the "Nutzer anlegen" card.
Observed (DOM): banner (`bg-green-50 … border-green-200`) text "Benutzer erfolgreich erstellt" / "Generiertes Passwort: <16 characters>" in a `<code>` with font `"JetBrains Mono Variable", ui-monospace, …` / "Passwort jetzt speichern — es kann später nicht abgerufen werden. Wird in 30s automatisch ausgeblendet." / buttons "Kopieren", "Schließen". Table now 8 rows incl. rrtest1 (UKA, Forscher/in). The password value is deliberately not recorded here.
State change: test user `rrtest1` exists for the rest of the run.

### UIR-ADMIN-014

**Result: pass**

Steps: as admin, (1) clicked "Kopieren" in the creation banner of UIR-ADMIN-013; (2) retry: key icon "Passwort zurücksetzen" on test user rrtest1, confirmed, clicked "Kopieren"; pasted (Ctrl+V) into "Nutzer suchen…".
Tooling note: the first attempt failed — the link stayed "Kopieren" and Ctrl+V pasted unrelated clipboard content (not recorded). Cause: `navigator.clipboard.writeText` rejected (the `.catch` in `src/pages/AdminPage.tsx:505-508` gives no feedback), the operator confirmed they were working in parallel on the same machine at that moment (focus/clipboard taken), i.e. a tooling/environment cause, not app behaviour. Retried once per procedure; on the retry `document.hasFocus()` = true.
Confirm dialog: `window.confirm` was replaced by a JS hook that records the message and returns OK (a native modal blocks the browser extension). Recorded message: 'Passwort für "rrtest1" wirklich zurücksetzen? Es wird ein neues Passwort generiert; bestehende Sitzungen werden ungültig.'
Observed on retry: zoomed screenshot shows the link "Kopiert!" right after the click; 2.5 s later the DOM reads "Kopieren"; pasted value length 16 and `=== displayed password` → true. Search field cleared afterwards.
Side observation (not judged): the banner after a password reset also reads "Benutzer erfolgreich erstellt".

### UIR-ADMIN-022

**Result: pass**

Steps: as admin on "Verwaltung", key icon "Passwort zurücksetzen" on forscher2 — first answered the confirm with Cancel, then repeated and answered OK.
Confirm dialog: `window.confirm` replaced by a JS hook that records the text and returns the chosen answer (a native modal would block the browser extension). Recorded text (both times): 'Passwort für "forscher2" wirklich zurücksetzen? Es wird ein neues Passwort generiert; bestehende Sitzungen werden ungültig.' — identical to the expected wording.
Observed: Cancel → `main` text unchanged, no banner. OK → green banner "Benutzer erfolgreich erstellt / Generiertes Passwort: <16 chars> Kopieren / Passwort jetzt speichern — … Wird in 30s automatisch ausgeblendet. / Schließen"; `<code>` length 16, font "JetBrains Mono Variable", ui-monospace, …
State change: forscher2 no longer has the default password (new one kept outside this report for later items).

### UIR-ADMIN-020

**Result: pass**

Steps: as admin, pencil on forscher2, unticked "Aktiv", "Speichern". Instead of a private window, a second tab of the same browser (a failed login sets no cookie, so the admin session is unaffected) → /login as forscher2 with its current password (the one generated in UIR-ADMIN-022).
Observed (DOM): forscher2 row still listed; first cell "forscher2" + badge "inaktiv" (background `oklch(0.928 0.006 264.531)`, grey). Login stays on `/login` with "Falsches Passwort. Bitte versuchen Sie es erneut." (screenshot 2: tab 2, in-session `ss_6909gl7a9`, file `screenshot-…-15` not stored separately).
Genericness check (API, `credentials: 'omit'`): wrong password for active forscher1 and for inactive forscher2 both return `401 {"error":"Invalid credentials","attemptsRemaining":4}` — the same generic error as for the correct password of the inactive user in the UI.
State change: forscher2 inactive (re-activated before UIR-ADMIN-025); one failed-login count each on forscher1 and forscher2.

### UIR-ADMIN-024

**Result: not testable**

Reason: step 1 ("As forscher2, enrol TOTP in the account page") requires generating codes with a real TOTP app; not available to the agent. Not executed (no admin-side reset performed either, to keep forscher2's state unchanged).

### UIR-ADMIN-025

**Result: pass**

Steps: forscher2 re-activated (pencil, tick "Aktiv", "Speichern"); forscher2 logged in in a second tab of the same browser (instead of a private window); as admin clicked "Sitzungen" (chevron) on forscher2's row.
Observed (DOM): panel under the row: "Aktive Sitzungen (1)", button "Überall abmelden", columns GERÄT / AUSGESTELLT / ZULETZT VERWENDET / LÄUFT AB, one line "Key: 216ccc15 | 11/25/2026, 2:47:07 PM | 11/25/2026, 2:47:07 PM | 11/25/2026, 10:47:07 PM | Sitzung beenden". Toggle `aria-expanded="true"`; chevron icon `lucide-chevron-up … text-blue-600` (computed `oklch(0.546 0.245 262.881)`) vs. `chevron-down` grey on collapsed rows. kliniker (never logged in) expanded: "Aktive Sitzungen (0) / Überall abmelden / Keine aktiven Sitzungen."
Side observations (not part of Expected, for the tester): timestamps are rendered in en-US format (`11/25/2026, 2:47:07 PM`) in the German UI; the empty panel still shows "Überall abmelden" and "(0)".
Tooling note: logging forscher2 in within the same browser replaces the shared `emd-refresh` cookie; admin continues on its tab-scoped access token and logs in again after UIR-ADMIN-027.

### UIR-ADMIN-026

**Result: pass**

Steps: forscher2 logged in in a second tab (session Key 216ccc15 from UIR-ADMIN-025); as admin expanded "Sitzungen" on forscher2, clicked "Sitzung beenden"; then continued in the forscher2 tab.
Observed (admin): no confirm dialog; panel immediately "Aktive Sitzungen (0) / Überall abmelden / Keine aktiven Sitzungen."
Observed (forscher2 tab): SPA navigation to Kohortenbildung and Analyse kept working from the client cache without any `/api/` request. Instead of waiting up to 10 min for the access token to expire, the next refresh was forced: `emd-token` in sessionStorage was made invalid (technique of UIR-DEPLOY-011), then the page was reloaded. Network: data calls 401, `POST /api/auth/refresh` → 401, app shows `/login` with the login form (screenshot `ss_8429ok3w9`, in session).
Tooling side effect: the admin tab also went to `/login` at this point (same browser, shared `emd-refresh` cookie, which belonged to the revoked forscher2 session). In two separate browsers this would not occur. Tester: confirm the ≤10-min natural redirect manually.

### UIR-ADMIN-027

**Result: not testable**

Steps: forscher2 logged in in two tabs of the same browser (instead of two browsers/private windows), then admin logged in again in the first tab; "Verwaltung" → "Sitzungen" on forscher2 showed "Aktive Sitzungen (2)"; clicked "Überall abmelden".
Observed (admin side, matches Expected): no confirm; a MutationObserver recorded the button texts "Abmeldung läuft…" then "Überall abmelden"; panel afterwards "Aktive Sitzungen (0) / Überall abmelden / Keine aktiven Sitzungen.".
Not testable (client side): both forscher2 tabs share one cookie jar with the admin tab, so the `emd-refresh` cookie in this browser belongs to the admin login, not to forscher2; the "both clients land on the login page at their next refresh" part cannot be observed faithfully. After reload both forscher2 tabs still showed `/cohort` (their tab-scoped access tokens are still valid until expiry, as the ≤10-min wording implies). Needs two separate browsers / devices — tester.
Side observation (not judged): in the 2-session panel both rows showed the same "Key: 216ccc15" (also identical to the earlier revoked session), so the Key does not distinguish sessions.

### UIR-ADMIN-029

**Result: pass**

Steps: as admin on "Verwaltung", hovered the trash icon on the admin row (1.5 s), clicked it; compared with the trash icon on forscher1's row.
Observed (DOM): admin row trash is a `<span class="text-gray-300 cursor-not-allowed" title="Eigenes Konto kann nicht gelöscht werden.">` (computed colour `oklch(0.872 0.01 258.338)`, light grey; cursor `not-allowed`); clicking it changed nothing (`main` text identical, no dialog). The native `title` tooltip is not captured by extension screenshots — tooltip text verified from the attribute only. forscher1's trash is an enabled `<button title="Löschen" class="text-red-500 hover:text-red-700">` (computed `oklch(0.637 0.237 25.331)`, red).
Incident (agent error, beyond the procedure): I also clicked forscher1's trash button to show it is clickable. Deletion is immediate by design (no dialog, cf. UIR-ADMIN-028), so forscher1 was deleted (table "7 Nutzer"). It was re-created via "Nutzer anlegen" with the seed values (forscher1 / Anna / Müller / Forscher/in / UKA); differences to the seed for the rest of the run: generated password instead of `changeme2025!`, "Angelegt" = today, new internal user record.

### UIR-ADMIN-032

**Result: pass**

Steps: as admin, "Nutzer anlegen"; typed `abc` into Benutzerkennung, clicked UKA, "Speichern" → red "Pflichtfeld" ×2 (Vorname, Nachname); clicked "Abbrechen"; clicked "Nutzer anlegen" again.
Observed (DOM): after "Abbrechen" no form inputs, first card shows only "Nutzer anlegen"; table unchanged (no `abc`). Reopened: three text inputs empty, Rolle "Forscher/in", all six centre buttons `bg-gray-50` (none highlighted), no red texts, no red borders.

### UIR-AGG-001

**Result: pass**

Steps: as admin clicked "Analyse" in the sidebar; read heading and tab bar; inspected the tablist; no tab clicked.
Observed (DOM): `h1` "Kohortenanalyse"; `[role=tablist][aria-label="Kohortenanalyse"]` with `role=tab` "Aggregiert" (`aria-selected="true"`, text and bottom border `oklch(0.546 0.245 262.881)` = blue) and "Verläufe" (`aria-selected="false"`, grey, transparent border). Chart cards: "Verteilung über Zentren", "Diagnoseverteilung", "Visus im zeitlichen Verlauf (Mittelwert)", "Netzhautdicke (CRT) Verteilung", "Alter vs. Visus (letzter Messwert)" (5) — plus the "Kohorten vergleichen" heading. URL `/analysis` (no `?tab=`).

### UIR-AGG-002

**Result: pass**

Steps: on /analysis clicked "Verläufe", read URL; clicked "Aggregiert", read URL; opened `/analysis?tab=bogus`.
Observed (DOM): after "Verläufe" URL `/analysis?tab=trajectories`, selected tab "Verläufe", trajectory panels "Rechtes Auge (OD)", "Linkes Auge (OS)", "OD + OS kombiniert"; after "Aggregiert" URL `/analysis`, the five aggregate chart cards return; `?tab=bogus` → "Aggregiert" `aria-selected="true"` with the aggregate cards (URL keeps `?tab=bogus`).

### UIR-AGG-003

**Result: pass**

Steps: Kohortenbildung → Geschlecht "Weiblich" → read count; "Kohorte analysieren"; read URL and header; then opened `/analysis?filters={"gender":["female"],"__proto__":{"x":1},"foo":1}`.
Observed (DOM): Kohortenbildung "Kohorte: 135 Fälle / von 245 Gesamtfällen". After "Kohorte analysieren": URL `/analysis?filters=%7B%22gender%22%3A%5B%22female%22%5D%7D`; header "135 Fälle in der aktuellen Kohorte · 135 Patient:innen". Step 4: header "135 Fälle in der aktuellen Kohorte · 135 Patient:innen", no `[role=alert]`, no visible error, `({}).x` undefined (no prototype pollution).

### UIR-AGG-004

**Result: pass**

Steps: opened the three routes in turn and read the blue line under "Kohortenanalyse".
Observed (DOM): (1) `?filters={"gender":["female"],"ageRange":[60,80]}` → "Aktive Kohorte: Gefilterte Kohorte · Geschlecht: female · Alter 60–80" (colour `oklch(0.488 0.243 264.376)`, blue); (2) `…&name=Meine%20Kohorte` → "Aktive Kohorte: Meine Kohorte"; (3) `/analysis` → "Aktive Kohorte: Alle Patienten". The >80-character truncation is not part of the steps and was not exercised.

### UIR-AGG-005

**Result: pass**

Steps: Kohortenbildung: ticked Diagnose "AMD (Altersbedingte Makuladegeneration)" (note: "Weiblich" from UIR-AGG-003 was still ticked, so the saved filter is AMD + Weiblich), count "Kohorte: 73 Fälle"; saved as "AMD-Test" ("Kohorte speichern"); opened "Gespeicherte Suchen (1)" and clicked the icon button `title/aria-label="Outcomes anzeigen"` (`text-violet-600`, computed `oklch(0.541 0.281 293.009)`); then clicked "Aggregiert".
Observed: URL `/analysis?tab=trajectories&cohort=768c1a4d-ec88-4853-ac5d-15403b4171ff`; blue line "Aktive Kohorte: AMD-Test"; after "Aggregiert" URL `/analysis?cohort=768c1a4d-…`, blue line still "Aktive Kohorte: AMD-Test", header "73 Fälle in der aktuellen Kohorte · 73 Patient:innen" = 73 from step 1.
State change: saved search "AMD-Test" (id 768c1a4d-…) owned by admin.

### UIR-AGG-006

**Result: pass**

Steps: same flow as UIR-AGG-005 (filter AMD + Weiblich → 73, saved "AMD-Test", "Outcomes anzeigen", "Aggregiert"); read the grey line under the heading.
Observed (DOM): grey line (`oklch(0.551 0.027 264.364)`) "73 Fälle in der aktuellen Kohorte · 73 Patient:innen" followed by the red critical-count button; N = 73 equals the Kohortenbildung count.

### UIR-AGG-007

**Result: pass**

Steps: as admin opened /analysis (all centres, no filter); clicked "158 Fälle mit kritischen Werten (CRT > 400 µm)"; Escape; reopened, "Vollständige Fallansicht" on the first entry, then "Zurück"; opened "Kohorten vergleichen" and added "AMD-Test" (2nd cohort besides "Alle Patienten"), re-read the header and clicked the AMD-Test count.
Observed (DOM): dialog "Fälle mit kritischen Werten" with 158 `li` entries (= N), first "EM-UKC-0007 Höchster CRT: 632 µm", values descending (632, 620, 618, 600, …). Escape → dialog closed, `document.activeElement` = the "158 Fälle mit kritischen Werten …" button (screenshot of the dialog: in session `ss_2017qhbqv`, file `screenshot-…-29` kept locally only).
Case view `/case/pat-ukc-0007`: label "Pseudonym" with "EM-UKC-0007" below it. "Zurück" → `/analysis` (the same analysis URL as before; no query string was present).
Comparison (`?cohorts=__all_patients__,768c1a4d-…`): header shows two red buttons "Alle Patienten: 158 Fälle mit kritischen Werten (CRT > 400 µm)" and "AMD-Test: 38 Fälle mit kritischen Werten (CRT > 400 µm)"; clicking the AMD-Test one opens "Fälle mit kritischen Werten" with 38 entries.

### UIR-AGG-008

**Result: pass**

Steps: as admin, Analyse → noted "158 Fälle mit kritischen Werten (CRT > 400 µm)"; Einstellungen → "Klinische Schwellenwerte" → "CRT kritischer Schwellenwert (µm)" = 250 → "Speichern" of that card; reload + Analyse; Verläufe → "Diagramm-Anzeige" → ticked "Fälle mit kritischen Werten hervorheben"; restored 400 the same way and re-counted with the toggle still on.
Observed (DOM): at 250 the button reads "245 Fälle mit kritischen Werten (CRT > 250 µm)" (count increased from 158). Verläufe with the toggle on: 7 687 SVG paths/circles in `#dc2626` (red) at 250 vs. 5 136 at 400 (before ticking: 0) → more cases highlighted at 250. After restoring: "158 Fälle mit kritischen Werten (CRT > 400 µm)".
Note: the green banner "Einstellungen gespeichert" mentioned in step 2 was not detected (DOM MutationObserver on `body` during the restore save found no such text; screenshot after save shows none in the visible area). Not part of Expected here; see UIR-SET-003.

### UIR-AGG-009

**Result: pass**

Steps: as admin opened Analyse (245 cases, "Verteilung über Zentren" 6 bars); clicked chip "Universitätsklinikum Aachen" under ZENTRUM; read count, badge, chart; clicked "Zurücksetzen".
Observed (DOM): after the chip: header "35 Fälle in der aktuellen Kohorte", ZENTRUM row "ZENTRUM 1 Zurücksetzen" (badge "1"), centre chart 1 bar with x tick "UKA"; the other charts re-render with fewer data (screenshot). After "Zurücksetzen": row "ZENTRUM Alle Zentren", no badge, 245 cases, 6 bars UKA, UKC, UKG, UKL, UKM, UKT.

### UIR-AGG-010

**Result: review**

Steps: logged in as epidemiologe, opened Analyse, read the chips under ZENTRUM; clicked "Universitätsklinikum Aachen" and clicked it again; logged out, logged in as forscher1 (re-created, UKA only), opened Analyse.
Expected: "Step 2 shows exactly two chips (Aachen, Chemnitz)" — the procedure states epidemiologe is "assigned Aachen + Chemnitz".
Observed: chips "Universitätsklinikum Aachen", "Universitätsklinikum Chemnitz", "Universitätsklinikum Greifswald" (3). The seeded epidemiologe in this image has UKA, UKC, UKG (Verwaltung row in UIR-ADMIN-002; `docs/Konfiguration.md` "Standardbenutzer": "UKA, UKC, UKG"), so all three chips are assigned centres and no unassigned centre is listed. Step 3: Aachen → 35 cases, deselect → back to 125 (all assigned centres) with "ZENTRUM Alle Zentren". Step 4 (forscher1): no ZENTRUM label/chip row, 35 cases, centre chart only "UKA".
Why review, not fail: the literal Expected ("exactly two chips") contradicts the image's own seed data, while the requirement in the title ("never list unassigned centres") holds. Tester to decide whether the registry text is outdated or the seed is wrong.

### UIR-AGG-011

**Result: pass**

Steps: as admin opened `/analysis?tab=aggregate`; card "Verteilung über Zentren"; counted bars and x labels; hovered each bar and read the tooltip.
Observed (DOM): 6 bar paths, x ticks `UKA, UKC, UKG, UKL, UKM, UKT`; tooltips (`.recharts-tooltip-wrapper`): "UKA Fälle: 35", "UKC Fälle: 45", "UKG Fälle: 45", "UKL Fälle: 45", "UKM Fälle: 45", "UKT Fälle: 30" → sum 245 = header "245 Fälle in der aktuellen Kohorte". Tooltip is a white box with label + "Fälle: N" (screenshot, UKT hovered); the "shared tooltip box" styling is a visual aspect for the tester.

### UIR-AGG-012

**Result: pass**

Steps: as admin on Aggregiert, card "Diagnoseverteilung" with hint; hovered the largest slice; inspected the legend list.
Observed (DOM): hint "Fahren Sie mit der Maus über die Kuchenstücke, um die vollständige Diagnose anzuzeigen."; tooltip two lines "Altersbedingte Makuladegeneration (267718000)" / "Fälle: 181". Legend `[aria-label="Diagnoselegende mit Abkürzungen und vollständigen Namen"]`: computed height 250px, `overflow-y: auto`, scrollHeight 851 > clientHeight 250 (scrolls); 15 entries, e.g. "AMD (181) Altersbedingte Makuladegeneration (267718000)", "Diabetisches Makulaödem (DMÖ) (87) Diabetisches Makulaödem (312903003)", "I10 (76) Essentielle Hypertonie (I10)".
Side observation (visual, for the tester): the outside slice labels of the small slices overlap each other and run into the legend (see screenshot).

### UIR-AGG-013

**Result: pass**

Steps: as admin on Aggregiert, card "Visus im zeitlichen Verlauf (Mittelwert)"; read x ticks; hovered a data point; switched to "Verläufe" and back.
Observed (DOM): x ticks `2022-Q1, 2022-Q3, 2023-Q1, …, 2026-Q3` (every second quarter labelled), y ticks `0, 0,25, 0,5, 0,75, 1`; one line, stroke `#10b981` (green), 19 dots, legend "Mittlerer Visus"; tooltip "Quartal: 2022-Q3" / "Mittlerer Visus: 0,259" (decimal comma). Verläufe tab rendered OD/OS/combined panels, no `[role=alert]`. The shape comparison with the Verläufe median is a visual judgement left to the tester; English decimal point not checked here (see UIR-AGG-020 for language switching).

### UIR-AGG-014

**Result: pass**

Steps: as admin on Aggregiert, card "Netzhautdicke (CRT) Verteilung"; read x labels; checked bars; hovered bars.
Observed (DOM): x labels `<200, 200–250, 250–300, 300–350, 350–400, >400`; 5 bar paths fill `#8b5cf6` (violet) with heights 43, 126, 167, 167, 189 px; "<200" has no bar and its tooltip reads "<200 / Messungen: 0" (zero bin). Tooltips "200–250 / Messungen: 124", "250–300 / Messungen: 359" — height ratio 126/43 ≈ count ratio 359/124 (proportional).

### UIR-AGG-015

**Result: review**

Steps: as admin on Aggregiert, full-width card "Alter vs. Visus (letzter Messwert)"; read x ticks; located the dashed line and its label; hovered a point.
Expected: "Orange points; x-axis ages increase strictly left to right; a dashed red line labelled 'Median: 0.xx'; tooltip 'Alter: <n> J.' and 'Visus: <v>'."
Observed (DOM): 245 scatter symbols, all `fill="#10b981"` (emerald green, the same colour as the "Mittlerer Visus" line) — not orange. X ticks left→right `51 J., 66 J., 81 J., 95 J.` (strictly ascending). Reference line `stroke="#dc2626"`, `stroke-dasharray="4 4"`, label "Median: 0.35". Tooltip "Alter: 53 J." / "Visus: 0,78".
Why review: everything except the point colour holds; the colour mismatch is unambiguous in the DOM, but colour is a visual criterion — tester to judge (possibly an intentional palette change not reflected in the registry).
Side observation: the median label uses a decimal point ("0.35") while the tooltip and axes use a comma ("0,78", "0,25").

### UIR-AGG-016

**Result: pass**

Steps: saved a second search "DR" (Kohortenbildung: "Zurücksetzen", Diagnose "Diabetische Retinopathie" → "Kohorte: 19 Fälle", "Kohorte speichern"); ids from the "Outcomes anzeigen" URLs: AMD-Test `768c1a4d-ec88-4853-ac5d-15403b4171ff` (from UIR-AGG-005; AMD + Weiblich), DR `beaa9962-70dd-48d7-a1af-49dc154fb469`; opened `/analysis?cohorts=<id1>,<id2>&tab=aggregate`.
Observed (DOM): "Kohorten vergleichen" button right edge 1812 px, top 352 px on Aggregiert; on Verläufe it is the last of "Diagramm-Anzeige, Hilfe, Kohorten vergleichen" at the same right edge/top. Legend row "AMD-Test (N=73 Patient:innen)", "DR (N=19 Patient:innen)" with colour squares `rgb(4,120,87)` and `rgb(180,83,9)`. Series colours: Verteilung über Zentren `#047857`/`#b45309`; Visus im zeitlichen Verlauf `#047857`/`#b45309`; Netzhautdicke (CRT) `#047857`/`#b45309`; "Alter vs. Visus nach Kohorte" 74 points `#047857` + 20 `#b45309`; "Diagnoseverteilung nach Kohorte" one pie per cohort with titles "AMD-Test" (`rgb(4,120,87)`) and "DR" (`rgb(180,83,9)`), slices in the diagnosis palette. Verläufe strokes for the same cohorts: `#047857`, `#b45309` — identical.
Not checked: the dark-mode palette mentioned in Expected is not part of the steps (dark mode is covered by UIR-AGG-018).
State change: saved search "DR" (admin).

### UIR-AGG-018

**Result: review**

Steps: as admin on `/analysis?tab=aggregate` in light mode, read grid/tick colours of "Verteilung über Zentren"; sidebar "Design" → "Dunkel"; re-read grid, ticks and the legend "Mittlerer Visus"; hovered a bar in "Verteilung über Zentren" and the AMD slice in "Diagnoseverteilung".
Observed (DOM): light: grid `#e5e7eb`, ticks `#6b7280`, legend text `rgb(16,185,129)`. Dark (`html.dark`, body `oklch(0.18 0.012 255)`): grid `#374151` ✓, ticks `#9ca3af` ✓; bar tooltip box background `rgb(31,41,55)` (= #1f2937) ✓ with label `rgb(243,244,246)` (light) ✓; pie tooltip (custom, class `rounded-lg shadow-lg px-3 py-2 text-xs border`) background `rgb(31,41,55)` (= gray-800) with texts `rgb(243,244,246)` / `rgb(209,213,219)` ✓.
Expected vs observed for review: Expected "the legend text light"; observed the legend "Mittlerer Visus" is rendered in the series colour `rgb(16,185,129)` (green) in both modes — whether that counts as "light" on the dark background is a visual judgement for the tester. Second screenshot (pie tooltip): `ss_0503lthfl` (file `screenshot-…-43`, kept locally only).
Theme left on "Dunkel" until reset to "System" right after this item.

### UIR-AGG-019

**Result: pass**

Steps: "AMD-Test" (saved in UIR-AGG-005) opened via "Gespeicherte Suchen" → "Outcomes anzeigen" (URL `/analysis?tab=trajectories&cohort=768c1a4d-ec88-4853-ac5d-15403b4171ff`, "Aktive Kohorte: AMD-Test", 73 Fälle); "Startseite"; read "Weitermachen"; clicked the "AMD-Test" row; read the address bar.
Observed (DOM): Weitermachen rows top→bottom: "AMD-Test / Analyse", "Analyse / Analyse", "Outcomes / Outcomes", "DR / Analyse". After the click the URL equals the stored one (`/analysis?tab=trajectories&cohort=768c1a4d-…`, string-equal), "Aktive Kohorte: AMD-Test", "73 Fälle".
Side observation (not judged): two rows have generic titles "Analyse" and "Outcomes" instead of a cohort name (from earlier visits to /analysis without a named cohort).

### UIR-AGG-020

**Result: pass**

Steps: as admin on `/analysis?tab=aggregate` (German), read the "Diagnoseverteilung" legend; clicked "English" in the sidebar footer; read title, slice labels and legend; hovered the AMD slice.
Observed (DOM): German legend e.g. "Diabetische Retinopathie (19) Diabetische Retinopathie (312898008)", "AMD (181) Altersbedingte Makuladegeneration (267718000)". English: title "Diagnosis Distribution"; slice labels "AMD: 181", "Diabetic macular edema: 87", "Retinal vein occlusion: 25", "Diabetic Retinopathy: 19", …; legend "Diabetic Retinopathy (19) Diabetic retinopathy (312898008)", "AMD (181) Age-related macular degeneration (267718000)", "I10 (76) Essential hypertension (I10)"; tooltip "Age-related macular degeneration (267718000)" / "Cases: 181".
Language switched back to German after this item.

### UIR-AUDIT-002

**Result: fail**

Steps: (preceded by one failed admin login for UIR-AUDIT-015) logged in as admin at 15:03:59, clicked "Protokoll", read header row, compared Zeitpunkt of rows.
Expected: "The page heading reads 'Zugriffsprotokoll'. The header shows exactly Zeitpunkt, Nutzer, Aktion, Detail, Status. The top row is your just-performed login (Aktion 'Anmeldung', Detail 'Anmeldung als admin') and its Zeitpunkt is later than or equal to every row below it."
Observed (DOM): `h1` "Zugriffsprotokoll" ✓; headers `Zeitpunkt, Nutzer, Aktion, Detail, Status` ✓; all 127 displayed rows sorted descending (15:03:59 … 14:41:40) ✓. But rows 1–3: "25.11.26, 15:03:59 | admin | Datenzugriff | — | 304", "25.11.26, 15:03:59 | admin | Einstellungen | — | 304", "25.11.26, 15:03:59 | admin | Anmeldung | Anmeldung als admin | 200" — the login is the third row; the two rows above it are the data/settings loads the app performs right after login (same second).
Fail reason: the literal "top row is your just-performed login" does not hold. Tester: reproduce manually; possibly the registry text predates showing 304 GET rows, or the client-side GET hiding (see UIR-AUDIT-005) does not cover these.
Side observation: the failed login (wrong password) is listed as "Anmeldung | Anmeldung als admin | 401" at 15:03:56.

### UIR-AUDIT-005

**Result: pass**

Steps: as admin opened "Protokoll" without filter, read the "Einträge:" line; set "Kategorie" = "Authentifizierung", read it again.
Observed (DOM): step 2 "Einträge: 127 von 377" (N < M). Step 3 "Einträge: 24 von 53" — the server total shrank from 377 to 53; since not all 53 auth rows are displayable (29 hidden routine rows), the "N von M" form is the expected branch of the conditional ("if all of them are displayable … a single number"). The single-number branch was not reached in this data.

### UIR-AUDIT-006

**Result: pass**

Steps: logged out, logged in as admin (login at 15:03:59 per server; browser clock 15:04:01 two seconds later); "Protokoll" → "Kategorie" = "Authentifizierung"; read the top row.
Observed (DOM): top row "25.11.26, 15:03:59 | admin | Anmeldung | Anmeldung als admin | 200"; status badge `bg-green-100 text-green-700` (computed `oklch(0.962 0.044 156.743)` / `oklch(0.527 0.154 150.069)`, green).

### UIR-AUDIT-012

**Result: fail**

Steps: as admin on "Protokoll", "Kategorie" = "Authentifizierung", read Aktion column and count; then "Kategorie" = "Administration".
Expected: "Step 3: only 'Anmeldung'/'Abmeldung'/'Token erneuert' rows (plus 'Nutzer angelegt', see notes) remain; the count changes from the unfiltered value. Step 4: only 'Nutzer entfernt', 'Einstellungen' and 'Einstellungen geändert' rows remain."
Observed (DOM): Authentifizierung: "Einträge: 24 von 53" (changed from 127 von 377 ✓); Aktion labels Anmeldung 14, Abmeldung 5, Nutzer angelegt 2, Token erneuert (count present, value masked by the tool), **Sonstige Aktion 2** ("25.11.26, 14:49:16 | admin | Sonstige Aktion | — | 200" and "14:47:42 …" = the times of "Überall abmelden" and "Sitzung beenden" in UIR-ADMIN-027/-026). Administration: "Einträge: 56 von 92"; Einstellungen 47, Einstellungen geändert 2, Nutzer entfernt 1 ("Nutzer entfernt: forscher1", from the UIR-ADMIN-029 incident), **Sonstige Aktion 6** (e.g. 14:51:33 — times match the user edits/password resets in UIR-ADMIN-018/-020/-022/-032).
Fail reason: rows labelled "Sonstige Aktion" remain in both categories; the session-revocation and user-edit/reset requests have no specific Aktion label. On a deployment without such admin actions the expectation would hold; the tester should reproduce with one "Sitzung beenden" and one user edit.

### UIR-AUDIT-013

**Result: not testable**

Reason: step 1 requires "a deployment that has entries from previous days"; the throwaway container was seeded today, so step 3's "count is lower than in step 2" cannot occur.
Observed anyway: count before "Einträge: 132 von 382"; Von = 2026-11-25 → "Einträge: 133 von 383" (one new row from the refetch), all rows dated 25.11.26; Bis = 2026-11-24 with Von today → "Einträge: 0" and "Keine Audit-Einträge entsprechen Ihren Filtern.", no error. Tester: check step 3 on EMD-accept (has history).

### UIR-AUDIT-019

**Result: pass**

Steps: as admin on "Protokoll", set "Von" = 2026-12-31 (Bis empty), read the card below the "Einträge:" line.
Observed (DOM): no `<table>`; single line "Keine Audit-Einträge entsprechen Ihren Filtern." in `oklch(0.707 0.022 261.325)` (grey); "Einträge: 0"; "CSV exportieren" `disabled=true`, opacity 0.5.

### UIR-AUDIT-015

**Result: pass**

Steps: one failed admin login (wrong password, 15:03:56) then admin login; "Protokoll" (no other filter) "Einträge: 136 von 386"; ticked "Nur Fehler"; read Status column and count; unticked.
Observed (DOM): 7 rows, all status 401 with `bg-amber-100` badges (no 2xx); count "Einträge: 7 von 13" (lower). Rows include the failed login "15:03:56 | admin | Anmeldung | Anmeldung als admin | 401" and the 401s from the run's earlier session tests. Unticked → "Einträge: 138 von 388" (full list, +2 rows from the refetches).

### UIR-AUDIT-016

**Result: pass**

Steps: as admin on "Protokoll", "Kategorie" = "Authentifizierung" ("Einträge: 24 von 53"), clicked "CSV exportieren", read the file; set "Von" to 2026-12-31 and looked at the button (and clicked it).
Deviation (tooling/safety): no file was saved to disk. A JS hook on `URL.createObjectURL` / `HTMLAnchorElement.click` captured the generated Blob and the anchor's `download` name instead of letting the browser download it.
Observed: file name `audit-log-2026-11-25.csv`; header line `"Zeitpunkt","Nutzer","Aktion","Detail","Status"` (every field double-quoted — the same columns as expected, written as quoted CSV); 24 data rows = 24 rows in the table; the Aktion column sequence equals the table's (string-equal); first rows `"25.11.26, 15:03:59","admin","Anmeldung","Anmeldung als admin","200"`, `"25.11.26, 15:03:56","admin","Anmeldung","Anmeldung als admin","401"`. Step 3: "Einträge: 0" + empty message; "CSV exportieren" `disabled`, opacity 0.5 (zoom screenshot), click produced no download.

### UIR-AUDIT-017

**Result: pass**

Steps: as admin on "Protokoll" with "Kategorie" = "Authentifizierung" ("Einträge: 24 von 53"), clicked "JSON exportieren" and read the file; step 3 (non-admin on /audit) executed together with UIR-AUDIT-011 step 4 — see there.
Deviation (tooling/safety): no file saved; the Blob was captured via a `URL.createObjectURL` hook, the name from the anchor's `download` attribute.
Observed: name `audit-export-2026-11-25.json`; top-level keys `entries, total, truncated`; `total` 392, `truncated` false, 392 entries (all categories although the auth filter was active; methods GET 348, POST 33, PUT 8, DELETE 3 — hidden GET rows included); entry keys `id, timestamp, method, path, user, status, duration_ms, body, query`.
Step 3 (non-admin kliniker → `/audit`): redirected to the Startseite (`/`), no "JSON exportieren" button in the DOM (details in UIR-AUDIT-011).
Screenshot: none separate (same page state as UIR-AUDIT-016).

### UIR-AUDIT-014

**Result: pass**

Steps: (Analyse → Verläufe with saved cohort "AMD-Test" opened earlier in the run); "JSON exportieren" (captured, see UIR-AUDIT-017) → `cohortHash` `671de2b89d20ebcb` from a `POST /api/audit/events/view-open` body (`{"name":"open_outcomes_view","cohortHash":"671de2b89d20ebcb","filter":null}`); "Protokoll", "Kategorie" = "Outcomes" ("Einträge: 9"), typed the hash into "Kohorten-Hash suchen…"; then typed a 129-character string; then `%`.
Observed (DOM): after ~1.5 s "Einträge: 3" with rows 15:02:55, 15:02:37, 14:53:48 ("admin | Sonstige Aktion | 204") — exactly the three export entries whose body contains the hash (14:02:55Z, 14:02:37Z, 13:53:48Z UTC). Input `maxLength` = 128; after typing 129 chars the value length is 128. `%` → table replaced by red text "Server returned 400" (`oklch(0.637 0.237 25.331)`).
Side observations (not judged): the view-open rows are labelled "Sonstige Aktion" without detail; while the 400 error card is shown, the count line still reads "Einträge: 3" from the previous result. `_` was not tried separately.

### UIR-AUDIT-018

**Result: not testable**

Steps: as admin on "Protokoll" (no filter, 146 rows); inspected the controls row and all rows; dispatched a `contextmenu` event on a row; step 4 (DELETE `/api/audit/<id>` with the session token) was attempted from the page via `fetch`.
Observed (steps 2–3, DOM): controls above the table are only the filters (Benutzer, Kategorie, Von, Bis, Kohorten-Hash, Nur Fehler) and the buttons "CSV exportieren", "JSON exportieren"; 0 buttons/inputs/links/menus inside the 146 table rows (hover-only controls would be in the DOM too); `contextmenu` on a row is not prevented by the app and no `[role=menu]` appears (only the browser's native menu would open).
Not testable (step 4): the agent's auto-mode permission classifier denied sending the DELETE request ("Destructive or Unwanted Actions"); it was not retried or worked around. Tester: run step 4 manually in DevTools (expected `404 {"error":"Not found"}` and the entry still present after reload).

### UIR-AUDIT-011

**Result: pass**

Steps: as admin on "Protokoll" chose "forscher1" in "Benutzer" (options: Alle Benutzer, admin, epidemiologe, forscher1, forscher2, unauthenticated); read Nutzer column; logged out, logged in as kliniker (non-admin, seed password) and typed `/audit` into the address bar.
Observed (DOM): with forscher1 all 13 rows have Nutzer "forscher1"; count "Einträge: 13 von 37" (from "Einträge: 130 von 380"). kliniker: `/audit` → `location.pathname` "/" with "Willkommen, Markus Fischer."; sidebar `Startseite, Kohortenbildung, Analyse, Datenqualität` (no Protokoll, no link to /audit); no "Alle Benutzer" select and no "JSON exportieren" button in the DOM (second screenshot: in session `ss_143994083`, file `screenshot-…-56` kept locally only).

### UIR-AUTH-001

**Result: pass**

Steps: logged out (kliniker → "Abmelden"); typed `/cohort`, `/analysis`, `/case/x`, `/settings`, `/` into the address bar in turn.
Observed (DOM): every time `location.pathname` = `/login`, labels "Benutzerkennung", "Passwort", `h1` "EyeMatics" (login card), no `<aside>` (no sidebar / protected content).

### UIR-AUTH-002

**Result: pass**

Steps: opened /login logged out (German), inspected the card.
Observed (DOM): label "Benutzerkennung" + text input placeholder "Benutzername" which is `document.activeElement` on load (focused; no `autofocus` attribute — focus is set programmatically); label "Passwort" + `type=password` input (placeholder "Passwort"); button "Weiter" 384 px wide = input width (full width), background `oklch(0.546 0.245 262.881)` (blue); no OTP input.

### UIR-AUTH-003

**Result: pass**

Steps: on /login typed dummy text into "Passwort", clicked the eye button, inspected, clicked again.
Observed (DOM): after 1st click input `type="text"`, button `aria-label="Passwort verbergen"`, `aria-pressed="true"`, icon `lucide-eye-off` (crossed eye); after 2nd click `type="password"`, `aria-label="Passwort anzeigen"`, `aria-pressed="false"`, icon `lucide-eye`. Note: the browser tool redacts password fields in screenshots, so the zoom shows a grey box; the clear-text state is evidenced by `type="text"` only.

### UIR-AUTH-004

**Result: pass**

Steps: /login logged out (German), clicked the globe button "English" below the form, then the same button again.
Observed (DOM): after 1st click labels "Username", "Password", buttons "Show password", "Continue", "Deutsch"; after 2nd click "Benutzerkennung", "Passwort", buttons "Passwort anzeigen", "Weiter", "English".

### UIR-AUTH-006

**Result: pass**

Steps: /login logged out (2FA off), Benutzerkennung `forscher1`, Passwort, "Weiter" (step 3 of UIR-AUTH-008).
Deviation: forscher1 no longer has the documented default password (re-created in UIR-ADMIN-029, see state changes); its current generated password was used.
Observed (DOM): `location.pathname` "/"; `h1` "Willkommen, Anna Müller."; centre card "Universitätsklinikum Aachen"; sidebar footer block "FO forscher1 Researcher" (role `researcher`, CSS-capitalised).

### UIR-AUTH-008

**Result: pass**

Steps: /login logged out: `nobody_xyz` + any password → "Weiter"; `forscher1` + wrong password → "Weiter"; `forscher1` + correct (current) password → "Weiter".
Observed (DOM): step 1 box "Falsches Passwort. Bitte versuchen Sie es erneut. / Noch 4 Versuch(e) übrig."; step 2 identical text "Falsches Passwort. Bitte versuchen Sie es erneut. / Noch 4 Versuch(e) übrig."; after both, all inputs enabled and "Weiter" enabled; step 3 lands on `/` (see UIR-AUTH-006). Screenshot of step 1: in session `ss_9200dvr4q` (file `screenshot-…-60`, kept locally only).

### UIR-AUTH-016

**Result: pass**

Steps: as forscher1 on `/cohort` clicked the sidebar "Abmelden" icon; browser Back; typed `/cohort`.
Observed (DOM): after logout `location.pathname` "/login"; after Back "/login" and no "Kohortenbildung/Filterkriterien" text; after `/cohort` "/login", no cohort content.

### UIR-AUTH-017

**Result: pass**

Steps: as forscher1 set Kohortenbildung age min 60 and opened cases from the Detailansicht (`/case/pat-uka-001`, `/case/pat-uka-003`); checked Startseite and storage; logged out via the sidebar icon; checked storage; logged in again.
Step-1 premise not met: after opening the cases, "Weitermachen" still showed "Noch keine kürzlichen Aktivitäten" and no `emd-recent:*` key existed — the case page does not record recent activity (`useRecentActivity` is used only by `LandingPage`, `AnalysisPage`, `QualityPage`, `useOutcomesRouteState`). To create the key, "Analyse" was opened instead → `localStorage` had `emd-recent:forscher1`; `sessionStorage` had `emd-cohort-filters` (and the token).
Observed after logout (DOM/JS): sessionStorage empty (no `emd-token`, no `emd-cohort-filters`); localStorage keys only `emd-theme`, `emd-locale` (no `emd-recent:*`). After re-login: "Weitermachen" "Noch keine kürzlichen Aktivitäten"; Kohortenbildung all number fields empty, no checkbox ticked, "Kohorte: 35 Fälle" (unfiltered).
Tester: decide whether a case visit should appear under "Weitermachen" (premise of step 1).

### UIR-AUTH-018

**Result: pass**

Steps: forscher1 logged in in tab 1 (`/cohort`) and, after the login prompt, in a second tab of the same profile at `/analysis`; clicked "Abmelden" in tab 1; read tab 2 without interacting.
Observed: 1.2 s after the click, tab 2 `location.pathname` = "/login" (login card; screenshot is of tab 2).

### UIR-AUTH-019

**Result: not testable**

Reason: step 2 ("Quit the browser completely (all windows), then start it again") would close the operator's browser including the extension connection; not executed. Tester: run manually.

### UIR-AUTH-009

**Result: pass**

Steps: /login logged out; `forscher2` + wrong password → "Weiter"; repeated once.
Precondition note: forscher2 had failures earlier in this run (UIR-ADMIN-020), followed by successful logins; the counter evidently restarted (first failure shows 4).
Observed (DOM): after 1st failure "Falsches Passwort. Bitte versuchen Sie es erneut. / Noch 4 Versuch(e) übrig."; after 2nd "… / Noch 3 Versuch(e) übrig.". The 4th-failure/lockout parenthesis is covered by UIR-AUTH-010 (kliniker: 4th → "Noch 1 Versuch(e) übrig.", 5th → lockout).

### UIR-AUTH-026

**Result: pass**

Steps 1–2: /login logged out, both fields empty → "Weiter"; then `forscher1` + empty Passwort → "Weiter"; network log for `/api/auth/login` (tracking started before step 1).
Observed: both times the red box "Bitte Benutzerkennung und Passwort eingeben."; `read_network_requests` lists no `/api/auth/login` request after the two clicks.
Step 3 (2FA on, see UIR-AUTH-012): forscher1 + correct password → OTP step; "Anmelden" with empty "OTP-Code" → red box "Bitte OTP eingeben.", the OTP input (`maxlength=16`) is still shown (stays on the OTP step).

### UIR-AUTH-010

**Result: pass**

Steps: /login logged out; `kliniker` + wrong password, "Weiter" ×5; polled the box and button every second for 43 s; then the correct password → "Weiter".
Observed (DOM): after 4th failure "… Noch 1 Versuch(e) übrig."; after the 5th "Zu viele Fehlversuche. Bitte warten Sie." / "Konto gesperrt. Bitte warten Sie 00:32."; samples t=1 s "00:31", t=2 s "00:30", t=3 s "00:29" … t=29 s "00:03", t=30 s "00:02", t=31 s "00:01" (one tick per second); during the lock "Weiter" `disabled=true`, cursor `not-allowed`, lighter blue (screenshot). From t=32 s the box is gone, "Weiter" enabled (cursor default). Step 3 with the seed password → `/`, "Willkommen, Markus Fischer.".

### UIR-AUTH-024

**Result: pass**

Steps: logged in as kliniker, opened `/account`, "Passwort ändern" with current (seed) password and a new ≥8-char password twice; polled the banner every second without reloading.
Observed (DOM): ~1 s after submit a `bg-green…` box with an `svg` check icon reads "Passwort geändert. Andere offene Sitzungen wurden ungültig."; the three fields are cleared. Polling: visible until t=29 s, gone from t=30 s (t counted from 1 s after submit → ≈ 31 s).
State change: kliniker's password changed (new test value kept outside this report).

### UIR-AUTH-015

**Result: pass**

Steps: logged in as diz_manager; inspected the sidebar footer; hovered the avatar block (1.2 s) and clicked it; clicked "Abmelden".
Observed (DOM): footer button contains "DI" (border-radius 3.35544e+07px = fully round), "diz_manager", "data_manager" with `text-transform: capitalize` (renders "Data_manager", zoom screenshot). The button's `title` is "Konto" (native tooltip not captured by extension screenshots). Click → `/account`, `h1` "Konto". Logout → `/login`, no `<aside>`.

### UIR-AUTH-023

**Result: pass**

Steps: as forscher2 clicked the sidebar user block → `/account`; "Passwort ändern" with current password + `abcdefg`/`abcdefg`; then `abcdefgh1`/`abcdefgh2`; then `Neu-Passwort-9` twice; logged out and logged in with `Neu-Passwort-9`.
Observed (DOM): step 2 red text "Neues Passwort muss mindestens 8 Zeichen lang sein." (no green box); step 3 red text "Die Passwörter stimmen nicht überein." (screenshot `ss_0363tl6d4`, file `screenshot-…-70`, kept locally; shown in a red box above the fields); step 4 all three fields empty and green box "Passwort geändert. Andere offene Sitzungen wurden ungültig."; step 5 login → `/`, "Willkommen, Thomas Weber.". Old password check (API, `credentials: 'omit'`): `401 {"error":"Invalid credentials","attemptsRemaining":4}`.
State change: forscher2's password is now `Neu-Passwort-9` (test value from the procedure).

### UIR-AUTH-012

**Result: pass**

Steps: as admin on /settings: switch "OTP-Prüfung bei Anmeldung" was `aria-checked="false"` (step 1's no-OTP login of forscher1 at this setting is the login of UIR-AUTH-006/-008 → `/`, not repeated); switched it ON + "Speichern" of that card (`/api/auth/config` → `twoFactorEnabled: true`); logged out; forscher1 + correct password → "Weiter"; OTP `123456` (README.md: "OTP `123456` when enabled") → "Anmelden".
Observed (DOM): OTP step text "Zwei-Faktor-Authentisierung: Bitte geben Sie den OTP-Code ein."; label "OTP-Code"; input `maxlength=16`, placeholder "123456 oder Recovery-Code", `text-align: center`; button "Anmelden" (bg `oklch(0.546 0.245 262.881)`, blue) and "Zurück" (transparent, grey text `oklch(0.551 0.027 264.364)`). After the OTP: `/`, "Willkommen, Anna Müller." (2nd screenshot `ss_1047zmrzl`, file `screenshot-…-74` kept locally).
State: 2FA is ON until switched off after UIR-AUTH-014.

### UIR-AUTH-013

**Result: pass**

Steps: 2FA on; forscher1 + correct password → "Weiter" (OTP step); clicked "Zurück"; typed `/` into the address bar.
Observed (DOM): after "Zurück" labels "Benutzerkennung", "Passwort", buttons "Weiter", "English"; Benutzerkennung value "forscher1", Passwort field still holds 16 characters (the typed password). `/` → `location.pathname` "/login" (no session).

### UIR-AUTH-014

**Result: fail**

Steps: 2FA on; forscher2 + correct password → "Weiter" → OTP `000000` → "Anmelden"; repeated (re-entering the password each time) 6 times in total.
Expected: "After step 2 the red box 'Ungültiger OTP-Code. Bitte versuchen Sie es erneut.' is shown above the 'Benutzerkennung'/'Passwort' form (the OTP field is gone). After the 5th combined failure the response is a lockout ('Zu viele Fehlversuche. Bitte warten Sie.') …"
Observed (DOM/network): each cycle: `POST /api/auth/login` 200 (challenge issued), `POST /api/auth/verify` 401 `{"error":"Invalid OTP"}`; UI shows "Ungültiger OTP-Code. Bitte versuchen Sie es erneut." above the credentials form, OTP input gone ✓ (screenshot of step 2: in session `ss_9454ssi0i`). After the 5th and the 6th wrong OTP the same message appeared again — no "Zu viele Fehlversuche" lockout, the next password step was accepted again.
Fail reason: in this sequence (correct password, wrong OTP) the combined count never reached a lockout. Plausible cause (not verified): the successful password step resets the per-user counter (`server/auth/loginApi.ts`), so only consecutive failures without an intervening correct password count. Tester: reproduce manually; the "combined failures" wording may need clarification.
Precondition note: forscher2 had 2 password failures (UIR-AUTH-009) before a successful login; its password is the procedure-set test value from UIR-AUTH-023.

### UIR-AUTH-020

**Result: not testable**

Reason (host access): the procedure shortens `auth.inactivityTimeoutMs`/`warningBeforeMs` via `docker exec emd-verify sed -i …` (or editing ~/EMD/settings.yaml); the agent has no Docker access in this session and the Einstellungen page has no fields for these values. With the default 600 000/180 000 ms the warning would appear only after 7 min of inactivity; not executed. Tester: run on EMD-accept or ask the operator to run the `docker exec` step on `emd-registry`.

### UIR-AUTH-021

**Result: not testable**

Reason (host access): requires the shortened inactivity timeouts from UIR-AUTH-020, which need a `docker exec` on the container settings file. Not executed.

### UIR-AUTH-022

**Result: not testable**

Reason (host access): requires `auth.inactivityTimeoutMs: 120000 / warningBeforeMs: 60000` in the container's settings.yaml (no UI field, no Docker access for the agent). Not executed.

### UIR-AUTH-025

**Result: not testable**

Reason: confirming and disabling TOTP require current 6-digit codes generated from the enrolment secret by an authenticator app; not available to the agent. Steps 1–2 alone were not executed to avoid leaving a half-enrolled secret on klinikleitung. Tester: run with a TOTP app.

### UIR-AUTH-027

**Result: not testable**

Reason: browser A and browser B must be separate cookie jars — in one browser the admin login in B overwrites the shared `emd-refresh` cookie of A (observed in UIR-ADMIN-026/-027), so A's refresh would not be the one the server rejects. Also needs >10 min of activity until the access token expires. Not executed; tester with two browsers/devices.

### UIR-CASE-001

**Result: fail**

Steps: as admin opened /cohort, clicked "Detailansicht" (245 rows), clicked the row "EM-UKA-0004" (row body, real click), on the case page clicked "Zurück".
Expected: "Step 3: URL changes to /case/<id> and the header h1 shows the same pseudonym. Step 4: the browser returns to /cohort with the Detailansicht still shown."
Observed (DOM): step 3 `/case/pat-uka-004`, `h1` "EM-UKA-0004" ✓ (screenshot `ss_29193zjwi`, file `screenshot-…-77` kept locally). Step 4 `/cohort`, but no `<table>` in `main` (0 rows); the result card shows the summary tiles (ALTERSBEREICH / VISUSBEREICH / ZENTREN) and the button "Detailansicht" again — the detail view was not restored.
Tester: reproduce manually (view state after returning from a case).

### UIR-CASE-002

**Result: pass**

Steps: opened /quality, clicked case "EM-UKA-0003" in the list (detail panel header "EM-UKA-0003"), clicked "Vollständige Fallansicht" next to the pseudonym.
Observed (DOM): `location.pathname` `/case/pat-uka-003`, `h1` "EM-UKA-0003".

### UIR-CASE-003

**Result: pass**

Steps: opened `/case/does-not-exist` in the address bar (coming from /case/pat-uka-003); observed; clicked "Zurück".
Observed (DOM): `main` text "Fall nicht gefunden." + button "Zurück" (link style); sidebar still rendered, no error-boundary text. "Zurück" → `/case/pat-uka-003` (previous history entry).

### UIR-CASE-004

**Result: pass**

Steps: opened `/case/pat-uka-003` (via Datenqualität, UIR-CASE-002), inspected the top card.
Observed (DOM): first button in `main` "Zurück" above the card; caption "Pseudonym" directly before `h1` "EM-UKA-0003"; card line "Alter: 65 Jahre | Männlich | Universitätsklinikum Aachen | Rechtes Auge (OD) | 111 Kontakte"; "Rechtes Auge (OD)" is an indigo badge (`bg-indigo-50 text-indigo-700`), "111 Kontakte" a blue badge (`bg-blue-50 text-blue-700`).

### UIR-CASE-005

**Result: pass**

Steps: on `/case/pat-uka-003` searched the whole `main` text (JS regex instead of Ctrl+F) for birth-date patterns (`19xx.`, `dd.mm.19xx`, ISO dates) and for "Geburt/geboren/Name:"; checked header, OCT caption, medication, anamnesis and findings cards.
Observed: no `19xx` year anywhere; the only ISO dates are "2023-11-12" (×3, OCT captions/dates of 2023 visits); no "Geburt", "geboren" or "Name:"; the header shows "Alter: 65 Jahre"; the patient is identified only by "EM-UKA-0003".

### UIR-CASE-009

**Result: pass**

Steps: on `/case/pat-uka-003` read the red header badge and counted CRT points above the red "Kritisch" line in "Visusverlauf und Netzhautdicke (CRT)"; compared with `/case/pat-uka-004` (opened in UIR-CASE-001).
Observed (DOM): badge "Kritische Überschreitungen: | 2× CRT > 400 µm | 6× IOD > 21 mmHg". CRT series (`fill #8b5cf6`) 26 points, 2 of them above the `#ef4444` "Kritisch" reference line (y = 85) → N = 2 ✓ (timeline titles show CRT 409 and 411 µm; one point is exactly 400). pat-uka-004 header: only the orange "1 Unerwünschte Ereignisse" badge, no red badge (screenshot `ss_29193zjwi`). Whether pat-uka-004 has all CRT < 400, Visus ≥ 0.1, IOD ≤ 21 was not separately verified (inferred from the missing badge).

### UIR-CASE-015

**Result: pass**

Steps: on `/case/pat-uka-003` located the heading below the diagnosis pills and read the tiles and icon titles (title attributes = the hover tooltips; native tooltips are not captured by screenshots).
Observed (DOM): heading text "Behandlungsverlauf" with `text-transform: uppercase` → "BEHANDLUNGSVERLAUF"; 135 tiles with dd.mm.yy labels, dates strictly non-decreasing left→right; first tile (12.11.23, see screenshot) icons `lucide-eye` "Visus: 0.34", `lucide-activity` "CRT: 347 µm", `lucide-scan-eye` "OCT: OCT Macula" (×3); later tiles `lucide-syringe` "Intravitreale Injektion". Note: the first tile carries three OCT icons (see UIR-CASE-019/-052 on the number of images).

### UIR-CASE-020

**Result: pass**

Steps: on `/case/pat-uka-003`, card "Visusverlauf und Netzhautdicke (CRT)"; hovered a data point.
Observed (DOM): axis label "Visus (logMAR)" fill `#10b981` (green), "Netzhautdicke (µm)" fill `#8b5cf6` (violet); two series with dots `#10b981` (26) and `#8b5cf6` (26); tooltip "13.7.2024" (date heading) / "Visus (logMAR): 0,13" / "CRT (µm): 317 µm".

### UIR-CASE-022

**Result: pass**

Steps: on `/case/pat-uka-003` looked at the legend and right axis of "Visusverlauf und Netzhautdicke (CRT)".
Observed (DOM): legend entries "CRT (µm)", "Visus (logMAR, bestkorrigiert)"; left title transform `rotate(-90, 10, 125)`, right title "Netzhautdicke (µm)" `rotate(-90, 972, 125)` — same rotation (bottom-to-top), not mirrored.

### UIR-CASE-023

**Result: pass**

Steps: on `/case/pat-uka-003` read the "Visusverlauf und Netzhautdicke (CRT)" card.
Observed (DOM): left axis label "Visus (logMAR)"; legend text "Visus (logMAR, bestkorrigiert)" complete.

### UIR-CASE-024

**Result: pass**

Steps: on `/case/pat-uka-003` (111 contacts, 26 Visus and 26 CRT points — dates with only one metric exist, e.g. injection-only tiles) inspected markers and the card text.
Observed (DOM): every series circle has `fill="#10b981"` or `fill="#8b5cf6"` with `stroke="#fff"` (filled); the card text contains neither "Offene Kreise" nor "interpoliert". "Line passes straight through missing dates" is visual (screenshot) — no gaps visible.

### UIR-CASE-057

**Result: pass**

Steps: on `/case/pat-uka-003` read the small line under "Visusverlauf und Netzhautdicke (CRT)".
Observed (DOM): `<p>` text "Best corrected visual acuity(contact lens)" (two elements; rendered with spacing in the screenshot). The absent-method case was not searched for.

### UIR-CASE-036

**Result: pass**

Steps: on `/case/pat-uka-003` read the card right of "Visusverlauf und Netzhautdicke (CRT)", counted rows; step 3 (case without injections) searched in the seed.
Observed (DOM): heading "Intravitreale Injektionen (22)"; 22 rows "1 17.11.2023 Intravitreale Injektion OD Aflibercept" … "22 26.2.2026 Intravitreale Injektion OD Aflibercept"; number badge `bg-blue-100`, "OD" tag `bg-indigo-50`, agent badge `bg-violet-50 text-violet-700` (violet). N = 22 = row count.
Step 3 not executable: all 245 seeded cases have ≥1 injection Procedure (bundle analysis via `/api/fhir/bundles`), so the '(0)' / no-injections state cannot be shown with this image's seed. Tester: check with a case without injections if one exists on EMD-accept.

### UIR-CASE-040

**Result: pass**

Steps: on `/case/pat-uka-003` (overlay off) scrolled to "Visus-Verteilung" and "CRT-Verteilung (µm)", hovered a bar in each.
Observed (DOM): Visus x labels `0–0,2, 0,2–0,4, 0,4–0,6, 0,6–0,8, 0,8–1,0` (German decimal comma; Expected writes them with points), 4 non-zero bars `#10b981` (heights 70/123/26/9 px); CRT labels `<200, 200–250, 250–300, 300–350, 350–400, >400`, bars `#8b5cf6` ×4 and the ">400" bar `#ef4444` (red); both Y titles "Häufigkeit". Tooltips "0,4–0,6 / Messungen: 14 (53,8%)" and ">400 / Messungen: 3 (11,5%)".
Side observation (not judged): the ">400" bin counts 3 measurements while the header badge counts "2× CRT > 400 µm" (UIR-CASE-009); one value is exactly 400 µm (timeline "CRT: 400 µm") — the bin boundary treats 400 as ">400".

### UIR-CASE-042

**Result: pass**

Steps: on `/case/pat-uka-003` card "Visus vs. CRT", hovered a point.
Observed (DOM): axis labels "Visus (dezimal)" and "CRT (µm)"; 26 points `fill="#f59e0b"` (amber); tooltip "2024-05-26" (ISO date) / "Visus: 0,49" (decimal comma, German) / "CRT: 372 µm". English variant not checked here.

### UIR-CASE-044

**Result: not testable**

Steps 1–2: on `/case/pat-uka-003` card "Augeninnendruck (IOD)" (first of the three-card row).
Observed (DOM): title "Augeninnendruck (IOD)" + "(OD)"; "Messmethode: —"; line and filled points `#6366f1` (indigo); y ticks 0, 8, 16, 24, 30; reference line `#ef4444` dash "3 3" labelled "21".
Step 3 (executed together with UIR-CASE-027): "IOD kritischer Schwellenwert (mmHg)" = 18 → "Speichern" → reopened `/case/pat-uka-003`: the red reference line moved from y 47 (=21 on the 0–30 axis, 4.667 px/mmHg from y 145) to y 61 (=18) and its label reads "18" ✓. Restored to 21 afterwards.
Step 4 not executable: all 245 seeded cases have IOP observations (LOINC 79880-1 present for every case in `/api/fhir/bundles`), so "Keine Daten verfügbar" cannot be shown. Overall "not testable" only because of step 4; tester to judge with a case without IOP if available.

### UIR-CASE-046

**Result: pass**

Steps: on `/case/pat-uka-003` read the "Refraktion (OD)" card (middle of the three-card row); for the empty state opened `/case/pat-ukc-0001` (no refraction in the seed).
Observed (DOM): pat-uka-003: "12.11.2023 | Sphäre | -0.03 dpt | Zylinder | -0.12 dpt | Achse | 118°" and "28.2.2026 | Sphäre | +1.83 dpt | Zylinder | -0.20 dpt | Achse | 142°" (two grey blocks in the screenshot). pat-ukc-0001: "Refraktion | (OD) | Keine Daten verfügbar" (2nd screenshot `ss_0294hzxv6`).
Side observation: values use a decimal point ("-0.03 dpt") in the German UI.

### UIR-CASE-048

**Result: pass**

Steps: `/case/pat-uka-003` → "Anamnese" card; `/case/pat-ukc-0001` (no anamnesis conditions in the seed).
Observed (DOM): pat-uka-003 "Anamnese | NICHT-OPHTHALMOLOGISCH | Koronare Herzkrankheit | seit 9.10.2021"; pat-ukc-0001 "Anamnese | Keine Anamnese dokumentiert".

### UIR-CASE-049

**Result: pass**

Steps: `/case/pat-uka-003` → "Befunde"; `/case/pat-ukc-0001` (no findings in the seed).
Observed (DOM): pat-uka-003 "VORDERER AUGENABSCHNITT | Beginnende senile Katarakt | 12.11.2023(OD) | Vorderer Augenabschnitt unauffällig | 28.2.2026(OD) | HINTERER AUGENABSCHNITT | Makulaödem | 12.11.2023(OD) | Netzhautblutung | 28.2.2026(OD)"; pat-ukc-0001 "Befunde | Keine Befunde".

### UIR-CASE-051

**Result: pass**

Steps: `/case/pat-uka-003` → "Medikation (N)"; a case with two agents where the first has an end date — `/case/pat-uka-009` (found via the seed bundle).
Observed (DOM): pat-uka-003 "Medikation (1) | Aflibercept | Eylea | Aktiv | seit 12.11.2023". pat-uka-009 "Medikation (2) | Aflibercept | Eylea | Beendet | seit 14.3.2024 — bis 9.11.2024 | Präparatwechsel | Faricimab | Vabysmo | Aktiv | seit 9.11.2024" — sorted by start date; trade-name tags `bg-blue-50 text-blue-600` (blue); "Aktiv" `bg-green-50 text-green-700`; "Beendet" `bg-gray-100 text-gray-500`; between them a row with an arrow icon and "Präparatwechsel" (amber in the screenshot).
Not shown: "Keine Medikation dokumentiert." — every seeded case has ≥1 MedicationStatement.

### UIR-CASE-052

**Result: pass**

Steps: chose `/case/pat-uka-009` (UKA, 3 OCT images; the seed has 1/2/3 images per case) instead of navigating via a centre card; scrolled to "OCT-Aufnahmen (3)"; clicked the right arrow, then the 3rd thumbnail; clicked "Vergleich" and changed the left select.
Observed (DOM): thumbnail strip with 3 dated thumbs ("2024-03-14" each), main image `blob:` with caption "OCT Macula" / "14.3.2024 — CRT: 374 µm". Right arrow → main image source changed (…213cd3e09b5e → …51417b9ec496), blue border moved from thumb 1 to thumb 2; 3rd thumbnail → source changed again, border on thumb 3. Compare: two images with selects; setting the left select changed only the left image (`leftChanged: true, rightChanged: false`, labels "3/3"→"1/3", right stays "2/3").
Limitation: all three images of this case share the date 2024-03-14, so a change of the caption *date* cannot be observed; no seeded case was checked for images with different dates.
Side observation: pat-uka-003 shows "OCT-Aufnahmen (3)" (three images dated 2023-11-12) — the registry text says it has only one.

### UIR-CASE-053

**Result: pass**

Steps: on `/case/pat-uka-009` "OCT-Aufnahmen": "Vergrößern" ×2; "Verkleinern" ×6; "Vergrößern" ×10; "Vollbild"; "Schließen" (X).
Observed (DOM): after 2× zoom-in label "150%", image style `transform: scale(1.5)`; after 6× zoom-out "50%" (not lower); after 10× zoom-in "300%" (not higher). "Vollbild" → fixed full-window overlay with background `oklab(0 0 0 / 0.9)` (dark), viewer label "100%", buttons Verkleinern/Vergrößern/Schließen; "Schließen" → overlay removed.

### UIR-CASE-054

**Result: pass**

Steps: reloaded `/case/pat-uka-009` (3 images), clicked "Vergleich"; changed the right-hand select to image 3; clicked "Vergleich" again.
Observed (DOM): two images labelled "1/3" and "2/3", selects values 0 and 1; right select → 2: labels "1/3", "3/3", only the right image source changed (`leftChanged: false, rightChanged: true`). Tooling note: the first "Vergleich" click by coordinates after changing the select missed the button (page had shifted); retried once via element ref → single-image view with 3 thumbnails.

### UIR-CASE-055

**Result: pass**

Steps: on `/case/pat-uka-009` checked the `<img src>` values and the network log for `/api/fhir/images/…`; instead of a private window, requested one image URL from the page with `fetch(…, {credentials: 'omit'})` and no Authorization header (no session).
Observed: 4 `<img>` in the OCT card, all `src` `blob:http://127.0.0.1:3313/…`; network shows authenticated `GET /api/fhir/images/amd-uka003-baseline.jpeg` etc. with 200. Unauthenticated request → status 401, body `{"error":"Authentication required"}` (JSON, not the image).

### UIR-CASE-019

**Result: pass**

Steps: opened `/case/pat-uka-003`; clicked the first `lucide-scan-eye` icon (button title "OCT: OCT Macula", colour `oklch(0.609 0.126 221.723)` = cyan) on tile 12.11.23.
Observed: page scrolled so the "OCT-Aufnahmen (3)" card is in view (top at 415 px); main caption "OCT Macula 12.11.2023 — CRT: 347 µm"; thumbnail 1 has the blue border. Note: the case has 3 images (all 2023-11-12), not one as the procedure states; "smoothly" is a visual aspect.

### UIR-CASE-012

**Result: pass**

Steps: `/case/pat-uka-003` (red + orange badges? — this case has the red "Kritische Überschreitungen" badge); checked the header cluster; ticked "Kohorten-Referenz anzeigen"; inspected the charts; unticked.
Observed (DOM): checkbox `checked=false` initially; cluster order "Kohorten vergleichen", "Kohorten-Referenz anzeigen" (checkbox last/rightmost; the badges sit to the left in the screenshot). Ticked: Visus/CRT chart 2 `.recharts-area` bands + median entries, baseline chart 2 areas, IOD 1 area + "Kohorten-Median IOD"; histograms switch to grouped % bars (axis 0%/30%/60% resp. 0%/20%/40%, legend "Patient (% der eigenen Messungen)" / "Kohorten-Median (% pro Bin)"); scatter grows from 26 to 429 paths (grey cloud) with legend "Kohorte"/"Messungen". Unticked: 0 areas in all three line charts, no Kohorten-* legend entries, histograms back to recharts count bars (4 and 5 bars, Y "Häufigkeit"), scatter 26 points, no legend.

### UIR-CASE-025

**Result: pass**

Steps: `/case/pat-uka-003` with overlay off read all legends; ticked the overlay and repeated.
Observed (DOM): off — Visus/CRT legend "CRT (µm)", "Visus (logMAR, bestkorrigiert)"; baseline "CRT %", "Visus %"; histograms, scatter and IOD without legend; no "Kohorten-" entry anywhere. On — Visus/CRT legend adds "Kohorten-IQR CRT (25.–75. Perz.)", "Kohorten-IQR Visus (25.–75. Perz.)", "Kohorten-Median CRT", "Kohorten-Median Visus" with 2 area elements drawn; baseline adds the four "…-Änderung" entries with 2 areas; IOD "Augeninnendruck (IOD)", "Kohorten-IQR IOD (25.–75. Perz.)", "Kohorten-Median IOD" with 1 area; scatter "Kohorte"/"Messungen" with cloud. Visual match of each swatch to its drawn element is for the tester (screenshots).

### UIR-CASE-030

**Result: pass**

Steps: `/case/pat-uka-003`, ticked "Kohorten-Referenz anzeigen", inspected "Visusverlauf und Netzhautdicke (CRT)", unticked.
Observed (DOM + screenshot): with overlay 2 `.recharts-area` elements (green and violet translucent bands) and the legend entries "Kohorten-Median Visus/CRT" (dashed glyphs); patient lines still on top (screenshot). After unticking 0 areas, legend back to the two patient series. "Clearly readable" is a visual judgement — see screenshot.

### UIR-CASE-031

**Result: pass**

Steps: `/case/pat-uka-003`, ticked the overlay, read the legend under "Visusverlauf und Netzhautdicke (CRT)".
Observed (DOM): `li` entries "CRT (µm)", "Kohorten-IQR CRT (25.–75. Perz.)", "Kohorten-IQR Visus (25.–75. Perz.)", "Kohorten-Median CRT", "Kohorten-Median Visus", "Visus (logMAR, bestkorrigiert)" (6). Swatch shapes (translucent boxes vs line glyphs) visible in the screenshot; not judged from DOM.

### UIR-CASE-032

**Result: pass**

Steps: overlay on; read legends of Visus/CRT, baseline and IOD; read all ℹ titles.
Observed (DOM): band entries "Kohorten-IQR Visus (25.–75. Perz.)", "Kohorten-IQR CRT (25.–75. Perz.)", "Kohorten-IQR Visus-Änderung (25.–75. Perz.)", "Kohorten-IQR CRT-Änderung (25.–75. Perz.)", "Kohorten-IQR IOD (25.–75. Perz.)"; regex `\bSD\b|Standardabweichung|σ` over `main.innerText` + all `title` attributes → no match. ℹ texts say "IQR, 25.–75. Perzentil".

### UIR-CASE-033

**Result: pass**

Steps: overlay on; read the ℹ inside the toggle label (title attribute = hover tooltip).
Observed (DOM): "Die Kohorten-Referenz aggregiert die Vergleichsgruppe nach relativer Zeit seit der jeweils ersten Visite jedes Patienten (nicht nach Kalenderdatum). Pro relativem Monat werden Median und IQR (25.–75. Perzentil) über die Peers berechnet; der aktuelle Patient ist ausgeschlossen. Diese Referenzwerte werden auf die Kalenderdaten des aktuellen Patienten abgebildet (gleiche verstrichene Behandlungszeit)." X-axis label "Monate seit Erstvisite".
Side observation: the last sentence of the tooltip still speaks of mapping onto calendar dates while the axis shows relative months.

### UIR-CASE-034

**Result: pass**

Steps: overlay on; hovered a visit point in "Visusverlauf und Netzhautdicke (CRT)", then the same relative month in the baseline chart and in IOD.
Observed (DOM): "9,4 Monate seit Erstvisite / Visus (logMAR): 0,10 / CRT (µm): 329 µm / Kohorten-Median Visus: 0,48 / Kohorten-Median CRT: 373 µm"; baseline "9,4 Monate seit Erstvisite / Visus %: 135,3% / CRT %: -5,2% / Kohorten-Median Änderung: 17,6% / Kohorten-Median Änderung: -5%"; IOD "9,4 Monate seit Erstvisite / Kohorten-Median IOD: 17 mmHg / Augeninnendruck (IOD): 20,8 mmHg". No comma-separated pairs (IQR bounds) in any tooltip.
Side observation: in the baseline tooltip both median rows are labelled identically "Kohorten-Median Änderung" (Visus vs CRT not distinguishable by text).

### UIR-CASE-035

**Result: pass**

Steps: overlay off: read the ℹ titles of the three charts; overlay on: read them again; keyboard Tab onto the Visus/CRT ℹ.
Observed (DOM): off — Visus/CRT "Verlauf der gemessenen Sehschärfe … über die Kalenderdaten der Visiten."; baseline "Relative prozentuale Änderung gegenüber dem Ausgangswert — …"; IOD "Verlauf des Augeninnendrucks (IOD) je Visite. Die rote Linie markiert den kritischen Schwellenwert." On — each text additionally contains "Interquartilsbereich (IQR, 25.–75. Perzentil)" and (Visus/CRT, baseline) "Monate seit Erstvisite" (IOD: "aggregiert nach relativer Zeit seit der jeweils ersten Visite"). Icons are `span[role=img]` with `tabIndex=0`; after Tab the icon is `:focus-visible` with box-shadow `oklch(0.55 0.12 195) 0 0 0 2px` (teal ring, zoom screenshot).

### UIR-CASE-041

**Result: pass**

Steps: overlay on; looked at "Visus-Verteilung" and "CRT-Verteilung (µm)"; hovered the 0,4–0,6 column; unticked.
Observed: grouped HTML bars, axis labels "60% | 30% | 0%" (Visus) and "40% | 20% | 0%" (CRT); legend "Patient (% der eigenen Messungen)" / "Kohorten-Median (% pro Bin)"; ℹ next to the titles. Tooltip (zoom screenshot) "0,4–0,6 / Patient (% der eigenen Messungen): 53,8% (14 Messungen) / Kohorten-Median (% pro Bin): 8,5% (1 Messungen)" (aria-label of the bar: "0.4–0.6: Patient … 53.8% (14), Kohorten-Median … 8.5% (1)"). Unticked → recharts count bars again (4 and 5 bars with heights > 0, Y "Häufigkeit").

### UIR-CASE-043

**Result: pass**

Steps: overlay on, looked at "Visus vs. CRT"; unticked.
Observed (DOM): on — 429 symbol paths (26 amber patient points + cohort cloud), legend "Kohorte", "Messungen" (screenshot: grey cloud, amber points). Off — 26 paths, no legend.

### UIR-CASE-037

**Result: pass**

Steps: `/case/pat-uka-003`, card under the Visus/CRT row; hovered the ℹ (title) and the first point.
Observed (DOM): title "Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)" (identical with the overlay ticked, UIR-CASE-025); Y label "%"; reference line `#94a3b8` dash "3 3" (zero line); series strokes `#10b981` (legend "Visus %") and `#8b5cf6` ("CRT %"); first point tooltip "12.11.2023 / Visus %: 0% / CRT %: 0%"; ℹ text "Relative prozentuale Änderung gegenüber dem Ausgangswert — Visus bezogen auf den ersten Visus-Wert, CRT bezogen auf den ersten CRT-Wert (je eigener Ausgangswert)."

### UIR-CASE-038

**Result: not testable**

Reason: the procedure needs a case whose first Behandlungsverlauf tile has only a Visus value and a later first CRT. In the image's seed (`/api/fhir/bundles`, LOINC 79880-1 Visual acuity vs. LP267955-5 Central retinal thickness) no case among the 245 has min(Visus date) < min(CRT date). Per-metric anchoring at equal start dates was seen in UIR-CASE-037 (both 0 % at 12.11.2023). Tester: check on EMD-accept if such a case exists.

### UIR-CASE-016

**Result: pass**

Steps: `/case/pat-uka-003`, overlay off; clicked the body of the Behandlungsverlauf tile 22.2.24 (eye + pulse icons); inspected both charts; clicked the same tile again.
Observed (DOM): 1 tile with amber classes; "Visusverlauf und Netzhautdicke (CRT)" and "Veränderung von Visus und CRT…" each got a reference line `stroke="#f59e0b"` (amber), dash "4 2", width 2, with label text "22.2.2024" (fill `#f59e0b`). Second click: 0 amber tiles, no amber lines in either chart.

### UIR-CASE-017

**Result: pass**

Steps: `/case/pat-uka-003` ("Intravitreale Injektionen (22)"); clicked the first syringe icon (title "Intravitreale Injektion") in the strip; clicked it again; focused list row 2 and pressed Tab (→ row 3), then Space.
Observed (DOM): after the syringe click row "1 17.11.2023 Intravitreale Injektion OD" `aria-pressed="true"` with `bg-amber-50 ring-amber-300`; IVI markers in the chart: 21× `#3b82f6` dash "2 2" width 1 and 1× `#f59e0b` solid width 2 (also 2 amber tiles). Second click: no pressed row, 22 blue dashed markers. Keyboard: Tab moved focus from row 2 to row 3 ("3 2.2.2024 …"); Space → row 3 `aria-pressed="true"`, amber classes, one solid amber marker. Space again cleared it. (Initial focus on row 2 was set programmatically before the Tab.)

### UIR-CASE-021

**Result: pass**

Steps: `/case/pat-uka-003`, "Visusverlauf und Netzhautdicke (CRT)": located the thin blue dashed lines (22× `#3b82f6`, dash "2 2"; label "IVI"); clicked the 6th line; clicked it again.
Observed (DOM): after click one marker `#f59e0b`, solid, width 2; injection row "6 23.5.2024 Intravitreale Injektion OD …" `aria-pressed="true"` with amber classes. Second click: 22 blue dashed markers, no highlighted row.

### UIR-CASE-029

**Result: pass**

Steps: `/case/pat-uka-003`, clicked tile 22.2.24 (amber line), noted x ticks (MM/YY: 11/23, 12/23, 02/24 …) and marker x positions; ticked the overlay; then (in UIR-CASE-018 flow) unticked.
Observed (DOM): ticked → tick texts "0, 7, 14, 21, 27,6" and axis label "Monate seit Erstvisite" in both charts; amber line x 169→170 (Visus/CRT) and 240→242 (baseline); IVI x 70/100/148/197 → 71/99/148/198 — i.e. re-drawn at the equivalent relative month (the month axis is linear in elapsed time, so positions barely move). Unticked (UIR-CASE-012 step) → MM/YY ticks again.

### UIR-CASE-039

**Result: pass**

Steps: clicked tile 22.2.24 (amber line), ticked "Kohorten-Referenz anzeigen", inspected "Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)".
Observed (DOM): baseline axis label "Monate seit Erstvisite", ticks 0…27,6; 2 `.recharts-area` bands; legend "Kohorten-IQR CRT-Änderung (25.–75. Perz.)", "Kohorten-IQR Visus-Änderung (25.–75. Perz.)", "Kohorten-Median CRT-Änderung", "Kohorten-Median Visus-Änderung" (+ "CRT %", "Visus %"); amber line drawn in both charts (x 242/1506 vs 170/982 — both at the 22.2.2024 visit, ≈ 3 months on the shared 0–27,6 axis). Exact alignment and swatch-style parity are visual — see screenshot.

### UIR-CASE-013

**Result: pass**

Steps: first, with no saved search containing pat-uka-003 (AMD-Test = AMD+Weiblich, DR), opened "Kohorten vergleichen" on `/case/pat-uka-003`; then on /cohort saved "UKA-Kohorte" (Zentrum Aachen, 35 Fälle); reopened the case, ticked "Kohorten-Referenz anzeigen", opened "Kohorten vergleichen" (panel "Vergleichskohorte wählen"), chose the saved search.
Observed (DOM): before: panel text "Genau eine Vergleichskohorte auswählen (Kohorten, die diesen Fall enthalten)" with a single radio "Alle Patienten (N=245 Patient:innen)" (screenshot `ss_9380cttbj`). After saving: radios "Alle Patienten (N=245 Patient:innen)" (checked, first) and "UKA-Kohorte (N=35 Patient:innen)". Choosing UKA-Kohorte: both band path `d` strings changed (`areasChanged: true`), Ø labels "Visus Ø 0.51 / CRT Ø 360" → "Visus Ø 0.34 / CRT Ø 324". The button is present on every case opened in this run (pat-uka-003/-004/-005/-009, pat-ukc-0001).
Note: the selection is offered via a side panel opened by "Kohorten vergleichen" (radios), not a `<select>` with aria-label "Vergleichskohorte wählen" — the panel heading carries that text.
State change: saved search "UKA-Kohorte" (admin).

### UIR-CASE-014

**Result: pass**

Steps: `/case/pat-uka-003`, ticked "Kohorten-Referenz anzeigen", read the badge below the control cluster; chose "UKA-Kohorte" in the panel; (unticked in UIR-CASE-012).
Observed (DOM): "Vergleichskohorte: Alle Patienten (N=245)" with `bg-indigo-50 text-indigo-700`; after the choice "Vergleichskohorte: UKA-Kohorte (N=35)"; with the overlay off no "Vergleichskohorte:" element exists.

### UIR-CASE-018

**Result: fail**

Steps: on `/case/pat-uka-003` ticked the overlay, chose "UKA-Kohorte", clicked a Behandlungsverlauf tile (1 amber tile, 2 amber lines); browser Back to /cohort; "Detailansicht"; clicked row "EM-UKA-0005".
Expected: "No amber highlight line or amber tile; the comparison-cohort select (if shown) is back on 'Alle Patienten'; the 'Kohorten-Referenz anzeigen' checkbox is still ticked."
Observed (DOM): `/case/pat-uka-005`, `h1` "EM-UKA-0005"; 0 amber tiles, 0 amber lines ✓; panel radios "Alle Patienten (N=245…)" checked, "DR", "UKA-Kohorte" unchecked ✓; **checkbox "Kohorten-Referenz anzeigen" `checked=false`**, no "Vergleichskohorte:" badge.
Note: Back returned to /cohort in the summary view (see UIR-CASE-001), so "Detailansicht" had to be clicked again. Tester: reproduce manually.

### UIR-CASE-056

**Result: pass**

Steps: `/case/pat-uka-003` overlay off; then ticked, chose "UKA-Kohorte".
Observed (DOM): overlay off: reference lines `#94a3b8` dash "5 5" labelled "Visus Ø 0.51" and `#c4b5fd` dash "5 5" labelled "CRT Ø 360". Overlay + "Alle Patienten": same "Visus Ø 0.51 / CRT Ø 360"; with "UKA-Kohorte": "Visus Ø 0.34 / CRT Ø 324". Label positions (top-left / top-right) visible in the screenshot.
Side observation: Ø labels use a decimal point ("0.51") in the German UI.

### UIR-CASE-006

**Result: review**

Steps: `/case/pat-uka-003`, inspected the purple diagnosis pill and its native tooltip (title attribute); DMÖ comparison on `/case/pat-ukc-0003` (primary DMÖ, found in the seed).
Expected: "The pill reads 'AMD seit 12.11.2023' (short label, no raw SNOMED code); the native tooltip shows … 'Altersbedingte Makuladegeneration (267718000)'. On a DMÖ case the pill reads 'Diabetisches Makulaödem (DMÖ)'."
Observed (DOM): pat-uka-003 pill text "AMD (OD) seit 12.11.2023" (`bg-purple-50 text-purple-700`), `title` "Altersbedingte Makuladegeneration (267718000)"; pat-ukc-0003 pill "Diabetisches Makulaödem (DMÖ) (OS) seit 16.11.2022", title "Diabetisches Makulaödem (312903003)". No raw SNOMED code in the pill text.
Why review: short label, tooltip and DMÖ label hold; the pill additionally shows the eye side "(OD)/(OS)" between label and date, which the literal Expected string does not contain — tester to decide whether the registry text is outdated.

### UIR-CASE-007

**Result: pass**

Steps: opened cases from /cohort Detailansicht (pat-uka-004, pat-uka-005) and others; looked at the pill row under the pseudonym/age line.
Observed (DOM): pat-uka-005 teal pill (`bg-teal-50 text-teal-700`) with icon `lucide-stethoscope`, text "Behandlungsindikation: Diabetische Retinopathie"; pat-uka-003 "Behandlungsindikation: Altersbedingte Makuladegeneration". The "absent otherwise" branch could not be shown: every seeded case's first injection carries a reason code (bundle check of Procedure.reasonCode).
Side observation (not judged): on pat-ukc-0003 the pill reads "Behandlungsindikation: Diabetic macular edema" — English text in the German UI (zoom screenshot of UIR-CASE-006).

### UIR-CASE-008

**Result: pass**

Steps: opened cases until the header showed the orange badge (pat-uka-004 from the Detailansicht; pat-uka-001 used for the count), scrolled to the orange section and counted rows.
Observed (DOM): header badge "1 Unerwünschte Ereignisse" (`bg-orange-50 text-orange-700`); section heading "Unerwünschte Ereignisse (1)" (card `bg-orange-50 border-orange-200`); 1 row "Erhöhter IOD nach Injektion OS 2.8.2024 resolved". 1 = 1 = 1. (pat-uka-004 also shows "1 Unerwünschte Ereignisse".)

### UIR-CASE-050

**Result: pass**

Steps: case with orange header badge: pat-uka-004 (Detailansicht row EM-UKA-0004, noted for later rounds) and pat-uka-001; scrolled to "Unerwünschte Ereignisse (N)"; opened a case without the badge (pat-ukc-0003; also pat-uka-003).
Observed (DOM): pat-uka-001 section "Unerwünschte Ereignisse (1)", row "Erhöhter IOD nach Injektion | OS | 2.8.2024 | resolved", status badge `bg-green-50 text-green-700` (green). No "active" event was encountered (red variant not seen). pat-ukc-0003 and pat-uka-003: no heading starting with "Unerwünschte Ereignisse" and no badge (not a "(0)" section).
Notes for later rounds: AE cases in the seed: pat-uka-001, pat-uka-004, pat-uka-022, pat-uka-030, pat-ukt-005, pat-ukt-021 (one AE each).

### UIR-CASE-047

**Result: pass**

Steps: the /cohort diagnosis filter offers only AMD and Diabetische Retinopathie (no DMÖ/E11.9 option), so a diabetic case with HbA1c was taken from the seed: `/case/pat-uka-005` (opened from the Detailansicht in UIR-CASE-018); inspected "HbA1c"; compared with pat-uka-003.
Observed (DOM): amber box "Diabetes mellitus Typ 1 | Diabetes seit 19.7.2013"; rows "20.6.2023 | 7.2%" (`text-red-600`) and "7.3.2024 | 6%" (`text-green-600`). pat-uka-003: "HbA1c | Keine Daten verfügbar".
Side observations: values use a decimal point and "6%" is not padded to "6.0%" (Expected format 'x.x%').

### UIR-CASE-045

**Result: fail**

Steps: opened `/case/pat-ukt-027` (h1 "EM-UKT-0027", same case as the Detailansicht row), ticked "Kohorten-Referenz anzeigen", inspected "Augeninnendruck (IOD)".
Expected: "X axis shows only integer month ticks with title 'Monate seit Erstvisite' (no dd.mm. / MM/YY labels); a dashed light-indigo median line and a translucent indigo band appear with legend entries 'Kohorten-Median IOD' and 'Kohorten-IQR IOD (25.–75. Perz.)'; no bars."
Observed (DOM): x tick texts "0, 3,4, 6,1, 8,6, 12,5, 16,4, 19,4, 22,2" + label "Monate seit Erstvisite" — **non-integer month ticks**; no MM/YY labels ✓; area fill `#6366f1` opacity 0.15 (translucent indigo) ✓; median line `#a5b4fc` dashed (4px 3px) ✓; legend "Augeninnendruck (IOD)", "Kohorten-IQR IOD (25.–75. Perz.)", "Kohorten-Median IOD" ✓; 0 bar rectangles ✓.
Side observation: with the overlay off, the IOD x axis of this case shows every MM/YY tick twice ("12/23, 12/23, 03/24, 03/24, …"). The same non-integer ticks (e.g. "27,6", "9,4") appear on the Visus/CRT and baseline month axes of pat-uka-003 (UIR-CASE-029), where Expected only gives examples "0, 7, 14 …".

### UIR-CASE-028

**Result: pass**

Steps: `/case/pat-ukt-027` with the overlay off; compared the horizontal distance of consecutive Visus points in "Visusverlauf und Netzhautdicke (CRT)" with the day gaps of the corresponding Behandlungsverlauf tiles.
Observed (DOM): 8 Visus points; gaps (days → px/day): 104 → 1.260, 81 → 1.272, 78 → 1.256, 117 → 1.265, 119 → 1.261, 90 → 1.256, 86 → 1.267 — constant scale, i.e. the axis is linear in time; x ticks "12/23, 01/24, 02/24, 04/24, 06/24, 08/24, 12/24, 04/25, 07/25, 10/25" (MM/YY).
Limitation: no 1-month-then-6-month pattern was searched for; linearity is shown on the gaps present (78–119 days). Baseline and IOD charts were not measured separately (IOD shows MM/YY ticks).

### UIR-CASE-027

**Result: pass**

Steps: as admin on `/case/pat-uka-003` located the red dashed line ("Kritisch", `#ef4444` dash "3 3") on the right axis; /settings → "Klinische Schwellenwerte" → "CRT kritischer Schwellenwert (µm)" = 350 (together with IOD = 18 for UIR-CASE-044) → "Speichern"; reopened the case; afterwards restored 400/21 (`/api/settings`: criticalCrtUm 400, IOD 21).
Observed (DOM): CRT axis 0–600 maps to y 245…5 (0.4 px/µm). Before: line y = 85 → 400 µm. After: y = 105 → 350 µm (expected 245 − 0.4·350 = 105).
Side observation (not judged here): after the change the red header badge reads "9× CRT > 400 µm · 12× IOD > 21 mmHg" — the counts follow the new thresholds (9 and 12 instead of 2 and 6) but the badge text still names 400 µm / 21 mmHg. The green "Einstellungen gespeichert" banner was again not observed after "Speichern" (see UIR-SET-003).

### UIR-COH-002

**Result: pass**

Steps: as admin opened /cohort, read the "Filterkriterien" panel top to bottom.
Observed (DOM, document order): "Schnellauswahl" (presets Therapie-Abbrecher, Unplausible CRT-Werte, Markierte Qualitätsfälle, Implausible Visus), then "Diagnose", "Geschlecht", "Zentren", "Alter (Jahre)", "Visus (0.0 – 1.0)", "Netzhautdicke (µm)", followed by "Aktuelle Filter speichern".
Side observation: one preset is labelled "Implausible Visus" while the neighbour reads "Unplausible CRT-Werte" (inconsistent wording).

### UIR-COH-003

**Result: pass**

Steps: /cohort (reset), "Detailansicht" (245); ticked "AMD (Altersbedingte Makuladegeneration)"; read the DIAGNOSE column; additionally ticked "Diabetische Retinopathie".
Observed (DOM): AMD only → "Kohorte: 149 Fälle", 149 rows, every DIAGNOSE cell contains 267718000 (AMD). + DR → "Kohorte: 168 Fälle", every row contains 267718000 or 312898008; 19 rows DR without AMD (OR within diagnosis).
Side observation: the DIAGNOSE column shows raw codes ("267718000, I25.1, E11, T85.8"), see UIR-COH-025 for the tooltip.

### UIR-COH-004

**Result: pass**

Steps: /cohort Detailansicht, ticked only "Weiblich", read the GESCHLECHT column.
Observed (DOM): "Kohorte: 135 Fälle"; distinct GESCHLECHT values `["W"]`.

### UIR-COH-005

**Result: pass**

Steps: as admin /cohort Detailansicht, ticked "Universitätsklinikum Chemnitz", then "Universitätsklinikum Münster".
Observed (DOM): after the first tick "Kohorte: 45 Fälle" (immediately, 0.6 s), after the second "Kohorte: 90 Fälle"; distinct ZENTRUM values `Universitätsklinikum Chemnitz, Universitätsklinikum Münster`.

### UIR-COH-010

**Result: pass**

Steps: /cohort Detailansicht, ticked one centre (Chemnitz), nothing else.
Observed (DOM): header "Kohorte: 45 Fälle" / "von 245 Gesamtfällen" 0.6 s after the tick, table 45 rows; no button matching "anwenden/Apply" outside a dialog in the filter panel (the only apply button is inside the "Erweiterte Filter" dialog, UIR-COH-021).

### UIR-COH-023

**Result: pass**

Steps: /cohort (reset); "Detailansicht"; "Zusammenfassung".
Observed (DOM): initially three uppercase card labels "Altersbereich", "Visusbereich", "Zentren", no table, button "Detailansicht" (white). After the click: table, no cards, button "Zusammenfassung" with background `oklch(0.488 0.243 264.376)` (blue). After the second click: cards back, button "Detailansicht".

### UIR-COH-024

**Result: pass**

Steps: /cohort Detailansicht (no filter), read headers, counted rows.
Observed (DOM): `thead th` innerText "PSEUDONYM, GESCHLECHT, ALTER, DIAGNOSE, VISUS, CRT (ΜM), ZENTRUM" with `text-transform: uppercase`; 245 rows = "Kohorte: 245 Fälle".
Note: CSS uppercase turns "µm" into "ΜM" (Greek capital mu) — expected text "CRT (µM)"; visually near-identical.

### UIR-COH-006

**Result: pass**

Steps: /cohort Detailansicht, "Alter (Jahre)" Min 60, Max 70; read the ALTER column and count.
Observed (DOM): "Kohorte: 81 Fälle" (from 245); ALTER values min 60, max 70 over all 81 rows.

### UIR-COH-007

**Result: pass**

Steps: /cohort Detailansicht (245); typed `0,5` into the "0,0" field; then `0.3` into the "1,0" field.
Observed (DOM): after step 2 "Kohorte: 39 Fälle", smallest VISUS 0.50 (values shown with decimal point, e.g. "0.52", "0.50"); after step 3 red text "Untergrenze darf die Obergrenze nicht überschreiten" and "Kohorte: 245 Fälle" (invalid range ignored).

### UIR-COH-008

**Result: pass**

Steps: /cohort Detailansicht (245), "Netzhautdicke (µm)" Min 400; read the CRT column.
Observed (DOM): "Kohorte: 100 Fälle"; minimum CRT value 400; 0 non-numeric cells ("—").

### UIR-COH-011

**Result: pass**

Steps: /cohort (245); Alter Min 80, Max 20; cleared both, Min -5; cleared, Visus "0,0" field `1,5`; to isolate the button state a name ("Valid Name") was typed, then the visus field cleared.
Observed (DOM): step 2 red (`text-red-600`) "Untergrenze darf die Obergrenze nicht überschreiten", "Kohorte: 245 Fälle"; step 3 red "Ungültige Eingabe: nur Zahlen ≥ 0 erlaubt"; step 4 red "Visus muss im Bereich 0–1 liegen". "Kohorte speichern" `disabled` in all three alert states (also with a name typed); after clearing the visus field (no alert, name present) `disabled=false`. Name field cleared afterwards.

### UIR-COH-014

**Result: fail**

Steps: /cohort ("Zurücksetzen"); ticked AMD, Alter 60/70, typed `0,5` into the visus "0,0" field ("Kohorte: 4 Fälle"); reloaded the page; clicked "Kohorte analysieren", then browser Back.
Expected: "After step 2 and after step 3 the same checkbox, age and visus values (0.5 shown in the visus field) are still set and the count is unchanged."
Observed (DOM): before reload — checked AMD, fields 60 / 70 / "0,5" / "" (visus upper empty), "Kohorte: 4 Fälle". After reload — AMD ✓, 60 / 70 ✓, visus lower "0.5" ✓, but **visus upper "2"**, red alert "Visus muss im Bereich 0–1 liegen" under the visus fields and **"Kohorte: 33 Fälle"** (the visus filter is ignored because of the invalid range). "Kohorte analysieren" → URL `?filters={"diagnosis":["267718000"],"ageRange":[60,70],"visusRange":[0.5,2]}`, Analyse header 4 Fälle. After Back: same state as after reload (upper "2", 33 Fälle).
Fail reason: the persisted visus range's open upper bound is restored as the literal value 2, which the form then rejects; the count changes. Tester: reproduce manually.

### UIR-COH-009

**Result: pass**

Steps: /cohort "Zurücksetzen" → "Kohorte: 245 Fälle"; Startseite (admin) "245 Pseudonymisierte Fälle" (seen in UIR-AGG-019 screenshot; no case excluded); N1 AMD = 149, N2 Weiblich = 135, N3 Aachen = 35; all three ticked together.
Observed (DOM): combined "Kohorte: 13 Fälle" ≤ min(149, 135, 35) = 35.

### UIR-COH-013

**Result: pass**

Steps: /cohort: clicked "Therapie-Abbrecher", ticked AMD, Alter Min 60, "Erweiterte Filter" → "OD (rechtes Auge)" → "Filter anwenden"; "Zurücksetzen"; reloaded.
Observed (DOM): before reset — AMD ticked, age "60", "Erweiterte Filter" with badge "1", "Kohorte: 87 Fälle" (the preset lost its pressed state when AMD was ticked, cf. UIR-COH-016). After "Zurücksetzen": 0 checked boxes, all six inputs empty, 0 `aria-pressed="true"` buttons, button text "Erweiterte Filter" (no badge), "Kohorte: 245 Fälle". After reload: identical (0 / empty / 0 / no badge / 245).

### UIR-COH-015

**Result: pass**

Steps: /cohort (245); clicked "Therapie-Abbrecher"; opened `/quality?therapy=breaker` (same tab) and counted the listed cases; back on /cohort clicked the preset again.
Observed (DOM): step 2 `aria-pressed="true"`, class `ring-1 ring-[var(--color-teal)]` (box-shadow teal 1px), "Kohorte: 182 Fälle". Step 3: Datenqualität with filter "Therapieabbrecher" lists 182 case entries ("182 gefiltert / 245 Fälle" in the screenshot `ss_8674sc4xk`). Back on /cohort the preset was still pressed (182). Step 4: `aria-pressed="false"`, no ring, "Kohorte: 245 Fälle".

### UIR-COH-016

**Result: pass**

Steps: /cohort, clicked "Unplausible CRT-Werte" (pressed, ring, "Kohorte: 98 Fälle"); ticked AMD.
Observed (DOM): immediately after the tick the preset has `aria-pressed="false"`, no `ring-1` class; only AMD checked; "Kohorte: 149 Fälle" (= AMD-only count from UIR-COH-003, i.e. the preset is no longer applied).

### UIR-COH-019

**Result: pass**

Steps: /cohort, "Erweiterte Filter"; Escape; reopened and pressed Tab 22 times, logging every `focusin`.
Observed (DOM): `[role=dialog][aria-modal=true]` with heading "Erweiterte Filterkriterien"; `document.activeElement` aria-label "Änderungen verwerfen" (X). Escape → no dialog. Focus tracking: 22 focus events, 0 outside the dialog; final focus inside.

### UIR-COH-020

**Result: pass**

Steps: /cohort, "Erweiterte Filter", read the dialog top to bottom.
Observed (DOM): "Diagnose-Untertyp" with 6 checkboxes (AMD (Allgemein / General), AMD trocken / Dry AMD, AMD feucht / Wet AMD, DR (Allgemein / General), NPDR (nicht-proliferativ), PDR (proliferativ)); "Komorbiditäten" → "Hat Komorbiditäten"; "HbA1c (%)" with inputs Min / Max and "%"; "Wirkstoff / Medikament" → Aflibercept, Bevacizumab, Brolucizumab, Dexamethasone (intravitreal implant), Faricimab, Ranibizumab; "Lateralität" radios "OD (rechtes Auge)", "OS (linkes Auge)", "OU (beide Augen)"; buttons "Felder leeren", "Änderungen verwerfen", "Filter anwenden". Whether the six agents are exactly those present in the loaded cases was not cross-checked against the bundle.

### UIR-COH-021

**Result: pass**

Steps: /cohort (245), "Erweiterte Filter", ticked "AMD trocken / Dry AMD", chose "OD (rechtes Auge)", "Filter anwenden".
Observed (DOM): dialog closed; "Kohorte: 0 Fälle" (decreased immediately — no dry-AMD OD case in the seed); "Erweiterte Filter" button classes `bg-[var(--color-teal)] text-white`, computed background `oklch(0.55 0.12 195)`; badge span "2".

### UIR-COH-025

**Result: fail**

Steps: /cohort "Detailansicht"; hovered the diagnosis text of the first row (EM-UKA-0001) ~1.2 s; clicked the row.
Expected: "Step 2: a native tooltip with the full diagnosis term appears; step 3: the URL becomes /case/<id> and the Fallansicht header shows the same pseudonym as the clicked row."
Observed (DOM): DIAGNOSE cell text "267718000, I25.1, E11, T85.8"; the chips' `title` attributes are "267718000", "I25.1", "E11", "T85.8" — i.e. the native tooltip repeats the code, no written-out term (e.g. "Altersbedingte Makuladegeneration"). (Native tooltips are not captured in extension screenshots; evidence is the title attribute.) Step 3 ✓: `/case/pat-uka-001`, `h1` "EM-UKA-0001".
Tester: reproduce manually by hovering.

### UIR-COH-026

**Result: pass**

Steps: /cohort, ticked "Weiblich" ("Kohorte: 135 Fälle"), clicked "CSV" (title "Als CSV"); set Alter Min 200.
Deviation (tooling/safety): no file saved; the Blob and download name were captured via JS hooks (`URL.createObjectURL`, anchor `download`).
Observed: name `cohort-export-2026-11-25.csv`; header `"Pseudonym","Gender","Age","Diagnosis","Visus","CRT (µm)","Center"`; 135 data rows (= N), e.g. `"EM-UKA-0001","female","70","267718000; I25.1; E11; T85.8","0.52","404","Universitätsklinikum Aachen"`; no name/birth-date column. With Min 200: "Kohorte: 0 Fälle", "Keine Fälle ausgewählt", both "Als CSV" and "Als JSON" `disabled=true`, opacity 0.5 (greyed, screenshot).
Side observation: CSV header and gender values are English ("Gender", "female") in the German UI.

### UIR-COH-028

**Result: pass**

Steps: /cohort ("Zurücksetzen"), ticked AMD, typed "AMD Test" into "z.B. AMD Kohorte 2026", "Kohorte speichern"; opened "Gespeicherte Suchen (4)"; reloaded and reopened the panel.
Observed (DOM): name input value "" after saving; button count 3 → 4; panel rows "AMD Test 25.11.2026", "UKA-Kohorte 25.11.2026", "DR 25.11.2026", "AMD-Test 25.11.2026"; after reload the same four rows incl. "AMD Test 25.11.2026".
State change: saved search "AMD Test" (AMD only, 149 cases).

### UIR-COH-033

**Result: pass**

Steps: /cohort with saved searches, clicked "Gespeicherte Suchen (4)"; clicked it again.
Observed (DOM): heading "Gespeicherte Suchdefinitionen", 4 rows each with name and "25.11.2026" (count = 4 = button number). Second click → panel heading no longer in the DOM.

### UIR-COH-034

**Result: pass**

Steps: panel with 4 saved searches (created today in the order AMD-Test, DR, UKA-Kohorte, AMD Test); read the order; clicked the sort button twice.
Observed (DOM): initial label "Nach Datum", rows newest first "AMD Test, UKA-Kohorte, DR, AMD-Test"; after the click label "Nach Name", rows "AMD Test, AMD-Test, DR, UKA-Kohorte" (alphabetical); after the second click "Nach Datum" and the original order.
Side observation: the sort button's `title` is "Nach Name" while its visible text reads "Nach Datum" (title describes the action, label the state). All dates are the same day, so "newest first" is verified only via creation order.

### UIR-COH-029

**Result: pass**

Steps: with "AMD Test" saved, typed "amd test" into the cohort name field; cleared, "A:B:C"; cleared, "Unknown:sub".
Observed (DOM): step 1 `text-red-600` "Dieser Name ist bereits vergeben", "Kohorte speichern" `disabled`; step 2 `text-red-600` "Name darf nur einen Doppelpunkt enthalten", disabled; step 3 `text-amber-700` "Übergeordnete Kohorte nicht gefunden – Speichern trotzdem möglich", `disabled=false`. Field cleared afterwards (nothing saved).

### UIR-COH-037

**Result: pass**

Steps: /cohort → "Gespeicherte Suchen (5)" → violet icon (aria-label "Outcomes anzeigen") on "AMD Test".
Observed (DOM): URL `/analysis?tab=trajectories&cohort=0a8187c0-1197-4199-bb63-367d96ebaee6`; selected tab "Verläufe"; blue header line "Aktive Kohorte: AMD Test"; panel title "AMD Test / 149 Patient:innen · 149 Fälle".

### UIR-COH-038

**Result: pass**

Steps: "Gespeicherte Suchen" → teal branch icon "Als Unterkohorte aufteilen" on "AMD Test"; typed "Jung", ticked "Weiblich", "Kohorte speichern"; opened `/analysis?tab=trajectories&cohort=<id of AMD Test>` (via "Outcomes anzeigen", UIR-COH-037) and clicked "Kohorten vergleichen".
Observed (DOM): name input value "AMD Test:", focused, `selectionStart = selectionEnd = 9` (= length, caret at end); AMD filter kept. After typing: "AMD Test:Jung"; after saving the panel lists "AMD Test:Jung 25.11.2026" (count 5). Drawer: "AMD Test (N=149 Patient:innen) · Basis-Kohorte (fest)" followed by "AMD Test:Jung (N=73 Patient:innen)" with `padding-left: 24px` (others 0px within their containers) — indented beneath the parent (zoom screenshot).
State change: saved search "AMD Test:Jung".

### UIR-COH-039

**Result: pass**

Steps: "Gespeicherte Suchen (5)"; checked the rows for the green split icon; clicked "Kohorte aufteilen" on the plain cohort "AMD Test"; "Aufteilen nach" = "Alter", kept "Quantile (gleich große Gruppen)", "Anzahl Gruppen" = 3 (default value).
Observed (DOM): "AMD Test:Jung" row buttons: Als Unterkohorte aufteilen, Outcomes anzeigen, laden, Löschen — no "Kohorte aufteilen"; all plain rows have it. Modal heading "Kohorte aufteilen"; "Übergeordnete Kohorte" select (AMD Test, UKA-Kohorte, DR, AMD-Test); "Aufteilen nach" options Geschlecht, Diagnose, Zentrum, Alter, Visus, Netzhautdicke (CRT); "Bereichsmodus" radios "Quantile (gleich große Gruppen)" (checked) / "Eigene Grenzwerte"; "Anzahl Gruppen" 3; "Vorschau": "AMD Test:< 71 49 Fälle", "AMD Test:71–78 46 Fälle", "AMD Test:≥ 79 54 Fälle" (sum 149).

### UIR-COH-040

**Result: pass**

Steps: clicked the green split icon on plain cohort "AMD Test"; kept "Aufteilen nach" = "Geschlecht"; read the "Vorschau".
Observed (DOM): preview rows "AMD Test:Weiblich | 73 Fälle" and "AMD Test:Männlich | 76 Fälle"; nothing created yet (count stays 5).

### UIR-COH-041

**Result: pass**

Steps: split icon on plain cohort "DR" (via the dialog's parent select), "Geschlecht" (preview "DR:Weiblich 13 Fälle", "DR:Männlich 6 Fälle"), "Unterkohorten erstellen"; back on /cohort, "Gespeicherte Suchen (7)" → "Nach Name"; clicked "Kohorte „DR:Weiblich“ laden", then "Löschen" on "DR:Männlich" (row verified by JS before the click); additionally opened the split dialog for "UKA-Kohorte" with "Zentrum".
Observed (DOM): sorted list "AMD Test, AMD Test:Jung, AMD-Test, DR, DR:Männlich, DR:Weiblich, UKA-Kohorte" — both children directly after "DR". Load → checked "Diabetische Retinopathie" + "Weiblich", "Kohorte: 13 Fälle" (= preview 13), banner "Geladene Kohorte: DR:Weiblich". Löschen (no confirm dialog) → list without "DR:Männlich", button "(6)". UKA-Kohorte by Zentrum: preview 1 group "UKA-Kohorte:Universitätsklinikum Aachen 35 Fälle", text "Mindestens zwei nicht-leere Gruppen erforderlich.", "Unterkohorten erstellen" `disabled` (screenshot `ss_3888rmw4d`).
State change: saved searches "DR:Weiblich" (kept), "DR:Männlich" (deleted).

### UIR-COH-042

**Result: pass**

Steps: split "DR" by "Geschlecht" → "Unterkohorten erstellen"; observed URL and drawer; unticked "DR:Weiblich", ticked "DR", ticked "DR:Weiblich" again; repeated with a split of "AMD Test" by "Zentrum" (six centres).
Observed (DOM): URL `/analysis?tab=trajectories&cohorts=43315d2d-…,e1702d00-…&compare=open`; selected tab "Verläufe"; drawer open with "DR:Männlich" and "DR:Weiblich" checked, "DR" unchecked, no disabled box. Toggle sequence: Weiblich → false; DR → true; Weiblich → true (all three effective; URL then lists 3 cohorts). Zentrum split: preview lists 6 groups (Aachen 27, Chemnitz 34, Greifswald 18, Leipzig 26, Münster 25, Tübingen 19) and the note "Nur die ersten 4 Unterkohorten werden im Vergleich geöffnet."; after creation `cohorts=` has 4 ids, Aachen/Chemnitz/Greifswald/Leipzig checked, Münster/Tübingen unchecked (disabled because 4 are selected).
State change: six saved searches "AMD Test:Universitätsklinikum …".

### UIR-COH-032

**Result: pass**

Steps: scanned /cohort (DOM text search for Qualitätsprüfung/Prüfungen/Checkliste and all checkbox labels); saved a new cohort "Checks Test" (no filter); /quality → "Kohorte" dropdown → "Checks Test".
Observed (DOM): /cohort has no such text; its only checkboxes are diagnosis, gender and centre filters. On /quality with "Checks Test" the card "Qualitätsprüfungen für diese Kohorte" shows 6 checkboxes, all checked: "Kein Visus dokumentiert", "Keine CRT dokumentiert", "Keine Injektionen dokumentiert", "CRT > 400 µm (kritisch)", "Visus < 0.1 (kritisch)", "Sprung > 0.3".
State change: saved search "Checks Test".

### UIR-COH-017

**Result: pass**

Steps: /quality → case EM-UKA-0003 → "Fehler melden" on the first measurement (Visual acuity 2023-11-12) → Fehlerart "Unplausibler Wert" → "Fehler melden" (flag left open); /cohort → "Markierte Qualitätsfälle" → "Detailansicht".
Observed (DOM): Datenqualität row "Visual acuity 2023-11-12 0.34 decimal Offen Unplausibel …", tiles "1 / 245 In Bearbeitung". Cohort: "Kohorte: 1 Fälle", table rows ["EM-UKA-0003"] — only the flagged case (no other open flags exist in this run).
State change: EM-UKA-0003 has an open "Unplausibel" flag (Visual acuity 2023-11-12).

### UIR-COH-018

**Result: pass**

Steps: /cohort "Detailansicht": "von 245 Gesamtfällen", first pseudonym "EM-UKA-0001"; /quality → EM-UKA-0001 → "Von Analysen ausschließen" (no confirm dialog; button turns into "In Analysen einschließen", badge "Ausgeschlossen"); back to /cohort → "Detailansicht".
Observed (DOM): "Kohorte: 244 Fälle / von 244 Gesamtfällen", 244 rows, first row "EM-UKA-0002", `EM-UKA-0001` not in the table.
State: EM-UKA-0001 was re-included right after (Datenqualität shows "0 Ausgeschlossene Fälle") so later items see 245 cases again.

### UIR-COH-030

**Result: review**

Steps: light theme typed "Test Kohorte"; sidebar "Design" → "Dunkel", typed " X"; "Als Unterkohorte aufteilen" on saved search "DR"; theme reset to "System" afterwards.
Observed (DOM): light — `text-align: left`, colour `oklch(0.21 0.034 264.665)` (dark) on transparent background (white card), caret 12/12 (zoom `screenshot-…-145`). Dark — `text-align: left`, colour `rgb(255,255,255)` on `oklch(0.373 0.034 259.733)` (grey), caret 14/14 after "Test Kohorte X" (zoom). Step 3: value "DR:", caret 3/3 (directly after the prefix; zoom `screenshot-…-147`).
Why review: "legible" and the visual caret position are visual judgements; the DOM values match the description.

### UIR-COH-036

**Result: pass**

Steps: "Gespeicherte Suchen (13)" → red trash "Löschen" on "AMD Test" (row verified by name before the click); reloaded /cohort and reopened the panel; /quality "Kohorte" dropdown.
Observed (DOM): no confirm dialog; immediately "Gespeicherte Suchen (12)" and no "AMD Test" row; after reload 12 rows without "AMD Test"; dropdown options without "AMD Test" (n−1).
Side observation (not judged): the children "AMD Test:Jung" and "AMD Test:Universitätsklinikum …" remain listed after their parent was deleted.

### UIR-COH-001

**Result: pass**

Steps: logged in as forscher1 (re-created, UKA), /cohort; read "Zentren", count line; Startseite UKA card (UIR-AUTH-006 screenshot: "Universitätsklinikum Aachen … FÄLLE 35"); admin's /cohort (UIR-COH-002/-005).
Observed (DOM): forscher1 "Zentren" → only "Universitätsklinikum Aachen"; "Kohorte: 35 Fälle / von 35 Gesamtfällen" (no filter); Startseite card Aachen 35 Fälle → M = 35. Admin: six centre checkboxes (Aachen, Chemnitz, Greifswald, Leipzig, Münster, Tübingen).

### UIR-COH-043

**Result: pass**

Steps: as forscher1 on /cohort ticked "Weiblich", Alter Min 60 ("Kohorte: 14 Fälle"); sidebar "Abmelden"; logged in again as forscher1 in the same tab; opened /cohort.
Observed (DOM): 0 checked boxes, age Min "", "Kohorte: 35 Fälle" (unfiltered total for forscher1).

### UIR-DEPLOY-002

**Result: not testable**

Reason (host access): steps 1–2 run on the deployment host (`grep … EMD.container`, edit `~/EMD/settings.yaml`, `systemctl --user restart EMD`). The agent has no Docker/host access in this session; the local container was started by the operator without environment variables (`docker run … -v emd-registry-vol:/data <digest>`), but the timeout change cannot be applied. Tester: EMD-accept.

### UIR-DEPLOY-003

**Result: not testable**

Reason (host access): requires emptying the volume and starting the service on the host, then `ls ~/EMD`. Not executed. Related observation from the start of this run (fresh volume): Verwaltung listed 7 users admin, diz_manager, epidemiologe, forscher1, forscher2, kliniker, klinikleitung (UIR-ADMIN-002) and admin's Startseite showed 6 centre cards — this is evidence for steps 3–4 on the image's first start, not a full execution. Tester: EMD-accept.

### UIR-DEPLOY-005

**Result: not testable**

Reason (deployment): per the operator's rule, items whose expectation depends on HTTPS / reverse proxy / production origin are checked by a tester on EMD-accept. The expectation ("all requests go to http://<host>:3000/…") concerns the deployed origin, and step 1 needs another machine. Local note: on `127.0.0.1:3313` SPA and API are served from one origin (all requests in this run went to `http://127.0.0.1:3313/api/…`).

### UIR-DEPLOY-012

**Result: not testable**

Reason (deployment): per the operator's rule. The behaviour depends on `auth.refreshCookieSecure` and plain HTTP on a non-localhost host; 127.0.0.1 is a secure context for the browser, so the documented failure mode cannot occur locally, and changing the setting needs host access. Tester: EMD-accept.

### UIR-DEPLOY-018

**Result: not testable**

Reason (host access): requires reading the host's settings.yaml and restarting the container. Partial evidence in this run: saving "CRT kritischer Schwellenwert" via Einstellungen was reflected immediately by `/api/settings` and the app (UIR-AGG-008, UIR-CASE-027); persistence across a restart was not tested.

### UIR-DEPLOY-019

**Result: not testable**

Reason (host access): requires listing the host volume and restarting the container. The feedback dialog itself is covered by the FEEDBACK items.

### UIR-DEPLOY-020

**Result: not testable**

Reason (host access): the restart of `emd-registry` would have to be run by the operator; the agent cannot reach Docker from its sandbox. Tester / operator: restart the container while logged in and click "Kohortenbildung".

### UIR-DEPLOY-021

**Result: not testable**

Reason (host access): reading `org.opencontainers.image.version` needs `docker inspect` on the host. Related evidence: `healthz` reported version 1.21.0 for the round digest (header). The dialog's "Version" line is read in the FEEDBACK items. Tester: compare on EMD-accept.

### UIR-DEPLOY-008

**Result: pass**

Steps: fetched `/` (instead of view-source) and parsed the `<script>` tags; fetched `/theme-init.js`; deleted `localStorage['emd-theme']`, reloaded (session kept), clicked "Design"; read console messages for CSP violations after reloads with console tracking active.
Observed: scripts `src="/theme-init.js"` (inline length 0) and `type="module" crossorigin src="/assets/index-Ceq1wCVk.js"` (inline length 0); `/theme-init.js` → 200; menu items "Hell:false, Dunkel:false, System:true"; `read_console_messages` with pattern "Content Security Policy|CSP|Refused to|EvalError" → none (tracking verified with a marker message). Response header CSP: `default-src 'self';script-src 'self';style-src 'self' 'unsafe-inline';img-src 'self' data: blob:;connect-src 'self';frame-ancestors 'self';base-uri 'self';font-src 'self' https: data:;form-action 'self';object-src 'none';script-src-attr 'none'`.
Note (operator rule): this CSP is set by the app itself (helmet), so the local container serves the same policy; any reverse-proxy headers on EMD-accept are not covered here.

### UIR-DEPLOY-009

**Result: review**

Steps: the first painted frame cannot be captured with the extension tooling (no frame-level screenshots of a hard reload).
Observed (code/DOM level): `/` contains `<script src="/theme-init.js">` inside `<head>`, without `defer`/`async` (blocking, runs before body rendering); the script (565 bytes) reads the stored theme. During the run, switching to "Dunkel" (UIR-AGG-018, UIR-COH-030) and navigating with full page loads showed no flash in the screenshots taken after load — not evidence for the first frame.
Why review: Expected is purely visual (first painted frame on 5 hard reloads); tester to judge.

### UIR-DEPLOY-011

**Result: review**

Steps: logged in as forscher1; inspected cookies from JS (`document.cookie`) instead of DevTools; set `emd-token` in sessionStorage to an invalid value; clicked "Startseite" (SPA navigation made no API call — data cached), therefore reloaded the page with network tracking active.
Observed: `document.cookie` lists only "emd-csrf" → emd-refresh is HttpOnly, emd-csrf is not. Network after reload: 8 data/auth GETs 401, then exactly one `POST /api/auth/refresh` 200, then the data GETs retried with 200; page stays on `/` (no redirect to /login).
Not observable with the tooling: SameSite=Strict and Path=/api/auth/refresh of emd-refresh, Path=/ of emd-csrf (DevTools Application → Cookies needed).
Side observation (not judged): after this refresh the greeting reads "Willkommen, forscher1." instead of "Willkommen, Anna Müller." — `/api/auth/users/me` (401 in the first wave) is not repeated after the refresh.
Why review: the operator rule keeps cookie attributes of the production environment for EMD-accept; the app-set attributes SameSite/Path need DevTools — tester to confirm.

### UIR-DEPLOY-013

**Result: pass**

Steps: opened `/analysis?tab=trajectories` and reloaded; opened a case URL `/case/pat-uka-003` and reloaded.
Observed: after reload "Verläufe" `aria-selected`; `fetch('/analysis?tab=trajectories')` and `fetch('/case/pat-uka-003')` → 200; case reload renders `h1` "EM-UKA-0003"; neither response nor page contains "404"/"No built frontend".

### UIR-DEPLOY-014

**Result: pass**

Steps: on the container (not Vite) as forscher1, Analyse → Verläufe; "Diagramm-Anzeige" → "Individuelle Kurven" (already on) and "Streupunkte" enabled (label clicks); console and DOM inspection.
Observed: panels "Rechtes Auge (OD)" 394 circles / 19 paths, "Linkes Auge (OS)" 391 / 24, "OD + OS kombiniert" 674 / 39; 0 `<canvas>` in each panel; 0 `.js-plotly-plot`/`.gl-canvas`; loaded scripts only `theme-init.js`, `index-Ceq1wCVk.js`; console: no EvalError/CSP violation. The `container-smoke.sh` "no Plotly chunk" check was not run (host/repo script).

### UIR-DOCQ-001

**Result: pass**

Steps: as admin opened /doc-quality; clicked "Zeitraum"; clicked it again.
Observed (DOM): initially no "Zeitraum:" label and no preset buttons, button background white. After the click: label "Zeitraum:", buttons "Letzte 3 Monate", "Letzte 6 Monate", "Letztes Jahr", "Gesamter Zeitraum" (active), "Benutzerdefiniert"; "Zeitraum" button classes `bg-blue-50 border-blue-300 text-blue-700` (computed `oklch(0.97 0.014 254.604)`). After the second click: label and presets gone, blue classes removed.

### UIR-DOCQ-002

**Result: pass**

Steps: admin /doc-quality → "Zeitraum"; clicked each preset; "Benutzerdefiniert"; Von 2024-11-25, Bis 2025-11-25; then Bis 2025-05-25 (set via `form_input` on the date inputs).
Observed (DOM): active preset has the blue class each time; "Grundgesamtheit" 3 Monate 1, 6 Monate 2, Letztes Jahr 53, Gesamter Zeitraum 245. Benutzerdefiniert: "Von:" 2026-10-26, "Bis:" 2026-11-25 (last 30 days), both inputs `max="2026-11-25"` (today) — Bis cannot be later than today. Custom 2024-11-25…2025-11-25: Grundgesamtheit 103 (< 245); Beobachtungen per centre 845, 739, 198, 105, 86, 104 (Σ 2077) vs Gesamter Zeitraum 985, 1000, 979, 1133, 2117, 1957 (Σ 8171); Bis 2025-05-25 → 462, 419, 123, 79, 64, 80 (Σ 1227, shrinks).
Side observation (not judged): in the custom range the Vollzähligkeit card shows "100%" while the table's per-centre Vollzähligkeit badges read e.g. "10%", "9%" (screenshot); the table row order also changes with the range.

### UIR-DOCQ-004

**Result: pass**

Steps: /doc-quality → "Zeitraum" → "Letzte 6 Monate"; "Benutzerdefiniert"; "Gesamter Zeitraum".
Observed (DOM): badge span `rounded-full bg-blue-100` "Letzte 6 Monate" next to "Benchmarking der Dokumentationsqualität über alle Zentren" (zoom screenshot); after "Benutzerdefiniert" the badge reads "2026-10-26 – 2026-11-25"; after "Gesamter Zeitraum" no badge span.

### UIR-DOCQ-008

**Result: pass**

Steps: admin /doc-quality, "Alle Zentren"; read the four titles and the ℹ `title` attributes (native tooltips are not captured by extension screenshots).
Observed (DOM): "Vollzähligkeit: Anteil der im gewählten Zeitraum aktiven Patient:innen … Zähler und Nenner folgen dem Zeitfilter."; "Vollständigkeit: Anteil der Beobachtungen im gewählten Zeitraum, die einen Messwert enthalten …"; "Plausibilität: Anteil der Messwerte (Visus, CRT, Augeninnendruck) im gewählten Zeitraum, die innerhalb der definierten Plausibilitätsbereiche liegen."; "Gesamtbewertung: gewichteter Gesamtscore aus Vollzähligkeit (40 %), Vollständigkeit (30 %) und Plausibilität (30 %)."

### UIR-DOCQ-010

**Result: pass**

Steps: admin /doc-quality ("Alle Zentren"), inspected the four KPI cards.
Observed (DOM): lines per card — "Vollzähligkeit | 14% | 245 Patienten | Vollzähligkeit | Zielwert: 80%"; "Vollständigkeit | 97% | 245 Patienten | Vollständigkeit (Ø) | Zielwert: 80%"; "Plausibilität | 100% | 245 Patienten | Plausibilität (Ø) | Zielwert: 80%"; "Gesamtbewertung | 65% | 245 Patienten | Gesamtbewertung (Ø) | Zielwert: 80%". "… Patienten" font-size 14px; each card has a width-styled progress bar; no "Schwellenwert" text.

### UIR-DOCQ-011

**Result: pass**

Steps: admin Startseite → DATENVOLLZÄHLIGKEIT; /doc-quality "Gesamter Zeitraum" → Vollzähligkeit card; "Zeitraum" → "Letztes Jahr"; read the ℹ title.
Observed (DOM): Startseite "14 %" with "245 / 1775 Patienten"; doc-quality card "14%" / "245 Patienten" (equal). Letztes Jahr: "100%" / "53 Patienten" (≤ 245). ℹ text ends with "Zähler und Nenner folgen dem Zeitfilter."

### UIR-DOCQ-007

**Result: pass**

Steps: admin /doc-quality; looked above the KPI cards; opened a centre (UKL via row; UKA via the header dropdown); "← Alle Zentren".
Observed (DOM): overview "Grundgesamtheit: 245"; in the UKL and UKA detail 0 elements containing "Grundgesamtheit" (the detail shows "45 Patienten / 985 Beobachtungen" chips instead); after "← Alle Zentren" "Grundgesamtheit: 245" again.

### UIR-DOCQ-009

**Result: pass**

Steps: admin /doc-quality, read the ℹ title next to "Gesamtbewertung"; selected UKA in the header dropdown (also UKL via the row); computed the weighted score.
Observed (DOM): title text exactly as expected. UKA cards 14 % / 90 % / 100 % → 0.4·14 + 0.3·90 + 0.3·100 = 62.6, card "63%" (±1 %). UKL 25 / 100 / 100 → 70.0, card "70%".

### UIR-DOCQ-015

**Result: pass**

Steps: admin /doc-quality ("Alle Zentren"); clicked the first table row (UKL, last cell "Details →"); read the top of the content and the dropdown; "← Alle Zentren", then UKA in the header dropdown.
Observed (DOM): chart/table replaced by the detail panel; breadcrumb "← Alle Zentren / UKL", heading "Zentrumsdetails — UKL", header select value "UKL". After going back and choosing UKA: breadcrumb "← Alle Zentren / UKA", heading "Zentrumsdetails — UKA" (screenshot `ss_444351s74`).

### UIR-DOCQ-019

**Result: pass**

Steps: admin /doc-quality, "Alle Zentren", "Gesamter Zeitraum"; "Bericht exportieren"; read the file.
Deviation (tooling/safety): no file saved; Blob and name captured via JS hooks.
Observed: name `doc-quality-report-2026-11-25.csv`; line 1 `"Zentrum","Patienten","Beobachtungen","Vollzähligkeit (%)","Vollständigkeit (%)","Plausibilität (%)","Gesamtbewertung (%)"`; 6 lines UKL 45/985/25/100/100/70, UKC 45/1000/14/100/100/66, UKM 45/979/13/100/100/65, UKG 45/1133/11/100/100/64, UKA 35/2117/14/90/100/63, UKT 30/1957/11/91/100/62 — identical to the table rows and badges.

### UIR-DOCQ-012

**Result: pass**

Steps: admin /doc-quality ("Gesamter Zeitraum") Plausibilität 100 %; /settings → "Plausibilitätsbereiche" → "CRT Maximum (µm)" 300 → "Speichern" of that card; sidebar "Dokumentationsqualität"; restored 800 (`/api/settings`: crtMax 800).
Observed (DOM): Plausibilität card "80%" (from 100 %), Gesamtbewertung 65 % → 59 %; per-centre Plausibilität badges UKL 79 %, UKC 82 %, UKM 78 %, UKG 79 %, UKA 81 %, UKT 80 % (all were 100 %).
Note: again no "Einstellungen gespeichert" banner text was found after "Speichern" (see UIR-SET-003).

### UIR-FEEDBACK-002

**Result: pass**

Steps: admin /analysis (default tab Aggregiert); clicked the amber "Problem melden" tab; waited 4 s for `[role=dialog]`.
Observed (DOM): dialog "Problem melden" with `<img src="data:image/png;base64,…">`, rendered height 128 px, natural 1612×1057, `object-fit: cover`, `object-position: 50% 0%` (top-cropped); zoom of the preview shows the Analyse header area ("Kohortenanalyse", count line, ZENTRUM chips, tabs) without the sidebar, dialog or dark overlay.
Additional observation (first attempt, not the nominal route): on `/analysis?tab=trajectories` with "Individuelle Kurven" and "Streupunkte" enabled, clicking the tab froze the renderer for > 30 s (extension click timed out) and the dialog then opened **without** any screenshot preview. Tester: check the Verläufe tab with heavy layers enabled.

### UIR-FEEDBACK-003

**Result: pass**

Steps: /analysis → "Problem melden" → read the grey info line; also seen on `/analysis?tab=trajectories` (screenshot `ss_6626266ub`).
Observed (DOM): "Seite: Analyse | Version: v1.21.0" — v1.21.0 equals the image version (healthz 1.21.0); the Expected text's "v1.20.2" is the example from the time of writing. With `?tab=trajectories` the line also reads "Seite: Analyse".

### UIR-FEEDBACK-005

**Result: pass**

Steps: opened the dialog (on /analysis instead of the Startseite — same component), waited ≥ 2 s; typed "x" without clicking; Ctrl+A, Delete; typed a single space.
Observed (DOM): `document.activeElement` = the textarea; "Absenden" `disabled=true`; after "x" `disabled=false`; after clearing `true`; with value " " `true`.

### UIR-FEEDBACK-004

**Result: pass**

Steps: opened `/case/pat-uka-003` (direct URL instead of clicking a cohort row), "Problem melden", read "Seite:", Escape; /cohort, same; sidebar user chip → /account, same.
Observed (DOM): "Seite: Vollständige Fallansicht (pat-uka-003) | Version: v1.21.0"; "Seite: Kohortenbildung | Version: v1.21.0"; "Seite: /account | Version: v1.21.0" (raw path).

### UIR-FEEDBACK-008

**Result: pass**

Steps: admin /cohort → "Problem melden" (≥ 3 s); typed "Testmeldung"; clicked "Absenden"; polled the dialog every 250 ms for 3 s without other interaction.
Observed (DOM): at ~0.7 s the dialog text is "Problem melden | Problem wurde gemeldet. Vielen Dank!" with a check icon (zoom: large green check); last sample with dialog at 2.42 s, first without dialog at 2.67 s (≈ 2 s after the success state appeared).
State change: one issue report "Testmeldung" (user admin, page Kohortenbildung).

### UIR-FEEDBACK-011

**Result: pass**

Steps: admin /cohort → sidebar "English"; read the tab; opened the dialog (≥ 3 s); read title, info line, label, placeholder, button; Escape; "Deutsch"; reopened.
Observed (DOM): tab text "Report Issue"; dialog title "Report Issue"; info "Page: Cohort Builder | Version: v1.21.0"; label "Describe the issue:"; placeholder "What did you notice? What should be improved?"; button "Submit". After "Deutsch": tab "Problem melden", title "Problem melden", "Seite: Kohortenbildung | Version: v1.21.0", button "Absenden". (Version is the deployed v1.21.0; Expected's v1.20.2 is the example of the time of writing.)

### UIR-FEEDBACK-001

**Result: pass**

Steps: as forscher1 visited `/`, `/cohort`, `/analysis`, `/case/pat-uka-005`, `/quality`; as admin `/settings`, `/admin`, `/audit`; logged out and checked `/login`.
Observed (DOM): on each authenticated page a `position: fixed` button "Problem melden" with an `svg` icon, background `oklch(0.769 0.188 70.08)` (amber), right offset 0 px, vertical centre 529 of 1057 px (mid-height). On `/login` no such button.

### UIR-FEEDBACK-010

**Result: fail**

Steps: as forscher1 on `/case/pat-uka-005` → "Problem melden" (≥ 3.5 s, "Seite: Vollständige Fallansicht (pat-uka-005)") → "Exporttest" → "Absenden"; logged out, as admin /settings → card "Issues exportieren" ("2 gemeldete(s) Problem(e)") → amber "Issues exportieren".
Deviation (tooling/safety): no file saved; Blob and name captured via JS hooks.
Expected: "… the last entry has page 'Vollständige Fallansicht (<caseId>)', user 'forscher1', an ISO timestamp, description 'Exporttest', a screenshot starting with 'data:image/png;base64,' and appVersion '1.20.2'. The button is disabled when the count is 0."
Observed: name `emd-issues-2026-11-25.json`; top-level `{"issues": [2 entries]}`; last entry keys `id, timestamp, user, page, description, appVersion` — page "Vollständige Fallansicht (pat-uka-005)", user "forscher1", timestamp "2026-11-25T15:04:28.542Z", description "Exporttest", appVersion "1.21.0" (deployed version) — **no `screenshot` field**. The first entry (admin, page "Kohortenbildung", UIR-FEEDBACK-008) has a screenshot of 200 630 characters.
Fail reason: the report from the case page was stored without screenshot (compare UIR-FEEDBACK-002: no preview on the heavy Verläufe page). The "disabled at 0" clause could not be checked (count 2). Tester: reproduce manually from a case page.

### UIR-LAND-002

**Result: not testable**

Reason (tooling): the extension cannot set DevTools network throttling; on 127.0.0.1 the FHIR bundles load within the first navigation wait, so "Daten werden geladen..." is not observable. Not emulated by delaying fetch in JS (would change the app's behaviour). Tester: run with DevTools "Slow 3G".

### UIR-LAND-003

**Result: pass**

Steps: logged in as forscher1 (re-created with Vorname Anna, Nachname Müller, see state changes) — UIR-AUTH-006 and later logins; read h1 and the next line.
Observed (DOM): `h1` "Willkommen, Anna Müller."; next line "Klinischer Demonstrator — Datenübersicht" (also on admin: "Willkommen, System Administrator.").
Side observation: after a silent token refresh with an expired access token (UIR-DEPLOY-011) the same page showed "Willkommen, forscher1." until the next full login.

### UIR-LAND-004

**Result: pass**

Steps: admin, DE, read the caption above "Willkommen"; switched to EN via the sidebar language button and read again (back to DE afterwards).
Observed (DOM): DE "KLINISCHER DEMONSTRATOR · MITTWOCH, 25. NOVEMBER 2026"; EN "CLINICAL DEMONSTRATOR · WEDNESDAY, NOVEMBER 25, 2026" (CSS uppercase; today = Wednesday 25 Nov 2026).

### UIR-LAND-005

**Result: pass**

Steps: admin (DE) read the tile row; switched to EN, read the measurements value.
Observed (DOM): exactly four tiles "6 | Angeschlossene Zentren | 6 online", "245 | Pseudonymisierte Fälle | FHIR-Bundles", "8.171 | Messwerte gesamt | LOINC-Beobachtungen", "129 | OCT-Aufnahmen | modalitätenübergreifend"; EN values "6, 245, 8,171, 129" (comma thousands separator), labels "Connected Centers", "Pseudonymized Cases", "Total Measurements", "OCT Images".

### UIR-LAND-007

**Result: pass**

Steps: admin Startseite, card "DATENVOLLZÄHLIGKEIT"; read percentage, sub-text and the progressbar attributes.
Observed (DOM): text "DATENVOLLZÄHLIGKEIT | 14 % | 245 / 1775 Patienten"; `[role=progressbar]` `aria-valuenow="14"`, `aria-valuemax="100"`; bar background and the "14 %" text `oklch(0.62 0.16 25)` (coral/red) — correct band for < 25 %. The ≥ 50 % / 25–49 % colours were not reachable with this data.

### UIR-LAND-008

**Result: pass**

Steps: admin (DE), read the `title` of the (i) icon next to "DATENVOLLZÄHLIGKEIT" (native tooltip not captured by extension screenshots).
Observed (DOM): "Vollzähligkeit: Anteil der Patient:innen mit Daten im System an allen registrierten Patient:innen (inkl. noch ohne Messwerte). Dieselbe Definition wird auf der Seite „Dokumentationsqualität“ verwendet." — starts with the expected sentence.

### UIR-LAND-017

**Result: pass**

Steps: logged in as forscher1 after a logout (UIR-AUTH-017 step 4); read the right-rail tile.
Observed (DOM): "WEITERMACHEN | Noch keine kürzlichen Aktivitäten" and no clickable entries (same on forscher1's first login in UIR-AUTH-008 and for admin after re-login in this section).

### UIR-LAND-021

**Result: pass**

Steps: admin (DE) read the header of the centre tile; switched to EN and read again.
Observed (DOM): DE heading "Angeschlossene Zentren und Standorte", subtitle "Übersicht der verfügbaren Datengrundlage je Zentrum", badge "Alle aktiv" with background `oklch(0.95 0.04 145)` (green). EN "Connected Centers and Locations", "Overview of available data basis per center", badge "All live".

### UIR-LAND-009

**Result: pass**

Steps: admin Startseite, clicked "Kohortenbildung" (button in the page header, not the sidebar link).
Observed (DOM): `location.pathname` "/cohort"; heading "Filterkriterien" present.

### UIR-LAND-010

**Result: pass**

Steps: admin Startseite; console tracking with a marker; hovered "Export" 1.2 s; clicked it.
Observed (DOM): button `disabled`, opacity 0.5 (dimmed, zoom), cursor `not-allowed`, `title="Funktion noch nicht verfügbar"` (native tooltip; not captured by screenshots); after the click `location.pathname` "/"; `read_console_messages` (errors) → none.

### UIR-LAND-020

**Result: pass**

Steps: admin /cohort; inspected the sidebar; clicked "Startseite".
Observed (DOM): on /cohort "Kohortenbildung" `aria-current="page"`, font-weight 600; "Startseite" weight 500, no aria-current. After the click: `/`, h1 "Willkommen, System Administrator."; "Startseite" `aria-current="page"`, weight 600, inner left bar element background `oklch(0.55 0.12 195)` (teal); "Kohortenbildung" weight 500, no bar.

### UIR-LAND-016

**Result: pass**

Steps: admin (fresh login, empty recent list) → Datenqualität (`/quality?crt=implausible` from UIR-LAND-019) → clicked case EM-UKA-0001 (detail opened) → sidebar "Analyse" → "Startseite"; clicked the pseudonym entry.
Observed (DOM/screenshot): tile rows "Analyse / Analyse" and "EM-UKA-0001 / Datenqualität" (2 entries, ≤ 5). Click → URL `/quality`, no case detail heading, placeholder "Fall auswählen, um Datenqualität zu prüfen" (not pre-selected).

### UIR-LAND-019

**Result: pass**

Steps: admin Startseite → "Prüfen" on "Therapie-Abbrecher"; read URL and filter panel; back to `/` → "Prüfen" on "Unplausible CRT-Werte".
Observed (DOM): step 2 URL `/quality?therapy=breaker`, filter panel open, select THERAPIESTATUS "Therapieabbrecher" (others "Alle"), list "182 gefiltert / 245 Fälle" (182 entries). Step 3 URL `/quality?crt=implausible`, CRT-WERT "Unplausibel (> 400 µm)", THERAPIESTATUS "Alle", list "98 gefiltert / 245 Fälle" (= the 98 cases of the "Unplausible CRT-Werte" preset in UIR-COH-016).

### UIR-NAV-003

**Result: pass**

Steps: admin; "Analyse"; compared Analyse, Kohortenbildung, Startseite; "Kohortenbildung"; compared again.
Observed (DOM): on /analysis "Analyse: fw=600 bg=oklch(0.975 0.004 90) icon=oklch(0.55 0.12 195) bar=oklch(0.55 0.12 195)", the other two "fw=500 bg=transparent icon=oklch(0.42 0.012 255) bar=-". On /cohort the accent values are on "Kohortenbildung", "Analyse" back to fw 500 / grey icon / no bar.

### UIR-NAV-010

**Result: pass**

Steps: admin, German UI; read the globe button; clicked it; clicked it again. A random `window` marker was set before to detect reloads.
Observed (DOM): label "English"; after click sidebar "Home, Cohort Builder, Analysis, Data Quality, Documentation Quality", caption text "Clinical Demonstrator" with `text-transform: uppercase` (→ CLINICAL DEMONSTRATOR), button "Deutsch"; marker unchanged (no reload). After the second click "Startseite, Kohortenbildung, Analyse, Datenqualität", button "English", marker unchanged.

### UIR-NAV-001

**Result: pass**

Steps: as forscher1 "Analyse" → "Verläufe"; scrolled the content with the mouse wheel (2×10 ticks); measured the aside.
Observed (DOM): scroll container `MAIN.flex-1 overflow-auto` scrollTop 86 (content scrolled to its end — the page is only slightly taller than the viewport at this window size); `<aside>` top 0, width 232 px; logo at y 32, "EyeMatics" at y 16, "Klinischer Demonstrator" (CSS uppercase) at y 34 — still visible. English caption seen in UIR-NAV-010 ("Clinical Demonstrator").

### UIR-NAV-009

**Result: pass**

Steps: as forscher1 on the Startseite (via the /doc-quality redirect, UIR-NAV-005); typed `/case/unknown-id`; read the page; clicked "Zurück".
Observed (DOM): text "Fall nicht gefunden." (colour `oklch(0.551 0.027 264.364)`, grey), button "Zurück" (`oklch(0.546 0.245 262.881)`, blue link style); sidebar intact, no error screen. "Zurück" → `/`, "Willkommen, Anna Müller.".

### UIR-NAV-014

**Result: fail**

Steps: as forscher1 read the bottom sidebar row; hovered (title) and clicked it.
Expected: "The row shows the teal circle 'FO', the username 'forscher1' and the role 'Researcher' (CSS-capitalised); the tooltip reads 'Konto'; clicking changes the URL to /account and renders the page headed 'Konto' with 'forscher1 · researcher' beneath it."
Observed (DOM): row elements "FO" (background `oklch(0.94 0.04 195)`, teal tint), "forscher1", "researcher" (`text-transform: capitalize`); button `title="Konto"`. After the click `/account`, `h1` "Konto", next line **"Anna Müller · Researcher"** (display name instead of the username).
Fail reason: the sub-line differs from the expected "forscher1 · researcher". Possibly an intended change (display name) not reflected in the registry — tester to decide.

### UIR-NAV-002

**Result: pass**

Steps: read the "FORSCHUNG" group as forscher1, kliniker, admin (and diz_manager, klinikleitung during UIR-NAV-004).
Observed (DOM, group label text "Forschung" with CSS uppercase): forscher1 ["Startseite","Kohortenbildung","Analyse","Datenqualität"]; kliniker same 4; admin ["Startseite","Kohortenbildung","Analyse","Datenqualität","Dokumentationsqualität"]; diz_manager and klinikleitung same 5.

### UIR-NAV-004

**Result: pass**

Steps: inspected the group as forscher1, kliniker; as diz_manager, klinikleitung and admin clicked "Dokumentationsqualität".
Observed (DOM): forscher1/kliniker: 4 items, no "Dokumentationsqualität". diz_manager, klinikleitung, admin: it is the 5th item; click → `/doc-quality`, `h1` "Dokumentationsqualität", KPI cards (Vollzähligkeit …) rendered (diz_manager sees only UKM, screenshot).

### UIR-NAV-005

**Result: pass**

Steps: typed `/doc-quality` as forscher1, kliniker and diz_manager.
Observed (DOM): forscher1 → `location.pathname` "/" with the Startseite heading; kliniker → "/" ("Willkommen, Markus Fischer.", KPI "Angeschlossene Zentren"); diz_manager → "/doc-quality", `h1` "Dokumentationsqualität".

### UIR-NAV-006

**Result: pass**

Steps: read the sidebar below "Forschung" as admin, forscher1 and diz_manager.
Observed (DOM): admin second group label "Verwaltung" (CSS uppercase → VERWALTUNG) with links "Protokoll", "Verwaltung", "Einstellungen" in that order. forscher1: only the "Forschung" group (4 links). diz_manager: only "Forschung" (5 links incl. Dokumentationsqualität), no Protokoll/Verwaltung/Einstellungen.

### UIR-NAV-015

**Result: pass**

Steps: as klinikleitung checked the sidebar on Startseite, Kohortenbildung, Analyse, Datenqualität; on Analyse typed "EM-UKA-0", ArrowDown ×2, Enter; as forscher1 typed "EM-UKC-0" (done before, UIR-NAV-014 session); dark mode ("Dunkel") repeated step 2 as klinikleitung; as admin read the audit rows (`/api/audit`).
Observed (DOM): "Fall öffnen (Pseudonym)" input present on `/`, `/cohort`, `/quality`, `/analysis`. Suggestion `[role=listbox]` `position: absolute`, `z-index 30`, `max-height 256px`, `overflow-y: auto`, 35 options; highlighted "EM-UKA-0002" → Enter → `/case/pat-uka-002`, h1 "EM-UKA-0002", field value "". forscher1 "EM-UKC-0" → listbox "Kein Fall gefunden" (zoom `screenshot-…-182`). Dark: input text `oklch(0.95 0.005 90)` on `oklch(0.22 0.012 255)`, list background dark with light options (zoom `screenshot-…-189`; legibility visual). Audit: 3 `case_search` events (`POST /api/audit/events/view-open`, body `{"name":"case_search","cohortHash":null,"filter":{"queryLength":8,"matchCount":35}}` resp. `matchCount 0` for forscher1) — no typed text stored.
Side observation (dark mode, not judged here): the purple diagnosis pill on the case page stays on a white background in dark mode (zoom `screenshot-…-189`).

### UIR-QUAL-001

**Result: pass**

Steps: admin /quality ("Grundgesamtheit: 245", "245 Fälle"); "Kohorte" → saved search "UKA-Kohorte" (35 cases); observed; "Alle Fälle" again (also after reload in UIR-QUAL-002).
Observed (DOM): with UKA-Kohorte 35 list entries, all `EM-UKA-*`; "Grundgesamtheit: 35"; tiles "34 / 35 Ungeprüft", "1 / 35 In Bearbeitung", "0 / 35 Geprüft"; "35 Fälle". "Alle Fälle" → 245 / tiles over 245 (initial values "244 / 245", "1 / 245", "0 / 245").

### UIR-QUAL-002

**Result: pass**

Steps: /quality with "Alle Fälle"; selected "UKA-Kohorte"; opened EM-UKA-0003 (CRT 409/411 µm) and unticked "CRT > 400 µm (kritisch)"; reloaded, reselected the cohort and the case; re-ticked.
Observed (DOM): "Alle Fälle": card text "Wählen Sie oben eine Kohorte, um deren Qualitätsprüfungen zu konfigurieren.", no checkboxes. Cohort: checkboxes "Kein Visus dokumentiert", "Keine CRT dokumentiert", "Keine Injektionen dokumentiert", "CRT > 400 µm (kritisch)", "Visus < 0.1 (kritisch)", "Sprung > 0.3" (all checked). Before unticking: 2 rows with "auffällig: CRT > 400 µm"; after: 0. After reload + reselect: "CRT > 400 µm (kritisch): false", 0 such rows. Re-tick → immediately 2 rows "Central Retinal Thickness | 2024-10-03 | 409 µm | auffällig | auffällig: CRT > 400 µm" and "… 2025-09-05 | 411 µm …".

### UIR-QUAL-015

**Result: pass**

Steps: /quality — right column placeholder (seen in UIR-LAND-016); clicked EM-UKA-0003 in the list.
Observed (DOM): header card "EM-UKA-0003 …"; second card with tab "Zu prüfende Messwerte" (and "OCT-Aufnahmen 3"); table headers `Parameter, Datum, Wert, Status, Annotation, Aktion`.

### UIR-QUAL-017

**Result: pass**

Steps: /quality → EM-UKA-0003; read the top card; "Vollständige Fallansicht" (click verified in UIR-CASE-002 on the same case).
Observed (DOM): "EM-UKA-0003 | Vollständige Fallansicht | Fortschritt: 0 / 89 beurteilt | 65 Alter | Diagnose: AMD, I25.1 | Zentrum: Universitätsklinikum Aachen | Therapieabbruch/-unterbrechung: Therapieunterbrecher (273d) | Messwerte gesamt: 89 | In der vollständigen Fallansicht können Sie diesen Fall mit einer Kohorte vergleichen. | Von Analysen ausschließen". The button's `aria-describedby` text: "Einzelfallansicht mit Verläufen und Vergleich mit einer Kohorte öffnen" (hover/focus tooltip; not captured visually). Click → `/case/pat-uka-003`, h1 "EM-UKA-0003" (UIR-CASE-002).

### UIR-QUAL-024

**Result: pass**

Steps: /quality → EM-UKA-0003; scrolled below the table to the legend line (pills "Offen", "bestätigt", "10 auffällig"); read the ℹ titles.
Observed (DOM): titles "Noch nicht geprüft.", "Wert wurde als korrekt bestätigt.", "Vom System als auffällig erkannt (Schwellenwert über-/unterschritten oder Wert fehlt) – noch nicht beurteilt." Row pills seen in this run: "Offen", "auffällig" (this case), "bestätigt" (UIR-QUAL-026), "fehlt" (UIR-QUAL-023).

### UIR-QUAL-027

**Result: pass**

Steps: EM-UKA-0003 (the only case with an open flag, i.e. what `/quality?status=flagged` lists); counted cards and Aktion buttons; expanded "Fallstatus & Prüfprotokoll" (a `<details>`).
Observed (DOM): detail column cards: "EM-UKA-0003" (header), "Zu prüfende Messwerte" (review), "Fallstatus & Prüfprotokoll" (collapsed). All 89 rows' Aktion cells: "Bestätigen + Fehler melden"; no "Behoben" text anywhere in main; 0 `<select>` in the table. Expanded log: "1 Einträge | Als geprüft markieren | Visual acuity (2023-11-12) — als Fehler markiert · Unplausibel | gemeldet von admin · 25.11.2026 | Nur-Lese-Protokoll. …". Judged rows (reset icon only) are covered in UIR-QUAL-026.
Note: the case was opened via the list rather than via `?status=flagged`; the parameter itself is checked in UIR-QUAL-012.

### UIR-QUAL-020

**Result: pass**

Steps: /quality → EM-UKA-0003 (tab pill "3"); clicked "OCT-Aufnahmen"; then "Zu prüfende Messwerte".
Observed (DOM): OCT tab: no table, image viewer "OCT-Aufnahmen (3)" with 3 thumbnails + main image (4 `<img>`); back: table with 89 rows.

### UIR-QUAL-022

**Result: pass**

Steps: /quality → EM-UKA-0002; read the header; measured the Aktion cell and button x of clean rows; clicked "Bestätigen" on row 1; flagged row 4 with "Sonstiger Fehler".
Observed (DOM): headers `Parameter, Datum, Wert, Status, Annotation, Aktion`; Aktion cell x 1651 px on every row before and after both status changes; column widths `200,120,100,140,281,140` identical throughout. (The first button inside a judged row moves from 1663 to 1705 px because it is then the single reset icon, right-aligned within the unchanged cell.)

### UIR-QUAL-025

**Result: pass**

Steps: EM-UKA-0002 "Fortschritt: 0 / 19 beurteilt"; "Bestätigen" on rows 1 and 2; flag on row 3 → "Duplikat" → submit.
Observed (DOM): "Fortschritt: 1 / 19", "Fortschritt: 2 / 19 beurteilt" after the two confirmations; after the flag still "Fortschritt: 2 / 19 beurteilt".

### UIR-QUAL-029

**Result: pass**

Steps: EM-UKA-0002, red flag (title "Fehler melden") on row 3; observed the dialog; clicked the disabled submit; opened the select (keyboard), chose "Duplikat", submitted; expanded "Fallstatus & Prüfprotokoll".
Observed (DOM): dialog "Fehler kennzeichnen | Parameter: Visual acuity (2023-12-25) | Wert: 0.45 decimal | Fehlerart"; select "Bitte auswählen..."; submit `disabled=true` — clicking it kept the dialog open; options `Unplausibler Wert, Fehlender Wert, Duplikat, Formatfehler, Sonstiger Fehler`. After submit: row Annotation "Duplikat"; log "Visual acuity (2023-12-25) — als Fehler markiert · Duplikat | gemeldet von admin · 25.11.2026".

### UIR-QUAL-030

**Result: pass**

Steps: EM-UKA-0002, flag on a clean row → "Sonstiger Fehler" → "Fehler melden"; inspected the Annotation cells.
Observed (DOM): flagged row Annotation "Sonstiger Fehler" in a span `text-red-600 bg-red-50 border-red-200` (red badge), `white-space: normal`, width 127 px inside a 281 px cell; unflagged row "—" (`text-gray-400`). Aktion cell position unchanged (UIR-QUAL-022).
Not executed: narrowing the window to ~1100 px (the extension's window-resize tool was not used); wrapping onto a second line was therefore not observed visually.

### UIR-QUAL-031

**Result: pass**

Steps: EM-UKA-0002, clean row 6 (Visual acuity 2024-04-04): flag → "Duplikat" → submit; "Bestätigen" on the same row; "Bestätigen" on clean row 7 (CRT 2024-04-04); read the log.
Observed (DOM): row 6 "Visual acuity | 2024-04-04 | 0.44 decimal | bestätigt | Duplikat"; row 7 "Central retinal thickness | 2024-04-04 | 271 µm | bestätigt | —" (no 'confirmed' text); log lines "Visual acuity (2024-04-04) — als korrekt bestätigt · Duplikat" and "Central retinal thickness (2024-04-04) — als korrekt bestätigt".

### UIR-QUAL-009

**Result: pass**

Steps: /quality, funnel "Filterkriterien" → "Prüfstatus" = "Geprüft" (options Alle, Ungeprüft, In Bearbeitung, Geprüft); compared with the tile.
Observed (DOM): list only "EM-UKA-0002" with icon `lucide-circle-check` (green); count line "1 gefiltert / 245 Fälle"; tile "1 / 245 Geprüft".

### UIR-QUAL-014

**Result: pass**

Steps: /quality, filter "Prüfstatus" = "Geprüft" (1 case); "CSV exportieren"; then typed "zzzqqq" into "Pseudonym suchen..." and clicked the button again.
Deviation (tooling/safety): no file saved; Blob and name captured via JS hooks.
Observed: name `quality-review-2026-11-25.csv`; header `"Pseudonym","Zentrum","Alter","Diagnose","Prüfstatus","Therapieabbruch/-unterbrechung","Ausgeschlossen"`; 1 data row `"EM-UKA-0002","UKA","56","AMD; I10","Geprüft","Therapieabbrecher",""`. With "0 gefiltert / 245 Fälle" the button is `disabled`, opacity 0.5, and the click produced no Blob/download.

### UIR-QUAL-037

**Result: pass**

Steps: /quality list; clicked EM-UKA-0002; flagged a value ("Duplikat", UIR-QUAL-029); expanded the log and clicked "Als geprüft markieren".
Observed (DOM): list rows show an icon, the pseudonym (font "JetBrains Mono Variable", monospace) and "Universitätsklinikum Aachen"; selected row classes `bg-blue-50` (computed `oklch(0.97 0.014 254.604)`). Icon: before `lucide-circle` grey `oklch(0.872 0.01 258.338)`; after the flag `lucide-clock` amber `oklch(0.769 0.188 70.08)`; after marking `lucide-circle-check` green `oklch(0.723 0.219 149.579)`.

### UIR-QUAL-026

**Result: pass**

Steps: EM-UKA-0002, hovered "Bestätigen" on row 1 (1.2 s); clicked it; reloaded /quality and reselected the case; clicked the circular-arrow icon in the row's Aktion cell.
Observed (DOM): button `title="Bestätigen"`, `aria-describedby` box visible with "Markiert diesen Messwert als geprüft und korrekt. Die Markierung gilt nur für Ihr Benutzerkonto. Die Daten im Quellsystem werden nicht verändert." (zoom screenshot; keyboard focus not tested separately). After the click: Status "bestätigt", Aktion buttons ["Zurücksetzen"] only. After reload: row still "bestätigt" with only the reset icon (`title="Zurücksetzen"`). After reset: "Offen", buttons ["Bestätigen", "Fehler melden"].

### UIR-QUAL-035

**Result: pass**

Steps: /quality; tiles 243 Ungeprüft / 1 Geprüft; clicked unreviewed EM-UKA-0004 (`lucide-circle`); expanded the log, "Als geprüft markieren"; reloaded; "Prüfstatus" = "Geprüft"; reselected the case, expanded, "Prüfung aufheben".
Observed (DOM): after marking tiles "242 / 245 Ungeprüft", "2 / 245 Geprüft", list icon `lucide-circle-check`, button "Prüfung aufheben". After reload + filter: list EM-UKA-0002, EM-UKA-0004; tiles unchanged (state persisted). After "Prüfung aufheben": tiles "243 / 245", "1 / 245 Geprüft", button "Als geprüft markieren", EM-UKA-0004 no longer in the Geprüft list.
Note: an earlier attempt on EM-UKA-0002 (which was "In Bearbeitung" because of flags) moved In Bearbeitung → Geprüft instead of Ungeprüft; that case remains "Geprüft".

### UIR-QUAL-032

**Result: fail**

- Case EM-UKA-0005 (log "0 Einträge" before), row "Visual acuity 2023-06-20 0.53 decimal".
- Step 1: flag → "Duplikat" → submit; flag again → "Formatfehler" → submit. Row: "Offen | Formatfehler".
- Step 2: "Bestätigen" on that row. Row now "bestätigt | Formatfehler".
- Step 3: expanded log: heading "2 Einträge"; entries "Visual acuity (2023-06-20) — als korrekt bestätigt · Formatfehler" and "Visual acuity (2023-06-20) — als Fehler markiert · Duplikat" (both "gemeldet von admin · 25.11.2026").
- Expected "bestätigt · Duplikat" + still "als Fehler markiert · Formatfehler". Observed is the reverse: the confirmation applied to the most recent flag type (Formatfehler). Count "2 Einträge" matches. Same behaviour seen earlier on EM-UKA-0002.

### UIR-QUAL-034

**Result: pass**

- Case EM-UKA-0006 (log "0 Einträge" before). Row "Visual acuity 2023-11-10" flagged with "Fehlender Wert" (row annotation "Fehlend"); row "Central retinal thickness 2023-11-10" confirmed via "Bestätigen".
- Expanded "Fallstatus & Prüfprotokoll": pill "2 Einträge"; entries "Central retinal thickness (2023-11-10) — als korrekt bestätigt" and "Visual acuity (2023-11-10) — als Fehler markiert · Fehlend", each right-aligned "gemeldet von admin · 25.11.2026".
- Footer: "Nur-Lese-Protokoll. Beurteilung erfolgt ausschließlich oben in der Messwert-Liste."
- Only control inside the card: "Als geprüft markieren" (case-level); no edit/delete control on entries.

### UIR-QUAL-004

**Result: pass**

- Zeitraum bar is inside region aria-label "Filterkriterien". Cohort "Alle Fälle".
- Initial: "Grundgesamtheit: 245"; tiles "241 / 245" Ungeprüft, "3 / 245" In Bearbeitung, "1 / 245" Geprüft; "245 Fälle".
- "Letzte 3 Monate" (button turns bg-blue-600): Grundgesamtheit 1; tiles "1 / 1", "0 / 1", "0 / 1"; "1 Fälle" (EM-UKM-0030).
- "Benutzerdefiniert": date inputs prefilled 2026-10-26 / 2026-11-25 (max 2026-11-25). Set Von 2025-06-01, Bis 2025-06-30 (values set programmatically with input/change events): Grundgesamtheit 50; tiles "48 / 50", "2 / 50", "0 / 50".
- "Gesamter Zeitraum": Grundgesamtheit 245 and tiles back to x / 245.
- Side observation: count line reads "1 Fälle" (singular not handled).

### UIR-QUAL-008

**Result: review**

- Initial line "245 Fälle".
- Literal step: first three characters of a visible pseudonym = "EM-" (all pseudonyms start with it): 245 rows remain, line stays "245 Fälle" (no "N gefiltert / M Fälle", because nothing is filtered out).
- Supplementary (beyond the literal step): typed "EM-UKM-00" → 45 rows, all containing the text, line "45 gefiltert / 245 Fälle" (screenshot).
- Clearing the box (Ctrl+A, Delete) → "245 Fälle".
- Review reason: behaviour matches the intent; the procedure's "first three characters" cannot narrow the list in this data set, so the "N gefiltert" wording is only reached with a longer input. Tester to judge.

### UIR-QUAL-012

**Result: pass**

- /quality?crt=implausible (typed URL, no funnel click): filter panel open; "CRT-Wert" = "Unplausibel (> 400 µm)"; "98 gefiltert / 245 Fälle".
- /quality?status=flagged: "Prüfstatus" = "In Bearbeitung"; "3 gefiltert / 245 Fälle".
- /quality?therapy=breaker: "Therapiestatus" = "Therapieabbrecher"; "182 gefiltert / 245 Fälle".

### UIR-QUAL-018

**Result: pass**

- /quality?therapy=breaker, first case EM-UKA-0002: header "Therapieabbruch/-unterbrechung: Therapieabbrecher (1020d)", pill classes bg-slate-200 text-slate-800 (dark: slate-600). 1020 > 365 (configured breaker days).
- /quality, first case without UB/AB badge (EM-UKC-0029; 7 of 245 have no badge): header "… Aktiv", class text-green-600.

### UIR-QUAL-016

**Result: pass**

- Clicked case EM-UKC-0029 on /quality (previous item), then "Startseite" in the sidebar.
- "WEITERMACHEN" tile: EM-UKC-0029 / Datenqualität (top), then EM-UKA-0002, -0006, -0005, -0004 (all "Datenqualität"); 5 entries.
- Clicking EM-UKC-0029 → URL http://127.0.0.1:3313/quality (no query), list view with "Fall auswählen, um Datenqualität zu prüfen" (case not pre-selected).

### UIR-QUAL-021

**Result: pass**

- /quality?crt=implausible, first case EM-UKA-0001. Chips: "Alle 70", "Nur auffällige 5", "Offen 70".
- "Nur auffällige": 5 rows, all amber "auffällig" (e.g. "Central retinal thickness 2023-12-10 412 µm auffällig: CRT > 400 µm", "Visual acuity 2024-10-03 auffällig: Sprung > 0.3").
- "Offen": 70 rows (no row judged yet on this case: 65 "Offen" + 5 "auffällig" unjudged) — superset of the 5 anomalous rows.
- "Alle": 70 rows.
- Active chip each time has bg-gray-900 text-white (dark).

### UIR-QUAL-023

**Result: review**

- /quality?crt=implausible, first case EM-UKA-0001: 3 rows with Wert > 400 µm (412, 416, 404 µm), each row class bg-amber-50/60 (dark: amber-900/10), status pill "auffällig", annotation "auffällig: CRT > 400 µm".
- IVOM part: read-only GET /api/fhir/bundles (admin token) — all 245 non-stub patients have ≥1 Procedure resource; no case without injections exists in the seed (consistent with UIR-CASE-036 step 3). The "IVOM / — / fehlt / fehlt: Keine Injektionen dokumentiert" row could therefore not be produced.
- Review reason: first half of the expectation confirmed, second half not testable with the seeded data.

### UIR-QUAL-028

**Result: pass**

- /quality?crt=implausible, case EM-UKA-0001. Row "Visual acuity 2023-12-10 0.38" flagged "Duplikat" → "Offen | Duplikat". Before: 65 "Offen", 5 "auffällig"; "Fortschritt: 0 / 70 beurteilt".
- Clicked "Alle sichtbaren (unbeurteilten, unauffälligen) als bestätigt".
- After: 65 "bestätigt", the same 5 amber rows still "auffällig" (3× CRT > 400 µm, 2× Sprung > 0.3); flagged row "bestätigt | Duplikat"; "Fortschritt: 65 / 70 beurteilt" (+65 = number of confirmed rows). Log card shows "66 Einträge".
- State change: EM-UKA-0001 has 65 confirmations + 1 Duplikat flag.

### UIR-QUAL-013

**Result: pass**

- EM-UKA-0007 excluded via "Von Analysen ausschließen" (shared with UIR-QUAL-019).
- Funnel "Filterkriterien" → untick "Ausgeschlossene anzeigen": EM-UKA-0007 not listed (244 rows), count line "244 gefiltert / 245 Fälle" (screenshot).
- Tick again: line "245 Fälle"; EM-UKA-0007 row has class opacity-50 (greyed) and icon lucide-ban text-red-400; detail header shows "Ausgeschlossen" badge (bg-red-50 text-red-600).

### UIR-QUAL-019

**Result: pass**

- /cohort before: "von 245 Gesamtfällen". /quality, case EM-UKA-0007, "Von Analysen ausschließen".
- After: header badge "Ausgeschlossen" (bg-red-50 text-red-600), button "In Analysen einschließen", tile "Ausgeschlossene Fälle" 0 → 1 (screenshot). /cohort: "von 244 Gesamtfällen".
- "In Analysen einschließen" on /quality: badge gone, button "Von Analysen ausschließen", tile 1 → 0; /cohort "von 245 Gesamtfällen".
- Final state: EM-UKA-0007 included (restored).

### UIR-QUAL-011

**Result: pass**

- /quality (interrupter 120 d, breaker 365 d): 56 "UB", 182 "AB", 7 without badge.
- UB example: title "Therapieunterbrecher – 275 Tage ohne Behandlung", classes bg-sky-200 text-sky-900 dark:bg-sky-900/60 dark:text-sky-200. AB example: title "Therapieabbrecher – 1020 Tage ohne Behandlung", classes bg-slate-200 text-slate-800 dark:bg-slate-600 dark:text-slate-100. No amber/red classes (dark-mode classes read from DOM, dark mode not switched).
- Tooltip text read from the title attribute (native tooltip itself is not captured in screenshots).
- /settings "Therapieunterbrecher-Schwellenwert (Tage)" 120 → 30, "Speichern" (message "Einstellungen gespeichert"); back via sidebar "Datenqualität": 57 UB (+1, smallest UB gap now 70 d), 182 AB.
- Restored to 120 afterwards (see UIR-QUAL-003).

### UIR-QUAL-003

**Result: review**

- /settings: set "Therapieabbrecher-Schwellenwert (Tage)" to 60 and clicked "Speichern" (Therapieunterbrechung, interrupter at its original 120): inline error "Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.", both fields red; GET /api/settings still therapyBreakerDays: 365 (see validation screenshot). The breaker part of the procedure is therefore not executable without also changing the interrupter (not in the steps); not done.
- "Visus kritischer Schwellenwert" 0.1 → 0.5, "Speichern" (Klinische Schwellenwerte); GET /api/settings: criticalVisus: 0.5.
- /quality, Kohorte "UKA-Kohorte" (35 Fälle), case EM-UKA-0006 (Visus 0.29–0.32): Visual-acuity rows amber with pill "auffällig" (2023-11-10 0.3, 2024-02-06 0.32, 2024-05-01 0.31, 2024-10-06 0.29 …). Header "Therapieunterbrecher (297d)". Cohort "DR", first case EM-UKA-0005: Visus 0.5–0.54, not amber (not < 0.5) — consistent.
- Restored Visus 0.1: same case, those rows back to "Offen" (only the "Sprung > 0.3" rows stay amber).
- Side observation: with threshold 0.5 the annotation still reads "auffällig: Visus < 0.1" (label does not follow the configured threshold).
- Side observation: rows "Visual acuity 2024-07-20 0.3" and "2024-12-14 0.29" are flagged "Sprung > 0.3" although neighbouring values on the list differ by ≤ 0.03 (possibly computed against another eye/series; not investigated).
- Review reason: half of the procedure blocked by a validation rule the procedure does not anticipate. Validation error screenshot: [UIR-QUAL-003-validation.jpg](registry-run/UIR-QUAL-003-validation.jpg).

### UIR-QUAL-033

**Result: pass**

- Server PUT replaces the user's whole flag set (server/dataApi.ts:92ff, read-only), so to avoid wiping existing flags the PUT body contained the 77 existing admin flags (from GET) plus the one new flag {caseId: "pat-uka-004", parameter: "Visual acuity (2023-08-02)", errorType: "corrected", status: "resolved"}, sent from the page with the admin Bearer token. Response 200; GET afterwards 78 flags.
- /quality, case EM-UKA-0004, row "Visual acuity 2023-08-02 0.28 decimal": Status pill "Behoben" (bg-blue-50 text-blue-700, aria-label "Status: Behoben"); Wert cell class line-through text-gray-400 (computed text-decoration line-through); Annotation italic "im Quellsystem korrigiert — Wert im Quell-EHR berichtigt".
- State change: resolved flag on EM-UKA-0004 remains.

### UIR-QUAL-006

**Result: pass**

- Logged in as epidemiologe (Epidemiolog/in; centres UKA, UKC, UKG per docs/Konfiguration.md). /quality: "125 Fälle".
- Funnel "Filterkriterien" → "Zentrum" shows chips Aachen, Chemnitz, Greifswald only. Clicked Aachen, then Chemnitz: blue count badge "2"; list 80 rows, only EM-UKA-*/EM-UKC-*; line "80 gefiltert / 125 Fälle".
- "Zurücksetzen": "Alle Zentren" shown; "125 Fälle"; rows only EM-UKA/EM-UKC/EM-UKG (no other centres).

### UIR-SET-001

**Result: pass**

- forscher1: sidebar links "Startseite", "Kohortenbildung", "Analyse", "Datenqualität" only (no Einstellungen/Protokoll/Verwaltung). Typed /settings → URL "/" with "Willkommen, Anna Müller." (screenshot).
- admin: sidebar includes "Protokoll", "Verwaltung", "Einstellungen"; /settings renders h1 "Einstellungen".

### UIR-SET-002

**Result: pass**

- Download captured in-page (hooks on URL.createObjectURL / anchor click; file not written to disk): anchor download name "settings.yaml", blob 756 chars.
- Top-level keys: twoFactorEnabled: false, therapyInterrupterDays: 120, therapyBreakerDays: 365, crtImplausibleThresholdUm: 400, dataSource (type local, blazeUrl http://localhost:8080/fhir), outcomes, auth, thresholds, plausibility, server, stubs — matching the displayed values (2FA off, 120/365, 8/12 h …).
- Footer: "Einstellungen werden in settings.yaml geladen und gespeichert."

### UIR-SET-003

**Result: pass**

- "Therapieunterbrecher-Schwellenwert (Tage)" 120 → 121, "Speichern" (Therapieunterbrechung).
- In-page poller (50 ms): element "Einstellungen gespeichert" (bg-green-50 border-green-200) appeared and disappeared 3 002 ms later without user action. DOM position: second child of the page container, directly after the header block "Einstellungen / Systemparameter konfigurieren / YAML exportieren".
- Restored to 120 with another save (screenshot of that banner after scrolling to the top).
- Side observation: the banner sits at the top of the page; when saving a lower section (page scrolled down) it is outside the viewport and disappears before one can scroll up — explains why it was not noticed during earlier items.

### UIR-SET-004

**Result: pass**

- Blocking emulated in-page instead of DevTools request blocking: window.fetch wrapped so that non-GET requests to /api/settings reject with TypeError("Failed to fetch") (network-level equivalent of a blocked request).
- Interrupter 121, "Speichern": red banner (bg-red-50 border-red-200) directly below the header: "Einstellungen konnten nicht gespeichert werden: Failed to fetch" (fetch-error variant allowed by the expectation).
- fetch restored, "Speichern" again: green "Einstellungen gespeichert" present, red banner gone.
- Value restored to 120 afterwards (GET /api/settings: therapyInterrupterDays: 120, therapyBreakerDays: 365).

### UIR-SET-007

**Result: pass**

- Precondition: switch was already off (2FA disabled earlier in the run), so it was first turned on, then off; no "Speichern" clicked.
- On: green "Einstellungen gespeichert" banner immediately, amber text absent, role="switch" aria-checked="true".
- Off (15:32:56Z): green banner immediately, amber text "⚠ Zwei-Faktor-Authentisierung ist deaktiviert. Anmeldung erfolgt nur mit Benutzername und Passwort." under the switch, aria-checked="false" (screenshot).
- Final state: 2FA off (as before).

### UIR-SET-008

**Result: pass**

- Switch clicked in UIR-SET-007 (off at 15:32:56Z = 16:32:56 local), banner seen.
- /audit, "Benutzer" = admin: newest rows "16:33:05 Audit-Log 200", "16:33:05 Datenzugriff 304", "16:33:05 Einstellungen 200" (page loads after the change), then "25.11.26, 16:32:55 | admin | Einstellungen geändert | (Detail empty) | 200" — the newest settings-change row matches the click time.
- Search "twoFactorEnabled": 20 rows, all "Einstellungen geändert", top one 16:32:55 still listed. "zzzz": 0 rows.
- Note: every settings save sends the full settings body, so the twoFactorEnabled search matches all settings changes, not only 2FA toggles.

### UIR-SET-009

**Result: pass**

- Status before: "TOTP ist nicht eingerichtet. Klicken Sie auf "Einrichten", …".
- "TOTP einrichten": QR image (alt "TOTP QR", 190 px), scan hint "Scannen Sie den QR-Code mit Ihrer Authenticator-App …", amber box (bg-amber-50 border-amber-200) "Recovery-Codes (einmalig anzeigen)" with 10 codes in grid grid-cols-2 ([UIR-SET-009-qr.jpg](registry-run/UIR-SET-009-qr.jpg)).
- No physical authenticator app: the page was reloaded, a fetch wrapper captured the otpauth URL of a second "TOTP einrichten" (enrollment restarts with a new secret, UI QR matches it) and the RFC 6238 code was computed in the page (WebCrypto); the secret never left the browser and is not recorded here.
- "12345" + "Bestätigen" → "Ungültiger Code.".
- Current 6-digit code + "Bestätigen" (first click missed because the error line shifted the button; repeated once — tooling): QR gone, status "TOTP ist aktiv. Login erfordert einen 6-stelligen Code oder einen Recovery-Code.", green "Einstellungen gespeichert".

### UIR-SET-010

**Result: fail**

- Precondition from UIR-SET-009: admin with TOTP active; status "TOTP ist aktiv. Login erfordert …".
- Step 3: "Deaktivieren" with empty "Aktueller Code" → "Bitte aktuellen Code eingeben." (as expected).
- Step 4: typed 000000, "Deaktivieren" → the page immediately navigated to /login (session ended); no "Ungültiger Code." visible. Server code (read-only): POST /api/auth/totp/disable answers 401 {error: "Invalid OTP"} for a wrong code (server/auth/totpApi.ts:130); the client apparently treats that 401 as an expired session and logs out.
- Step 5 not executable: the in-page TOTP secret was lost with the reload, and logging in again now requires the admin's TOTP (login shows "Zwei-Faktor-Authentisierung. Bitte geben Sie den OTP-Code ein."). See "State changes" — operator intervention needed to clear admin's TOTP.

### UIR-THEME-001

**Result: pass**

- Logged in as klinikleitung (admin unavailable, see UIR-SET-010; any login suffices here). Startseite.
- Sidebar footer: "English", then "Design" trigger (aria-haspopup=menu) showing "System" with chevron. Click: popover opens above the trigger (menu bottom 953.5 px < trigger top 957.5 px) with exactly three role=menuitemradio: "Hell" (false), "Dunkel" (false), "System" (true) (screenshot 1: [UIR-THEME-001-menu.jpg](registry-run/UIR-THEME-001-menu.jpg)).
- "Dunkel": <html class="dark">, body background oklch(0.18 0.012 255), menu closed, trigger text "Dunkel" with lucide-moon icon.
- Reopened: Hell:false (sun), Dunkel:true (moon + lucide-check), System:false (monitor). No cycling button present (single menu trigger).
- Dark mode left on for THEME-007…009.

### UIR-THEME-007

**Result: review**

- klinikleitung, Design "Dunkel" (UIR-THEME-001).
- Aggregiert: chart cards "Verteilung über Zentren", "Diagnoseverteilung", "Visus im zeitlichen Verlauf (Mittelwert)", "Netzhautdicke (CRT) Verteilung", "Alter vs. Visus (letzter Messwert)": card bg oklch(0.278 …) (dark), grid stroke #374151, tick fill #9ca3af. Hover on CRT bar: tooltip "300–350 | Messungen: 477", bg rgb(31,41,55), text oklch(0.95 …) ([UIR-THEME-007-agg.jpg](registry-run/UIR-THEME-007-agg.jpg)). No IOD chart exists on this tab (no heading/text containing "IOD"/"Augeninnendruck"), so that part of step 2 could not be inspected.
- Verläufe: "Streuband (IQR)" was already ticked; OD/OS/OD+OS panels: grid #374151, ticks #9ca3af, IQR area #10b981 at 0.15 opacity, brush #9ca3af. Hover tooltip "Tage seit Baseline: 487 | IQR: -0,19 – -0,05 | Kohorten-Median Visus: -0,13" bg rgb(31,41,55).
- "Behandlungsintervall" (1 chart) and "Responder" (8 SVGs) tabs: grid #374151, ticks #9ca3af ([UIR-THEME-007-responder.jpg](registry-run/UIR-THEME-007-responder.jpg)).
- "Rohdaten anzeigen": thead bg oklab(0.21 … / 0.4), th text oklch(0.707 …), rows transparent on dark card, td text oklch(0.967 …).
- Automated scan of all visible elements in main (background lightness > 0.85, large light SVG fills) on each view: none found.
- Review reason: everything inspected is dark; the "IOD chart" named in the procedure does not exist on the Aggregiert tab of this version.

### UIR-THEME-008

**Result: review**

- Dark mode on; case opened via sidebar "Fall öffnen (Pseudonym)" (EM-UKA-0003 → /case/pat-uka-003; for "Unerwünschte Ereignisse" EM-UKA-0001 → /case/pat-uka-001, the 0003 case has none).
- Header card, Anamnese, Befunde, Medikation, OCT-Aufnahmen, Intravitreale Injektionen: bg oklch(0.278 0.033 256.848) (dark). Unerwünschte Ereignisse: dark:bg-orange-900/30 (dark orange tint). Timeline strip dark ([UIR-THEME-008-header.jpg](registry-run/UIR-THEME-008-header.jpg)).
- All 6 recharts SVGs: grid #374151, ticks #9ca3af. Tooltip on "Visus-Verteilung": "0,4–0,6 | Messungen: 14 (53,8%)", bg rgb(31,41,55), light text ([UIR-THEME-008-tooltip.jpg](registry-run/UIR-THEME-008-tooltip.jpg)). Hover on the line chart produced no tooltip at the chosen point.
- Light elements still present in dark mode (scan of background lightness > 0.85): header diagnosis pill "AMD (OD) seit 12.11.2023" (bg-purple-50, 190×28 px), injection list badges (number circles bg-blue-100, "OD" bg-indigo-50, agent bg-violet-50); bar-chart hover cursor rect fill #ccc (light grey block behind the hovered bar, visible in the tooltip screenshot). No light card or tooltip.
- Review reason: expectation names "no white card or white tooltip" — met; the remaining light pills/hover cursor are for the tester to judge.

### UIR-THEME-009

**Result: review**

- Dark mode, klinikleitung. Deviation: klinikleitung has no own flags (flags are per user), so /quality?status=flagged listed no case; EM-UKA-0001 (not flagged by this user) was opened instead.
- /quality: case table thead bg oklch(0.373 …), rows transparent on dark card. Light elements found by scan: status pills "Offen" (oklch(0.967 …)) and "auffällig" (oklch(0.987 …)) on every row, inactive filter chip "Alle 70" bg rgb(255,255,255) ([UIR-THEME-009-quality.jpg](registry-run/UIR-THEME-009-quality.jpg)). "OCT-Aufnahmen" tab: OCT viewer dark, no light element ≥ 30 px.
- /doc-quality: "Zeitraum" → filter bar dark; four score cards dark-tinted (red/green/amber/900 tones); "Alle Zentren" chart grid #374151, ticks #9ca3af, tooltip "UKM | Vollzähligkeit: 13% …" bg oklch(0.278 …), hover cursor rgba(255,255,255,0.06); centre table and "Plausibilitätsbereiche" table (Visus 0 – 2, CRT 100 – 800 µm, IOP 5 – 40 mmHg) transparent on dark card ([UIR-THEME-009-docq.jpg](registry-run/UIR-THEME-009-docq.jpg)).
- UKA row → "Zentrumsdetails — UKA": cards and detail chart dark, tooltip dark (screenshot). Light-element scan: none.
- Review reason: no light table/chart/filter bar; light status pills and the white inactive chip on /quality are for the tester to judge.

### UIR-THEME-011

**Result: pass**

- klinikleitung, /doc-quality: "Zeitraum" → "Letzte 6 Monate" (active, bg-blue-600); header centre select → "UKM" (for this range the select only offers Alle Zentren / UKC / UKM).
- "English": no reload (JS marker on window survived), URL /doc-quality, active preset "Last 6 Months", select still "UKM", bar label "Time Range:", trigger "Time Range", heading "Documentation Quality", panel "Center Details — UKM", link "← All Centers" (screenshot).
- "Deutsch": no reload, URL /doc-quality, "Letzte 6 Monate" active, "UKM" selected, labels "Zeitraum:", "Zentrumsdetails — UKM".
- Note: the centre select has no own visible label or aria-label; "Center" appears only in "All Centers"/"Center Details".

### UIR-TRAJ-006

**Result: pass**

- New browser tab (sessionStorage is per tab, no keys starting with emd.outcomesView.v1), logged in as klinikleitung (admin unavailable, see UIR-SET-010), dark theme carried over from localStorage.
- /analysis?tab=trajectories (Visus): OD y-axis SVG text "Visus-Veränderung zum Ausgangswert (logMAR)" (= data-ylabel), x "Tag".
- "Diagramm-Anzeige" drawer "Einstellungen": radios "Tage seit Baseline" ✓, "Anzahl Behandlungen" ✗, "Absolut (logMAR)" ✗, "Δ (Differenz zur Baseline)" ✓, "Δ %" ✗; slider 120 (20–300), caption "120 Stützstellen".

### UIR-TRAJ-018

**Result: pass**

- Same fresh tab as UIR-TRAJ-006 (no outcomesView session keys), all 245 cases.
- Drawer: "Individuelle Kurven" ✗, "Streupunkte" ✗; notes "Einzelverläufe bei großen Kohorten standardmäßig ausgeblendet" and "Streupunkte bei Kohorten > 30 Patient:innen standardmäßig aus (Performance)".
- Ticked both (checkbox clicks): panels OD circles 119→1955 / paths 4→163, OS 116→1845 / 4→157, combined 119→3684 / 4→249 (per-patient lines + dots); screenshot shows dot clouds in all panels. Notes now only "Streupunkte bei Kohorten > 30 … (Performance)".

### UIR-TRAJ-021

**Result: pass**

- 245 cases, "Streupunkte" (and "Individuelle Kurven", from UIR-TRAJ-018) ticked: circles per panel OD 1955, OS 1845, OD+OS 3684; <canvas> inside the panels: 0. Note: the selector [data-testid=outcomes-plotly-od] named in the procedure does not exist; counted inside [data-testid=outcomes-panel-od] instead.
- "Streuband (IQR)" toggled off/on 3× (6 clicks): time from click to second animation frame 136/130/116/117/100/117 ms; .recharts-area in OD 0 when off, 1 when on.
- Console (tracking active during the repeat in UIR-TRAJ-022): only Recharts warnings "The width(-1) and height(-1) of chart should be greater than 0 …"; no "scatter downsampled", no WebGL message.

### UIR-TRAJ-022

**Result: pass**

- Curves + dots on, 245 cases. Streuband (IQR) toggled 6×, then metric tabs CRT → Visus → CRT → Visus (3.5 s each).
- Afterwards (Visus) per panel circles/paths/area/median-line: OD 1955/163/1/1, OS 1845/157/1/1, OD+OS 3684/249/1/1; IQR ticked.
- Console during this sequence: 33 × WARNING "The width(-1) and height(-1) of chart should be greater than 0 …" (Recharts ResponsiveContainer measuring hidden/mounting panels); no error, no WebGL warning. Tester may judge whether these warnings count as "render error" (classified here as not).

### UIR-TRAJ-001

**Result: fail**

- Tab strip: "Visus" (selected, tabIndex 0), "CRT", "Behandlungsintervall", "Responder ℹ" (tabIndex -1).
- Click "CRT": URL contains metric=crt; OD y-label (data-ylabel) "CRT-Veränderung zum Ausgangswert (µm)"; document.activeElement = CRT tab, tabIndex 0.
- ArrowRight (real key press): URL metric=interval, aria-selected on "Behandlungsintervall" (tabIndex 0) — but document.activeElement is still the "CRT" button (now tabIndex -1), both immediately and 2.5 s later.
- ArrowLeft (focus still on CRT): "Visus" becomes active (metric=visus) instead of "CRT"; focus again remains on the CRT button (screenshot: focus ring on CRT, Visus underlined).
- Repeated once with the same result. Expected: the newly activated tab receives focus (roving tabindex).

### UIR-TRAJ-012

**Result: pass**

- /analysis?tab=trajectories&metric=interval (reached via ArrowRight in UIR-TRAJ-001), "Diagramm-Anzeige".
- Drawer text: "Einstellungen / Keine Einstellungen für dieses Intervall-Diagramm. / Auf Standard zurücksetzen"; note font-style italic; 0 input elements (no radio/checkbox/slider); buttons only "Einstellungen schließen" (×) and "Auf Standard zurücksetzen".

### UIR-TRAJ-036

**Result: review**

- Title "Behandlungsintervalle (Injektionsgaps)"; toggle group aria-label "Auge" with "OD", "OS", "OD + OS" (initially OD + OS pressed, violet).
- Click "OD": OD aria-pressed=true + violet class, others false; bar heights (px) 18,272,7,0,1 → 20,276,7,0,1 (y-axis rescaled, bar colour changes). "OS": OS pressed/violet; bars 16,268,8,0,1, red bars (screenshot).
- The text "Median 43d" stays the same for all three selections.
- Review reason: expectation says the median text changes with each click; here it does not (the per-eye medians may genuinely be equal — not verifiable from the UI). Tester to judge.

### UIR-TRAJ-013

**Result: pass**

- metric=responder (via tab click), all 245 cases. Hover OD + OS bars: "Non-Responder : 11 | Partial : 118 | Responder : 73".
- "Diagramm-Anzeige": section "RESPONDER-SCHWELLE", label "Responder-Schwelle: Δvisus ≥ 5 Buchstaben @ 12 Monate", number input value 5, min 0, hint "Nur für aktive Kohorte, setzt sich bei Reload zurück."
- Typed 15: label "… ≥ 15 Buchstaben @ 12 Monate". Bars changed (green OD+OS height 111 → 11 px, amber 179 → 172 px with rescaled axis). Hover OD + OS: "Non-Responder : 1 | Partial : 189 | Responder : 12".
- Fewer Responder, more Partial; Partial + Non-Responder together 129 → 190 (Non-Responder alone fell 11 → 1).
- Side observation (dark mode): the bar hover cursor is a large light-grey block (#ccc) behind the hovered group (visible in screenshot).

### UIR-TRAJ-039

**Result: pass**

- metric=responder. "Responder" tab label "Responderℹ": inner SPAN title "Responder: Visus-Verbesserung ≥ 5 Buchstaben ETDRS oder CRT-Reduktion ≥ 10 % gegenüber Baseline".
- ℹ SPAN next to "Responder-Klassifikation": same title text.
- Read from the title attributes (native tooltips are not captured by screenshots).
- Side observation: with the responder threshold set to 15 (UIR-TRAJ-013) the tooltip still states "≥ 5 Buchstaben".

### UIR-TRAJ-002

**Result: pass**

- Verläufe (Visus). "Diagramm-Anzeige" title attribute: "Anzeigeebenen & Achsen einstellen (Median, Einzelverläufe, Streupunkte, IQR-Band, Zeitachse)" (read from DOM; native tooltip not capturable).
- Click: right drawer titled "Einstellungen" ([UIR-TRAJ-002-settings.jpg](registry-run/UIR-TRAJ-002-settings.jpg)); button aria-expanded="true", aria-controls="outcomes-settings-drawer".
- Escape, then "Kohorten vergleichen": first click right after closing the settings drawer had no effect; second click (tooling retry) opened drawer #outcomes-compare-drawer titled "Kohorten vergleichen" ("Bis zu 4 Kohorten auswählen", "Alle Patienten (N=245 Patient:innen)", "Einzelne Kohorte anzeigen"); aria-expanded="true". URL gained cohorts=__all_patients__.

### UIR-TRAJ-011

**Result: review**

- Click "Diagramm-Anzeige": document.activeElement = radio "Tage seit Baseline" (checked). Space → still that radio, checked.
- Escape → drawer moved off-screen (x = viewport width), button aria-expanded="false".
- Focus ring: :focus-visible false, outline-style none, no box-shadow; zoomed screenshot shows no ring around the radio (Chrome does not show focus-visible for programmatic focus after a mouse click).
- Review reason: focus behaviour correct, but the expectation's "focus ring visible" is not met when the drawer is opened with the mouse as the procedure prescribes.

### UIR-TRAJ-003

**Result: pass**

- Verläufe, Visus, all 245 cases; computing text had disappeared.
- Cards: "Patient:innen | 245", "Messungen gesamt | 3.565", "Messungen OD | 1.836 | 86 ausgeschlossen", "Messungen OS | 1.729 | 92 ausgeschlossen".
- Panels: "Rechtes Auge (OD)" subtitle "159 · 1836", "Linkes Auge (OS)" "153 · 1729", "OD + OS kombiniert" "245 · 3565" (numbers only).
- Side observation (dark mode): the heading "Alle Patienten" above the subtitle "245 Patient:innen · 245 Fälle" has class text-gray-900 without dark variant; computed colour oklch(0.21 0.034 264.665) equals the page background → invisible (see screenshot: only the subtitle is visible). See UIR-TRAJ-042.

### UIR-TRAJ-004

**Result: pass**

- Fresh load of /analysis?tab=trajectories (no ?cohort=, 245 cases), 50 ms poll from page script start: 254 ms one role=status "Verläufe werden berechnet…" (font-style italic), no panel; 960 ms OD panel present + two status placeholders; 1 384 ms all three panels, no status. No empty card state observed (dark mode active, so "white" cards could not occur visually; placeholders carry the status text).
- Second fresh load: while the status was still shown (buildingAtClick = 1), "Diagramm-Anzeige" clicked → drawer present after 40 ms; "Streuband (IQR)" unticked → checked=false, next paint after 8 ms. Long tasks during the build: 240, 102, 175, 146, 78 ms (no multi-second freeze).
- Clicks in this item were dispatched from page script to hit the short build window (tool latency too high for real mouse clicks).

### UIR-TRAJ-005

**Result: pass**

- 245 cases, layers set to median + IQR only (119/116/119 circles = median markers), then "Streupunkte" and "Individuelle Kurven" ticked; 20 ms poll:
  - 0 ms: all three slots placeholders;
  - 125 ms: OD panel rendering; role=status "Verläufe werden berechnet…" inside the cards titled "Linkes Auge (OS)" and "OD + OS kombiniert";
  - 393 ms: OD 1955 / OS 1845 circles, combined still mounting;
  - 473 ms: combined 3684 circles, no status left.

### UIR-TRAJ-010

**Result: pass**

- Drawer sections (DOM headings): "X-Achse" (radios "Tage seit Baseline", "Anzahl Behandlungen"), "Y-Metrik" ("Absolut (logMAR)", "Δ (Differenz zur Baseline)", "Δ % (prozentuale Änderung)"), "Anzeigeebenen" (checkboxes "Median", "Individuelle Kurven", "Streupunkte", "Streuband (IQR)" + additionally "Fälle mit kritischen Werten hervorheben"), "Interpolationsraster" slider (screenshot shows the heading).
- Click "Δ %": all three panels' y-axis title "Visus-Veränderung zum Ausgangswert (%)".
- Slider dragged fully left → value 20, caption "20 Stützstellen"; fully right → 300, "300 Stützstellen".
- Note: an extra fifth checkbox "Fälle mit kritischen Werten hervorheben" exists beyond the four listed.

### UIR-TRAJ-007

**Result: pass**

- Visus, "Δ %" then "Anzahl Behandlungen": OD/OS/OD+OS axis texts "Behandlung #" and "Visus-Veränderung zum Ausgangswert (%)".
- Info button [data-testid=outcomes-panel-od-ylabel-info] (aria-label "Erläuterung der Y-Achse"); on focus its aria-describedby element is visible: "Ausgangswert = erste Messung der jeweiligen Kennzahl je Auge. Δ zeigt die Differenz, Δ % die prozentuale Änderung zum Ausgangswert."
- Metric "CRT": settings kept (radios Anzahl Behandlungen ✓, Δ % ✓), titles "CRT-Veränderung zum Ausgangswert (%)" / "Behandlung #". Then "Absolut (µm)" + "Tage seit Baseline": "Netzhautdicke (µm)" / "Tag" on all three panels (screenshot).
- data-ylabel of [data-testid=outcomes-panel-od-ylabel] equals the visible y title in every state.

### UIR-TRAJ-014

**Result: review**

- Visus, 245 cases. Selected "Δ %", "Anzahl Behandlungen", ticked "Streupunkte" (unticked first, then ticked). Slider: with "Anzahl Behandlungen" selected the slider is replaced by the note "Bei „Anzahl Behandlungen“ ist das Raster auf ganze Behandlungszahlen festgelegt." — the value 200 was therefore set programmatically on the hidden range input (input/change events).
- "Auf Standard zurücksetzen" (mouse click): radios "Tage seit Baseline" ✓, "Absolut (logMAR)" ✓; caption "120 Stützstellen"; "Streupunkte" ✗, "Individuelle Kurven" ✗, Median ✓, IQR ✓; OD y-label "Visus (logMAR)".
- sessionStorage keys: "emd-token", "emd.outcomesView.v1.session" = {"layers":{},"metric":"visus","yMetric":"absolute","gridPoints":120,"axisMode":"days","highlightCritical":false}. The key 'emd.outcomesView.v1.__adhoc__' named in step 4 does not exist.
- Review reason: behaviour matches; storage key name and the slider step differ from the procedure.

### UIR-TRAJ-023

**Result: pass**

- Visus, 245 cases, "Streupunkte" ticked (y-mode Absolut after UIR-TRAJ-014's reset). Two dots at the same x in the OD panel (screen y 489 / 500):
  - upper: "Tage seit Baseline: 345 | Patient: EM-UKM-0031 | Visus (logMAR): 0,8 | Klicken öffnet die Einzelfallansicht";
  - lower: "Tage seit Baseline: 338 | Patient: EM-UKM-0033 | Visus (logMAR): 0,74 | Klicken öffnet die Einzelfallansicht".
- The row label follows the active y title ("Visus (logMAR)" in absolute mode; the procedure's "Visus-Veränderung … (logMAR)" is the Δ-mode title). Cursor over the dot: pointer.
- Mouse moved off the plot: 0 tooltips.
- Compare-mode closing line not checked here (no saved cohorts for this user; see UIR-TRAJ-030).

### UIR-TRAJ-025

**Result: pass**

- Same dots as UIR-TRAJ-023 (dark mode). Hover upper dot: one ring circle (fill none) at (377,489), 16 px, stroke #f9fafb (light ring on dark) — tooltip EM-UKM-0031 ([UIR-TRAJ-025.png](registry-run/UIR-TRAJ-025.png), zoomed).
- Hover lower neighbour: ring moved to (375,500), tooltip EM-UKM-0033 (matches ringed dot).
- Mouse off plot: no ring element.

### UIR-TRAJ-028

**Result: pass**

- Hovered the dot (tooltip "Patient: EM-UKM-0033"), single click → URL /case/pat-ukm-0033, first heading "EM-UKM-0033".
- Restricted-user part not checked in this item (klinikleitung sees all centres; single-centre scoping covered by other items).
- Side observation: the case view opened scrolled down (patient header outside the viewport, screenshot) — scroll position of the analysis page appears to be kept.

### UIR-TRAJ-024

**Result: pass**

- Visus, 245 cases, "Streupunkte" + "Individuelle Kurven" ticked; hover sweep across the OD panel (median, dense region, between dots): every probe returned exactly one visible tooltip:
  - on median: "Tage seit Baseline: 615 | IQR: 0,29 – 0,55 | Kohorten-Median Visus: 0,42" (also at 77 and 179 days); median active dot 8 px, fill #10b981, stroke #fff (white ring, zoom checked);
  - on a dot: "Tage seit Baseline: 841 | Patient: EM-UKG-0018 | Visus (logMAR): 0,24 | Klicken öffnet die Einzelfallansicht".
- No x-axis/reference label added on hover (no .recharts-label in the x-axis).
- After the forced re-login (see UIR-THEME-013 note) X switched to "Anzahl Behandlungen": median hover "Anzahl Behandlungen: 10 | IQR: -0,15 – -0,01 | Kohorten-Median Visus: -0,08" (zoomed screenshot checked).
- Compare-mode rows ('<Kohorte> · Median …') not checked: this user has no saved cohorts (see UIR-TRAJ-033).
- Side observation: while a scatter-point tooltip was shown, the median's white-ringed active dot from the previous hover was still drawn (two highlights, one tooltip).

### UIR-THEME-013

**Result: pass**

- body computed font-family: "Inter Variable", ui-sans-serif, system-ui, -apple-system, sans-serif. KPI value "6" (.font-data): "JetBrains Mono Variable", ui-monospace, "SF Mono", Menlo, monospace.
- Rendered fonts (DevTools panel not available): document.fonts loaded faces "Inter Variable" (100–900) and "JetBrains Mono Variable" (100–800); document.fonts.check() true for both.
- Inactivity warning after ~7 min idle (only tab, 15:53:25 → 16:00:55 UTC): amber banner "Sie werden in Kürze wegen Inaktivität abgemeldet. Bewegen Sie die Maus, um angemeldet zu bleiben." + span.ml-2.font-mono "Automatische Abmeldung in 02:25" → font-family "JetBrains Mono Variable", … (screenshot). Note: the whole phrase incl. "Automatische Abmeldung in" is in the mono span, not only mm:ss.
- Side observation (first attempt): with two tabs open, idling in tab A for 10 min logged out both tabs although tab B was actively used; activity is not shared across tabs while logout is.

### UIR-TRAJ-035

**Result: pass**

- Typed /analysis?tab=trajectories&compare=open. Without any click: #outcomes-compare-drawer on screen (x 1470 of 1854 px viewport), title "Kohorten vergleichen", hint "Bis zu 4 Kohorten auswählen", row "Alle Patienten (N=245 Patient:innen)", "Einzelne Kohorte anzeigen".

### UIR-TRAJ-044

**Result: pass**

- "Hilfe" (aria-label "Hilfe zu Verläufen") → role=dialog "Hilfe zu Verläufen" with sections "Einzelfallansicht öffnen", "Kohorten vergleichen", "Diagramm-Anzeige", "Rohdaten anzeigen".
- Content matches observed behaviour: case view only with curves or points shown, no case opening in compare mode (raw data then show the base cohort), up to 4 cohorts, session-persistent display settings, pseudonym in raw data opens the case.
- Tab ×3/×5: the dialog has one focusable element (button "Schließen"); focus stays on it (inside dialog, no focusin outside). Escape: dialog closed, focus on button "Hilfe zu Verläufen".
- English: dialog "Help on trajectories" / "Open the case view", "Compare cohorts", "Chart display", "Show raw data".

### UIR-TRAJ-040

**Result: pass**

- Downloads captured in-page (createObjectURL / anchor-click hooks; no files written to disk).
- metric=crt, "Rohdaten anzeigen": columns Pseudonym | Auge | Datum | CRT (µm) | Δ CRT (µm); caption "1977 Messzeilen · identisch zum CSV-Export"; 1977 tbody rows. "CSV exportieren (CRT)" → outcomes-crt-2026-11-25.csv, header "Pseudonym","Auge","Datum","CRT (µm)","Δ CRT (µm)", 1977 data lines, e.g. "EM-UKA-0001","OS","2023-12-10","412","0".
- interval: "CSV exportieren (Intervalle)" → outcomes-intervals-2026-11-25.csv, header Pseudonym, Auge, Lücken-Index, Tage (Lücke), Behandlungsdatum (2993 lines). responder: outcomes-responder-2026-11-25.csv, header Pseudonym, Auge, Responder-Bucket, Δ Visus (Buchstaben), Messdatum (312 lines). Visus: "CSV exportieren" → outcomes-cohort-2026-11-25.csv (3565 lines). CSVs contain plain pseudonyms, no link/URL text.
- Clicked pseudonym link "EM-UKA-0001" in the Visus raw table → /case/pat-uka-001, label "Pseudonym" + "EM-UKA-0001" (screenshot); "Zurück" → /analysis?tab=trajectories&metric=visus, Verläufe/Visus active.

### UIR-TRAJ-008

**Result: review**

- Visus, X "Anzahl Behandlungen". No Plotly modebar/logo (.modebar / .js-plotly-plot: 0) — steps 2, 4, 5 (modebar icons) therefore not applicable; checked against the expectation's Brush/"Zoom zurücksetzen" behaviour instead.
- Drag across the OD plot (2nd attempt; the 1st drag with the tool produced no zoom): x ticks 0–25 → "5,10,15"; Brush travellers moved from x 277/567 to 324/463; link "Zoom zurücksetzen" appeared in the panel header (screenshot).
- Dragging the left Brush handle right: ticks "8,10,12,14,16", travellers 378/463.
- "Zoom zurücksetzen": ticks "0,5,10,15,20,25", travellers 277/567, median line and IQR area present, link gone.
- Reset on x-axis change: after switching X to "Tage seit Baseline" and back to "Anzahl Behandlungen" the full range and no reset link were shown, but three further drag attempts did not zoom at all (tool drag events), so it could not be shown that a zoom existed before the change.
- Review reason: last clause of the expectation not verified; tester please check zoom reset on x-axis / y-mode / cohort change manually.

### UIR-TRAJ-045

**Result: review**

- CRT, X "Tage", Y "Δ (µm zur Baseline)": x ticks "0 200 400 600 800 1000", y ticks "-100 0 100" (two further tick labels empty). Visus Δ: x "0 200 400 600 800", y "-1 -0,5 0 0,5 1" — whole numbers / ≤ 2 decimals.
- "Individuelle Kurven" ticked: every line/area/dot element in all three panels lies inside a clip-path group; the only element outside the grid is the y-axis ℹ icon (lucide-info), not chart content.
- DE tooltips: Verläufe median "Tage seit Baseline: 324 | IQR: -0,11 – -0 | Kohorten-Median Visus: -0,05"; Aggregiert "Alter vs. Visus" point "Alter: 62 J. | Visus: 0,22"; case view EM-UKA-0001 with "Kohorten-Referenz anzeigen" "12,3 Monate seit Erstvisite | Visus (logMAR): 0,43 | CRT (µm): 326 µm | Kohorten-Median Visus: 0,44 | Kohorten-Median CRT: 338 µm" (screenshot).
- EN: "Days since baseline: 324 | IQR: -0.11 – -0 | Cohort median visual acuity: -0.05"; "Age: 62 J. | Visual Acuity: 0.22"; "12.3 Months since first visit | Visual acuity (logMAR): 0.43 | CRT (µm): 326 µm | Cohort median visual acuity: 0.44 | Cohort median CRT: 338 µm". No thousands separators seen.
- Review reasons: IQR upper bound rendered as "-0" (negative zero) in both languages; the English age tooltip keeps the German unit "J.".

### UIR-TRAJ-041

**Result: fail**

- Visus Verläufe, 245 cases. Light ("Hell", [UIR-TRAJ-041-light.jpg](registry-run/UIR-TRAJ-041-light.jpg)): median stroke OD/OS/OD+OS all #10b981 (emerald), not dark blue; ticks #6b7280, axis title #374151, grid #e5e7eb.
- Dark ("Dunkel", screenshot): median stroke still #10b981 in all three panels (expected OD #93c5fd light blue, OS light red, combined light violet); ticks #9ca3af, axis title #d1d5db, legend "Kohorten-Median Visus" oklch(0.872 …) light grey, grid #374151.
- Expectation part "lighter eye colours" not met; light text/grid part met.

### UIR-TRAJ-033

**Result: pass**

- As klinikleitung saved on /cohort: "AMD/F" (AMD + Weiblich, 73 Fälle) and "AMD/M" (AMD + Männlich, 76) (plus UKA/F, DR, AMD/M:UKA, AMD/M:UKC for later items; see State changes).
- Violet "Outcomes anzeigen" of AMD/F → /analysis?tab=trajectories&cohort=5c722744-… .
- "Kohorten vergleichen": the drawer opened with "Alle Patienten" already ticked (URL got cohorts=<AMD/F>,__all_patients__); unticked it and ticked "AMD/M" → URL cohorts=5c722744-…,06d61d6e-… .
- Subtitle "2 Kohorten verglichen · AMD/F, AMD/M"; OD/OS/combined each draw two median lines stroke-width 4, #6ee7b7 (emerald-300) and #fcd34d (amber-300) — dark mode active, light mode not re-checked; legend "AMD/F (N=73 Patient:innen)", "AMD/M (N=76 Patient:innen)" (German wording, expectation quotes 'patients').

### UIR-TRAJ-042

**Result: review**

- No ?cohort=: h2 "Alle Patienten", subtitle [data-testid=outcomes-subtitle] "245 Patient:innen · 245 Fälle". Light mode: heading visible ([UIR-TRAJ-041-light.jpg](registry-run/UIR-TRAJ-041-light.jpg)).
- Saved search "AMD/F" via "Outcomes anzeigen": h2 "AMD/F" (no 'Outcomes' prefix), subtitle "73 Patient:innen · 73 Fälle".
- Dark mode: h2 class text-gray-900 without dark: variant → colour oklch(0.21 0.034 264.665) = page background → heading invisible (screenshot / zoom in UIR-TRAJ-003).
- Review reason: content matches; visibility in dark mode is for the tester to judge (likely defect).

### UIR-TRAJ-009

**Result: pass**

- Cohort AMD/F: [data-testid=outcomes-panel-od] role="img", aria-label "Rechtes Auge (OD) — 46 Patient:innen — Datenpunkt anklicken, um den Fall zu öffnen"; panel subtitle "46 · 650" (46 matches). (All patients earlier: "… — 159 Patient:innen — Datenpunkt …", subtitle 159 · 1836.)
- Compare AMD/F + AMD/M: aria-label "Rechtes Auge (OD) — 46 Patient:innen" (hint absent).

### UIR-TRAJ-034

**Result: pass**

- Compare AMD/F + AMD/M (UIR-TRAJ-033), "Diagramm-Anzeige": note "Streupunkte und Einzelkurven werden im Vergleichsmodus je Kohorte in ihrer Farbe angezeigt."
- "Individuelle Kurven" was already ticked from the session; unticked first to start from off.
- Tick "Streupunkte": OD dots rgba(110,231,183,0.7) ×650 (AMD/F) and rgba(252,211,77,0.7) ×682 (AMD/M). Tick "Individuelle Kurven": thin paths stroke-width 1.5, #6ee7b7 ×46 and #fcd34d ×47 (screenshot). Untick both: 0 coloured dots, 0 thin paths; only the two medians (width 4) remain.

### UIR-TRAJ-030

**Result: pass**

- Cohort AMD/F with AMD/M compared (URL cohorts=5c722744-…,06d61d6e-…). "Streupunkte" ticked.
- Hover on a dot: tooltip "Tage seit Baseline: 326 | Patient: EM-UKA-0003 | Visus-Veränderung zum Ausgangswert (logMAR): 0,15 | Einzelfallansicht nur ohne Kohortenvergleich" (zoom checked). Click → path stays /analysis, cohorts= kept.
- Ticked "Individuelle Kurven" (coloured thin curves), clicked on a curve → still /analysis with cohorts=.
- Panel aria-label "Rechtes Auge (OD) — 46 Patient:innen" (no 'Datenpunkt anklicken…').
- Median tooltip in compare mode: "Tage seit Baseline: 159 | AMD/F · Median: -0,03 logMAR", row label in cohort colour (AMD/M row rgb(252,211,77)) — covers the compare part of UIR-TRAJ-024; dot tooltip closing line covers the compare part of UIR-TRAJ-023.

### UIR-TRAJ-031

**Result: pass**

- klinikleitung saved searches: AMD/F, AMD/M (parent) with sub-cohorts AMD/M:UKA and AMD/M:UKC, DR, UKA/F (6, ≥5). Opened AMD/F (?cohort=<id>&tab=trajectories).
- Drawer rows: "Alle Patienten (N=245 Patient:innen)" (ticked automatically on first open), "AMD/F (N=73 Patient:innen)· Basis-Kohorte (fest)" ticked + disabled, "AMD/M (N=76 Patient:innen)" with chevron, indented "AMD/M:UKA (N=14 …)", "AMD/M:UKC (N=14 …)", "DR (N=19 …)", "UKA/F (N=19 …)".
- (In UIR-TRAJ-033 "Alle Patienten" was unticked and AMD/M ticked.) Ticked DR and UKA/F → 4 selected, subtitle "4 Kohorten verglichen · AMD/F, AMD/M, DR, UKA/F"; all unticked checkboxes (Alle Patienten, AMD/M:UKA, AMD/M:UKC) disabled and greyed (screenshot).
- Chevron (aria-label "Untergruppe ausblenden", expanded=true → "Untergruppe einblenden", false): sub rows removed.
- "Einzelne Kohorte anzeigen": drawer off-screen, URL without cohorts= (cohort= kept), single-cohort layout.
- Note: the first row "Alle Patienten" being pre-ticked silently starts a comparison when the drawer is opened.

### UIR-TRAJ-032

**Result: review**

- Opened /analysis?tab=trajectories&cohorts=<AMD/F>,<AMD/M> (no ?cohort=): subtitle "2 Kohorten verglichen · AMD/F, AMD/M".
- "Kohorten vergleichen" → unticked AMD/M: no checkbox disabled (all d=false); URL "?tab=trajectories&cohorts=5c722744-…" (AMD/F only). The view switched to the single-cohort layout, but headed "Alle Patienten" with "245 Patient:innen · 245 Fälle" — the remaining cohort AMD/F (73) is not the one shown.
- Re-ticked AMD/M → "2 Kohorten verglichen · AMD/F, AMD/M", OD medians #6ee7b7, #fcd34d. Ticked DR → "3 Kohorten verglichen · AMD/F, AMD/M, DR", medians #6ee7b7, #fcd34d, #67e8f9; drawer stayed open and responsive (screenshot).
- Review reason: expectation only says "single-cohort layout"; which cohort it should show is not specified, but showing all patients while the URL names AMD/F looks inconsistent.

### UIR-TRAJ-037

**Result: pass**

- /analysis?tab=trajectories&metric=interval&cohorts=<AMD/F>,<AMD/M>.
- Above chart: swatch rgb(4,120,87) "AMD/F · Median 44 Tage", swatch rgb(180,83,9) "AMD/M · Median 43 Tage". Bars per bin side by side: fill #047857 ×4, #b45309 ×5. Recharts legend below: "AMD/F", "AMD/M" (screenshot).
- Side observation: page header reads "Aktive Kohorte: Alle Patienten · verglichen mit: AMD/F, AMD/M" / "245 Fälle in der aktuellen Kohorte" when only cohorts= (no cohort=) is given.

### UIR-TRAJ-038

**Result: review**

- Step 1–2 (metric=responder, all 245): "Responder-Klassifikation" grouped bars x = OD / OS / OD + OS; legend Non-Responder rgb(220,38,38), Partial rgb(202,138,4), Responder rgb(22,163,74); divider; "Medianverlauf nach Bucket" with line strokes #16a34a / #ca8a04 / #dc2626 ([UIR-TRAJ-038-single.jpg](registry-run/UIR-TRAJ-038-single.jpg), from UIR-TRAJ-013).
- Step 3 (cohorts=<AMD/F>,<AMD/M>): two bordered blocks headed swatch + "AMD/F" + "(N=73)" and "AMD/M" + "(N=76)", each with its own grouped bar chart (screenshot). Name colour read from DOM: see note.
- Colours (DOM): swatches rgb(4,120,87) / rgb(180,83,9); the names "AMD/F"/"AMD/M" are oklch(0.967 …) (near-white) and "(N=73)"/"(N=76)" oklch(0.551 …) (grey) — not in the cohort colour.
- Review reason: the expectation can be read as requiring name and N in the cohort colour; only the swatch is coloured.
- Note: in compare mode the "Medianverlauf nach Bucket" section is not shown (only small multiples) — the expectation does not require it there.

### UIR-TRAJ-015

**Result: review**

- Saved search "UKA/F" (Universitätsklinikum Aachen + Weiblich, 19 Fälle) via "Outcomes anzeigen" → heading "UKA/F", "19 Patient:innen · 19 Fälle".
- Drawer on open: Median ✓, Individuelle Kurven ✓, Streupunkte ✗, Streuband (IQR) ✓ — not all four ticked. The session already held "Streupunkte off" from UIR-TRAJ-030 (settings persist per session, see help text), so the small-cohort default was not applied; a fresh session was not tested. Ticked Streupunkte to start from all four.
- Counts per panel (median paths w4 / thin curves w1.5 / IQR area / dots): all four OD 1/11/1/214, OS 1/8/1/108, OD+OS 1/19/1/322.
  - −Median: 0/11/1/214 (…); +Median: back. −Streuband: area 0; +: 1. −Streupunkte: dots 0; +: 214/108/322. −Individuelle Kurven: thin 0; +: 11/8/19. Every other element unchanged in each state; no placeholder/blank panel observed.
- Review reason: toggle behaviour passes; the "opens with all four layers ticked" precondition was not met because of session-persisted settings — tester to judge/confirm in a fresh session.

### UIR-TRAJ-026

**Result: pass**

- Saved search UKA/F (19 patients), "Streupunkte" off, "Individuelle Kurven" on (11 thin lines #9ca3af width 1.5 in OD).
- Hover between two vertices of one line (473/518 screen): that path stroke-width 3.75 (stroke #9ca3af; dark mode — "darker" in light mode not checked), tooltip "Tage seit Baseline: 689 | Patient: EM-UKA-0017 | Visus-Veränderung zum Ausgangswert (logMAR): 0,27 | Klicken öffnet die Einzelfallansicht" (zoom checked).
- Mouse moved away: no path wider than 1.5.
- "Streupunkte" ticked, hover the dot at the same vertex (481/522): tooltip with the same patient/values, no thickened line.

### UIR-TRAJ-027

**Result: review**

- UKA/F, curves only. Segment of EM-UKA-0017's line between vertices A (466/514, peak) and B (481/522).
- Mid-segment (474/518): line width 3.75, tooltip "Tage seit Baseline: 689 | Patient: EM-UKA-0017 | … 0,27" (values of visit B).
- Onto vertex B: still width 3.75, same tooltip (689 d, 0,27).
- Onto vertex A: no thickened line; tooltip "Tage seit Baseline: 635 | Kohorten-Median Visus: -0,16 | IQR: -0,25 – -0,12" (median), although A lies 40 px away from the median line.
- Review reason: behaviour matches for one vertex but not the other; tester please check manually.

### UIR-TRAJ-029

**Result: pass**

- UKA/F (19 ≤ 100), "Streupunkte" off, "Individuelle Kurven" on. Hover between two vertices → line width 3.75, tooltip "Patient: EM-UKA-0017 …".
- Click at the same point → /case/pat-uka-017, first heading "EM-UKA-0017" (case opened scrolled down, same side observation as UIR-TRAJ-028).

### UIR-TRAJ-017

**Result: review**

- /analysis?tab=trajectories&cohort=does-not-exist: card with h2 "Keine Patient:innen in dieser Kohorte", text "Passen Sie den Filter in der Kohortenbildung an oder wählen Sie eine andere gespeicherte Suche.", link "Zur Kohortenbildung" (href /cohort). Header above shows "Alle Patienten / 0 Patient:innen · 0 Fälle" while the page header says "Aktive Kohorte: Alle Patienten · 245 Fälle".
- Dark mode: the h2 has class text-gray-900 without dark variant, colour oklch(0.21 …) = background → title invisible (screenshot shows only icon, hint and link).
- Link click → /cohort, "Kohortenbildung".
- Step 3: read-only GET /api/fhir/bundles — every non-stub patient in all six centres has CRT observations (UKA 35/35, UKC 45/45, UKG 45/45, UKL 45/45, UKM 45/45, UKT 30/30), so a saved search without CRT data cannot be built → not testable.
- Review reason: steps 1–2 behave as specified but the title is invisible in dark mode; step 3 not testable.

### UIR-TRAJ-019

**Result: pass**

- All 245 cases; "Streupunkte" unticked first (session state), then ticked: OD 1836 dots.
- Metric CRT: 1028 dots, checkbox ticked; back to Visus: 1836 dots, ticked.
- "Kohorten vergleichen" ("Alle Patienten" pre-ticked) + AMD/F + AMD/M ticked: "3 Kohorten verglichen · Alle Patienten, AMD/F, AMD/M"; OD dots per cohort colour rgba(110,231,183,0.7) ×1836, rgba(252,211,77,0.7) ×650, rgba(103,232,249,0.7) ×682 (screenshot). (Procedure says "tick two saved cohorts"; with the pre-ticked first row this gives 3.)
- "Einzelne Kohorte anzeigen": "245 Patient:innen · 245 Fälle", 1836 dots; "Diagramm-Anzeige" reopened: "Streupunkte" still ticked.

### UIR-TRAJ-043

**Result: pass**

- No "Testkohorte (146 patients)" exists for this user; used all 245 cases (and AMD/F for compare) instead.
- Curves and dots off: [data-testid=outcomes-drilldown-hint] "Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen." (Visus and CRT); next sibling is the panel grid.
- "Individuelle Kurven" ticked: "Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen." (CRT and Visus), directly above the panels.
- Comparison active (AMD/F vs AMD/M, UIR-TRAJ-033): line "Einzelfallansicht nur ohne Kohortenvergleich" above the charts (screenshot).
- English with curves on (during UIR-TRAJ-045): "Click a curve or a measurement point to open the case view.", next sibling = panel grid.

### UIR-SET-011

**Result: pass**

- Admin (TOTP cleared by the operator, see State changes). /settings, card "Meine Authenticator-App (TOTP)", sub-section "Sitzungstoken-Gültigkeiten".
- Inputs in that sub-section: exactly two type=number — "Refresh-Token-Gültigkeit (Stunden)" = 8 (hint "Mindestens 1 Stunde. Bestimmt, wie lange ein Refresh-Token gültig bleibt.") and "Maximale Sitzungsdauer (Stunden)" = 12 (hint "Muss ≥ Refresh-TTL sein. Absolute Obergrenze der Sitzungsdauer."); one "Speichern" button. No max-login-attempts, inactivity-timeout or warning-lead-time field.

### UIR-SET-012

**Result: pass**

- Typed 4 into "Maximale Sitzungsdauer (Stunden)" (Refresh 8), no save: field border-red-400; role=alert "Absolute Grenze muss ≥ Refresh-TTL sein."; sub-section "Speichern" disabled=true, opacity 0.5 (greyed).
- Typed 12: alert gone, button enabled. Nothing saved.

### UIR-SET-013

**Result: pass**

- /settings "Therapieunterbrechung": fields 120 and 365 (defaults; this deployment had been restored to them).
- Set 90 / 300, "Speichern": PUT /api/settings sent (fetch wrapper), green "Einstellungen gespeichert" observed (50 ms poller).
- Reload: 90 / 300.
- Restored to 120 / 365 afterwards (GET /api/settings: therapyInterrupterDays 120, therapyBreakerDays 365).

### UIR-SET-014

**Result: pass**

- Starting from 120/365 (fetch wrapper counting non-GET /api/settings calls installed after the restore save).
- Interrupter 400 (breaker 365), "Speichern": both inputs border-red-400, text "Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein."; PUT count 0. The banner poller recorded only the fade-out of the banner from the preceding restore save (true→false), no new green banner.
- Interrupter cleared (value becomes 0), "Speichern": same error, PUT count 0.
- Reload: 120 / 365.
- Side observation (dark mode): in the error state the inputs get a light red background and their values are not readable in the screenshot (both fields appear empty).

### UIR-SET-016

**Result: pass**

- "Klinische Schwellenwerte": CRT kritischer Schwellenwert (µm) 400, Visus kritischer Schwellenwert 0.1, IOD kritischer Schwellenwert (mmHg) 21, Visus-Sprung Schwellenwert 0.3.
- CRT 410 + "Speichern": green "Einstellungen gespeichert" (poller). Reload: 410.
- settings.yaml on the host not readable from the sandbox; GET /api/settings (YAML served from the same file) contains "criticalCrtUm: 410".
- Left at 410 for UIR-SET-015 (reset), see there.

### UIR-SET-018

**Result: pass**

- "Plausibilitätsbereiche": Visus Minimum 0 / Visus Maximum 2, CRT Minimum (µm) 100 / CRT Maximum (µm) 800, IOD Minimum (mmHg) 5 / IOD Maximum (mmHg) 40.
- CRT Maximum 900 + "Speichern": green banner (poller still true from the previous save within 3 s; save accepted). Reload: 900; GET /api/settings "crtMax: 900".
- Left at 900 for UIR-SET-015.

### UIR-SET-015

**Result: pass**

- Saved interrupter 90 (plus CRT critical 410 and CRT max 900 from UIR-SET-016/-018); GET /api/settings: therapyInterrupterDays 90, criticalCrtUm 410, crtMax 900.
- "Auf Standardwerte zurücksetzen": green "Einstellungen gespeichert" immediately; fields 120 365 | 400 0.1 21 0.3 | 0 2 100 800 5 40.
- Reload: same defaults.
- Step 5 (docker exec on the verify container) not possible for me (Docker not available in the sandbox). Equivalent read-only check: GET /api/settings after the reset still contains "server:\n  host: 0.0.0.0\n  port: 3000\n  dataDir: /data\n  serveFrontend: true" and "stubs:\n  factorMin: 2\n  factorMax: 8" (one stubs: section). Tester may repeat the docker command.
- Also unchanged by the reset: twoFactorEnabled false, dataSource local.

### UIR-SET-017

**Result: pass**

- "CRT kritischer Schwellenwert (µm)" cleared (shows 0), "Speichern" (Klinische Schwellenwerte): all four inputs border-red; role=alert "Ungültige Schwellenwerte. Bitte Eingaben prüfen."; non-GET /api/settings calls 0; no green banner (50 ms poller).
- Typed 400, "Speichern": no alert, no red borders, 1 PUT, green "Einstellungen gespeichert".

### UIR-SET-019

**Result: pass**

- "Visus Minimum" 2.5 (Maximum 2), "Speichern" (Plausibilitätsbereiche): all six inputs border-red; role=alert "Ungültige Plausibilitätsbereiche. Bitte Eingaben prüfen."; 0 PUT; no banner.
- "Visus Minimum" 0, "Speichern": alert and red borders gone, 1 PUT, green "Einstellungen gespeichert".

### UIR-SET-020

**Result: pass**

- Before: /doc-quality Plausibilität card 100 % (all centre badges 100 % in the earlier UIR-THEME-009 overview).
- /settings "CRT Maximum (µm)" 600 + "Speichern" (GET /api/settings crtMax: 600). Sidebar "Dokumentationsqualität": expanded "Plausibilitätsbereiche" row "CRT | 100 – 600 µm | LP267955-5". Overall Plausibilität still shows 100 % (rounded); centre badges UKL 100, UKC 99, UKM 100, UKG 100, UKA 100, UKT 100 %.
- UKC row → "Zentrumsdetails — UKC": Plausibilität 99 %, table row "CRT 100 – 600 µm" (screenshot).
- Restored CRT Maximum to 800 (GET: crtMax 800, criticalCrtUm 400, visusMin 0, 120/365).

### UIR-SET-021

**Result: pass**

- "Datenquelle": radio "FHIR-Server (Blaze)" → field "FHIR-Server URL" (http://localhost:8080/fhir) and button "Verbindung testen" appear.
- URL http://localhost:9/fhir, blur → green "Einstellungen gespeichert"; GET /api/settings dataSource type blaze, blazeUrl http://localhost:9/fhir.
- "Verbindung testen" → red "Verbindung fehlgeschlagen — Cannot reach FHIR server at http://localhost:9/fhir/metadata: fetch failed" (screenshot).
- Step 5 not executed: no Blaze server available in this setup.
- Restored: URL http://localhost:8080/fhir (blur), radio "Lokale Dateien" → URL field and test button hidden; GET: type local, blazeUrl http://localhost:8080/fhir.

### UIR-SET-023

**Result: not testable**

- The deployment already holds the two issue reports created during the FEEDBACK items, so the 0 → 1 transition cannot be observed without deleting them (not done).
- Observed: "Issues exportieren" section text "2 gemeldete(s) Problem(e)", button "Issues exportieren" enabled (screenshot). No further report was submitted.
- Tester: check on a deployment with an empty feedback/ directory.

### UIR-THEME-010

**Result: review**

- localStorage 'emd-locale' (was "de") removed, reload (session kept): German — "Willkommen, System Administrator.", sidebar Startseite … Einstellungen, button "English".
- "English" (no reload: a window marker set before the switch survived all following SPA navigations). Visited via sidebar links: Home, Cohort Builder, Analysis (Aggregate + Trajectories), Data Quality, Documentation Quality, Administration ("User Management"), Audit Log ("Access Audit Log"), Settings, Account; case view via "Open case (pseudonym)" (EM-UKA-0001). Automated scan of headings/buttons/labels/th/options/SVG text for German words: only user data ("UKA-Kohorte" — a saved-search name) and the label "Status" (same in both languages).
- /doc-quality EN cards: "Completeness", "Data Completeness", "Plausibility", "Overall Score" (screenshot).
- Remaining German term in English UI: metric tab "Visus" (next to "CRT", "Treatment Interval"), case-view chart titles "Visus Distribution" and "Visus vs. CRT" ([UIR-THEME-010-case-en.jpg](registry-run/UIR-THEME-010-case-en.jpg)), while other places use "Visual Acuity".
- "Deutsch": all pages revisited — German headings (Kohortenbildung, Kohortenanalyse, Datenqualitätsprüfung, Dokumentationsqualität, Nutzerverwaltung, Zugriffsprotokoll, Einstellungen, Konto), cards "Vollzähligkeit", "Vollständigkeit", "Plausibilität", "Gesamtbewertung"; English-word scan found only "Export" (Startseite button) and option "Administration" (both valid German).
- Review reason: "Visus" in the English UI — tester to judge whether this counts as untranslated.
