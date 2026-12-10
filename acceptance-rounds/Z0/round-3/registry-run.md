# Registry run — cycle Z0, round 3

Executed by Claude (O-51); every result must be reviewed and transferred by a tester; every fail is reproduced manually before it becomes a finding.

| Field | Value |
|---|---|
| Round / cycle | round 3 / Z0 (`round.json` opened 2026-12-09T22:13:14Z) |
| Version | 1.21.2 |
| Digest | `sha256:d63535a327fe00b5bcecb7a56cdddbbed8d9323f12a251bf2a9948a5f1ada81c` |
| Container | `emd-registry`, `docker run -d --name emd-registry -p 127.0.0.1:3313:3000 -v emd-registry-vol:/data ghcr.io/okohlbacher/eyematics-emd-app@<digest>` (run by Claude outside the sandbox) |
| `healthz` | `{"status":"ok","version":"1.21.2"}` — equals `version` (read with `node fetch` inside the container; `curl` is denied in auto mode) |
| `docker inspect .Image` | `sha256:6d9809059410756ec354003e1124ec8ae2617557f188e4dcda2ccae8c7b436b1` |
| `RepoDigests` | `ghcr.io/okohlbacher/eyematics-emd-app@sha256:d63535a327fe00b5bcecb7a56cdddbbed8d9323f12a251bf2a9948a5f1ada81c` — contains the round digest |
| Differences to EMD-accept | local plain HTTP on `127.0.0.1:3313`, no reverse proxy, fresh default seed of the image (7 standard users, documented seed password), image-default `settings.yaml` |
| Browser tool | `mcp__claude-in-chrome__*` (fallback; the desktop Browser pane is not available in this session) |
| Date / time | 2026-12-09, start 23:26 CET — end 2026-12-10 01:40 CET (Europe/Berlin) |
| Claude Code | 2.1.341 (cycle pins 2.1.327 — deviation flagged by the SessionStart hook; operator to record in `deviations.md`) |
| Operator rule | Items whose expectation depends on HTTPS, reverse proxy, secure cookies or security headers of the production environment → `not testable (deployment)`; checked by a tester on EMD-accept |

> **Status: complete** — all 325 registry items of round.json have a section below.

## Summary

<!-- SUMMARY:BEGIN -->
Totals: 325 of 325 items — pass 279, fail 15, review 19, not testable 12

**Fail:** UIR-ADMIN-025, UIR-AUDIT-002, UIR-AUDIT-012, UIR-AUTH-014, UIR-CASE-001, UIR-COH-014, UIR-COH-025, UIR-FEEDBACK-010, UIR-QUAL-025, UIR-QUAL-032, UIR-SET-010, UIR-THEME-008, UIR-THEME-009, UIR-THEME-010, UIR-TRAJ-001

**Review:** UIR-AGG-010, UIR-AGG-018, UIR-CASE-006, UIR-CASE-035, UIR-CASE-047, UIR-CASE-052, UIR-COH-026, UIR-COH-030, UIR-DEPLOY-009, UIR-DOCQ-011, UIR-DOCQ-019, UIR-NAV-014, UIR-QUAL-003, UIR-QUAL-028, UIR-SET-008, UIR-THEME-007, UIR-TRAJ-014, UIR-TRAJ-032, UIR-TRAJ-036

**Not testable:** UIR-ADMIN-014 (tooling), UIR-ADMIN-027, UIR-AUDIT-013, UIR-AUTH-019, UIR-AUTH-027, UIR-CASE-038, UIR-DEPLOY-002, UIR-DEPLOY-005, UIR-DEPLOY-012, UIR-LAND-002 (tooling), UIR-SET-023, UIR-TRAJ-017

| # | ID | Result | Short | Screenshot |
|---|---|---|---|---|
| 1 | [UIR-ADMIN-001](#uir-admin-001) | pass | forscher1 → /admin lands on /, no table, no Verwaltung | [UIR-ADMIN-001.jpg](registry-run/UIR-ADMIN-001.jpg) |
| 2 | [UIR-ADMIN-002](#uir-admin-002) | pass | 7 header columns as expected; admin today 09.12.26, 23:28; never-logged-in show — | [UIR-ADMIN-002.jpg](registry-run/UIR-ADMIN-002.jpg) |
| 3 | [UIR-ADMIN-004](#uir-admin-004) | pass | UKT → admin, kliniker, klinikleitung (3 von 7); researcher → forscher1, forscher2 (2 von 7) | [UIR-ADMIN-004.jpg](registry-run/UIR-ADMIN-004.jpg) |
| 4 | [UIR-ADMIN-005](#uir-admin-005) | pass | Forscher/in → forscher1, forscher2 (2 von 7); reset → 7 rows, '7 Nutzer' | [UIR-ADMIN-005.jpg](registry-run/UIR-ADMIN-005.jpg) |
| 5 | [UIR-ADMIN-006](#uir-admin-006) | pass | Options Alle Zentren, UKA…UKT; UKM → admin, diz_manager, klinikleitung | [UIR-ADMIN-006.jpg](registry-run/UIR-ADMIN-006.jpg) |
| 6 | [UIR-ADMIN-008](#uir-admin-008) | pass | Form: Benutzerkennung*, Vorname*, Nachname*, Rolle* (Forscher/in), UKA…UKT, Speichern/Abbrechen | [UIR-ADMIN-008.jpg](registry-run/UIR-ADMIN-008.jpg) |
| 7 | [UIR-ADMIN-009](#uir-admin-009) | pass | Create + edit role selects: Forscher/in, IT-Administrator, Epidemiolog/in, Kliniker/in, DIZ Data Manager, Klinikleitung | [UIR-ADMIN-009.jpg](registry-run/UIR-ADMIN-009.jpg) |
| 8 | [UIR-ADMIN-010](#uir-admin-010) | pass | 3× 'Pflichtfeld' + centre error, red borders, no user, no banner | [UIR-ADMIN-010.jpg](registry-run/UIR-ADMIN-010.jpg) |
| 9 | [UIR-ADMIN-011](#uir-admin-011) | pass | Only centre error shown, form stays open, still 7 rows | [UIR-ADMIN-011.jpg](registry-run/UIR-ADMIN-011.jpg) |
| 10 | [UIR-ADMIN-013](#uir-admin-013) | pass | Green banner 'Benutzer erfolgreich erstellt', 16-char mono password, 30s hint, Kopieren/Schließen | [UIR-ADMIN-013.jpg](registry-run/UIR-ADMIN-013.jpg) |
| 11 | [UIR-ADMIN-014](#uir-admin-014) | not testable (tooling) | 'Kopiert!' shown and back to 'Kopieren' after ~2 s; paste via the extension's Ctrl+V gave 24 unrelated chars ≠ password (2 attempts) | — |
| 12 | [UIR-ADMIN-018](#uir-admin-018) | pass | forscher2 saved as Epidemiolog/in with chips UKC UKG; names/Aktiv editable in row | [UIR-ADMIN-018.jpg](registry-run/UIR-ADMIN-018.jpg) |
| 13 | [UIR-ADMIN-020](#uir-admin-020) | pass | forscher2 listed with grey 'inaktiv' badge; login fails with generic 'Falsches Passwort…' | [UIR-ADMIN-020.jpg](registry-run/UIR-ADMIN-020.jpg) |
| 14 | [UIR-ADMIN-022](#uir-admin-022) | pass | Cancel → unchanged; OK → green banner 'Generiertes Passwort:' + 16-char mono | [UIR-ADMIN-022.jpg](registry-run/UIR-ADMIN-022.jpg) |
| 15 | [UIR-ADMIN-024](#uir-admin-024) | pass | TOTP enrolled (in-page code), admin reset with exact confirm text, no banner; forscher2 then logs in without OTP | [UIR-ADMIN-024.jpg](registry-run/UIR-ADMIN-024.jpg) |
| 16 | [UIR-ADMIN-025](#uir-admin-025) | fail | Panel, Key, 3 timestamps, both buttons, blue chevron, aria-expanded true — but 'Aktive Sitzungen (3)': two ended forscher2 sessions still listed | [UIR-ADMIN-025.jpg](registry-run/UIR-ADMIN-025.jpg) |
| 17 | [UIR-ADMIN-026](#uir-admin-026) | pass | Row gone → 'Keine aktiven Sitzungen.'; forscher2 tab → /login on next (forced) refresh, refresh 401 | [UIR-ADMIN-026.jpg](registry-run/UIR-ADMIN-026.jpg) |
| 18 | [UIR-ADMIN-027](#uir-admin-027) | not testable | Admin side as expected ('Abmeldung läuft…' → 'Keine aktiven Sitzungen.'); client part needs 2 separate browsers | [UIR-ADMIN-027.jpg](registry-run/UIR-ADMIN-027.jpg) |
| 19 | [UIR-ADMIN-029](#uir-admin-029) | pass | Own icon: span text-gray-300, cursor not-allowed, title as expected, click no effect; forscher1 icon red button | [UIR-ADMIN-029.png](registry-run/UIR-ADMIN-029.png) |
| 20 | [UIR-ADMIN-032](#uir-admin-032) | pass | After Abbrechen only the button remains; reopened form empty, Forscher/in, no centre, no red; no user created | [UIR-ADMIN-032.jpg](registry-run/UIR-ADMIN-032.jpg) |
| 21 | [UIR-AGG-001](#uir-agg-001) | pass | tablist 'Kohortenanalyse' with Aggregiert (selected, blue) + Verläufe; 5 chart cards; URL /analysis | [UIR-AGG-001.jpg](registry-run/UIR-AGG-001.jpg) |
| 22 | [UIR-AGG-002](#uir-agg-002) | pass | Verläufe → ?tab=trajectories; Aggregiert → /analysis; ?tab=bogus → Aggregiert selected | [UIR-AGG-002.jpg](registry-run/UIR-AGG-002.jpg) |
| 23 | [UIR-AGG-003](#uir-agg-003) | pass | Weiblich: 135 on Kohortenbildung = 135 on Analyse; ?filters with __proto__/foo → 135, no error | [UIR-AGG-003.jpg](registry-run/UIR-AGG-003.jpg) |
| 24 | [UIR-AGG-004](#uir-agg-004) | pass | 'Gefilterte Kohorte · Geschlecht: female · Alter 60–80'; 'Meine Kohorte'; 'Alle Patienten' | [UIR-AGG-004.png](registry-run/UIR-AGG-004.png) |
| 25 | [UIR-AGG-005](#uir-agg-005) | pass | URL ?tab=trajectories&cohort=e4a82b06…; 'AMD-Test'; 149 = 149; name persists on Aggregiert | [UIR-AGG-005.jpg](registry-run/UIR-AGG-005.jpg) |
| 26 | [UIR-AGG-006](#uir-agg-006) | pass | Grey line '149 Fälle in der aktuellen Kohorte' = Kohortenbildung count 149 | [UIR-AGG-006.jpg](registry-run/UIR-AGG-006.jpg) |
| 27 | [UIR-AGG-007](#uir-agg-007) | pass | Dialog 158 entries, desc. CRT (632 first); Esc → focus on button; case header Pseudonym; Zurück → /analysis; per-cohort red counts | [UIR-AGG-007.jpg](registry-run/UIR-AGG-007.jpg) |
| 28 | [UIR-AGG-008](#uir-agg-008) | pass | 400: 158 → 250: 245 '(CRT > 250 µm)'; red marks 7687 (250) vs 5136 (400); restored to 400 | [UIR-AGG-008.png](registry-run/UIR-AGG-008.png) |
| 29 | [UIR-AGG-009](#uir-agg-009) | pass | Aachen chip: 245 → 35, badge 1, 1 bar (UKA); Zurücksetzen → 'Alle Zentren', 245, 6 bars | [UIR-AGG-009.jpg](registry-run/UIR-AGG-009.jpg) |
| 30 | [UIR-AGG-010](#uir-agg-010) | review | epidemiologe: 3 chips (UKA, UKC, UKG — seed), 125 → 35 → 125 'Alle Zentren'; forscher1: no chip row, 35 UKA cases | [UIR-AGG-010.jpg](registry-run/UIR-AGG-010.jpg) |
| 31 | [UIR-AGG-011](#uir-agg-011) | pass | 6 bars UKA…UKT; tooltips Fälle 35/45/45/45/45/30, sum 245 = header | [UIR-AGG-011.jpg](registry-run/UIR-AGG-011.jpg) |
| 32 | [UIR-AGG-012](#uir-agg-012) | pass | Tooltip 'Altersbedingte Makuladegeneration (267718000)' / 'Fälle: 181'; legend 15 entries, 250px scroll box | [UIR-AGG-012.jpg](registry-run/UIR-AGG-012.jpg) |
| 33 | [UIR-AGG-013](#uir-agg-013) | pass | Quarter ticks 2022-Q1…2026-Q3; tooltip 'Quartal: 2022-Q4' / 'Mittlerer Visus: 0,259'; one green line | [UIR-AGG-013.png](registry-run/UIR-AGG-013.png) |
| 34 | [UIR-AGG-014](#uir-agg-014) | pass | Labels <200…>400; 5 violet bars with distinct heights, <200 empty; tooltip 'Messungen: 477' | [UIR-AGG-014.png](registry-run/UIR-AGG-014.png) |
| 35 | [UIR-AGG-015](#uir-agg-015) | pass | 245 points #10b981 = Verläufe median colour; x 51→95 J. ascending; dashed #dc2626 'Median: 0.35'; tooltip Alter/Visus | [UIR-AGG-015.png](registry-run/UIR-AGG-015.png) |
| 36 | [UIR-AGG-016](#uir-agg-016) | pass | Button rightmost (1812 px) on both tabs; legend AMD-Test + DR with squares; all 5 charts #6ee7b7/#fcd34d = Verläufe medians | [UIR-AGG-016.jpg](registry-run/UIR-AGG-016.jpg) |
| 37 | [UIR-AGG-018](#uir-agg-018) | review | Dark: grid #374151, ticks #9ca3af, tooltips bg #1f2937 + light text — legend 'Mittlerer Visus' stays series green | [UIR-AGG-018.jpg](registry-run/UIR-AGG-018.jpg) |
| 38 | [UIR-AGG-019](#uir-agg-019) | pass | Weitermachen row 1 'AMD-Test / Analyse' → same /analysis?tab=trajectories&cohort=e4a82b06…, 149 | [UIR-AGG-019.jpg](registry-run/UIR-AGG-019.jpg) |
| 39 | [UIR-AGG-020](#uir-agg-020) | pass | EN: 'Diagnosis Distribution', legend/slices English ('Diabetic Retinopathy'), tooltip '… (267718000)' / 'Cases: 181' | [UIR-AGG-020.jpg](registry-run/UIR-AGG-020.jpg) |
| 40 | [UIR-AUDIT-002](#uir-audit-002) | fail | Heading + 5 columns as expected, order non-increasing — but the login is row 3 below two same-second data/settings rows | [UIR-AUDIT-002.jpg](registry-run/UIR-AUDIT-002.jpg) |
| 41 | [UIR-AUDIT-005](#uir-audit-005) | pass | 'Einträge: 142 von 425' → Authentifizierung 'Einträge: 32 von 69' | [UIR-AUDIT-005.jpg](registry-run/UIR-AUDIT-005.jpg) |
| 42 | [UIR-AUDIT-006](#uir-audit-006) | pass | Authentifizierung top row '09.12.26, 23:47:23 | admin | Anmeldung | Anmeldung als admin | 200' green | [UIR-AUDIT-006.jpg](registry-run/UIR-AUDIT-006.jpg) |
| 43 | [UIR-AUDIT-011](#uir-audit-011) | pass | Benutzer forscher1: all rows forscher1, 145 von 428 → 10 von 28; kliniker /audit → '/', no Protokoll/select | [UIR-AUDIT-011.jpg](registry-run/UIR-AUDIT-011.jpg) |
| 44 | [UIR-AUDIT-012](#uir-audit-012) | fail | Authentifizierung and Administration both also list 'Sonstige Aktion' rows (9 / 6) | [UIR-AUDIT-012.jpg](registry-run/UIR-AUDIT-012.jpg) |
| 45 | [UIR-AUDIT-013](#uir-audit-013) | not testable | Von today: all rows today but count not lower (no older entries on the fresh volume); Bis yesterday → 'Keine Audit-Einträge …' | [UIR-AUDIT-013.jpg](registry-run/UIR-AUDIT-013.jpg) |
| 46 | [UIR-AUDIT-014](#uir-audit-014) | pass | Outcomes 9 → hash c657a31682aeda68 → 4 rows; maxLength 128; '%' and '_' → red 'Server returned 400' | [UIR-AUDIT-014.jpg](registry-run/UIR-AUDIT-014.jpg) |
| 47 | [UIR-AUDIT-015](#uir-audit-015) | pass | Provoked 401; 'Nur Fehler' → 10 von 16, only amber 400/401/403 badges; untick → full list | [UIR-AUDIT-015.jpg](registry-run/UIR-AUDIT-015.jpg) |
| 48 | [UIR-AUDIT-016](#uir-audit-016) | pass | audit-log-2026-12-09.csv, header Zeitpunkt…Status, 35 rows = table, same Aktion order; future Von → button disabled | [UIR-AUDIT-016.jpg](registry-run/UIR-AUDIT-016.jpg) |
| 49 | [UIR-AUDIT-017](#uir-audit-017) | pass | audit-export-2026-12-09.json {entries,total 436,truncated false}, all categories incl. 385 GETs; non-admin: no page/button | [UIR-AUDIT-017.jpg](registry-run/UIR-AUDIT-017.jpg) |
| 50 | [UIR-AUDIT-018](#uir-audit-018) | pass | Only CSV/JSON buttons; 0 controls in rows, no app menu on right-click; DELETE → 404 {"error":"Not found"}, entry remains | [UIR-AUDIT-018.jpg](registry-run/UIR-AUDIT-018.jpg) |
| 51 | [UIR-AUDIT-019](#uir-audit-019) | pass | Future Von → no table, grey 'Keine Audit-Einträge …', 'Einträge: 0', CSV disabled | [UIR-AUDIT-019.jpg](registry-run/UIR-AUDIT-019.jpg) |
| 52 | [UIR-AUTH-001](#uir-auth-001) | pass | /cohort, /analysis, /case/x, /settings, / → /login with login card, no app content | [UIR-AUTH-001.jpg](registry-run/UIR-AUTH-001.jpg) |
| 53 | [UIR-AUTH-002](#uir-auth-002) | pass | Labels Benutzerkennung/Passwort, autofocus, placeholder 'Benutzername', full-width blue 'Weiter', no OTP | [UIR-AUTH-002.jpg](registry-run/UIR-AUTH-002.jpg) |
| 54 | [UIR-AUTH-003](#uir-auth-003) | pass | 1st click: type=text, 'Passwort verbergen', pressed true, eye-off; 2nd: password, 'Passwort anzeigen', false, eye | [UIR-AUTH-003.png](registry-run/UIR-AUTH-003.png) |
| 55 | [UIR-AUTH-004](#uir-auth-004) | pass | English → Username/Password/Continue, toggle 'Deutsch'; again → Benutzerkennung/Passwort/Weiter, 'English' | [UIR-AUTH-004.jpg](registry-run/UIR-AUTH-004.jpg) |
| 56 | [UIR-AUTH-006](#uir-auth-006) | pass | forscher1 → '/', 'Willkommen, Anna Müller.', UKA card; footer forscher1 / researcher | [UIR-AUTH-006.jpg](registry-run/UIR-AUTH-006.jpg) |
| 57 | [UIR-AUTH-008](#uir-auth-008) | pass | nobody_xyz and forscher1+wrong → identical 'Falsches Passwort…' / 'Noch 4 Versuch(e) übrig.'; inputs enabled; correct → '/' | [UIR-AUTH-008.jpg](registry-run/UIR-AUTH-008.jpg) |
| 58 | [UIR-AUTH-009](#uir-auth-009) | pass | forscher2 wrong ×2 → 'Noch 4 Versuch(e) übrig.' then 'Noch 3 Versuch(e) übrig.' | [UIR-AUTH-009.png](registry-run/UIR-AUTH-009.png) |
| 59 | [UIR-AUTH-010](#uir-auth-010) | pass | Failures 1–4 'Noch 4…1'; 5th 'Zu viele Fehlversuche…' + 'Konto gesperrt… 00:31' ticking per second, button disabled/not-allowed; at 00:00 cleared; login OK | [UIR-AUTH-010.png](registry-run/UIR-AUTH-010.png) |
| 60 | [UIR-AUTH-012](#uir-auth-012) | pass | 2FA off → '/' directly; on → OTP step text, label, centred input max 16, blue Anmelden, grey Zurück; 123456 → '/' | [UIR-AUTH-012.jpg](registry-run/UIR-AUTH-012.jpg) |
| 61 | [UIR-AUTH-013](#uir-auth-013) | pass | Zurück → credentials step with 'forscher1' and the password still filled; '/' → /login | [UIR-AUTH-013.jpg](registry-run/UIR-AUTH-013.jpg) |
| 62 | [UIR-AUTH-014](#uir-auth-014) | fail | Wrong OTP → 'Ungültiger OTP-Code…' above credentials form (OK) — but no lockout after 2 password + 7 OTP failures | [UIR-AUTH-014.jpg](registry-run/UIR-AUTH-014.jpg) |
| 63 | [UIR-AUTH-015](#uir-auth-015) | pass | Footer 'DI' round badge, diz_manager, 'Data_manager' (capitalize); title 'Konto' → /account 'Konto'; Abmelden → /login, no sidebar | [UIR-AUTH-015.png](registry-run/UIR-AUTH-015.png) |
| 64 | [UIR-AUTH-016](#uir-auth-016) | pass | Abmelden → /login; Back → /login; /cohort typed → /login, no cohort content | [UIR-AUTH-016.jpg](registry-run/UIR-AUTH-016.jpg) |
| 65 | [UIR-AUTH-017](#uir-auth-017) | pass | Logout clears emd-token, emd-cohort-filters (+ outcomes view); no emd-recent key ever written; after re-login Weitermachen empty, filters reset | [UIR-AUTH-017.jpg](registry-run/UIR-AUTH-017.jpg) |
| 66 | [UIR-AUTH-018](#uir-auth-018) | pass | Logout in tab 1 → tab 2 (/analysis) loads /login by itself, navigation start 3 ms after the click | [UIR-AUTH-018.jpg](registry-run/UIR-AUTH-018.jpg) |
| 67 | [UIR-AUTH-019](#uir-auth-019) | not testable | Needs quitting and restarting the whole browser — not possible with the tool (operator's own Chrome) | — |
| 68 | [UIR-AUTH-020](#uir-auth-020) | pass | At 59 s fixed amber top bar with the exact text + 'Automatische Abmeldung in 01:00', ticking 00:59, 00:58 … | [UIR-AUTH-020.jpg](registry-run/UIR-AUTH-020.jpg) |
| 69 | [UIR-AUTH-021](#uir-auth-021) | pass | Mouse move at 00:34 → bar gone within 1 s; ~135 s of periodic moves → no bar, still on '/' | [UIR-AUTH-021.jpg](registry-run/UIR-AUTH-021.jpg) |
| 70 | [UIR-AUTH-022](#uir-auth-022) | pass | Idle after 214 s → bar at 275 s (01:00) → 00:01 at 334 s → /login at 335 s by itself; /cohort → /login; Protokoll 'Abmeldung' for forscher1 | [UIR-AUTH-022.jpg](registry-run/UIR-AUTH-022.jpg) |
| 71 | [UIR-AUTH-023](#uir-auth-023) | pass | 7 chars → 'mindestens 8 Zeichen'; mismatch → 'stimmen nicht überein'; valid → fields cleared + green box; old pw fails, 'Neu-Passwort-9' works | [UIR-AUTH-023.jpg](registry-run/UIR-AUTH-023.jpg) |
| 72 | [UIR-AUTH-024](#uir-auth-024) | pass | Green box with circle-check 'Passwort geändert. Andere offene Sitzungen wurden ungültig.'; gone at 31 s | [UIR-AUTH-024.png](registry-run/UIR-AUTH-024.png) |
| 73 | [UIR-AUTH-025](#uir-auth-025) | pass | Not active → QR 200×200, 'Manueller Schlüssel' otpauth, 10 codes in 2 columns, input max 6 → active (10 codes, red button) → not active | [UIR-AUTH-025.jpg](registry-run/UIR-AUTH-025.jpg) |
| 74 | [UIR-AUTH-026](#uir-auth-026) | pass | Empty / password-empty → 'Bitte Benutzerkennung und Passwort eingeben.', no request; empty OTP → 'Bitte OTP eingeben.', stays on OTP step | [UIR-AUTH-026.jpg](registry-run/UIR-AUTH-026.jpg) |
| 75 | [UIR-AUTH-027](#uir-auth-027) | not testable | Needs two independent browsers (shared refresh cookie and logout broadcast in one profile) | — |
| 76 | [UIR-CASE-001](#uir-case-001) | fail | Row → /case/pat-uka-004, h1 EM-UKA-0004 (OK) — but Zurück returns /cohort with the summary cards, Detailansicht not shown | [UIR-CASE-001.jpg](registry-run/UIR-CASE-001.jpg) |
| 77 | [UIR-CASE-002](#uir-case-002) | pass | Datenqualität: EM-UKA-0003 → 'Vollständige Fallansicht' → /case/pat-uka-003, h1 EM-UKA-0003 | [UIR-CASE-002.jpg](registry-run/UIR-CASE-002.jpg) |
| 78 | [UIR-CASE-003](#uir-case-003) | pass | 'Fall nicht gefunden.' + 'Zurück', sidebar intact, no error boundary; Zurück = history back | [UIR-CASE-003.jpg](registry-run/UIR-CASE-003.jpg) |
| 79 | [UIR-CASE-004](#uir-case-004) | pass | Zurück above card; Pseudonym / EM-UKA-0003 / Alter: 65 Jahre / Männlich / UKA / 'Rechtes Auge (OD)' / '111 Kontakte' | [UIR-CASE-004.jpg](registry-run/UIR-CASE-004.jpg) |
| 80 | [UIR-CASE-005](#uir-case-005) | pass | No 19xx date, no Name/Geburt label; only pseudonym + 'Alter: 65 Jahre'; years on page 2021–2026 | [UIR-CASE-005.jpg](registry-run/UIR-CASE-005.jpg) |
| 81 | [UIR-CASE-006](#uir-case-006) | review | Pill 'AMD (OD) seit 12.11.2023', title 'Altersbedingte Makuladegeneration (267718000)' — extra '(OD)' | [UIR-CASE-006.png](registry-run/UIR-CASE-006.png) |
| 82 | [UIR-CASE-007](#uir-case-007) | pass | Teal pill with stethoscope 'Behandlungsindikation: Altersbedingte Makuladegeneration' | [UIR-CASE-007.png](registry-run/UIR-CASE-007.png) |
| 83 | [UIR-CASE-008](#uir-case-008) | pass | pat-uka-004: badge '1 Unerwünschte Ereignisse' = section '(1)' = 1 row | [UIR-CASE-008.jpg](registry-run/UIR-CASE-008.jpg) |
| 84 | [UIR-CASE-009](#uir-case-009) | pass | pat-uka-003 '2× CRT > 400 µm 6× IOD > 21 mmHg'; 26 CRT points, 2 above the red line; pat-uka-004 no badge | [UIR-CASE-009.jpg](registry-run/UIR-CASE-009.jpg) |
| 85 | [UIR-CASE-012](#uir-case-012) | pass | No 'Kohorten-Referenz' checkbox; button rightmost, badge left; Alle Patienten → bands/dashed medians, % bars, grey cloud, IOD band; untick → all gone | [UIR-CASE-012.jpg](registry-run/UIR-CASE-012.jpg) |
| 86 | [UIR-CASE-013](#uir-case-013) | pass | Panel 'Vergleichskohorte wählen': Alle Patienten (N=245) first, AMD-Test (N=149), none ticked; DR not listed; AMD-Test → band/median, untick → removed | [UIR-CASE-013.jpg](registry-run/UIR-CASE-013.jpg) |
| 87 | [UIR-CASE-014](#uir-case-014) | pass | 'Vergleichskohorte: Alle Patienten (N=245)' → 'Vergleichskohorte: AMD-Test (N=149)'; untick → no badge | [UIR-CASE-014.jpg](registry-run/UIR-CASE-014.jpg) |
| 88 | [UIR-CASE-015](#uir-case-015) | pass | 'BEHANDLUNGSVERLAUF' (uppercase); 45 tiles ascending 12.11.23 … 28.02.26; first tile eye/activity/scan-eye; syringe 'Intravitreale Injektion' | [UIR-CASE-015.jpg](registry-run/UIR-CASE-015.jpg) |
| 89 | [UIR-CASE-016](#uir-case-016) | pass | Tile 22.02.24 → amber tile + amber dashed line '22.2.2024' in both charts; 2nd click clears | [UIR-CASE-016.jpg](registry-run/UIR-CASE-016.jpg) |
| 90 | [UIR-CASE-017](#uir-case-017) | pass | Syringe 17.11.23 → row 1 aria-pressed + amber ring, 21 blue dashed + 1 solid amber; again → cleared; Space on row 3 → same | [UIR-CASE-017.jpg](registry-run/UIR-CASE-017.jpg) |
| 91 | [UIR-CASE-018](#uir-case-018) | pass | New case EM-UKA-0005: no amber line/tile; AMD-Test (not containing it) → 'Alle Patienten' ticked, reference still shown | [UIR-CASE-018.jpg](registry-run/UIR-CASE-018.jpg) |
| 92 | [UIR-CASE-019](#uir-case-019) | pass | Cyan scan-eye on 12.11.23 → scrolled to 'OCT-Aufnahmen (3)', caption '12.11.2023 — CRT: 347 µm', 1st thumbnail blue border | [UIR-CASE-019.jpg](registry-run/UIR-CASE-019.jpg) |
| 93 | [UIR-CASE-020](#uir-case-020) | pass | Left 'Visus (logMAR)' #10b981, right 'Netzhautdicke (µm)' #8b5cf6, green + violet lines; tooltip '7.1.2025' / 'Visus (logMAR): 0,37' / 'CRT (µm): 293 µm' | [UIR-CASE-020.jpg](registry-run/UIR-CASE-020.jpg) |
| 94 | [UIR-CASE-021](#uir-case-021) | pass | 6th IVI line → 21 blue + 1 solid amber w2, row '6 23.5.2024 …' pressed; again → 22 blue, none pressed | [UIR-CASE-021.png](registry-run/UIR-CASE-021.png) |
| 95 | [UIR-CASE-022](#uir-case-022) | pass | Legend 'CRT (µm)'; right title rotate(-90, 972, 125) like left rotate(-90, 10, 125) | [UIR-CASE-022.jpg](registry-run/UIR-CASE-022.jpg) |
| 96 | [UIR-CASE-023](#uir-case-023) | pass | Left axis 'Visus (logMAR)'; legend 'Visus (logMAR, bestkorrigiert)' complete | [UIR-CASE-023.jpg](registry-run/UIR-CASE-023.jpg) |
| 97 | [UIR-CASE-024](#uir-case-024) | pass | 52 visible markers all filled (#10b981/#8b5cf6, white stroke); lines continuous; no 'Offene Kreise'/'interpoliert' | [UIR-CASE-024.jpg](registry-run/UIR-CASE-024.jpg) |
| 98 | [UIR-CASE-025](#uir-case-025) | pass | Off: only patient series legends, no 'Kohorten-…'; on: every IQR/median entry has a drawn area/dashed line, histograms % bars, scatter grey cloud, IOD band | [UIR-CASE-025.png](registry-run/UIR-CASE-025.png) |
| 99 | [UIR-CASE-027](#uir-case-027) | pass | Red 'Kritisch' line y=85 (400) → after 350 at y=105 (= 350 on the CRT axis); restored 400 | [UIR-CASE-027.png](registry-run/UIR-CASE-027.png) |
| 100 | [UIR-CASE-028](#uir-case-028) | pass | 22 IVI markers vs injection dates: 1.0155 px/day, max residual 0.00 px (29 d → 29.4 px, 48 d → 48.7 px); ticks MM/YY | [UIR-CASE-028.png](registry-run/UIR-CASE-028.png) |
| 101 | [UIR-CASE-029](#uir-case-029) | pass | Overlay → ticks 0, 7, 14, 21 … 27,6 + 'Monate seit Erstvisite' (3 charts); amber 169→170, IVI 70,100,148,197→71,99,148,198; untick → MM/YY | [UIR-CASE-029.png](registry-run/UIR-CASE-029.png) |
| 102 | [UIR-CASE-030](#uir-case-030) | pass | Areas #10b981/#8b5cf6 @0.15, dashed medians #6ee7b7/#c4b5fd behind solid patient lines; gone after untick | [UIR-CASE-030.png](registry-run/UIR-CASE-030.png) |
| 103 | [UIR-CASE-031](#uir-case-031) | pass | Six entries: CRT (µm), Kohorten-IQR CRT/Visus (25.–75. Perz.) with box swatches, Kohorten-Median CRT/Visus with line glyphs, Visus (logMAR, bestkorrigiert) | [UIR-CASE-031.png](registry-run/UIR-CASE-031.png) |
| 104 | [UIR-CASE-032](#uir-case-032) | pass | Bands 'Kohorten-IQR … (25.–75. Perz.)' in 3 charts; ℹ texts 'Interquartilsbereich (IQR, 25.–…'; no SD/Standardabweichung/σ | [UIR-CASE-032.png](registry-run/UIR-CASE-032.png) |
| 105 | [UIR-CASE-033](#uir-case-033) | pass | ℹ next to 'Kohorten vergleichen': relative time since each patient's first visit, median + IQR per relative month, patient excluded; axis 'Monate seit Erstvisite' | [UIR-CASE-033.png](registry-run/UIR-CASE-033.png) |
| 106 | [UIR-CASE-034](#uir-case-034) | pass | Tooltips '13,9 / 11 / 12,6 Monate seit Erstvisite' with patient values + 'Kohorten-Median …' rows; no band pairs | [UIR-CASE-034.png](registry-run/UIR-CASE-034.png) |
| 107 | [UIR-CASE-035](#uir-case-035) | review | Off: plain plot texts; on: IQR band + 'Monate seit Erstvisite' in 2 of 3 (IOD says it in other words); ℹ focusable with teal ring | [UIR-CASE-035.png](registry-run/UIR-CASE-035.png) |
| 108 | [UIR-CASE-036](#uir-case-036) | pass | 'Intravitreale Injektionen (22)', rows 1..22 with date, OD, violet Aflibercept badge; list max-height 380px scrolls | [UIR-CASE-036.jpg](registry-run/UIR-CASE-036.jpg) |
| 109 | [UIR-CASE-037](#uir-case-037) | pass | Title unchanged with overlay; y '%'; grey dashed zero line '3 3'; green Visus % / violet CRT % both start on 0; ℹ explains | [UIR-CASE-037.jpg](registry-run/UIR-CASE-037.jpg) |
| 110 | [UIR-CASE-038](#uir-case-038) | not testable | 34 sampled cases: first tile always has both Visus and CRT — no case with a later first CRT | — |
| 111 | [UIR-CASE-039](#uir-case-039) | pass | Baseline with overlay: 'Monate seit Erstvisite', bands @0.15 + dashed medians, 6 legend entries; amber at month 3.40 in both charts | [UIR-CASE-039.jpg](registry-run/UIR-CASE-039.jpg) |
| 112 | [UIR-CASE-040](#uir-case-040) | pass | Visus bins 0–0,2…0,8–1,0 green; CRT <200…>400 violet + red >400; 'Häufigkeit'; tooltips 'Messungen: 14 (53,8%)' / '3 (11,5%)' | [UIR-CASE-040.jpg](registry-run/UIR-CASE-040.jpg) |
| 113 | [UIR-CASE-041](#uir-case-041) | pass | Overlay: coloured + grey bar per bin on 0–60 % / 0–40 % axes, legend + ℹ; tooltip both % with counts; untick → count bars | [UIR-CASE-041.jpg](registry-run/UIR-CASE-041.jpg) |
| 114 | [UIR-CASE-042](#uir-case-042) | pass | Axes 'Visus (dezimal)' / 'CRT (µm)'; 26 amber points; tooltip '2024-07-13', 'Visus: 0,74', 'CRT: 317 µm' | [UIR-CASE-042.png](registry-run/UIR-CASE-042.png) |
| 115 | [UIR-CASE-043](#uir-case-043) | pass | On: 402 grey points behind amber, legend 'Kohorte | Messungen'; off: amber only, no legend | [UIR-CASE-043.jpg](registry-run/UIR-CASE-043.jpg) |
| 116 | [UIR-CASE-044](#uir-case-044) | pass | 'Augeninnendruck (IOD) (OD)', 'Messmethode: —', indigo line + filled points on 0–30; red line '21' → '18' at y=61 | [UIR-CASE-044.jpg](registry-run/UIR-CASE-044.jpg) |
| 117 | [UIR-CASE-045](#uir-case-045) | pass | EM-UKT-0027 + Alle Patienten: IOD ticks 0, 10, 20 + 'Monate seit Erstvisite'; dashed #a5b4fc median, #6366f1 @0.15 band, legend; 0 bars | [UIR-CASE-045.png](registry-run/UIR-CASE-045.png) |
| 118 | [UIR-CASE-046](#uir-case-046) | pass | Two blocks 12.11.2023 / 28.2.2026 with Sphäre ±x.xx dpt, Zylinder, Achse n° (mono); pat-ukc-0001 'Keine Daten verfügbar' | [UIR-CASE-046.jpg](registry-run/UIR-CASE-046.jpg) |
| 119 | [UIR-CASE-047](#uir-case-047) | review | Amber 'Diabetes mellitus Typ 2 / Diabetes seit 9.12.2020'; red > 7.0, green ≤ 7.0 — but '10%' / '7%' instead of 'x.x%' | [UIR-CASE-047.png](registry-run/UIR-CASE-047.png) |
| 120 | [UIR-CASE-048](#uir-case-048) | pass | 'NICHT-OPHTHALMOLOGISCH' (uppercase) 'Koronare Herzkrankheit seit 9.10.2021'; pat-ukc-0001 'Keine Anamnese dokumentiert' | [UIR-CASE-048.jpg](registry-run/UIR-CASE-048.jpg) |
| 121 | [UIR-CASE-049](#uir-case-049) | pass | VORDERER: Katarakt / unauffällig; HINTERER: Makulaödem / Netzhautblutung, each with date + (OD); pat-ukc-0001 'Keine Befunde' | [UIR-CASE-049.jpg](registry-run/UIR-CASE-049.jpg) |
| 122 | [UIR-CASE-050](#uir-case-050) | pass | pat-uka-004: 'Unerwünschte Ereignisse (1)', row 'Erhöhter IOD nach Injektion OS 10.1.2024' + green 'resolved'; no section on pat-uka-003/ukc-0001 | [UIR-CASE-050.jpg](registry-run/UIR-CASE-050.jpg) |
| 123 | [UIR-CASE-051](#uir-case-051) | pass | pat-uka-009: Aflibercept/Eylea 'Beendet' 14.3.2024–9.11.2024 → amber 'Präparatwechsel' (arrow icon) → Faricimab/Vabysmo 'Aktiv' | [UIR-CASE-051.png](registry-run/UIR-CASE-051.png) |
| 124 | [UIR-CASE-052](#uir-case-052) | review | Arrow/thumbnail move image + blue border; compare: left select changes only left image — caption date cannot change (3 images same date) | [UIR-CASE-052.jpg](registry-run/UIR-CASE-052.jpg) |
| 125 | [UIR-CASE-053](#uir-case-053) | pass | 2× Vergrößern → 150 %; min 50 %, max 300 %; Vollbild → black 0.9 overlay at 100 %; Schließen closes | [UIR-CASE-053.jpg](registry-run/UIR-CASE-053.jpg) |
| 126 | [UIR-CASE-054](#uir-case-054) | pass | Vergleich: '1/3' + '2/3' with selects; right select → only right image changes ('3/3'); Vergleich again → single image + 3 thumbnails | [UIR-CASE-054.jpg](registry-run/UIR-CASE-054.jpg) |
| 127 | [UIR-CASE-055](#uir-case-055) | pass | All OCT img src blob:; /api/fhir/images/… without credentials → 401 {"error":"Authentication required"} | [UIR-CASE-055.jpg](registry-run/UIR-CASE-055.jpg) |
| 128 | [UIR-CASE-056](#uir-case-056) | pass | Off: grey dashed 'Visus Ø 0.51' (left) + lilac 'CRT Ø 360' (right); AMD-Test → lines stay, 'CRT Ø 345' | [UIR-CASE-056.png](registry-run/UIR-CASE-056.png) |
| 129 | [UIR-CASE-057](#uir-case-057) | pass | Grey line 'Best corrected visual acuity' + '(contact lens)' under the title | [UIR-CASE-057.png](registry-run/UIR-CASE-057.png) |
| 130 | [UIR-COH-001](#uir-coh-001) | pass | forscher1: only 'Universitätsklinikum Aachen', 'Kohorte: 35 Fälle / von 35 Gesamtfällen' = Startseite 35; admin: 6 centres | [UIR-COH-001.jpg](registry-run/UIR-COH-001.jpg) |
| 131 | [UIR-COH-002](#uir-coh-002) | pass | Schnellauswahl, then Diagnose, Geschlecht, Zentren, Alter (Jahre), Visus (0.0 – 1.0), Netzhautdicke (µm) | [UIR-COH-002.jpg](registry-run/UIR-COH-002.jpg) |
| 132 | [UIR-COH-003](#uir-coh-003) | pass | AMD → 149, all rows 267718000; +DR → 168, rows AMD or DR (OR) | [UIR-COH-003.jpg](registry-run/UIR-COH-003.jpg) |
| 133 | [UIR-COH-004](#uir-coh-004) | pass | Weiblich → 135 (< 245), every row 'W' | [UIR-COH-004.jpg](registry-run/UIR-COH-004.jpg) |
| 134 | [UIR-COH-005](#uir-coh-005) | pass | Aachen → 35, +Chemnitz → 80 immediately; Zentrum column only these two | [UIR-COH-005.jpg](registry-run/UIR-COH-005.jpg) |
| 135 | [UIR-COH-006](#uir-coh-006) | pass | Alter 60–70 → 80 Fälle, ages min 60 max 70 | [UIR-COH-006.jpg](registry-run/UIR-COH-006.jpg) |
| 136 | [UIR-COH-007](#uir-coh-007) | pass | '0,5' in '0,0' → 39, Visus min 0.5; '0.3' in '1,0' → red 'Untergrenze …', count 245 | [UIR-COH-007.jpg](registry-run/UIR-COH-007.jpg) |
| 137 | [UIR-COH-008](#uir-coh-008) | pass | Netzhautdicke Min 400 → 100 Fälle, CRT min 400, no '—' rows | — |
| 138 | [UIR-COH-009](#uir-coh-009) | pass | Reset 245 = Startseite 245; N1 149, N2 135, N3 45; combined 12 ≤ 45 | — |
| 139 | [UIR-COH-010](#uir-coh-010) | pass | 'Kohorte: 35 Fälle' + 'von 245 Gesamtfällen'; rows 245 → 35 right after the tick; no apply button in the panel | [UIR-COH-010.jpg](registry-run/UIR-COH-010.jpg) |
| 140 | [UIR-COH-011](#uir-coh-011) | pass | 80/20 → 'Untergrenze …', 245; -5 → 'Ungültige Eingabe: nur Zahlen ≥ 0 erlaubt'; Visus 1,5 → 'Visus muss im Bereich 0–1 liegen'; save disabled | [UIR-COH-011.jpg](registry-run/UIR-COH-011.jpg) |
| 141 | [UIR-COH-013](#uir-coh-013) | pass | Preset + AMD + age 60 + OD (87, 'Erweiterte Filter 1') → Zurücksetzen: nothing set, 245; after reload still empty | — |
| 142 | [UIR-COH-014](#uir-coh-014) | fail | Before reload AMD, 60/70, visus 0,5–(empty), 4 Fälle; after reload and after Analyse→Back: visus 0.5–2, red 'Visus muss im Bereich 0–1 liegen', 32 Fälle | [UIR-COH-014.jpg](registry-run/UIR-COH-014.jpg) |
| 143 | [UIR-COH-015](#uir-coh-015) | pass | Therapie-Abbrecher: pressed true, teal ring, 184 = /quality?therapy=breaker '184 gefiltert / 245'; again → false, 245 | — |
| 144 | [UIR-COH-016](#uir-coh-016) | pass | 'Unplausible CRT-Werte' (98) → tick AMD → preset false, no ring, 149 (= AMD alone) | — |
| 145 | [UIR-COH-017](#uir-coh-017) | pass | Open 'Unplausibler Wert' flag on EM-UKG-0003 → preset → 'Kohorte: 1 Fälle', single row EM-UKG-0003 | [UIR-COH-017.jpg](registry-run/UIR-COH-017.jpg) |
| 146 | [UIR-COH-018](#uir-coh-018) | pass | Exclude EM-UKA-0001 → 'Kohorte: 244 Fälle / von 244 Gesamtfällen', row gone; re-included afterwards | [UIR-COH-018.jpg](registry-run/UIR-COH-018.jpg) |
| 147 | [UIR-COH-019](#uir-coh-019) | pass | Modal aria-modal, 'Erweiterte Filterkriterien', focus on 'Änderungen verwerfen'; Escape closes; 20× Tab stays inside | [UIR-COH-019.jpg](registry-run/UIR-COH-019.jpg) |
| 148 | [UIR-COH-020](#uir-coh-020) | pass | Diagnose-Untertyp (6), Komorbiditäten, HbA1c (%) Min/Max %, Wirkstoff (6 agents), Lateralität OD/OS/OU | [UIR-COH-020.jpg](registry-run/UIR-COH-020.jpg) |
| 149 | [UIR-COH-021](#uir-coh-021) | pass | Dry AMD + OD → dialog closes, 245 → 0 ('Keine Fälle ausgewählt'), button teal with badge '2' | [UIR-COH-021.jpg](registry-run/UIR-COH-021.jpg) |
| 150 | [UIR-COH-023](#uir-coh-023) | pass | Cards ALTERSBEREICH/VISUSBEREICH/ZENTREN → table + blue 'Zusammenfassung' → cards + 'Detailansicht' | — |
| 151 | [UIR-COH-024](#uir-coh-024) | pass | Headers PSEUDONYM, GESCHLECHT, ALTER, DIAGNOSE, VISUS, CRT (µM), ZENTRUM; 245 rows = 'Kohorte: 245 Fälle' | — |
| 152 | [UIR-COH-025](#uir-coh-025) | fail | Row click → /case/pat-uka-001 'EM-UKA-0001' (OK) — but diagnosis tooltip shows the raw code '267718000', not the term | [UIR-COH-025.png](registry-run/UIR-COH-025.png) |
| 153 | [UIR-COH-026](#uir-coh-026) | review | Tübingen 30 → CSV 30 rows, pseudonyms only, CSV/JSON disabled at Min 200 — but file named cohort-export-2026-12-09.csv at 00:36 local on 10.12. | [UIR-COH-026.jpg](registry-run/UIR-COH-026.jpg) |
| 154 | [UIR-COH-028](#uir-coh-028) | pass | 'AMD Test' saved (input emptied) → panel 'AMD Test 10.12.2026'; after reload still listed (3 entries) | [UIR-COH-028.jpg](registry-run/UIR-COH-028.jpg) |
| 155 | [UIR-COH-029](#uir-coh-029) | pass | 'amd test' → red 'Dieser Name ist bereits vergeben', disabled; 'A:B:C' → red 'nur einen Doppelpunkt', disabled; 'Unknown:sub' → amber hint, enabled | — |
| 156 | [UIR-COH-030](#uir-coh-030) | review | Light: dark text on transparent, left, caret follows; dark: white on grey, caret white; split → 'AMD Test:' caret at 9 | [UIR-COH-030.png](registry-run/UIR-COH-030.png) |
| 157 | [UIR-COH-032](#uir-coh-032) | pass | No check list on /cohort; 'Checks Test' saved → /quality all 6 checks ticked | [UIR-COH-032.jpg](registry-run/UIR-COH-032.jpg) |
| 158 | [UIR-COH-033](#uir-coh-033) | pass | 'Gespeicherte Suchen (4)' → 'Gespeicherte Suchdefinitionen' with 4 rows (name + date); 2nd click closes | [UIR-COH-033.jpg](registry-run/UIR-COH-033.jpg) |
| 159 | [UIR-COH-034](#uir-coh-034) | pass | 'Nach Datum': Checks Test, AMD Test, DR, AMD-Test → 'Nach Name': AMD Test, AMD-Test, Checks Test, DR → back | — |
| 160 | [UIR-COH-036](#uir-coh-036) | pass | Löschen on 'AMD Test' → gone at once (4→3, no confirm); still gone after reload; absent from /quality 'Kohorte' | — |
| 161 | [UIR-COH-037](#uir-coh-037) | pass | 'Outcomes anzeigen' on DR → /analysis?tab=trajectories&cohort=1e8a3951…, Verläufe selected, 'Aktive Kohorte: DR' | [UIR-COH-037.jpg](registry-run/UIR-COH-037.jpg) |
| 162 | [UIR-COH-038](#uir-coh-038) | pass | Split icon → 'AMD Test:' caret 9; saved 'AMD Test:Jung' (+Weiblich); compare drawer lists it indented beneath 'AMD Test' | [UIR-COH-038.jpg](registry-run/UIR-COH-038.jpg) |
| 163 | [UIR-COH-039](#uir-coh-039) | pass | P:Sub row has no 'Kohorte aufteilen'; dialog with parent + 'Aufteilen nach' (6 options), Quantile radios, 3 groups: < 68 81 / 68–76 76 / ≥ 77 88 | [UIR-COH-039.jpg](registry-run/UIR-COH-039.jpg) |
| 164 | [UIR-COH-040](#uir-coh-040) | pass | Geschlecht (default) → Vorschau 'Checks Test:Weiblich 135 Fälle', 'Checks Test:Männlich 110 Fälle' before confirm | [UIR-COH-040.jpg](registry-run/UIR-COH-040.jpg) |
| 165 | [UIR-COH-041](#uir-coh-041) | pass | Created P:Männlich/P:Weiblich follow P (Nach Name); load Weiblich → 135 + Weiblich ticked; Löschen Männlich → gone; DR by Diagnose → disabled | [UIR-COH-041.jpg](registry-run/UIR-COH-041.jpg) |
| 166 | [UIR-COH-042](#uir-coh-042) | pass | URL ?tab=trajectories&cohorts=<2 ids>&compare=open, drawer M+W ticked, P unticked, toggles work; Zentrum: 4 of 6 preselected | [UIR-COH-042.jpg](registry-run/UIR-COH-042.jpg) |
| 167 | [UIR-COH-043](#uir-coh-043) | pass | forscher1 Weiblich + age 60 (14) → Abmelden → login → nothing ticked, age empty, 35 Fälle | — |
| 168 | [UIR-DEPLOY-002](#uir-deploy-002) | not testable | Host checks (EMD.container, ~/EMD/settings.yaml, systemctl restart) not available locally; container runs without -e/--env | — |
| 169 | [UIR-DEPLOY-003](#uir-deploy-003) | pass | Fresh volume: 7 seed users, 6 centre cards; /data has users.json, centers.json, settings.yaml, jwt-secret.txt, audit.db, feedback/ | [UIR-DEPLOY-003.jpg](registry-run/UIR-DEPLOY-003.jpg) |
| 170 | [UIR-DEPLOY-005](#uir-deploy-005) | not testable | Needs another machine; locally all requests same origin 127.0.0.1:3313, no CORS message | — |
| 171 | [UIR-DEPLOY-008](#uir-deploy-008) | pass | Both <script> tags have src and empty bodies; /theme-init.js 200; after removing emd-theme the menu shows 'System' checked; no CSP message | [UIR-DEPLOY-008.jpg](registry-run/UIR-DEPLOY-008.jpg) |
| 172 | [UIR-DEPLOY-009](#uir-deploy-009) | review | First painted frame not capturable; theme-init.js loads before the bundle, html.dark + dark body after each reload | [UIR-DEPLOY-009.jpg](registry-run/UIR-DEPLOY-009.jpg) |
| 173 | [UIR-DEPLOY-011](#uir-deploy-011) | pass | emd-refresh HttpOnly, SameSite=Strict, Path=/api/auth/refresh; emd-csrf no HttpOnly, Path=/; invalid token → 4× 401, exactly one POST refresh 200, page OK | — |
| 174 | [UIR-DEPLOY-012](#uir-deploy-012) | not testable | 127.0.0.1 is a secure context — plain-HTTP non-localhost behaviour not reproducible locally | — |
| 175 | [UIR-DEPLOY-013](#uir-deploy-013) | pass | Full loads of /analysis?tab=trajectories (Verläufe selected) and /case/pat-uka-003 (EM-UKA-0003): 200, no 404 text | — |
| 176 | [UIR-DEPLOY-014](#uir-deploy-014) | pass | Individuelle Kurven + Streupunkte: 1466 SVG circles, 101 paths, 0 canvas, no CSP/EvalError, no 'plotly' in any loaded JS | [UIR-DEPLOY-014.jpg](registry-run/UIR-DEPLOY-014.jpg) |
| 177 | [UIR-DEPLOY-018](#uir-deploy-018) | pass | CRT 410 saved → /data/settings.yaml 'criticalCrtUm: 410' immediately; after docker restart Einstellungen still 410 (restored 400) | — |
| 178 | [UIR-DEPLOY-019](#uir-deploy-019) | pass | Report submitted → /data/feedback/issue-…json; '1 gemeldete(s) Problem(e)' before and after restart; export contains it | — |
| 179 | [UIR-DEPLOY-020](#uir-deploy-020) | pass | admin on Startseite; docker restart; click Kohortenbildung → /cohort, 245 Fälle, no login form | [UIR-DEPLOY-020.jpg](registry-run/UIR-DEPLOY-020.jpg) |
| 180 | [UIR-DEPLOY-021](#uir-deploy-021) | pass | Dialog 'Version: v1.21.2'; label org.opencontainers.image.version '1.21.2' | — |
| 181 | [UIR-DOCQ-001](#uir-docq-001) | pass | 0 presets → 'Zeitraum' → bar 'Zeitraum:' with 5 presets, button blue-tinted; again → bar gone | [UIR-DOCQ-001.jpg](registry-run/UIR-DOCQ-001.jpg) |
| 182 | [UIR-DOCQ-002](#uir-docq-002) | pass | Presets 1/2/53/245, active blue; custom pre-filled last 30 days, max today; 2024-12-10–2025-12-10: 100 < 245, Beobachtungen shrink with earlier Bis | — |
| 183 | [UIR-DOCQ-004](#uir-docq-004) | pass | 'Letzte 6 Monate' blue rounded badge; custom '2026-11-10 – 2026-12-10'; Gesamter Zeitraum → no badge | — |
| 184 | [UIR-DOCQ-007](#uir-docq-007) | pass | 'Grundgesamtheit: 245' above KPIs; UKA detail without it; '← Alle Zentren' → back | [UIR-DOCQ-007.jpg](registry-run/UIR-DOCQ-007.jpg) |
| 185 | [UIR-DOCQ-008](#uir-docq-008) | pass | Cards Vollzähligkeit / Vollständigkeit / Plausibilität / Gesamtbewertung; four ℹ texts each starting with the metric name | [UIR-DOCQ-008.jpg](registry-run/UIR-DOCQ-008.jpg) |
| 186 | [UIR-DOCQ-009](#uir-docq-009) | pass | Tooltip 40/30/30 exact; UKA 14/90/100 → 62.6 ≈ card 63; UKL 25/100/100 → 70 = 70 | [UIR-DOCQ-009.jpg](registry-run/UIR-DOCQ-009.jpg) |
| 187 | [UIR-DOCQ-010](#uir-docq-010) | pass | Each card: %, '245 Patienten' (14 px), description, progress bar, 'Zielwert: 80%'; no 'Schwellenwert' | [UIR-DOCQ-010.jpg](registry-run/UIR-DOCQ-010.jpg) |
| 188 | [UIR-DOCQ-011](#uir-docq-011) | review | Landing 14 % / 245 of 1775 = card 14 % / 245; Letztes Jahr 100 % / 53 — but per-centre Vollzähligkeit 0–10 % in the same view | [UIR-DOCQ-011.jpg](registry-run/UIR-DOCQ-011.jpg) |
| 189 | [UIR-DOCQ-012](#uir-docq-012) | pass | Plausibilität 100 % → CRT max 300 → card 80 %, badges 78–82 % (from 100 %); restored 800 | [UIR-DOCQ-012.jpg](registry-run/UIR-DOCQ-012.jpg) |
| 190 | [UIR-DOCQ-015](#uir-docq-015) | pass | Row 1 → '← Alle Zentren / UKL' + 'Zentrumsdetails — UKL', select UKL; header select UKA → same panel for UKA | [UIR-DOCQ-015.jpg](registry-run/UIR-DOCQ-015.jpg) |
| 191 | [UIR-DOCQ-019](#uir-docq-019) | review | Header + 6 centre lines identical to table — but file 'doc-quality-report-2026-12-09.csv' at 00:5x on 10.12. local | — |
| 192 | [UIR-FEEDBACK-001](#uir-feedback-001) | pass | Amber 'Problem melden' tab (message-square-plus) at right edge, 50 % height on 5 forscher1 + 3 admin pages; absent on /login | [UIR-FEEDBACK-001.jpg](registry-run/UIR-FEEDBACK-001.jpg) |
| 193 | [UIR-FEEDBACK-002](#uir-feedback-002) | pass | Dialog preview data:image/png, 128 px high, cover / 50% 0%, natural 1612 px = <main> width; Analyse content without dialog | [UIR-FEEDBACK-002.jpg](registry-run/UIR-FEEDBACK-002.jpg) |
| 194 | [UIR-FEEDBACK-003](#uir-feedback-003) | pass | 'Seite: Analyse', 'Version: v1.21.2' (= deployed version); also on /analysis?tab=trajectories | [UIR-FEEDBACK-003.jpg](registry-run/UIR-FEEDBACK-003.jpg) |
| 195 | [UIR-FEEDBACK-004](#uir-feedback-004) | pass | 'Seite: Vollständige Fallansicht (pat-uka-003)', 'Seite: Kohortenbildung', 'Seite: /account'; Escape closes | — |
| 196 | [UIR-FEEDBACK-005](#uir-feedback-005) | pass | Textarea focused, Absenden disabled; 'x' → enabled; empty → disabled; ' ' → disabled | [UIR-FEEDBACK-005.jpg](registry-run/UIR-FEEDBACK-005.jpg) |
| 197 | [UIR-FEEDBACK-008](#uir-feedback-008) | pass | Absenden → 0.1 s green circle-check-big + 'Problem wurde gemeldet. Vielen Dank!'; 2.1 s dialog gone | — |
| 198 | [UIR-FEEDBACK-010](#uir-feedback-010) | fail | Export {issues:[…]}, last 'Exporttest' with page/user/timestamp/appVersion 1.21.2 — but no screenshot (case-page dialog has no preview) | [UIR-FEEDBACK-010.jpg](registry-run/UIR-FEEDBACK-010.jpg) |
| 199 | [UIR-FEEDBACK-011](#uir-feedback-011) | pass | EN: 'Report Issue', 'Page: Cohort Builder', 'Version: v1.21.2', 'Describe the issue:', 'Submit'; DE back | — |
| 200 | [UIR-LAND-002](#uir-land-002) | not testable (tooling) | No DevTools network throttling via the extension; bundles load < 1 s locally | — |
| 201 | [UIR-LAND-003](#uir-land-003) | pass | forscher1: 'Willkommen, Anna Müller.' / 'Klinischer Demonstrator — Datenübersicht' | — |
| 202 | [UIR-LAND-004](#uir-land-004) | pass | DE 'Klinischer Demonstrator · Donnerstag, 10. Dezember 2026' (uppercase CSS); EN 'Clinical Demonstrator · Thursday, December 10, 2026' | [UIR-LAND-004.jpg](registry-run/UIR-LAND-004.jpg) |
| 203 | [UIR-LAND-005](#uir-land-005) | pass | 4 tiles: 6 / 6 online; 245 / FHIR-Bundles; 8.171 / LOINC-Beobachtungen; 129 / modalitätenübergreifend; EN '8,171' | [UIR-LAND-005.jpg](registry-run/UIR-LAND-005.jpg) |
| 204 | [UIR-LAND-007](#uir-land-007) | pass | '14 %' + '245 / 1775 Patienten'; aria-valuenow 14; bar/percent coral oklch(0.72 0.16 25) (< 25 %) | [UIR-LAND-007.jpg](registry-run/UIR-LAND-007.jpg) |
| 205 | [UIR-LAND-008](#uir-land-008) | pass | ℹ title 'Vollzähligkeit: Anteil der Patient:innen mit Daten im System an allen registrierten Patient:innen (inkl. noch ohne Messwerte). …' | — |
| 206 | [UIR-LAND-009](#uir-land-009) | pass | Header 'Kohortenbildung' → /cohort with 'Filterkriterien' | — |
| 207 | [UIR-LAND-010](#uir-land-010) | pass | Export disabled, opacity 0.5, not-allowed, title 'Funktion noch nicht verfügbar'; click → stays '/', no console error | [UIR-LAND-010.jpg](registry-run/UIR-LAND-010.jpg) |
| 208 | [UIR-LAND-016](#uir-land-016) | pass | Weitermachen: 'Analyse / Analyse', 'EM-UKA-0001 / Datenqualität'; click → /quality list, no case selected | [UIR-LAND-016.jpg](registry-run/UIR-LAND-016.jpg) |
| 209 | [UIR-LAND-017](#uir-land-017) | pass | forscher1 fresh session: 'WEITERMACHEN | Noch keine kürzlichen Aktivitäten', no entries | — |
| 210 | [UIR-LAND-019](#uir-land-019) | pass | Prüfen → /quality?therapy=breaker THERAPIESTATUS=Therapieabbrecher 184; /quality?crt=implausible CRT-WERT=Unplausibel (> 400 µm) 98 | [UIR-LAND-019.jpg](registry-run/UIR-LAND-019.jpg) |
| 211 | [UIR-LAND-020](#uir-land-020) | pass | On /cohort Kohortenbildung active; Startseite click → '/', 'Willkommen…', Startseite 2 px teal bar, weight 600 | [UIR-LAND-020.png](registry-run/UIR-LAND-020.png) |
| 212 | [UIR-LAND-021](#uir-land-021) | pass | DE 'ANGESCHLOSSENE ZENTREN UND STANDORTE', subtitle, green 'Alle aktiv'; EN 'CONNECTED CENTERS AND LOCATIONS', 'All live' | [UIR-LAND-021.jpg](registry-run/UIR-LAND-021.jpg) |
| 213 | [UIR-NAV-001](#uir-nav-001) | pass | main.overflow-auto scrolled (top 118), aside stays at 0, 232 px, brand 'EyeMatics / KLINISCHER DEMONSTRATOR' + logo | [UIR-NAV-001.jpg](registry-run/UIR-NAV-001.jpg) |
| 214 | [UIR-NAV-002](#uir-nav-002) | pass | forscher1/kliniker: Startseite, Kohortenbildung, Analyse, Datenqualität; admin/diz_manager/klinikleitung + 'Dokumentationsqualität' | — |
| 215 | [UIR-NAV-003](#uir-nav-003) | pass | /analysis: Analyse 600 + 2 px teal bar + teal icon + bg; others 500 grey; after Kohortenbildung the accent moves | [UIR-NAV-003.jpg](registry-run/UIR-NAV-003.jpg) |
| 216 | [UIR-NAV-004](#uir-nav-004) | pass | No entry for forscher1/kliniker; 5th item for diz_manager, klinikleitung, admin → /doc-quality renders | — |
| 217 | [UIR-NAV-005](#uir-nav-005) | pass | forscher1 (address bar) and kliniker → '/' with Startseite; diz_manager stays on /doc-quality | — |
| 218 | [UIR-NAV-006](#uir-nav-006) | pass | admin: 'Forschung' + 'Verwaltung' with Protokoll, Verwaltung, Einstellungen; forscher1/diz_manager: no second group | — |
| 219 | [UIR-NAV-009](#uir-nav-009) | pass | 'Fall nicht gefunden.' grey + blue 'Zurück'; Zurück → '/' Startseite | [UIR-NAV-009.jpg](registry-run/UIR-NAV-009.jpg) |
| 220 | [UIR-NAV-010](#uir-nav-010) | pass | 'English' → Home/Cohort Builder/Analysis/Data Quality, CLINICAL DEMONSTRATOR, 'Deutsch', no reload; back | — |
| 221 | [UIR-NAV-014](#uir-nav-014) | review | Row 'FO | forscher1 | Researcher', title 'Konto' → /account 'Konto' — line beneath 'Anna Müller · Researcher' (not 'forscher1 · researcher') | [UIR-NAV-014.jpg](registry-run/UIR-NAV-014.jpg) |
| 222 | [UIR-NAV-015](#uir-nav-015) | pass | Field on 4 pages; 'EM-UKA-0' → 35 options over nav, Down×2 + Enter → EM-UKA-0002, field empty; forscher1 'Kein Fall gefunden'; dark legible; audit without text | [UIR-NAV-015.jpg](registry-run/UIR-NAV-015.jpg) |
| 223 | [UIR-QUAL-001](#uir-qual-001) | pass | Alle 245 / 'Ungeprüft 244 / 245' → DR: 19, 19 rows, tiles '/ 19' → Alle Fälle 245 restored | [UIR-QUAL-001.jpg](registry-run/UIR-QUAL-001.jpg) |
| 224 | [UIR-QUAL-002](#uir-qual-002) | pass | Alle Fälle: hint, no checkbox; DR: 6 checks; CRT>400 unticked persists over reload, EM-UKA-0005 0 CRT rows; re-tick → 4 rows | [UIR-QUAL-002.jpg](registry-run/UIR-QUAL-002.jpg) |
| 225 | [UIR-QUAL-003](#uir-qual-003) | review | Visus 0.5: 0.39 row 'auffällig' but annotation 'Visus < 0.1'; restore → Offen. Breaker 60 not savable ('Unterbrecher … kleiner als Abbrecher') | — |
| 226 | [UIR-QUAL-004](#uir-qual-004) | pass | 245 → 3 Monate 1 (/ 1) → custom Jan 2024 72 (/ 72) → Gesamter Zeitraum 245 | — |
| 227 | [UIR-QUAL-006](#uir-qual-006) | pass | epidemiologe: 3 chips only; Aachen+Chemnitz → 'ZENTRUM 2', 80 gefiltert / 125, only those centres; Zurücksetzen → 'Alle Zentren', 125 (UKA/UKC/UKG) | [UIR-QUAL-006.jpg](registry-run/UIR-QUAL-006.jpg) |
| 228 | [UIR-QUAL-008](#uir-qual-008) | pass | 'EM-UKC-001' → EM-UKC-0010…0019, '10 gefiltert / 245 Fälle'; cleared → '245 Fälle' | — |
| 229 | [UIR-QUAL-009](#uir-qual-009) | pass | Prüfstatus 'Geprüft' → EM-UKC-0006 + EM-UKC-0010 (circle-check), '2 gefiltert / 245 Fälle' = tile 'Geprüft 2 / 245' | [UIR-QUAL-009.jpg](registry-run/UIR-QUAL-009.jpg) |
| 230 | [UIR-QUAL-011](#uir-qual-011) | pass | UB sky (title 'Therapieunterbrecher – 289 Tage …'), AB slate (title 'Therapieabbrecher – 1034 Tage …'); interrupter 30 → UB 54 → 55; restored 120 | — |
| 231 | [UIR-QUAL-012](#uir-qual-012) | pass | Full loads: panel open; crt → 'Unplausibel (> 400 µm)'; flagged → Prüfstatus 'In Bearbeitung'; breaker → 'Therapieabbrecher' | [UIR-QUAL-012.jpg](registry-run/UIR-QUAL-012.jpg) |
| 232 | [UIR-QUAL-013](#uir-qual-013) | pass | EM-UKC-0008 excluded: unticked → absent, '244 gefiltert / 245 Fälle'; ticked → row opacity 0.5 + red ban icon; header 'Ausgeschlossen' | [UIR-QUAL-013.jpg](registry-run/UIR-QUAL-013.jpg) |
| 233 | [UIR-QUAL-014](#uir-qual-014) | pass | Geprüft (2) → 'quality-review-2026-12-10.csv' with Prüfstatus/Therapie…/Ausgeschlossen, 2 rows; empty list → disabled, no download | [UIR-QUAL-014.jpg](registry-run/UIR-QUAL-014.jpg) |
| 234 | [UIR-QUAL-015](#uir-qual-015) | pass | Hint 'Fall auswählen …' → row click → header card + active 'Zu prüfende Messwerte' with Parameter, Datum, Wert, Status, Annotation, Aktion | — |
| 235 | [UIR-QUAL-016](#uir-qual-016) | pass | As UIR-LAND-016: Weitermachen 'EM-UKA-0001 / Datenqualität' → /quality without query, no case selected | [UIR-QUAL-016.jpg](registry-run/UIR-QUAL-016.jpg) |
| 236 | [UIR-QUAL-017](#uir-qual-017) | pass | EM-UKG-0003 header: Fortschritt 0 / 17, 86 Alter, Diagnose, Zentrum, Therapieabbrecher (1384d), Messwerte 17, hint, exclude button; tooltip text exact | — |
| 237 | [UIR-QUAL-018](#uir-qual-018) | pass | Breaker case 'Therapieabbrecher (1034d)' slate (1034 > 365); unbadged EM-UKC-0029 'Aktiv' green | — |
| 238 | [UIR-QUAL-019](#uir-qual-019) | pass | Exclude EM-UKC-0008 → red 'Ausgeschlossen', button 'In Analysen einschließen', tile 0 → 1, /cohort 244; include → tile 0, 245 | [UIR-QUAL-019.jpg](registry-run/UIR-QUAL-019.jpg) |
| 239 | [UIR-QUAL-020](#uir-qual-020) | pass | EM-UKA-0002 tab 'OCT-Aufnahmen 2' → viewer 'OCT-Aufnahmen (2)', 2 thumbnails; back → table (19 rows) | — |
| 240 | [UIR-QUAL-021](#uir-qual-021) | pass | EM-UKA-0001 'Alle 70 / Nur auffällige 5 / Offen 70': 5 auffällig rows; 70 (65 Offen + 5 auffällig); 70; active chip inverted | [UIR-QUAL-021.jpg](registry-run/UIR-QUAL-021.jpg) |
| 241 | [UIR-QUAL-022](#uir-qual-022) | pass | Header Parameter…Aktion; Aktion x 1651 px and widths 200,120,100,140,281,140 identical before/after confirm + 'Sonstiger Fehler' | [UIR-QUAL-022.jpg](registry-run/UIR-QUAL-022.jpg) |
| 242 | [UIR-QUAL-023](#uir-qual-023) | pass | CRT 412 µm row amber-tinted, 'auffällig' + 'auffällig: CRT > 400 µm'; IVOM 'fehlt' clause not observable (all cases have injections) | — |
| 243 | [UIR-QUAL-024](#uir-qual-024) | pass | Legend ℹ: 'Noch nicht geprüft.' / 'Wert wurde als korrekt bestätigt.' / 'Vom System als auffällig erkannt …' | — |
| 244 | [UIR-QUAL-025](#uir-qual-025) | fail | 0 / 24 → two confirmations → 4 / 24 (twin rows same date also confirmed); Duplikat flag → still 4 / 24 | [UIR-QUAL-025.jpg](registry-run/UIR-QUAL-025.jpg) |
| 245 | [UIR-QUAL-026](#uir-qual-026) | pass | Title 'Bestätigen' + explanation box (hover/aria-describedby); → green 'bestätigt', only reset icon; survives reload; reset → Offen + both buttons | [UIR-QUAL-026.png](registry-run/UIR-QUAL-026.png) |
| 246 | [UIR-QUAL-027](#uir-qual-027) | pass | EM-UKG-0003: 3 cards; all 17 rows only 'Bestätigen' + 'Fehler melden'; no Behoben button/select; log read-only with only 'Als geprüft markieren' | — |
| 247 | [UIR-QUAL-028](#uir-qual-028) | review | Bulk: 61 confirmed, 5 auffällig kept, 4 value-less findings stay Offen; flag clause invalid (flag landed on a stale row of EM-UKC-0004 — see side finding) | [UIR-QUAL-028.jpg](registry-run/UIR-QUAL-028.jpg) |
| 248 | [UIR-QUAL-029](#uir-qual-029) | pass | Dialog 'Fehler kennzeichnen' with Parameter/Wert, 'Bitte auswählen...', submit disabled until chosen; 5 options; Duplikat → Annotation + log entry | [UIR-QUAL-029.jpg](registry-run/UIR-QUAL-029.jpg) |
| 249 | [UIR-QUAL-030](#uir-qual-030) | pass | 'Sonstiger Fehler' red badge, white-space normal; unflagged '—'; widths unchanged — window narrowing not done | [UIR-QUAL-030.jpg](registry-run/UIR-QUAL-030.jpg) |
| 250 | [UIR-QUAL-031](#uir-qual-031) | pass | 2024-09-27 Duplikat + Bestätigen → 'bestätigt | Duplikat'; other confirmed row '—'; log 'als korrekt bestätigt · Duplikat' | [UIR-QUAL-031.jpg](registry-run/UIR-QUAL-031.jpg) |
| 251 | [UIR-QUAL-032](#uir-qual-032) | fail | Two entries, but confirmation lands on 'Formatfehler' (later flag) and 'Duplikat' stays 'als Fehler markiert'; heading counts whole case (7) | [UIR-QUAL-032.jpg](registry-run/UIR-QUAL-032.jpg) |
| 252 | [UIR-QUAL-033](#uir-qual-033) | pass | PUT flag {pat-ukc-0005, 'Visual acuity (2023-12-21)', corrected, resolved} → 200; row 'Behoben' blue, Wert struck through, italic upstream note | [UIR-QUAL-033.jpg](registry-run/UIR-QUAL-033.jpg) |
| 253 | [UIR-QUAL-034](#uir-qual-034) | pass | EM-UKC-0007: 'Fallstatus & Prüfprotokoll 2 Einträge', '… als korrekt bestätigt' / '… als Fehler markiert · Fehlend', 'gemeldet von admin · date', read-only footer | [UIR-QUAL-034.jpg](registry-run/UIR-QUAL-034.jpg) |
| 254 | [UIR-QUAL-035](#uir-qual-035) | pass | EM-UKC-0006: Ungeprüft 240 → 239, Geprüft 1 → 2, circle → circle-check, 'Prüfung aufheben', survives reload, Geprüft filter lists it; aufheben reverts | [UIR-QUAL-035.jpg](registry-run/UIR-QUAL-035.jpg) |
| 255 | [UIR-QUAL-037](#uir-qual-037) | pass | Rows: icon + mono pseudonym + centre; EM-UKC-0010 selected blue tint; circle → amber clock after flag → green check after marking | — |
| 256 | [UIR-SET-001](#uir-set-001) | pass | forscher1: no Einstellungen/Protokoll/Verwaltung, /settings → '/'; admin: entry present, /settings 'Einstellungen' | — |
| 257 | [UIR-SET-002](#uir-set-002) | pass | 'settings.yaml' with twoFactorEnabled, therapy…, dataSource, outcomes, auth, thresholds, plausibility, server, stubs; values = UI; footer text exact | — |
| 258 | [UIR-SET-003](#uir-set-003) | pass | 120 → 121 Speichern: 'Einstellungen gespeichert' at 0.1 s (top 116 px, below header), gone at 3.0 s | — |
| 259 | [UIR-SET-004](#uir-set-004) | pass | Blocked PUT → red 'Einstellungen konnten nicht gespeichert werden: Failed to fetch'; unblocked → green, red gone | — |
| 260 | [UIR-SET-007](#uir-set-007) | pass | role=switch; off: amber warning; click → on (aria true, no warning, green banner) → off (aria false, warning back, banner); no Speichern | [UIR-SET-007.jpg](registry-run/UIR-SET-007.jpg) |
| 261 | [UIR-SET-008](#uir-set-008) | review | Newest admin row is the Protokoll's own 'Audit-Log' load; 'Einstellungen geändert | — | 200' directly below; 'twoFactorEnabled' → 20 rows, 'zzzz' → 0 | — |
| 262 | [UIR-SET-009](#uir-set-009) | pass | 'TOTP ist nicht eingerichtet…' → QR, scan hint, 10 recovery codes in amber 2-column box; '12ab' → 'Ungültiger Code.'; valid → 'TOTP ist aktiv…' + banner | — |
| 263 | [UIR-SET-010](#uir-set-010) | fail | Empty → 'Bitte aktuellen Code eingeben.' (OK); '000000' → POST disable 401, refresh, 401, app on /login (forced logout) instead of 'Ungültiger Code.'; valid code → disabled | [UIR-SET-010.jpg](registry-run/UIR-SET-010.jpg) |
| 264 | [UIR-SET-011](#uir-set-011) | pass | 'Refresh-Token-Gültigkeit (Stunden)' 8 + 'Maximale Sitzungsdauer (Stunden)' 12 with hints, one Speichern; no attempts/inactivity/warning fields | [UIR-SET-011.jpg](registry-run/UIR-SET-011.jpg) |
| 265 | [UIR-SET-012](#uir-set-012) | pass | Cap 4 (< 8) → red border, alert 'Absolute Grenze muss ≥ Refresh-TTL sein.', Speichern disabled; 12 → alert gone, enabled | — |
| 266 | [UIR-SET-013](#uir-set-013) | pass | Defaults 120 / 365 → 90 / 300 saved (banner) → after reload 90 / 300 | — |
| 267 | [UIR-SET-014](#uir-set-014) | pass | 400/365 → both red + 'Unterbrecher-Schwellenwert muss kleiner …', 0 PUT, no banner; 0 → same; reload → 90/300 (previous) | — |
| 268 | [UIR-SET-015](#uir-set-015) | pass | 90 / 410 / 900 saved → 'Auf Standardwerte zurücksetzen' → banner + all defaults, persisted after reload; server section + stubs survive | — |
| 269 | [UIR-SET-016](#uir-set-016) | pass | Defaults 400 / 0.1 / 21 / 0.3; CRT 410 saved (banner); after reload 410; settings.yaml 'criticalCrtUm: 410' | — |
| 270 | [UIR-SET-017](#uir-set-017) | pass | CRT -5 → alert 'Ungültige Schwellenwerte. Bitte Eingaben prüfen.', 4 red borders, 0 PUT, no banner; 400 → alert gone + banner | — |
| 271 | [UIR-SET-018](#uir-set-018) | pass | Defaults 0/2, 100/800, 5/40; CRT Maximum 900 saved (banner); after reload 900 | — |
| 272 | [UIR-SET-019](#uir-set-019) | pass | Visus Minimum 2.5 → alert 'Ungültige Plausibilitätsbereiche…', 6 red borders, no PUT/banner; 0 → banner | — |
| 273 | [UIR-SET-020](#uir-set-020) | pass | CRT max 600 → Dokumentationsqualität 'CRT | 100 – 600 µm' (overview and UKA detail); card 100 %; restored 800 | [UIR-SET-020.jpg](registry-run/UIR-SET-020.jpg) |
| 274 | [UIR-SET-021](#uir-set-021) | pass | Blaze → URL field (http://localhost:8080/fhir) + 'Verbindung testen'; localhost:9 saved on blur; test → red 'Verbindung fehlgeschlagen — …fetch failed'; Lokale → field gone | — |
| 275 | [UIR-SET-023](#uir-set-023) | not testable | Zero state passed before the check: '0 gemeldete(s) Problem(e)' read in UIR-DEPLOY-018, disabled state not read; after report 1 → button enabled | — |
| 276 | [UIR-THEME-001](#uir-theme-001) | pass | Popover above trigger: Hell/Dunkel/System (menuitemradio); 'Dunkel' → dark at once, menu closed, trigger 'Dunkel' + moon; reopen: only Dunkel checked; no cycling button | [UIR-THEME-001.jpg](registry-run/UIR-THEME-001.jpg) |
| 277 | [UIR-THEME-007](#uir-theme-007) | review | Charts/tables dark (grid #374151, Rohdaten header dark), but the opened 'Diagramm-Anzeige' drawer is white (rgb 255,255,255) with near-white labels (oklch 0.95); Aggregiert 0 light elements; Verläufe/Intervall/Responder/Rohdaten only the closed off-screen drawer aside (bg-white); grid #374151, ticks #9ca3af, Rohdaten header dark | [UIR-THEME-007.jpg](registry-run/UIR-THEME-007.jpg) |
| 278 | [UIR-THEME-008](#uir-theme-008) | fail | Dunkel /case/pat-uka-004: tooltip, grids, cards dark; 40 light elements remain: 'AMD (OS) seit 2.8.2023' pill bg-purple-50, injection number circles bg-blue-100, 'OS' bg-indigo-50, 'Aflibercept' bg-violet-50 | [UIR-THEME-008.jpg](registry-run/UIR-THEME-008.jpg) |
| 279 | [UIR-THEME-009](#uir-theme-009) | fail | Dunkel: /quality list 0, OCT tab 0, /doc-quality (filter bar, cards, chart #374151, Zentrumsdetails) 0 light elements; case detail 21: active chip 'Alle 17' white, 'Offen' pills bg-gray-100 | [UIR-THEME-009.jpg](registry-run/UIR-THEME-009.jpg) |
| 280 | [UIR-THEME-010](#uir-theme-010) | fail | EN: nav/headings English, doc-quality cards 'Completeness'/'Data Completeness'/'Plausibility'/'Overall Score'; German leftovers 'Visus …' (cohort, Verläufe, case, settings), Weitermachen sub-labels 'Analyse'/'Datenqualität'; DE: no English label | [UIR-THEME-010.jpg](registry-run/UIR-THEME-010.jpg) |
| 281 | [UIR-THEME-011](#uir-theme-011) | pass | /doc-quality 'Letzte 6 Monate' + UKC → English: URL /doc-quality, 'Last 6 Months' active, UKC, 'Time Range:' → Deutsch: unchanged state | [UIR-THEME-011.jpg](registry-run/UIR-THEME-011.jpg) |
| 282 | [UIR-THEME-013](#uir-theme-013) | pass | body 'Inter Variable', …; KPI '6' and .font-mono 'JetBrains Mono Variable', …; both faces loaded, fonts.check true | — |
| 283 | [UIR-TRAJ-001](#uir-traj-001) | fail | Click CRT → metric=crt, y 'CRT-Veränderung zum Ausgangswert (µm)'; ArrowRight → metric=interval but focus stays on CRT (tabIndex -1); ArrowLeft → metric=visus (CRT skipped) | [UIR-TRAJ-001.jpg](registry-run/UIR-TRAJ-001.jpg) |
| 284 | [UIR-TRAJ-002](#uir-traj-002) | pass | title 'Anzeigeebenen & Achsen einstellen (…)'; drawer 'Einstellungen', aria-expanded true, aria-controls outcomes-settings-drawer; compare drawer titled 'Kohorten vergleichen' | — |
| 285 | [UIR-TRAJ-003](#uir-traj-003) | pass | Cards Patient:innen / Messungen gesamt / OD ('86 ausgeschlossen') / OS ('92 ausgeschlossen'); panels OD/OS/kombiniert '159 · 1836', '153 · 1729', '245 · 3565' | — |
| 286 | [UIR-TRAJ-004](#uir-traj-004) | pass | role=status 'Verläufe werden berechnet…' (italic) at 70 ms, panels from 279 ms, all 3 at 624 ms; no white card; drawer opened in 3 ms, IQR toggled in 1 ms while computing | — |
| 287 | [UIR-TRAJ-005](#uir-traj-005) | pass | Tick Individuelle Kurven + Streupunkte: 150 ms OD drawn, OS + kombiniert placeholders 'Verläufe werden berechnet…'; 463 ms all drawn (1955/1845/3684 circles) | — |
| 288 | [UIR-TRAJ-006](#uir-traj-006) | pass | After clearing emd.outcomesView.v1*: y 'Visus-Veränderung zum Ausgangswert (logMAR)'; drawer 'Tage seit Baseline' + 'Δ (Differenz zur Baseline)' selected, '120 Stützstellen' | — |
| 289 | [UIR-TRAJ-007](#uir-traj-007) | pass | Δ % + Anzahl Behandlungen → all 3 'Visus-Veränderung zum Ausgangswert (%)' / 'Behandlung #'; CRT keeps (%)/#; Absolut + Tage → 'Netzhautdicke (µm)' / 'Tag' = data-ylabel; ℹ text present | — |
| 290 | [UIR-TRAJ-008](#uir-traj-008) | pass | Drag → ticks 400–500 + 'Zoom zurücksetzen', Brush follows; brush handle drag → 375–450; reset → 0–800, median + IQR; X-axis change removes zoom; no Plotly modebar | [UIR-TRAJ-008.jpg](registry-run/UIR-TRAJ-008.jpg) |
| 291 | [UIR-TRAJ-009](#uir-traj-009) | pass | role=img, aria-label 'Rechtes Auge (OD) — 159 Patient:innen — Datenpunkt anklicken, um den Fall zu öffnen'; subtitle '159 · 1836' | — |
| 292 | [UIR-TRAJ-010](#uir-traj-010) | pass | Sections X-ACHSE / Y-METRIK / ANZEIGEEBENEN / interpolation slider as listed; Δ % → '(%)' title; slider 20 → '20 Stützstellen', 300 → '300 Stützstellen' | — |
| 293 | [UIR-TRAJ-011](#uir-traj-011) | pass | Real click → Space: focus on radio 'Tage seit Baseline' (checked, :focus-visible); Escape → drawer off-screen, aria-expanded false | [UIR-TRAJ-011.jpg](registry-run/UIR-TRAJ-011.jpg) |
| 294 | [UIR-TRAJ-012](#uir-traj-012) | pass | metric=interval drawer: 'Einstellungen' / 'Keine Einstellungen für dieses Intervall-Diagramm.' (italic) / 'Auf Standard zurücksetzen'; 0 inputs | — |
| 295 | [UIR-TRAJ-013](#uir-traj-013) | pass | 'Responder-Schwelle: Δvisus ≥ 5 Buchstaben @ 12 Monate', input min 0; 15 → label '≥ 15', bars change (Responder bars 67/65/111 → 8/5/11) | — |
| 296 | [UIR-TRAJ-014](#uir-traj-014) | review | Reset → Tage + Absolut, '120 Stützstellen', Streupunkte off, y 'Visus (logMAR)'; storage key is 'emd.outcomesView.v1.session' (layers {}, days, absolute, 120), no '…__adhoc__' key | — |
| 297 | [UIR-TRAJ-015](#uir-traj-015) | pass | Tübingen (30) via 'Outcomes anzeigen': all 4 layers ticked; each untick removes only its element in all 3 panels (median 1→0, IQR 1→0, dots 405→119, curves paths 21/17/34→4/4/4), re-tick restores | [UIR-TRAJ-015.jpg](registry-run/UIR-TRAJ-015.jpg) |
| 298 | [UIR-TRAJ-017](#uir-traj-017) | not testable | Step 1–2 OK ('Keine Patient:innen in dieser Kohorte', 'Zur Kohortenbildung' → /cohort); no-CRT cohort cannot be built (all 245 patients have CRT) | — |
| 299 | [UIR-TRAJ-018](#uir-traj-018) | pass | All 245 (cleared state): Kurven + Streupunkte unticked, both notes shown; ticked → circles 119 → 1955, paths 4 → 163; 'Einzelverläufe…' note gone, scatter advisory stays; 0 canvas | — |
| 300 | [UIR-TRAJ-019](#uir-traj-019) | pass | Streupunkte on: CRT 1149/1070/2098, Visus 1955/1845/3684, ticked; compare (Alle + DR + AMD-Test) dots in 3 colours; 'Einzelne Kohorte anzeigen' → 1955/1845/3684, still ticked | [UIR-TRAJ-019.jpg](registry-run/UIR-TRAJ-019.jpg) |
| 301 | [UIR-TRAJ-021](#uir-traj-021) | pass | All 245 + Streupunkte: OD 1955 SVG circles, 0 canvas (no [data-testid=outcomes-plotly-od]); IQR toggles 103/153/116/97/106/108 ms; no downsampled/WebGL console line | — |
| 302 | [UIR-TRAJ-022](#uir-traj-022) | pass | Kurven + Streupunkte on, IQR ×6, CRT→Visus→CRT→Visus: each panel median 1, dots 1955/1845/3684, paths 163/157/249, IQR 1; no render/WebGL console error | — |
| 303 | [UIR-TRAJ-023](#uir-traj-023) | pass | Stacked dots: 'Tage seit Baseline: 333 | Patient: EM-UKT-0007 | Visus-Veränderung zum Ausgangswert (logMAR): 0,32 | Klicken öffnet die Einzelfallansicht' → 334 / EM-UKT-0024 / 0,15; cursor pointer; gone off-plot | [UIR-TRAJ-023.png](registry-run/UIR-TRAJ-023.png) |
| 304 | [UIR-TRAJ-024](#uir-traj-024) | pass | One tooltip box at a time; median: 'Tage seit Baseline: 118 | IQR: -0,09 – -0,01 | Kohorten-Median Visus: -0,02' with white ring; X 'Anzahl Behandlungen' → heading 'Anzahl Behandlungen: 10'; no x-axis label | [UIR-TRAJ-024.png](registry-run/UIR-TRAJ-024.png) |
| 305 | [UIR-TRAJ-025](#uir-traj-025) | pass | Hovered dot → ring r=8 stroke #f9fafb (y 618), neighbour → ring at y 640; tooltip EM-UKT-0007 → EM-UKT-0024; leaving → ring gone | [UIR-TRAJ-025.png](registry-run/UIR-TRAJ-025.png) |
| 306 | [UIR-TRAJ-026](#uir-traj-026) | pass | Kurven only: hover grey line → stroke-width 1.5 → 3.75 + tooltip 'Patient: EM-UKT-0027'; leave → restored; with Streupunkte: dot tooltip, no thickened line | [UIR-TRAJ-026.png](registry-run/UIR-TRAJ-026.png) |
| 307 | [UIR-TRAJ-027](#uir-traj-027) | pass | Segment middle → line thick + 'Tage seit Baseline: 380 | Patient: EM-UKT-0027 | … 0,12' (nearer visit); vertex → 'Tage seit Baseline: 499 | … 0,23', still thick | — |
| 308 | [UIR-TRAJ-028](#uir-traj-028) | pass | Ringed dot tooltip EM-UKT-0027 → real click → /case/pat-ukt-027, Fallansicht 'EM-UKT-0027' | [UIR-TRAJ-028.jpg](registry-run/UIR-TRAJ-028.jpg) |
| 309 | [UIR-TRAJ-029](#uir-traj-029) | pass | Kurven only: hover line between vertices (tooltip EM-UKT-0027) → real click → /case/pat-ukt-027 'EM-UKT-0027' | — |
| 310 | [UIR-TRAJ-030](#uir-traj-030) | pass | Compare (Checks Test + Alle + DR + AMD-Test): dot click and line-vertex click keep /analysis?…cohorts=…; tooltip 'Einzelfallansicht nur ohne Kohortenvergleich'; aria-label without hint | [UIR-TRAJ-030.jpg](registry-run/UIR-TRAJ-030.jpg) |
| 311 | [UIR-TRAJ-031](#uir-traj-031) | pass | 13 rows, first 'Alle Patienten (N=245 Patient:innen)' ticked; 'Checks Test (N=245 Patient:innen)· Basis-Kohorte (fest)' ticked + disabled; 4 selected → all 9 unticked disabled; chevron → 6 rows; 'Einzelne Kohorte anzeigen' → closed, cohorts= gone | — |
| 312 | [UIR-TRAJ-032](#uir-traj-032) | review | cohorts=<DR>,<AMD-Test> → untick AMD-Test: 0 disabled, URL cohorts=<DR>, no compare subtitle, but view shows 'Alle Patienten' / 245 (OD 159) not DR (19); re-tick → 2 medians, + AMD Test:Jung → 3; drawer stays open | — |
| 313 | [UIR-TRAJ-033](#uir-traj-033) | pass | '2 Kohorten verglichen · DR, AMD-Test'; two thick medians #6ee7b7 / #fcd34d per panel; legend 'DR (N=19 Patient:innen)', 'AMD-Test (N=149 Patient:innen)' | [UIR-TRAJ-033.jpg](registry-run/UIR-TRAJ-033.jpg) |
| 314 | [UIR-TRAJ-034](#uir-traj-034) | pass | Note 'Streupunkte und Einzelkurven werden im Vergleichsmodus je Kohorte in ihrer Farbe angezeigt.'; dots rgba(110,231,183)/(252,211,77), lines #6ee7b7/#fcd34d; unticked → none | [UIR-TRAJ-034.jpg](registry-run/UIR-TRAJ-034.jpg) |
| 315 | [UIR-TRAJ-035](#uir-traj-035) | pass | Loaded ?compare=open: drawer at x 1470 (closed 1854), title 'Kohorten vergleichen', hint 'Bis zu 4 Kohorten auswählen', no click | [UIR-TRAJ-035.jpg](registry-run/UIR-TRAJ-035.jpg) |
| 316 | [UIR-TRAJ-036](#uir-traj-036) | review | Group aria-label 'Auge'; pressed button violet oklch(0.491 0.27 292.6), aria-pressed exclusive; bars change (18,272,7 → OD 20,276,7 → OS 16,268,8) but 'Median 43d' in all three states | — |
| 317 | [UIR-TRAJ-037](#uir-traj-037) | pass | cohorts=<DR>,<AMD-Test> interval: lines '<swatch> DR · Median 42 Tage' / 'AMD-Test · Median 43 Tage'; bars #047857 / #b45309 side by side; legend 'AMD-Test', 'DR' | — |
| 318 | [UIR-TRAJ-038](#uir-traj-038) | pass | Responder: grouped bars OD / OS / OD + OS, legend Non-Responder/Partial/Responder (#dc2626/#ca8a04/#16a34a), divider, 'Medianverlauf nach Bucket' 3 lines; cross mode: bordered panels 'DR (N=19)', 'AMD-Test (N=149)' with name in cohort colour | [UIR-TRAJ-038.jpg](registry-run/UIR-TRAJ-038.jpg) |
| 319 | [UIR-TRAJ-039](#uir-traj-039) | pass | Both ℹ titles: 'Responder: Visus-Verbesserung ≥ 5 Buchstaben ETDRS oder CRT-Reduktion ≥ 10 % gegenüber Baseline' | — |
| 320 | [UIR-TRAJ-040](#uir-traj-040) | pass | Tübingen: CRT table Pseudonym/Auge/Datum/CRT (µm)/Δ CRT (µm), '512 Messzeilen · identisch zum CSV-Export', outcomes-crt-2026-12-10.csv 512 rows; intervals 469, responder 30, cohort 512; no links; pseudonym → case, 'Zurück' → Verläufe | — |
| 321 | [UIR-TRAJ-041](#uir-traj-041) | pass | Dark: ticks #9ca3af, axis titles rgb(209,213,219), legend oklch(0.872…), grid #374151; light: ticks #6b7280, titles rgb(55,65,81), grid #e5e7eb; median #10b981 in all 3 panels, both themes | [UIR-TRAJ-041.jpg](registry-run/UIR-TRAJ-041.jpg) |
| 322 | [UIR-TRAJ-042](#uir-traj-042) | pass | No cohort: 'Alle Patienten' / '245 Patient:innen · 245 Fälle'; via 'Outcomes anzeigen': 'Checks Test:Universitätsklinikum Tübingen' / '30 Patient:innen · 30 Fälle' (no 'Outcomes' prefix) | [UIR-TRAJ-042.jpg](registry-run/UIR-TRAJ-042.jpg) |
| 323 | [UIR-TRAJ-043](#uir-traj-043) | pass | Layers off: 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, …'; curves on: 'Klicken Sie auf eine Kurve oder einen Messpunkt, …' (Visus + CRT); compare: 'Einzelfallansicht nur ohne Kohortenvergleich'; EN: 'Click a curve or a measurement point to open the case view.' | — |
| 324 | [UIR-TRAJ-044](#uir-traj-044) | pass | 'Hilfe' → dialog 'Hilfe zu Verläufen' with 'Einzelfallansicht öffnen', 'Kohorten vergleichen', 'Diagramm-Anzeige', 'Rohdaten anzeigen'; Tab ×6 stays inside ('Schließen'); Escape → focus on help button; EN 'Help on trajectories' | [UIR-TRAJ-044.jpg](registry-run/UIR-TRAJ-044.jpg) |
| 325 | [UIR-TRAJ-045](#uir-traj-045) | pass | CRT Δ ticks x 0…1000, y -100 0 100; Visus y '-0,5' (DE) / '-0.5' (EN); median tooltip DE '-0,19 – -0,03 … -0,1', EN '-0.19 – -0.03 … -0.1'; 0 unclipped data shapes | [UIR-TRAJ-045.png](registry-run/UIR-TRAJ-045.png) |
<!-- SUMMARY:END -->

## State changes during the run (throwaway volume)

- After UIR-ADMIN-013…032: test user `rrtest1` (Forscher/in, UKA) exists with a generated password; forscher2 is Epidemiolog/in with UKC+UKG, active, with a generated password (UIR-ADMIN-022; handed between tabs via a localStorage key, never displayed); forscher2 TOTP enrolled and reset (not enrolled); all forscher2 sessions ended.
- After UIR-AGG-005/016: admin saved searches 'AMD-Test' (id e4a82b06-4438-4ae9-9206-46aabb90bd6a, AMD, 149) and 'DR' (id 1e8a3951-7940-4c83-b1ad-99f3e5842974, 312898008, 19). 'Fälle mit kritischen Werten hervorheben' (Verläufe) left ticked; CRT threshold back to 400. Theme 'Dunkel', language German.
- UIR-AUTH-012…026: 2FA (OTP-Prüfung) was ON and switched OFF again (aria-checked false). UIR-AUTH-020…022: `docker exec emd-registry sed …` set auth.inactivityTimeoutMs 120000 / warningBeforeMs 60000 in /data/settings.yaml; restored to 600000 / 180000 afterwards (grep confirmed).
- After UIR-AUTH-023/024: forscher2's password is 'Neu-Passwort-9' (as in the procedure); kliniker's password was changed to a random test value (kept outside this report). forscher1 has 1 failed login from UIR-AUDIT-015/AUTH-008 followed by successful logins. klinikleitung TOTP enrolled and disabled again.
- COH block: open 'Unplausibler Wert' flag on EM-UKG-0003 (visus 2022-03-02); EM-UKA-0001 excluded and re-included; saved searches now: AMD Test (re-created), AMD Test:Jung (Weiblich only, N=135), AMD-Test, Checks Test, Checks Test:Weiblich, Checks Test:<six centres>, DR ('Checks Test:Männlich' deleted). Theme switched Hell → Dunkel (dark).
- UIR-DEPLOY-018…020: CRT threshold 410, `docker restart emd-registry` (healthz 1.21.2, image unchanged), restored to 400. One feedback report ('Registry-Run Testmeldung (Z0 R3)') exists. Theme 'Dunkel'. Admin session survived the restart.
- FEEDBACK block: three feedback reports exist ('Registry-Run Testmeldung (Z0 R3)' by admin on Einstellungen, 'Testmeldung' by forscher1 on Kohortenbildung, 'Exporttest' by forscher1 on the case page). CRT max back to 800.
- Datenqualität (QUAL items): EM-UKC-0010 marked 'geprüft'; one quality flag for pat-ukc-0005 added as resolved via PUT (UIR-QUAL-033); EM-UKC-0008 excluded and re-included.
- Settings (SET items): thresholds/plausibility changed and reset to defaults (UIR-SET-015); 2FA switch toggled on/off (off at the end); dataSource type local, but blazeUrl left at http://localhost:9/fhir (UIR-SET-021); admin per-user TOTP enrolled (UIR-SET-009) and disabled again (UIR-SET-010).
- Session: the admin session ended twice on a wrong TOTP-disable code (UIR-SET-010) and once during in-app navigation before UIR-TRAJ-004 (cause not investigated); logged in again each time. UI left in theme 'Dunkel', language Deutsch.
- Side evidence added late: registry-run/side-dark-drawer-white.png (settings drawer white with near-white labels in dark mode, UIR-THEME-007 addendum).
<!-- STATE -->

## Items

### UIR-ADMIN-001

**Result: pass**

Short: forscher1 → /admin lands on /, no table, no Verwaltung

Steps: logged in as forscher1 (seed password), typed `/admin` into the address bar (navigate), observed.
Observed (DOM): `location.pathname` = `/`; sidebar links `Startseite, Kohortenbildung, Analyse, Datenqualität`; no `<table>`; no "Verwaltung" text; hint card not rendered (expected: only reachable in the component test).

### UIR-ADMIN-002

**Result: pass**

Short: 7 header columns as expected; admin today 09.12.26, 23:28; never-logged-in show —

Steps: logged in as admin, clicked "Verwaltung" in the sidebar, read the "Registrierte Nutzer" table.
Observed (DOM): header `Benutzerkennung, Name, Rolle, Zugewiesene Zentren, Angelegt, Letzte Anmeldung, Sitzungen` + unlabelled action column; 7 rows (admin, diz_manager, epidemiologe, forscher1, forscher2, kliniker, klinikleitung); admin Letzte Anmeldung '09.12.26, 23:28' (today); forscher1 '09.12.26, 23:27' (logged in during UIR-ADMIN-001); the other five '—'.

### UIR-ADMIN-004

**Result: pass**

Short: UKT → admin, kliniker, klinikleitung (3 von 7); researcher → forscher1, forscher2 (2 von 7)

Steps: admin on "Verwaltung"; typed `UKT` into "Nutzer suchen…"; cleared it and typed `researcher`.
Observed: 'UKT' → rows admin, kliniker, klinikleitung, counter '3 von 7'; 'researcher' → rows forscher1, forscher2, counter '2 von 7'. Screenshot shows the 'researcher' state.

### UIR-ADMIN-005

**Result: pass**

Short: Forscher/in → forscher1, forscher2 (2 von 7); reset → 7 rows, '7 Nutzer'

Steps: admin on "Verwaltung"; role dropdown 'Alle Rollen' → 'Forscher/in' (select set via form_input); then 'Alle Rollen' again.
Observed: Forscher/in → rows forscher1, forscher2, counter '2 von 7'; reset → 7 rows, counter '7 Nutzer'.

### UIR-ADMIN-006

**Result: pass**

Short: Options Alle Zentren, UKA…UKT; UKM → admin, diz_manager, klinikleitung

Steps: admin on "Verwaltung"; read the centre dropdown options; selected UKM.
Observed: options `Alle Zentren, UKA, UKC, UKG, UKL, UKM, UKT`; UKM → rows admin, diz_manager, klinikleitung (counter '3 von 7'). Filter reset to 'Alle Zentren' afterwards.

### UIR-ADMIN-008

**Result: pass**

Short: Form: Benutzerkennung*, Vorname*, Nachname*, Rolle* (Forscher/in), UKA…UKT, Speichern/Abbrechen

Steps: admin on "Verwaltung", clicked "Nutzer anlegen", inspected the form.
Observed (DOM): labels 'Benutzerkennung *', 'Vorname *', 'Nachname *', 'Rolle *' (select, selected 'Forscher/in'), 'Zentren zuweisen *' with six buttons UKA UKC UKG UKL UKM UKT; buttons 'Speichern', 'Abbrechen'.

### UIR-ADMIN-010

**Result: pass**

Short: 3× 'Pflichtfeld' + centre error, red borders, no user, no banner

Steps: admin, "Nutzer anlegen", all fields empty, "Speichern".
Observed: three 'Pflichtfeld' texts (Benutzerkennung, Vorname, Nachname; colour oklch(0.637 0.237 25.331) = red) and 'Mindestens ein Standort muss zugewiesen werden' (red) under the centre row; the three text inputs have border oklch(0.704 0.191 22.216) (red); no error under Rolle; still 7 rows; no green banner.

### UIR-ADMIN-011

**Result: pass**

Short: Only centre error shown, form stays open, still 7 rows

Steps: in the open form filled Benutzerkennung `rrtest1`, Vorname `Rita`, Nachname `Test`; no centre; "Speichern".
Observed: only 'Mindestens ein Standort muss zugewiesen werden' (red) under the centre buttons; form still open with the values rrtest1/Rita/Test; table still 7 rows; no banner.

### UIR-ADMIN-013

**Result: pass**

Short: Green banner 'Benutzer erfolgreich erstellt', 16-char mono password, 30s hint, Kopieren/Schließen

Steps: continued the form of UIR-ADMIN-011, selected UKA, "Speichern" (creates test user rrtest1, Forscher/in, UKA).
Observed banner text: 'Benutzer erfolgreich erstellt' / 'Generiertes Passwort: <16 chars>' + 'Kopieren' / 'Passwort jetzt speichern — es kann später nicht abgerufen werden. Wird in 30s automatisch ausgeblendet.' / 'Schließen'. `<code>` length 16, font 'JetBrains Mono Variable', ui-monospace, …; green text; table now 8 rows. The password was masked (•) in the page before the screenshot was taken; it is not stored anywhere in this report.
State change: test user `rrtest1` exists.

### UIR-ADMIN-014

**Result: not testable (tooling)**

Short: 'Kopiert!' shown and back to 'Kopieren' after ~2 s; paste via the extension's Ctrl+V gave 24 unrelated chars ≠ password (2 attempts)

Steps: (1) on the creation banner of UIR-ADMIN-013 clicked "Kopieren", then pasted (Ctrl+V) into "Nutzer suchen…"; (2) retry: key icon 'Passwort zurücksetzen' on rrtest1 (confirm hooked, answered OK; text 'Passwort für "rrtest1" wirklich zurücksetzen? Es wird ein neues Passwort generiert; bestehende Sitzungen werden ungültig.'), "Kopieren" on the new banner, Ctrl+V into the search field.
Observed: a MutationObserver on the button recorded 'Kopiert!' at +492 ms and 'Kopieren' at +2493 ms (first part of Expected holds; retry again 'Kopiert!'). Both pastes inserted the same 24-character text that is not the displayed password (compared in the page, value not shown) — apparently pre-existing clipboard content; the extension's synthetic Ctrl+V does not see the page's clipboard write. Retried once → not testable (tooling); tester to check the paste by hand.
State change: rrtest1 has a new generated password (not recorded).

### UIR-ADMIN-009

**Result: pass**

Short: Create + edit role selects: Forscher/in, IT-Administrator, Epidemiolog/in, Kliniker/in, DIZ Data Manager, Klinikleitung

Steps: admin, "Nutzer anlegen" → read 'Rolle' options; pencil on forscher2 → read its role select; saved Epidemiolog/in (see UIR-ADMIN-018).
Observed: create select `Forscher/in, IT-Administrator, Epidemiolog/in, Kliniker/in, DIZ Data Manager, Klinikleitung` (default Forscher/in); edit select identical list and order; after saving the Rolle cell shows 'Epidemiolog/in' with an icon (svg present). Note: the separate *filter* dropdown 'Alle Rollen' lists IT-Administrator before Forscher/in (not part of this item).

### UIR-ADMIN-018

**Result: pass**

Short: forscher2 saved as Epidemiolog/in with chips UKC UKG; names/Aktiv editable in row

Steps: admin, pencil on forscher2; Rolle → Epidemiolog/in (select via form_input); clicked UKG; "Speichern".
Observed: in edit mode the row has text inputs Vorname 'Thomas', Nachname 'Weber', checkbox 'Aktiv' (checked), role select, UKA…UKT buttons, 'Speichern' (+ cancel icon). After save: no inputs in the row; cells 'forscher2 | Thomas Weber | Epidemiolog/in | UKC UKG | 1.2.2025 | — | Sitzungen'.
State change: forscher2 is Epidemiolog/in, UKC+UKG.

### UIR-ADMIN-020

**Result: pass**

Short: forscher2 listed with grey 'inaktiv' badge; login fails with generic 'Falsches Passwort…'

Steps: admin, pencil on forscher2, unticked 'Aktiv', "Speichern"; then in a second tab (no private window available to the tool; no session in that tab) logged in as forscher2 with its seed password.
Observed: row stays listed, username cell 'forscher2' + badge 'inaktiv' (bg oklch(0.446 0.03 256.8) grey, fg oklch(0.707 0.022 261.3) grey); 8 rows. Login → stays on /login with red box 'Falsches Passwort. Bitte versuchen Sie es erneut.' (generic invalid-credentials message).
State change: forscher2 re-activated afterwards for the following items.

### UIR-ADMIN-022

**Result: pass**

Short: Cancel → unchanged; OK → green banner 'Generiertes Passwort:' + 16-char mono

Steps: admin on "Verwaltung", key icon "Passwort zurücksetzen" on forscher2 — first answered the confirm with Cancel, then repeated and answered OK.
Confirm dialog: `window.confirm` replaced by a JS hook that records the text and returns the chosen answer (a native modal would block the browser extension). Recorded text (both times): 'Passwort für "forscher2" wirklich zurücksetzen? Es wird ein neues Passwort generiert; bestehende Sitzungen werden ungültig.'
Observed: Cancel → `main` text unchanged. OK → green banner 'Benutzer erfolgreich erstellt / Generiertes Passwort: <16 chars> Kopieren / Passwort jetzt speichern — es kann später nicht abgerufen werden. Wird in 30s automatisch ausgeblendet. / Schließen'; `<code>` length 16, font 'JetBrains Mono Variable', ui-monospace, …. Password masked before the screenshot.
Side observation (not part of Expected, as in round 2): the banner of a password *reset* is titled 'Benutzer erfolgreich erstellt'.
State change: forscher2 no longer has the seed password (new one handed to the second tab via localStorage, never displayed; removed afterwards).

### UIR-ADMIN-024

**Result: pass**

Short: TOTP enrolled (in-page code), admin reset with exact confirm text, no banner; forscher2 then logs in without OTP

Steps: as forscher2 (tab 2) on /account clicked 'TOTP aktivieren'; the 6-digit code was computed in the page from the enrolment URI's secret (RFC 6238, SHA1/6/30 as in the URI) instead of a phone app, entered, 'Bestätigen' → 'TOTP ist aktiv. · Verbleibende Wiederherstellungscodes: 10' (POST /api/auth/totp/confirm 200). Logged out. As admin on "Verwaltung" clicked 'TOTP zurücksetzen' on forscher2 (confirm hooked, answered OK). Logged in as forscher2 again.
Observed: confirm text 'TOTP für "forscher2" wirklich zurücksetzen? Der Benutzer muss sich anschließend neu einrichten.' (exact); admin page text unchanged after the reset, no success banner. forscher2 login with password only → '/' directly (no OTP step; image default twoFactorEnabled: false); /account shows 'TOTP ist nicht aktiv. …' + 'TOTP aktivieren' (re-enrolment possible).
Deviation from the nominal procedure: code generated by script in place of an authenticator app (tooling); the twoFactorEnabled: true branch was not exercised.
Tooling incident (my error, not part of the item): the first confirm attempt used a wrongly extracted secret (the manual-key field holds the full otpauth URI); the wrong code ended the forscher2 session **and** the admin session in tab 1 (both tabs on /login). Side observation for the team: a wrong code in the enrolment confirm logs the user out in all tabs (round 2 saw the same with a wrong code on TOTP disable).
Side observation: /account shows the role in English ('Thomas Weber · Epidemiologist') in the German UI.

### UIR-ADMIN-025

**Result: fail**

Short: Panel, Key, 3 timestamps, both buttons, blue chevron, aria-expanded true — but 'Aktive Sitzungen (3)': two ended forscher2 sessions still listed

Steps: forscher2 logged in in tab 2 (sessions are per tab: token in sessionStorage); admin in tab 1 on "Verwaltung", clicked "Sitzungen" on forscher2's row.
Observed: panel beneath forscher2: 'Aktive Sitzungen (3)', button 'Überall abmelden', header 'GERÄT / AUSGESTELLT / ZULETZT VERWENDET / LÄUFT AB', three lines 'Key: 430f61e9 | 12/9/2026, 11:34:21 PM | 12/9/2026, 11:34:21 PM | 12/10/2026, 7:34:21 AM | Sitzung beenden', the same for 11:33:20 PM and 11:33:08 PM. Chevron svg colour oklch(0.546 0.245 262.9) (blue), `aria-expanded`="true".
Expected vs observed: Expected 'Aktive Sitzungen (1)' with one line (one forscher2 client is logged in). Observed (3): the 11:33:08 session was ended client-side by the wrong-code logout (UIR-ADMIN-024), the 11:33:20 session with the sidebar 'Abmelden' — both still count as active. Same behaviour as round 2 (UIR-ADMIN-025, T1: review → fail 'logout does not end the server-side session'); reproduce by hand.
Side observations: timestamps in US format in the German UI (browser locale en-US); all lines show the same Key.

### UIR-ADMIN-026

**Result: pass**

Short: Row gone → 'Keine aktiven Sitzungen.'; forscher2 tab → /login on next (forced) refresh, refresh 401

Steps: forscher2 logged in in tab 2 (session 11:34:21 PM); as admin (tab 1) clicked "Sitzung beenden" on that line; then also ended the two stale lines of UIR-ADMIN-025; then continued in tab 2.
Observed (admin): no confirm dialog; the 11:34:21 line disappeared immediately ('Aktive Sitzungen (2)'); after ending the two stale lines 'Aktive Sitzungen (0) / Überall abmelden / Keine aktiven Sitzungen.'.
Observed (forscher2 tab): a full page load of /cohort still worked (access token valid). Instead of waiting up to 10 min, the next refresh was forced (`emd-token` in sessionStorage made invalid, navigated to /analysis) → GET /api/auth/users/me 401, POST /api/auth/refresh **401**, app on `/login`. (A manual `fetch` POST /api/auth/refresh without the CSRF header returned 403 'CSRF token mismatch' — not used as evidence.)
Tool side effect: the forscher2 logout also moved the admin tab (tab 1) to /login (cross-tab logout broadcast; both tabs share one browser profile). Tester: confirm the ≤10-min natural redirect with a separate browser.

### UIR-ADMIN-027

**Result: not testable**

Short: Admin side as expected ('Abmeldung läuft…' → 'Keine aktiven Sitzungen.'); client part needs 2 separate browsers

Steps: forscher2 logged in in two further tabs (11:35:42 PM and 11:35:44 PM) instead of two browsers; admin logged in afterwards in tab 1, expanded "Sitzungen" on forscher2 → 'Aktive Sitzungen (2)'; clicked "Überall abmelden".
Observed (admin side, matches Expected): no confirm; a MutationObserver recorded the button texts 'Abmeldung läuft…' then 'Überall abmelden'; panel afterwards 'Aktive Sitzungen (0) / Überall abmelden / Keine aktiven Sitzungen.'.
Client side not testable faithfully: all tabs share one cookie jar (the refresh cookie belongs only to the last login, here admin's), so 'both clients land on the login page at their next refresh' cannot be observed for two independent clients. Needs two separate browsers/devices — tester. The two forscher2 tabs were closed afterwards.

### UIR-ADMIN-029

**Result: pass**

Short: Own icon: span text-gray-300, cursor not-allowed, title as expected, click no effect; forscher1 icon red button

Steps: admin on "Verwaltung"; hovered and clicked (mouse, coordinates checked with elementFromPoint) the trash icon on the admin row; inspected forscher1's trash icon (not clicked).
Observed (DOM): admin row: `<span class="text-gray-300 cursor-not-allowed" title="Eigenes Konto kann nicht gelöscht werden.">` (computed colour oklch(0.872 0.01 258.3) light grey, cursor not-allowed); click → no confirm, `main` text unchanged. forscher1 row: `<button title="Löschen" class="text-red-500 hover:text-red-700">`, enabled, colour oklch(0.637 0.237 25.3) red. The native title tooltip is not rendered in tool screenshots; the title attribute carries the expected text. Screenshot: zoom of the action column (admin row top, light grey trash).

### UIR-ADMIN-032

**Result: pass**

Short: After Abbrechen only the button remains; reopened form empty, Forscher/in, no centre, no red; no user created

Steps: admin, "Nutzer anlegen", typed `abc`, clicked UKA, "Speichern" (2× 'Pflichtfeld' for Vorname/Nachname), "Abbrechen", "Nutzer anlegen" again.
Observed: after Abbrechen no form inputs, the 'Nutzer anlegen' button remains; users unchanged (admin … rrtest1, no 'abc'). Reopened form: three text fields empty, Rolle 'Forscher/in', all six centre buttons transparent background (none highlighted), 0 error texts, input borders grey oklch(0.446 0.03 256.8).

### UIR-AGG-001

**Result: pass**

Short: tablist 'Kohortenanalyse' with Aggregiert (selected, blue) + Verläufe; 5 chart cards; URL /analysis

Steps: logged in as admin, clicked "Analyse" in the sidebar, inspected heading and tab bar without clicking a tab.
Observed (DOM): h1 'Kohortenanalyse'; `role=tablist` aria-label 'Kohortenanalyse' with tabs 'Aggregiert' (aria-selected=true, text + bottom border oklch(0.546 0.245 262.9) blue) and 'Verläufe' (false, grey, transparent border); cards 'Verteilung über Zentren', 'Diagnoseverteilung', 'Visus im zeitlichen Verlauf (Mittelwert)', 'Netzhautdicke (CRT) Verteilung', 'Alter vs. Visus (letzter Messwert)' (+ the 'Kohorten vergleichen' control); URL `/analysis` (no ?tab=).
Side observation (not part of Expected): in the screenshot the 'Diagnoseverteilung' pie labels overlap each other (e.g. small slices around 'Diabetische Retinopathie').

### UIR-AGG-002

**Result: pass**

Short: Verläufe → ?tab=trajectories; Aggregiert → /analysis; ?tab=bogus → Aggregiert selected

Steps: on /analysis clicked 'Verläufe', read URL; clicked 'Aggregiert', read URL; opened /analysis?tab=bogus (full load).
Observed: step 2 URL `/analysis?tab=trajectories`, Verläufe aria-selected=true, trajectory panels ('Rechtes Auge (OD)', 'Linkes Auge (OS)', 'OD + OS kombiniert', settings); step 3 URL `/analysis` (no ?tab=), the five aggregate cards back; step 4 'Aggregiert' aria-selected=true, 'Verläufe' false.

### UIR-AGG-003

**Result: pass**

Short: Weiblich: 135 on Kohortenbildung = 135 on Analyse; ?filters with __proto__/foo → 135, no error

Steps: Kohortenbildung → ticked 'Weiblich' → 'Kohorte: 135 Fälle'; clicked 'Kohorte analysieren'; read URL + header; then opened /analysis?filters={"gender":["female"],"__proto__":{"x":1},"foo":1}.
Observed: URL `/analysis?filters=%7B%22gender%22%3A%5B%22female%22%5D%7D`; header '135 Fälle in der aktuellen Kohorte · 135 Patient:innen'; step 4 same '135 Fälle in der aktuellen Kohorte', no error text.

### UIR-AGG-004

**Result: pass**

Short: 'Gefilterte Kohorte · Geschlecht: female · Alter 60–80'; 'Meine Kohorte'; 'Alle Patienten'

Steps: opened the three URLs of the procedure, read the line under 'Kohortenanalyse'.
Observed: (1) 'Aktive Kohorte: Gefilterte Kohorte · Geschlecht: female · Alter 60–80' (colour oklch(0.707 0.165 254.6), blue); (2) 'Aktive Kohorte: Meine Kohorte'; (3) 'Aktive Kohorte: Alle Patienten'. The >80-character truncation clause was not exercised.

### UIR-AGG-005

**Result: pass**

Short: URL ?tab=trajectories&cohort=e4a82b06…; 'AMD-Test'; 149 = 149; name persists on Aggregiert

Steps: Kohortenbildung (Weiblich from AGG-003 unticked), ticked Diagnose 'AMD (Altersbedingte Makuladegeneration)' → 'Kohorte: 149 Fälle'; saved as 'AMD-Test'; opened 'Gespeicherte Suchen (1)' and clicked the violet (oklch(0.541 0.281 293), lucide chart-line) icon 'Outcomes anzeigen'; read URL and blue line; clicked 'Aggregiert'.
Observed: URL `/analysis?tab=trajectories&cohort=e4a82b06-4438-4ae9-9206-46aabb90bd6a` (read from the tab URL on a repeat click; the tool blocks query strings in JS output); blue line 'Aktive Kohorte: AMD-Test'; Verläufe header 'AMD-Test / 149 Patient:innen · 149 Fälle'; after 'Aggregiert': URL `/analysis?cohort=e4a82b06-…`, blue line still 'Aktive Kohorte: AMD-Test', '149 Fälle in der aktuellen Kohorte' (= 149 from step 1).
State change: admin saved search 'AMD-Test' (AMD, 149 Fälle), id e4a82b06-4438-4ae9-9206-46aabb90bd6a.

### UIR-AGG-006

**Result: pass**

Short: Grey line '149 Fälle in der aktuellen Kohorte' = Kohortenbildung count 149

Steps: as UIR-AGG-005 (filter AMD, 149 Fälle, saved 'AMD-Test', opened via 'Outcomes anzeigen', clicked 'Aggregiert'); read the grey line under the heading.
Observed: '149 Fälle in der aktuellen Kohorte · 149 Patient:innen' (colour oklch(0.707 0.022 261.3), grey) followed by the red critical-count link '79 Fälle mit kritischen Werten (CRT > 400 µm)'; N = 149 = Kohortenbildung count.

### UIR-AGG-007

**Result: pass**

Short: Dialog 158 entries, desc. CRT (632 first); Esc → focus on button; case header Pseudonym; Zurück → /analysis; per-cohort red counts

Steps: admin, /analysis (all centres, no filter); clicked red '158 Fälle mit kritischen Werten (CRT > 400 µm)'; Escape; reopened, 'Vollständige Fallansicht' on the first entry, 'Zurück'; 'Kohorten vergleichen' → ticked AMD-Test (Alle Patienten preselected), closed drawer, re-read header, clicked the AMD-Test count.
Observed: dialog title 'Fälle mit kritischen Werten' (subtitle 'Alle Patienten'), 158 entries, sorted descending, first 'EM-UKC-0007 Höchster CRT: 632 µm' (= max). Escape → dialog gone, `document.activeElement` = the '158 Fälle …' button. Case view `/case/pat-ukc-0007`: 'Pseudonym' above 'EM-UKC-0007'. 'Zurück' → `/analysis`, h1 'Kohortenanalyse' (same URL as before). Compare: two red buttons 'Alle Patienten: 158 Fälle mit kritischen Werten (CRT > 400 µm)' and 'AMD-Test: 79 Fälle mit kritischen Werten (CRT > 400 µm)' (colour oklch(0.704 0.191 22.2)); the AMD-Test one opens a dialog with subtitle 'AMD-Test' and 79 entries. Screenshot: compare header with both counts (dialog screenshot of step 2 not stored separately).

### UIR-AGG-008

**Result: pass**

Short: 400: 158 → 250: 245 '(CRT > 250 µm)'; red marks 7687 (250) vs 5136 (400); restored to 400

Steps: admin, /analysis → '158 Fälle mit kritischen Werten (CRT > 400 µm)'; Einstellungen → 'Klinische Schwellenwerte' → 'CRT kritischer Schwellenwert (µm)' = 250 → that card's 'Speichern' (green 'Einstellungen gespeichert'); reloaded /analysis; Verläufe → 'Diagramm-Anzeige' → ticked 'Fälle mit kritischen Werten hervorheben' (mouse); restored 400 with the same card's 'Speichern' (banner, field 400).
Observed: after reload '245 Fälle mit kritischen Werten (CRT > 250 µm)' (count increased, label updated). Verläufe at 250: red SVG marks 0 before ticking, 7687 after; legend entry 'Fälle mit kritischen Werten' in all three panels (second screenshot: registry-run is the header zoom; the Verläufe view was captured in-session). After restoring 400 and reloading Verläufe: '158 Fälle mit kritischen Werten (CRT > 400 µm)' and 5136 red marks with the highlight on (< 7687 at 250) — more cases highlighted at 250.
State: 'Fälle mit kritischen Werten hervorheben' left ticked; CRT threshold 400.

### UIR-AGG-009

**Result: pass**

Short: Aachen chip: 245 → 35, badge 1, 1 bar (UKA); Zurücksetzen → 'Alle Zentren', 245, 6 bars

Steps: admin, /analysis (Aggregiert): '245 Fälle in der aktuellen Kohorte', 'Verteilung über Zentren' 6 bars; clicked chip 'Universitätsklinikum Aachen' under ZENTRUM; read count, heading, chart; clicked 'Zurücksetzen'.
Observed: after the chip: '35 Fälle in der aktuellen Kohorte · 35 Patient:innen', heading 'ZENTRUM 1 | Zurücksetzen' (badge 1), centre chart 1 bar (UKA), other charts redrawn with the subset (diagnosis pie AMD 27, visus/CRT smaller). After 'Zurücksetzen': heading 'ZENTRUM | Alle Zentren' (no badge), '245 Fälle …', 6 bars.

### UIR-AGG-010

**Result: review**

Short: epidemiologe: 3 chips (UKA, UKC, UKG — seed), 125 → 35 → 125 'Alle Zentren'; forscher1: no chip row, 35 UKA cases

Steps: logged in as epidemiologe, /analysis; read ZENTRUM chips; clicked 'Universitätsklinikum Aachen' twice (mouse); logged out, logged in as forscher1, /analysis.
Observed: chips 'Universitätsklinikum Aachen', 'Universitätsklinikum Chemnitz', 'Universitätsklinikum Greifswald' (no unassigned centre); '125 Fälle in der aktuellen Kohorte'; Aachen on → 35, off → 125 with 'ZENTRUM | Alle Zentren'. forscher1: no ZENTRUM block and no chip, '35 Fälle', centre chart a single UKA bar.
Expected vs observed: Expected 'exactly two chips (Aachen, Chemnitz)' and the combined Aachen+Chemnitz count; the image seeds epidemiologe with UKA, UKC, UKG (docs/Konfiguration.md 'Standardbenutzer'), so three chips and the three-centre total are shown. The requirement's intent (never list unassigned centres) holds; the wording's premise does not match the seed — tester to judge (round 2: T1 review → pass).

### UIR-AGG-011

**Result: pass**

Short: 6 bars UKA…UKT; tooltips Fälle 35/45/45/45/45/30, sum 245 = header

Steps: admin, /analysis (Aggregiert), card 'Verteilung über Zentren'; counted bars, read x-axis ticks, hovered each bar (mouse hover) and read the tooltip.
Observed: 6 bars, ticks UKA, UKC, UKG, UKL, UKM, UKT; tooltips 'UKA / Fälle: 35', 'UKC / Fälle: 45', 'UKG / Fälle: 45', 'UKL / Fälle: 45', 'UKM / Fälle: 45', 'UKT / Fälle: 30'; sum 245 = '245 Fälle in der aktuellen Kohorte'.

### UIR-AGG-012

**Result: pass**

Short: Tooltip 'Altersbedingte Makuladegeneration (267718000)' / 'Fälle: 181'; legend 15 entries, 250px scroll box

Steps: admin, /analysis, card 'Diagnoseverteilung'; hovered the largest slice (AMD); inspected the legend list (aria-label 'Diagnoselegende mit Abkürzungen und vollständigen Namen').
Observed: hint 'Fahren Sie mit der Maus über die Kuchenstücke, um die vollständige Diagnose anzuzeigen.'; tooltip 'Altersbedingte Makuladegeneration (267718000)' / 'Fälle: 181'; legend 15 entries, e.g. 'AMD (181) | Altersbedingte Makuladegeneration (267718000)', 'Diabetisches Makulaödem (DMÖ) (87) | Diabetisches Makulaödem (312903003)', 'I10 (76) | Essentielle Hypertonie (I10)'; box height/max-height 250px, overflow-y auto, scrollHeight 851 > 250.
Side observation (visual, not judged): outer slice labels overlap for small slices and the 'Makulaödem (DMÖ)' / 'Diabetische Retinopathie' labels are clipped at the card edges (as in round 2).

### UIR-AGG-013

**Result: pass**

Short: Quarter ticks 2022-Q1…2026-Q3; tooltip 'Quartal: 2022-Q4' / 'Mittlerer Visus: 0,259'; one green line

Steps: admin, /analysis, card 'Visus im zeitlichen Verlauf (Mittelwert)'; read x ticks; hovered a point; switched to Verläufe.
Observed: x ticks 2022-Q1, 2022-Q3, 2023-Q1, … 2026-Q1, 2026-Q3; y ticks with decimal comma (0,25 …); tooltip 'Quartal: 2022-Q4' / 'Mittlerer Visus: 0,259'; one line stroke #10b981 (green), legend 'Mittlerer Visus'; Verläufe renders its median panels without error (different shape: change from baseline).

### UIR-AGG-014

**Result: pass**

Short: Labels <200…>400; 5 violet bars with distinct heights, <200 empty; tooltip 'Messungen: 477'

Steps: admin, /analysis, card 'Netzhautdicke (CRT) Verteilung'; read x labels; checked bars; hovered the 300–350 bar.
Observed: x labels '<200', '200–250', '250–300', '300–350', '350–400', '>400'; 5 bars (fill #8b5cf6) with heights 43/126/167/167/189 px (proportional to counts); '<200' has no bar (count 0); tooltip '300–350' / 'Messungen: 477'.

### UIR-AGG-015

**Result: pass**

Short: 245 points #10b981 = Verläufe median colour; x 51→95 J. ascending; dashed #dc2626 'Median: 0.35'; tooltip Alter/Visus

Steps: admin, /analysis, card 'Alter vs. Visus (letzter Messwert)'; read x ticks; located the dashed line; hovered a point; compared with the median colour on Verläufe (active cohort 'Alle Patienten').
Observed: 245 points, all fill #10b981; Verläufe median line stroke #10b981 (width 4) — same colour; x ticks '51 J.', '66 J.', '81 J.', '95 J.' (ascending); reference line stroke #dc2626, dasharray '4 4', label 'Median: 0.35'; tooltip 'Alter: 52 J.' / 'Visus: 0,88'. Compare-mode clause: see UIR-AGG-016.
Side observation: the median label uses a decimal point ('0.35') while ticks/tooltip use a comma (as in round 2).

### UIR-AGG-016

**Result: pass**

Short: Button rightmost (1812 px) on both tabs; legend AMD-Test + DR with squares; all 5 charts #6ee7b7/#fcd34d = Verläufe medians

Steps: saved 'DR' (Diabetische Retinopathie, 19 Fälle) next to 'AMD-Test'; ids from the saved-search list (GET /api/data/saved-searches of the app); opened /analysis?cohorts=e4a82b06-…,1e8a3951-…&tab=aggregate; inspected legend + cards; switched to Verläufe.
Observed (dark mode): 'Kohorten vergleichen' button right edge 1812 px on Aggregiert and on Verläufe (rightmost header position); line '2 Kohorten verglichen'; legend row with colour squares 'AMD-Test (N=149 Patient:innen)' and 'DR (N=19 Patient:innen)'. Cards: 'Verteilung über Zentren' bars #6ee7b7 + #fcd34d; 'Diagnoseverteilung nach Kohorte' one pie per cohort (headings AMD-Test rgb(110,231,183), DR rgb(252,211,77)); 'Visus im zeitlichen Verlauf' lines #6ee7b7 + #fcd34d; 'Netzhautdicke (CRT) Verteilung' bars #6ee7b7 + #fcd34d; 'Alter vs. Visus nach Kohorte' points #6ee7b7 + #fcd34d (also the compare clause of UIR-AGG-015). Verläufe medians stroke #6ee7b7 + #fcd34d (same dark-mode palette).
State change: admin saved search 'DR' (diagnosis 312898008, 19 Fälle), id 1e8a3951-7940-4c83-b1ad-99f3e5842974.

### UIR-AGG-018

**Result: review**

Short: Dark: grid #374151, ticks #9ca3af, tooltips bg #1f2937 + light text — legend 'Mittlerer Visus' stays series green

Steps: admin, /analysis; theme trigger 'Design' → 'Hell' (light): noted colours; → 'Dunkel'; re-inspected; hovered a bar in 'Verteilung über Zentren' and the AMD slice in 'Diagnoseverteilung'.
Observed light: grid #e5e7eb, ticks #6b7280, legend 'Mittlerer Visus' rgb(16,185,129). Dark: `html.dark`, grid #374151, ticks #9ca3af; bar tooltip box background rgb(31,41,55) (= #1f2937), border rgb(55,65,81), label light rgb(243,244,246)/rgb(209,213,219), value in series blue rgb(59,130,246); pie tooltip (classes 'rounded-lg shadow-lg px-3 py-2 text-xs border') background rgb(31,41,55), texts rgb(243,244,246)/rgb(209,213,219) (light).
Expected vs observed: Expected 'the legend text light'; the legend 'Mittlerer Visus' keeps the series green rgb(16,185,129) in dark mode (same in light). Readability/colour judgement → tester (round 2: T1 review → pass).

### UIR-AGG-019

**Result: pass**

Short: Weitermachen row 1 'AMD-Test / Analyse' → same /analysis?tab=trajectories&cohort=e4a82b06…, 149

Steps: (AMD-Test saved in UIR-AGG-005) opened it via 'Outcomes anzeigen' → `/analysis?tab=trajectories&cohort=e4a82b06-4438-4ae9-9206-46aabb90bd6a`, 'Aktive Kohorte: AMD-Test', '149 Patient:innen · 149 Fälle'; clicked 'Startseite'; read 'Weitermachen'; clicked the 'AMD-Test' row.
Observed: Weitermachen rows: 1 'AMD-Test' / 'Analyse', 2 'Analyse' / 'Analyse', 3 'Outcomes' / 'Outcomes'. Click on row 1 → URL identical to the one before (compared in the page), blue line 'Aktive Kohorte: AMD-Test', '149 Patient:innen · 149 Fälle'.
Side observation: the other rows are labelled only 'Analyse' / 'Analyse' and 'Outcomes' / 'Outcomes' (unnamed visits).

### UIR-AGG-020

**Result: pass**

Short: EN: 'Diagnosis Distribution', legend/slices English ('Diabetic Retinopathy'), tooltip '… (267718000)' / 'Cases: 181'

Steps: admin, /analysis (German): legend 'Diabetische Retinopathie (19) | Diabetische Retinopathie (312898008)'; clicked 'English' in the sidebar footer; read title, slice labels, legend; hovered the AMD slice; switched back with 'Deutsch'.
Observed (EN): card title 'Diagnosis Distribution'; legend aria-label 'Diagnosis legend with abbreviations and full names'; legend e.g. 'AMD (181) | Age-related macular degeneration (267718000)', 'Diabetic macular edema (87) | Diabetic macular edema (312903003)', 'I10 (76) | Essential hypertension (I10)', 'Diabetic Retinopathy (19) | Diabetic retinopathy (312898008)'; slice labels 'AMD: 181', 'Diabetic macular edema: 87', 'Retinal vein occlusion: 25' …; tooltip 'Age-related macular degeneration (267718000)' / 'Cases: 181'. Back in German: title 'Diagnoseverteilung'.
Side observation: EN legend short name 'Diabetic Retinopathy' vs full text 'Diabetic retinopathy' differ in capitalisation (as in round 2).

### UIR-AUDIT-002

**Result: fail**

Short: Heading + 5 columns as expected, order non-increasing — but the login is row 3 below two same-second data/settings rows

Steps: logged out and in as admin (23:47:23), clicked 'Protokoll' in the sidebar, read heading, header and top rows.
Observed: h1 'Zugriffsprotokoll'; header 'Zeitpunkt, Nutzer, Aktion, Detail, Status'; rows 1–4: '09.12.26, 23:47:23 | admin | Datenzugriff | — | 304', '09.12.26, 23:47:23 | admin | Einstellungen | — | 304', '09.12.26, 23:47:23 | admin | Anmeldung | Anmeldung als admin | 200', '09.12.26, 23:47:21 | admin | Abmeldung | | 200'; Zeitpunkt non-increasing downwards.
Expected vs observed: Expected the top row to be the just-performed login (Aktion 'Anmeldung', Detail 'Anmeldung als admin'); observed the login as row 3 — two data/settings requests issued right after the login (same second) are listed above it. Same observation as rounds 1 and 2 (round 2: T1 withdrew it → pass); tester to decide.

### UIR-AUDIT-005

**Result: pass**

Short: 'Einträge: 142 von 425' → Authentifizierung 'Einträge: 32 von 69'

Steps: admin, Protokoll without filter → read 'Einträge:'; Kategorie → 'Authentifizierung' (select via form_input).
Observed: 'Einträge: 142 von 425' (N < M); with Authentifizierung 'Einträge: 32 von 69' — the server total shrinks to the auth rows; since not all of them are displayed the 'N von M' form remains (the single-number case did not arise).

### UIR-AUDIT-006

**Result: pass**

Short: Authentifizierung top row '09.12.26, 23:47:23 | admin | Anmeldung | Anmeldung als admin | 200' green

Steps: logged out, logged in as admin (23:47:23), Protokoll, Kategorie 'Authentifizierung', read top row.
Observed: '09.12.26, 23:47:23 | admin | Anmeldung | Anmeldung als admin | 200' (login time just now); status badge colour oklch(0.792 0.209 151.7) (green). Screenshot shared with UIR-AUDIT-005.

### UIR-AUDIT-012

**Result: fail**

Short: Authentifizierung and Administration both also list 'Sonstige Aktion' rows (9 / 6)

Steps: admin, Protokoll; Kategorie 'Authentifizierung' → read Aktion column + count; Kategorie 'Administration'.
Observed: no filter 'Einträge: 142 von 425'. Authentifizierung: 'Einträge: 32 von 69', Aktion values {Anmeldung 14, Abmeldung 6, Token erneuert, Nutzer angelegt 1, Sonstige Aktion 9}; 'Sonstige Aktion' rows e.g. 23:36:10/23:35:12/23:35:05/23:34:56 admin (session revocations of UIR-ADMIN-026/027) and 23:33:48/23:33:38/23:33:08 forscher2 (TOTP enrolment of UIR-ADMIN-024). Administration: 'Einträge: 59 von 99', Aktion values {Einstellungen 51, Einstellungen geändert 2, Sonstige Aktion 6} with 'Sonstige Aktion' at 23:34:13, 23:32:17, 23:32:08, 23:31:28, 23:31:06, 23:30:21 (admin user-management actions).
Expected vs observed: Expected step 3 only Anmeldung/Abmeldung/Token erneuert (+ Nutzer angelegt) and step 4 only Nutzer entfernt/Einstellungen/Einstellungen geändert; both lists additionally contain unlabelled 'Sonstige Aktion' rows. Same as rounds 1 and 2 (round 2: T1 confirmed fail).

### UIR-AUDIT-013

**Result: not testable**

Short: Von today: all rows today but count not lower (no older entries on the fresh volume); Bis yesterday → 'Keine Audit-Einträge …'

Steps: admin, Protokoll; noted count; Von = 2026-12-09 (today); Bis = 2026-12-08 (yesterday) (date inputs set via form_input).
Observed: before 'Einträge: 147 von 430'; Von today → 'Einträge: 148 von 431' (all rows dated 09.12.26; count not lower because the throwaway volume has no entries from previous days — one new row arrived meanwhile); Bis yesterday → 'Einträge: 0', grey 'Keine Audit-Einträge entsprechen Ihren Filtern.'. Step 3's 'count is lower' needs a deployment with older entries (EMD-accept) — tester.

### UIR-AUDIT-014

**Result: pass**

Short: Outcomes 9 → hash c657a31682aeda68 → 4 rows; maxLength 128; '%' and '_' → red 'Server returned 400'

Steps: admin had opened saved cohorts in Verläufe (AGG-005/019), so view-open rows exist; 'JSON exportieren' (UIR-AUDIT-017; blob captured in the page, download suppressed) → cohortHash c657a31682aeda68 found in 4 entries; Protokoll → Kategorie 'Outcomes' → typed the hash into 'Kohorten-Hash suchen…'; then typed 132 characters; then '%' and '_'.
Observed: Outcomes without hash 'Einträge: 9'; with hash after ≤2 s 'Einträge: 4' (rows 23:46:41, 23:46:22, 23:39:26, 23:39:02 = the 4 export entries with that hash); input `maxLength`=128, value length after typing 132 chars = 128; '%' → red card text 'Server returned 400' (colour oklch(0.637 0.237 25.3)); '_' → 'Server returned 400'.
Side observations: these view-open rows are labelled 'Sonstige Aktion' with empty Detail; while the 400 card is shown the line still reads 'Einträge: 4' (previous count).

### UIR-AUDIT-011

**Result: pass**

Short: Benutzer forscher1: all rows forscher1, 145 von 428 → 10 von 28; kliniker /audit → '/', no Protokoll/select

Steps: admin, Protokoll; 'Benutzer' select → forscher1 (form_input); read Nutzer column; later logged in as kliniker and typed /audit into the address bar.
Observed: before 'Einträge: 145 von 428'; with forscher1 every row's Nutzer = 'forscher1', 'Einträge: 10 von 28'. Benutzer options: Alle Benutzer, admin, epidemiologe, forscher1, forscher2, unauthenticated. kliniker: lands on '/', sidebar Startseite, Kohortenbildung, Analyse, Datenqualität (no 'Protokoll'); no 'Alle Benutzer' select and no 'JSON exportieren' button (also step 3 of UIR-AUDIT-017).

### UIR-AUDIT-015

**Result: pass**

Short: Provoked 401; 'Nur Fehler' → 10 von 16, only amber 400/401/403 badges; untick → full list

Steps: caused one failed login (forscher1, wrong password → 'Falsches Passwort. Bitte versuchen Sie es erneut.'), logged in as admin, Protokoll; ticked 'Nur Fehler'; read Status column + count; unticked.
Observed: before 'Einträge: 166 von 462'; ticked → 'Einträge: 10 von 16', rows incl. '23:49:39 | forscher1 | Anmeldung | Anmeldung als forscher1 | 401' (the provoked failure), admin Audit-Log 400 (×2, the '%'/'_' searches of UIR-AUDIT-014), unauthenticated Token erneuert 401/403, Einstellungen/Datenzugriff 401, forscher2 401s; all badges 400/401/403 with colour oklch(0.828 0.189 84.4) (amber); no 2xx. Unticked → 'Einträge: 168 von 464' (full list, two new rows meanwhile).
Side observation: the failed login's Detail reads 'Anmeldung als forscher1' (same wording as a successful login; only the status 401 differs).

### UIR-AUDIT-016

**Result: pass**

Short: audit-log-2026-12-09.csv, header Zeitpunkt…Status, 35 rows = table, same Aktion order; future Von → button disabled

Steps: admin, Protokoll, Kategorie 'Authentifizierung'; clicked 'CSV exportieren'; content read from the Blob passed to `URL.createObjectURL` (hook; the actual browser download was suppressed in the page); then Von = 2026-12-31 and clicked the button again.
Observed: download name 'audit-log-2026-12-09.csv'; header `"Zeitpunkt","Nutzer","Aktion","Detail","Status"`; 35 data rows = 35 rows shown ('Einträge: 35 von 73'); Aktion sequence identical to the table; first row '"09.12.26, 23:49:41","admin","Anmeldung","Anmeldung als admin","200"'. Future Von → 'Keine Audit-Einträge entsprechen Ihren Filtern.', 'CSV exportieren' `disabled`, opacity 0.5; a click produced no blob.

### UIR-AUDIT-017

**Result: pass**

Short: audit-export-2026-12-09.json {entries,total 436,truncated false}, all categories incl. 385 GETs; non-admin: no page/button

Steps: admin, Protokoll, Kategorie 'Authentifizierung' set; clicked 'JSON exportieren'; content read from the Blob (hook; browser download suppressed); then logged in as kliniker and opened /audit.
Observed: name 'audit-export-2026-12-09.json'; top-level keys entries, total, truncated; total 436, truncated false; 436 entries (all categories — paths /api/audit, /api/data, /api/fhir, /api/settings, /api/auth, /api/issues — incl. 385 GET rows: the Authentifizierung filter is ignored); entry keys id, timestamp, method, path, user, status, duration_ms, body, query. Step 3: kliniker redirected to '/', no 'Protokoll' entry, no 'JSON exportieren' button (screenshot).

### UIR-AUDIT-018

**Result: pass**

Short: Only CSV/JSON buttons; 0 controls in rows, no app menu on right-click; DELETE → 404 {"error":"Not found"}, entry remains

Steps: admin, Protokoll (all categories); inspected the controls above the table; hovered two rows; right-clicked a row; sent `DELETE /api/audit/<id>` from the page with the session's bearer token (id = oldest entry of a fresh `/api/audit/export`); re-read the export.
Observed: buttons outside the table: 'CSV exportieren', 'JSON exportieren' only; 0 buttons/inputs/links/selects/menus inside `tbody`; right-click → no app menu (`[role=menu]` count 0; only the browser's native menu, closed with Escape). DELETE → 404 `{"error":"Not found"}`; the entry is still present in a fresh `/api/audit/export` read (instead of a table reload).

### UIR-AUDIT-019

**Result: pass**

Short: Future Von → no table, grey 'Keine Audit-Einträge …', 'Einträge: 0', CSV disabled

Steps: admin, Protokoll; Von = 2026-12-31 (Bis empty); read the area below 'Einträge:'.
Observed: no `<table>`; single grey line (oklch(0.551 0.027 264.4)) 'Keine Audit-Einträge entsprechen Ihren Filtern.'; 'Einträge: 0'; 'CSV exportieren' `disabled`=true, opacity 0.5.

### UIR-AUTH-001

**Result: pass**

Short: /cohort, /analysis, /case/x, /settings, / → /login with login card, no app content

Steps: logged out (sessionStorage empty); typed /cohort, /analysis, /case/x, /settings and / into the address bar (full navigations).
Observed: each ended on `/login`; page shows 'Benutzerkennung' and 'Passwort'; no `<aside>` sidebar and no `<main>` content of the target route.

### UIR-AUTH-002

**Result: pass**

Short: Labels Benutzerkennung/Passwort, autofocus, placeholder 'Benutzername', full-width blue 'Weiter', no OTP

Steps: opened /login logged out (German), inspected the card.
Observed: labels 'Benutzerkennung', 'Passwort'; username input is `document.activeElement` (autofocus), placeholder 'Benutzername'; password input type=password; button 'Weiter' background oklch(0.546 0.245 262.9) (blue), width 384 px = input width (full width); 2 inputs only (no OTP). Note: the card is dark in dark mode ('white card' is the light-mode description). Screenshot shared with UIR-AUTH-001.

### UIR-AUTH-003

**Result: pass**

Short: 1st click: type=text, 'Passwort verbergen', pressed true, eye-off; 2nd: password, 'Passwort anzeigen', false, eye

Steps: on /login typed text into 'Passwort', clicked the eye button, inspected, clicked again.
Observed: after 1st click input type=text, button aria-label 'Passwort verbergen', aria-pressed 'true', icon lucide eye-off; after 2nd click type=password, aria-label 'Passwort anzeigen', aria-pressed 'false', icon lucide eye. (The screenshot tool masks password fields — grey box in the zoom — so the clear text is not visible in the image; the DOM type=text is the evidence.)

### UIR-AUTH-004

**Result: pass**

Short: English → Username/Password/Continue, toggle 'Deutsch'; again → Benutzerkennung/Passwort/Weiter, 'English'

Steps: /login German; clicked the globe button 'English'; clicked it again.
Observed: after 1st click labels 'Username', 'Password', button 'Continue', toggle 'Deutsch'; after 2nd click 'Benutzerkennung', 'Passwort', 'Weiter', toggle 'English'.

### UIR-AUTH-006

**Result: pass**

Short: forscher1 → '/', 'Willkommen, Anna Müller.', UKA card; footer forscher1 / researcher

Steps: /login logged out (2FA off); typed forscher1 + seed password (docs/Konfiguration.md); clicked 'Weiter'.
Observed: URL '/'; greeting 'Willkommen, Anna Müller.'; centre card 'Universitätsklinikum Aachen' (35 Fälle); sidebar footer 'forscher1' and 'researcher' (CSS text-transform capitalize → 'Researcher').

### UIR-AUTH-008

**Result: pass**

Short: nobody_xyz and forscher1+wrong → identical 'Falsches Passwort…' / 'Noch 4 Versuch(e) übrig.'; inputs enabled; correct → '/'

Steps: logged out; Benutzerkennung nobody_xyz + any password → Weiter; forscher1 + wrong password → Weiter; forscher1 + correct password → Weiter (field values set in the page and the form submitted; same submit handler as the button).
Observed: steps 1 and 2 identical box text 'Falsches Passwort. Bitte versuchen Sie es erneut.' / 'Noch 4 Versuch(e) übrig.'; both inputs and 'Weiter' not disabled; step 3 → '/'.

### UIR-AUTH-009

**Result: pass**

Short: forscher2 wrong ×2 → 'Noch 4 Versuch(e) übrig.' then 'Noch 3 Versuch(e) übrig.'

Steps: logged out; forscher2 + wrong password → Weiter; repeated once.
Observed: 1st: 'Falsches Passwort. Bitte versuchen Sie es erneut.' / 'Noch 4 Versuch(e) übrig.'; 2nd: … / 'Noch 3 Versuch(e) übrig.'.
State: forscher2 has 2 failed attempts until its next successful login.

### UIR-AUTH-010

**Result: pass**

Short: Failures 1–4 'Noch 4…1'; 5th 'Zu viele Fehlversuche…' + 'Konto gesperrt… 00:31' ticking per second, button disabled/not-allowed; at 00:00 cleared; login OK

Steps: logged out; kliniker + wrong password → Weiter, five times; sampled the box and button every second for ~39 s; then correct password → Weiter.
Observed: failures 1–4 'Falsches Passwort…' with 'Noch 4/3/2/1 Versuch(e) übrig.'; 5th: 'Zu viele Fehlversuche. Bitte warten Sie.' / 'Konto gesperrt. Bitte warten Sie 00:31.', 'Weiter' disabled with cursor not-allowed; samples 00:26, 00:25 … 00:07 (one step per second), 00:03, 00:02, 00:01; at ~31 s the box disappeared and the button was enabled; correct password → '/'.

### UIR-AUTH-012

**Result: pass**

Short: 2FA off → '/' directly; on → OTP step text, label, centred input max 16, blue Anmelden, grey Zurück; 123456 → '/'

Steps: admin /settings: switch 'OTP-Prüfung bei Anmeldung' aria-checked=false; logged out; forscher1 + password → '/' (no OTP input). Logged out; admin turned the switch ON (mouse click; aria-checked=true); logged out; forscher1 + password → Weiter; entered 123456 (README demo otpCode) → Anmelden.
Observed step 3: text 'Zwei-Faktor-Authentisierung: Bitte geben Sie den OTP-Code ein.', label 'OTP-Code', input placeholder '123456 oder Recovery-Code', maxLength 16, text-align center; hint '6-stelliger Code aus Ihrer Authenticator-App, oder einer Ihrer Recovery-Codes.'; 'Anmelden' background oklch(0.546 0.245 262.9) (blue, white text); 'Zurück' transparent background, grey text oklch(0.707 0.022 261.3). Step 4 → '/'.
State change: 2FA (OTP-Prüfung) stays ON until restored after UIR-AUTH-026.

### UIR-AUTH-013

**Result: pass**

Short: Zurück → credentials step with 'forscher1' and the password still filled; '/' → /login

Steps: 2FA on; forscher1 + password → Weiter (OTP step shown); 'Zurück'; typed / into the address bar.
Observed: after Zurück labels 'Benutzerkennung', 'Passwort', button 'Weiter'; username field value 'forscher1', password field still holds 13 characters; navigating to '/' → '/login', no sidebar (no session).

### UIR-AUTH-014

**Result: fail**

Short: Wrong OTP → 'Ungültiger OTP-Code…' above credentials form (OK) — but no lockout after 2 password + 7 OTP failures

Steps: 2FA on; forscher2 + correct password → Weiter → OTP 000000 → Anmelden; repeated 7 times (password re-entered each time, scripted form submit). forscher2 had 2 password failures from UIR-AUTH-009 (no successful login since).
Observed: every cycle: OTP field gone, credentials form shown with red box 'Ungültiger OTP-Code. Bitte versuchen Sie es erneut.'; the next password step always showed the OTP step again; no 'Zu viele Fehlversuche. Bitte warten Sie.' at any point (9 combined failures).
Expected vs observed: Expected a lockout after the 5th combined password+OTP failure; none occurred. Same as rounds 1 and 2 (round 2: T1 confirmed fail).

### UIR-AUTH-015

**Result: pass**

Short: Footer 'DI' round badge, diz_manager, 'Data_manager' (capitalize); title 'Konto' → /account 'Konto'; Abmelden → /login, no sidebar

Steps: logged in as diz_manager (2FA on: password + OTP 123456); inspected the sidebar footer block; clicked it (title 'Konto'); clicked 'Abmelden'.
Observed: footer button (title 'Konto') with round badge 'DI' (border-radius full), 'diz_manager', 'data_manager' (text-transform capitalize → 'Data_manager'); click → `/account`, h1 'Konto'; Abmelden → `/login`, no `<aside>`. The native title tooltip is not captured by tool screenshots; the title attribute is 'Konto'.

### UIR-AUTH-016

**Result: pass**

Short: Abmelden → /login; Back → /login; /cohort typed → /login, no cohort content

Steps: forscher1 (with OTP), /cohort; clicked 'Abmelden' (mouse); browser Back; typed /cohort into the address bar.
Observed: after Abmelden `/login`; Back → `/login` (no 'Filterkriterien'); address-bar /cohort → `/login` (no cohort content).

### UIR-AUTH-017

**Result: pass**

Short: Logout clears emd-token, emd-cohort-filters (+ outcomes view); no emd-recent key ever written; after re-login Weitermachen empty, filters reset

Steps: forscher1 (with OTP); Kohortenbildung → Detailansicht → first row (EM-UKA-0001 → /case/pat-uka-001); back to Kohortenbildung, Alter Min = 60 ('Kohorte: 24 Fälle'); Startseite; read storage keys; 'Abmelden'; read keys; logged in again as forscher1; Startseite + Kohortenbildung.
Observed before logout: sessionStorage {emd-token, emd-cohort-filters, emd.outcomesView.v1.session}; localStorage {emd-theme, emd-locale} + non-app keys (zz-rr-* leftovers of earlier tooling runs in this browser profile, and this run's own hand-over key) — no 'emd-recent:forscher1' key, and 'Weitermachen' shows 'Noch keine kürzlichen Aktivitäten' (the case visit is not recorded there, so step 1's premise is not met, as in round 2). After logout: sessionStorage empty; localStorage without any emd-token/emd-cohort-filters/emd-recent key. After re-login: 'Weitermachen' 'Noch keine kürzlichen Aktivitäten'; Alter Min empty, 'Kohorte: 35 Fälle' (filters reset).

### UIR-AUTH-018

**Result: pass**

Short: Logout in tab 1 → tab 2 (/analysis) loads /login by itself, navigation start 3 ms after the click

Steps: tab 1 forscher1 (/cohort); opened a second tab of the same profile at /analysis (sessionStorage per tab → logged in there as forscher1 with OTP); clicked 'Abmelden' in tab 1 (timestamp stored in localStorage); read tab 2 without interacting.
Observed: tab 2 `location.pathname` = '/login' with the login card; its document's `performance.timeOrigin` lies 3 ms after the logout timestamp, i.e. tab 2 switched to /login on its own immediately (well within ~1 s). Tab 2 closed afterwards.

### UIR-AUTH-019

**Result: not testable**

Short: Needs quitting and restarting the whole browser — not possible with the tool (operator's own Chrome)

Not executed: step 2 requires quitting Chrome completely and restarting it; the tool drives the operator's own browser session. Tester.

### UIR-AUTH-020

**Result: pass**

Short: At 59 s fixed amber top bar with the exact text + 'Automatische Abmeldung in 01:00', ticking 00:59, 00:58 …

Steps: on this run's container `docker exec emd-registry sed -i 's/inactivityTimeoutMs: 600000/inactivityTimeoutMs: 120000/; s/warningBeforeMs: 180000/warningBeforeMs: 60000/' /data/settings.yaml` (grep confirmed; no restart); logged in as forscher1 (scripted form submit + OTP 123456 — no mouse/keyboard events); no input for ~85 s; a 500 ms sampler logged the banner.
Observed: at 59 s a bar appeared: 'Sie werden in Kürze wegen Inaktivität abgemeldet. Bewegen Sie die Maus, um angemeldet zu bleiben.' | 'Automatische Abmeldung in 01:00', then 00:59 (60 s), 00:58 (61 s), … one step per second; bar `position: fixed`, top 0, background oklch(0.8 0.14 75) (amber).

### UIR-AUTH-021

**Result: pass**

Short: Mouse move at 00:34 → bar gone within 1 s; ~135 s of periodic moves → no bar, still on '/'

Steps: with the bar of UIR-AUTH-020 visible (00:35), moved the mouse over the page (tool hover); then hovered at a new position about every 20 s until 222 s (≈ 136 s after the first move, > the configured 120 s).
Observed: sampler: '85s … Automatische Abmeldung in 00:34' → '86s /' (bar gone, read 1 s after the move). During the following ~136 s with periodic moves no bar reappeared and the user stayed on '/'. Screenshot shared with UIR-AUTH-020 (bar state before the move).

### UIR-AUTH-022

**Result: pass**

Short: Idle after 214 s → bar at 275 s (01:00) → 00:01 at 334 s → /login at 335 s by itself; /cohort → /login; Protokoll 'Abmeldung' for forscher1

Steps: (shortened timeouts) after UIR-AUTH-021 stopped all input on the Startseite (last mouse move ~214 s); watched the countdown via the sampler; then typed /cohort; logged in as admin → Protokoll.
Observed: '275s … Automatische Abmeldung in 01:00' … '334s … 00:01', '335s /login' — the app switched to /login on its own ~121 s after the last activity; /cohort → /login. Protokoll: '10.12.26, 00:06:51 | forscher1 | Abmeldung | | 200' (normal 'Abmeldung' label, not 'Auto-Abmeldung'). Timeouts restored to 600000/180000 afterwards (grep confirmed).

### UIR-AUTH-023

**Result: pass**

Short: 7 chars → 'mindestens 8 Zeichen'; mismatch → 'stimmen nicht überein'; valid → fields cleared + green box; old pw fails, 'Neu-Passwort-9' works

Steps: forscher2 (password from the run's hand-over key, OTP 123456) → sidebar user block (title 'Konto') → /account; 'Passwort ändern' with current password + 'abcdefg'/'abcdefg'; then 'abcdefgh1'/'abcdefgh2'; then 'Neu-Passwort-9' twice; Abmelden; login with the old password, then with 'Neu-Passwort-9' (field values set in the page, button clicked).
Observed: labels 'Aktuelles Passwort', 'Neues Passwort' (hint 'Mindestens 8 Zeichen.'), 'Passwort bestätigen'. Step 2 red box 'Neues Passwort muss mindestens 8 Zeichen lang sein.' (text oklch(0.885 0.062 18.3)); step 3 'Die Passwörter stimmen nicht überein.' (first screenshot in-session); step 4 all three fields empty and green box 'Passwort geändert. Andere offene Sitzungen wurden ungültig.' (text oklch(0.925 0.084 156)); old password → 'Falsches Passwort. Bitte versuchen Sie es erneut.', 'Neu-Passwort-9' → '/'.
State change: forscher2's password is 'Neu-Passwort-9' (as in the procedure).

### UIR-AUTH-024

**Result: pass**

Short: Green box with circle-check 'Passwort geändert. Andere offene Sitzungen wurden ungültig.'; gone at 31 s

Steps: kliniker (OTP) → /account → valid password change (current seed password, new random ≥ 8-char test value twice; value kept outside this report); sampled the box every second without reload.
Observed: box text 'Passwort geändert. Andere offene Sitzungen wurden ungültig.' with icon lucide circle-check (text-green-600), green-tinted background; present from the first sample until 30 s, absent from 31 s on.
State change: kliniker no longer has the seed password.

### UIR-AUTH-025

**Result: pass**

Short: Not active → QR 200×200, 'Manueller Schlüssel' otpauth, 10 codes in 2 columns, input max 6 → active (10 codes, red button) → not active

Steps: klinikleitung (OTP 123456) → /account; 'TOTP aktivieren'; secret read from the otpauth URI in 'Manueller Schlüssel'; the 6-digit codes were computed in the page (RFC 6238, as an authenticator app would) — enrol code → 'Bestätigen'; next 30-s window's code → 'TOTP deaktivieren'.
Observed: step 1 'TOTP ist nicht aktiv. Aktivierung erhöht die Sicherheit Ihres Kontos.' + 'TOTP aktivieren'. Step 2: QR `<img>` rendered 200 × 200 px; collapsed `<details>` 'Manueller Schlüssel' containing an 'otpauth://'… string; 10 recovery codes in a grid with columns '188px 188px' (two columns); input '6-stelliger Code aus Authenticator' maxLength 6 (QR and codes blurred in the first in-session screenshot). Step 4: 'TOTP ist aktiv. · Verbleibende Wiederherstellungscodes: 10', input 'Aktueller TOTP-Code oder Wiederherstellungscode', button 'TOTP deaktivieren' background oklch(0.577 0.245 27.3) (red) (screenshot). Step 5: back to 'TOTP ist nicht aktiv. …' + 'TOTP aktivieren'.
Tooling: codes generated by script instead of a phone app.

### UIR-AUTH-026

**Result: pass**

Short: Empty / password-empty → 'Bitte Benutzerkennung und Passwort eingeben.', no request; empty OTP → 'Bitte OTP eingeben.', stays on OTP step

Steps: /login logged out: both fields empty → Weiter; 'forscher1' + empty password → Weiter (window.fetch wrapped to log requests); with 2FA on: forscher1 + password → OTP step → 'Anmelden' with empty OTP.
Observed: steps 1 and 2 red box 'Bitte Benutzerkennung und Passwort eingeben.', no request recorded; step 3 red box 'Bitte OTP eingeben.' (screenshot), OTP input still present, no request.
State: 2FA switched OFF again afterwards (see UIR-AUTH-027 section header note).

### UIR-AUTH-027

**Result: not testable**

Short: Needs two independent browsers (shared refresh cookie and logout broadcast in one profile)

Not executed faithfully: the procedure needs two independent browsers. In one browser profile the `emd-refresh` cookie is shared by all tabs and belongs to the last login (see UIR-ADMIN-026/027), and a logout in one tab is broadcast to all tabs (UIR-AUTH-018), so browser A's refresh after the password reset cannot be observed independently. Tester with two browsers.

### UIR-CASE-001

**Result: fail**

Short: Row → /case/pat-uka-004, h1 EM-UKA-0004 (OK) — but Zurück returns /cohort with the summary cards, Detailansicht not shown

Steps: admin, Kohortenbildung (/cohort); clicked 'Detailansicht' (mouse); clicked the 4th row (Pseudonym EM-UKA-0004); on the case page clicked 'Zurück' (mouse).
Observed: step 3 URL `/case/pat-uka-004`, h1 'EM-UKA-0004'. Step 4 URL `/cohort` with the summary cards (Altersbereich / Visusbereich / Zentren), no `<table>` after 2 s; the 'Detailansicht' button is in its inactive style.
Expected vs observed: Expected the Detailansicht still shown after 'Zurück'; observed the summary view. Same as rounds 1 and 2 (round 2: T1 withdrew → pass); tester to decide.

### UIR-CASE-002

**Result: pass**

Short: Datenqualität: EM-UKA-0003 → 'Vollständige Fallansicht' → /case/pat-uka-003, h1 EM-UKA-0003

Steps: admin, Datenqualität (/quality); clicked case EM-UKA-0003 in the list (mouse); clicked 'Vollständige Fallansicht' in the detail panel header next to the pseudonym.
Observed: URL `/case/pat-uka-003`, h1 'EM-UKA-0003'.

### UIR-CASE-004

**Result: pass**

Short: Zurück above card; Pseudonym / EM-UKA-0003 / Alter: 65 Jahre / Männlich / UKA / 'Rechtes Auge (OD)' / '111 Kontakte'

Steps: opened /case/pat-uka-003 (via Datenqualität, UIR-CASE-002); inspected the top card.
Observed: 'Zurück' button bottom edge (52 px) above the card top (68 px); card lines 'Pseudonym', 'EM-UKA-0003' (h1), 'Alter: 65 Jahre', 'Männlich', 'Universitätsklinikum Aachen', badge 'Rechtes Auge (OD)' (eye icon), badge '111 Kontakte'.

### UIR-CASE-005

**Result: pass**

Short: No 19xx date, no Name/Geburt label; only pseudonym + 'Alter: 65 Jahre'; years on page 2021–2026

Steps: /case/pat-uka-003; searched the whole main text for 'dd.mm.19yy' dates and for 'Name:'/'Geburt'; scanned header, OCT, medication, anamnesis, findings cards.
Observed: no match for a 19xx date, no 'Name:'/'Geburt' label; identification only by 'EM-UKA-0003'; age only as 'Alter: 65 Jahre'. Four-digit years present: 2021, 2023, 2024, 2025, 2026 (visit/finding/injection dates).

### UIR-CASE-006

**Result: review**

Short: Pill 'AMD (OD) seit 12.11.2023', title 'Altersbedingte Makuladegeneration (267718000)' — extra '(OD)'

Steps: /case/pat-uka-003; inspected the purple diagnosis pill (title attribute = native tooltip; not rendered in tool screenshots).
Observed: pill text 'AMD (OD) seit 12.11.2023' (no raw SNOMED code), title 'Altersbedingte Makuladegeneration (267718000)', class 'cursor-help'.
Expected vs observed: Expected 'AMD seit 12.11.2023'; the pill additionally carries the eye '(OD)'. Whether the laterality addition is acceptable → tester (round 2: T1 review → pass). The DMÖ-case clause was not checked.
Side observation (visual): in dark mode the pill keeps its light background (classes 'bg-purple-50 text-purple-700', no dark: variant; bg oklch(0.977 0.014 308)) — a light chip on the dark header.

### UIR-CASE-007

**Result: pass**

Short: Teal pill with stethoscope 'Behandlungsindikation: Altersbedingte Makuladegeneration'

Steps: opened case pages (pat-uka-003 via Datenqualität; pat-uka-004 via Detailansicht in UIR-CASE-001); read the pill row under the pseudonym/age line.
Observed: pill 'Behandlungsindikation: Altersbedingte Makuladegeneration' with icon lucide stethoscope, teal-tinted background oklab(0.386 -0.062 -0.009 / 0.4). A case without a reason code on its first injection was not searched for (absence clause not exercised).

### UIR-CASE-003

**Result: pass**

Short: 'Fall nicht gefunden.' + 'Zurück', sidebar intact, no error boundary; Zurück = history back

Steps: opened /case/does-not-exist (first in-app, then via the address bar); clicked 'Zurück' (mouse) twice.
Observed: main text 'Fall nicht gefunden.' and a 'Zurück' link-button; no error-boundary text, sidebar intact. 'Zurück' → history back: first to the previous entry (the in-app /case/does-not-exist), then to `/case/pat-uka-004` (h1 'EM-UKA-0004'), i.e. it steps back through history.

### UIR-CASE-008

**Result: pass**

Short: pat-uka-004: badge '1 Unerwünschte Ereignisse' = section '(1)' = 1 row

Steps: opened /case/pat-uka-004 (orange badge in the header); scrolled to the orange section and counted its rows.
Observed: header badge '1 Unerwünschte Ereignisse' (colour oklch(0.837 0.128 66.3), orange); section heading 'Unerwünschte Ereignisse (1)'; one row 'Erhöhter IOD nach Injektion | OS | 10.1.2024 | resolved'.

### UIR-CASE-009

**Result: pass**

Short: pat-uka-003 '2× CRT > 400 µm 6× IOD > 21 mmHg'; 26 CRT points, 2 above the red line; pat-uka-004 no badge

Steps: /case/pat-uka-003 (CRT points above the red line); read the badge; counted CRT points (violet #8b5cf6 circles, mouse moved off the chart so no active dot) above the red reference line (#ef4444, y=85); opened /case/pat-uka-004.
Observed: badge 'Kritische Überschreitungen: 2× CRT > 400 µm 6× IOD > 21 mmHg'; 26 CRT points, 2 above the red line (cy 81.4 and 80.6); pat-uka-004: no 'Kritische Überschreitungen' badge (its values are within limits per the app).

### UIR-CASE-012

**Result: pass**

Short: No 'Kohorten-Referenz' checkbox; button rightmost, badge left; Alle Patienten → bands/dashed medians, % bars, grey cloud, IOD band; untick → all gone

Steps: /case/pat-uka-003 (red 'Kritische Überschreitungen' badge); checked for a checkbox and the header cluster; clicked 'Kohorten vergleichen', ticked 'Alle Patienten' (mouse); inspected the charts; unticked it.
Observed: no 'Kohorten-Referenz anzeigen' checkbox anywhere; 'Kohorten vergleichen' right edge 1787 px = cluster right edge (rightmost), the red badge to its left in the same row (badge 1066–1564 px, button 1594–1787 px); before ticking 0 areas / no cohort elements. Ticked: badge 'Vergleichskohorte: Alle Patienten (N=245)'; Visus/CRT chart 2 areas + 4 dashed lines; baseline chart 2 areas + 4 dashed lines; Visus-/CRT-Verteilung grouped bars with % axes ('Patient (% der eigenen Messungen)' + 'Kohorten-Median (% pro Bin)'); Visus vs. CRT 402 grey points, legend 'Kohorte | Messungen'; IOD 1 area + dashed cohort median. Unticked: 0 areas; only the patient's own 'Visus Ø'/'CRT Ø' dashed lines and the IOD 21 line remain; histograms back to 'Häufigkeit' counts; scatter without grey points; badge gone.

### UIR-CASE-013

**Result: pass**

Short: Panel 'Vergleichskohorte wählen': Alle Patienten (N=245) first, AMD-Test (N=149), none ticked; DR not listed; AMD-Test → band/median, untick → removed

Steps: (saved search AMD-Test contains pat-uka-003) /case/pat-uka-003; clicked 'Kohorten vergleichen'; ticked AMD-Test; unticked it.
Observed: panel text 'Vergleichskohorte wählen / Genau 1 Kohorte auswählen (Kohorten, die diesen Fall enthalten)'; checkboxes 'Alle Patienten (N=245 Patient:innen)' then 'AMD-Test (N=149 Patient:innen)', both unticked (DR, which does not contain the case, is not listed). After ticking AMD-Test: Visus/CRT chart 2 areas + 4 dashed lines; after unticking: 0 areas, 2 dashed (patient's own means). The 'patient in no saved search' clause was not exercised.
Note: the 'CRT Ø' label reads 'CRT Ø 345' with AMD-Test and 'CRT Ø 360' otherwise — these are the cohort average lines of UIR-CASE-056, whose values are expected to follow the selected cohort.

### UIR-CASE-014

**Result: pass**

Short: 'Vergleichskohorte: Alle Patienten (N=245)' → 'Vergleichskohorte: AMD-Test (N=149)'; untick → no badge

Steps: /case/pat-uka-003, 'Kohorten vergleichen', ticked 'Alle Patienten'; read the badge; ticked AMD-Test; unticked.
Observed: 'Vergleichskohorte: Alle Patienten (N=245)' (245 = all cases); after choosing AMD-Test: 'Vergleichskohorte: AMD-Test (N=149)' (only AMD-Test ticked); with nothing ticked no 'Vergleichskohorte:' text.

### UIR-CASE-015

**Result: pass**

Short: 'BEHANDLUNGSVERLAUF' (uppercase); 45 tiles ascending 12.11.23 … 28.02.26; first tile eye/activity/scan-eye; syringe 'Intravitreale Injektion'

Steps: /case/pat-uka-003; located the heading below the diagnosis pills; read tile labels and icon titles (title attributes = tooltips).
Observed: heading text 'Behandlungsverlauf' rendered uppercase (text-transform uppercase); 45 tiles, labels dd.mm.yy in ascending order (12.11.23, 17.11.23, 16.12.23, 02.02.24, … 26.02.26, 28.02.26); first tile 12.11.23 icons lucide eye 'Visus: 0.34', activity 'CRT: 347 µm', scan-eye 'OCT: OCT Macula' (×3); other tiles lucide syringe 'Intravitreale Injektion'. Title types present: Visus, CRT, OCT, Intravitreale Injektion.

### UIR-CASE-016

**Result: pass**

Short: Tile 22.02.24 → amber tile + amber dashed line '22.2.2024' in both charts; 2nd click clears

Steps: /case/pat-uka-003, overlay off; clicked the body of tile 22.02.24 (eye + pulse icons; mouse on the icon box between the icons); inspected 'Visusverlauf und Netzhautdicke (CRT)' and 'Veränderung von Visus und CRT …'; clicked the tile again.
Observed: tile classes bg-amber-50 / dark:bg-amber-900/30 / border-amber-300; two vertical reference lines stroke #f59e0b, dasharray '4 2', width 2 (one per chart), with SVG labels '22.2.2024' (2 occurrences). Second click: amber classes gone, 0 amber lines, no date label.

### UIR-CASE-017

**Result: pass**

Short: Syringe 17.11.23 → row 1 aria-pressed + amber ring, 21 blue dashed + 1 solid amber; again → cleared; Space on row 3 → same

Steps: /case/pat-uka-003 ('Intravitreale Injektionen (22)'); clicked the syringe icon of tile 17.11.23 (mouse); clicked it again; focused row 3 of the injection list and pressed Space (focus set by script instead of tabbing through the page; key press real).
Observed: after click 1 row '1 17.11.2023 Intravitreale Injektion OD Aflibercept' aria-pressed=true with classes bg-amber-50 / dark:bg-amber-900/30 / ring-1 / ring-amber-300; vertical lines: 21 blue (#3b82f6, dashed '2 2') + 1 amber #f59e0b without dasharray (solid, width 2) — previously 22 blue. Click 2: no row pressed, 22 blue, 0 amber. Space on row 3 (02.02.2024): aria-pressed=true, same amber/ring classes, one solid amber line.

### UIR-CASE-018

**Result: pass**

Short: New case EM-UKA-0005: no amber line/tile; AMD-Test (not containing it) → 'Alle Patienten' ticked, reference still shown

Steps: /cohort → Detailansicht → EM-UKA-0003; clicked tile 22.02.24 (2 amber lines), 'Kohorten vergleichen' → ticked AMD-Test ('Vergleichskohorte: AMD-Test (N=149)'); browser Back → /cohort (summary view, see UIR-CASE-001; switched to Detailansicht again); clicked EM-UKA-0005 (DR case, not in AMD-Test).
Observed: `/case/pat-uka-005`, h1 'EM-UKA-0005'; 0 amber reference lines, no highlighted tile (the only bg-amber element is an anamnesis entry); badge 'Vergleichskohorte: Alle Patienten (N=245)', 5 cohort areas drawn; panel 'Alle Patienten (N=245 Patient:innen)' ticked, 'DR (N=19 Patient:innen)' unticked. The 'same saved cohort still ticked if the new case belongs to it' branch was not exercised.

### UIR-CASE-019

**Result: pass**

Short: Cyan scan-eye on 12.11.23 → scrolled to 'OCT-Aufnahmen (3)', caption '12.11.2023 — CRT: 347 µm', 1st thumbnail blue border

Steps: /case/pat-uka-003 (overlay off); clicked the cyan (oklch(0.789 0.154 211.5)) scan-eye button on tile 12.11.23 (mouse).
Observed: page scrolled so that 'OCT-Aufnahmen (3)' is in view (heading top 407 px of 1025 px viewport); main image caption 'OCT Macula' / '12.11.2023 — CRT: 347 µm'; of 3 thumbnails (all dated 2023-11-12) the first has border oklch(0.623 0.214 259.8) 2 px (blue), the others transparent. Smoothness of the scroll not measured.

### UIR-CASE-020

**Result: pass**

Short: Left 'Visus (logMAR)' #10b981, right 'Netzhautdicke (µm)' #8b5cf6, green + violet lines; tooltip '7.1.2025' / 'Visus (logMAR): 0,37' / 'CRT (µm): 293 µm'

Steps: /case/pat-uka-003, card 'Visusverlauf und Netzhautdicke (CRT)'; hovered a Visus point.
Observed: axis labels 'Visus (logMAR)' fill #10b981 (left) and 'Netzhautdicke (µm)' fill #8b5cf6 (right); line strokes #10b981 and #8b5cf6; tooltip heading '7.1.2025', rows 'Visus (logMAR): 0,37', 'CRT (µm): 293 µm'.

### UIR-CASE-022

**Result: pass**

Short: Legend 'CRT (µm)'; right title rotate(-90, 972, 125) like left rotate(-90, 10, 125)

Steps: /case/pat-uka-003, card 'Visusverlauf und Netzhautdicke (CRT)'; read legend and axis title transforms.
Observed: legend entry 'CRT (µm)'; right title 'Netzhautdicke (µm)' transform rotate(-90, 972, 125), left title 'Visus (logMAR)' rotate(-90, 10, 125) — same rotation (bottom-to-top).

### UIR-CASE-023

**Result: pass**

Short: Left axis 'Visus (logMAR)'; legend 'Visus (logMAR, bestkorrigiert)' complete

Steps: /case/pat-uka-003, card 'Visusverlauf und Netzhautdicke (CRT)'.
Observed: left axis title 'Visus (logMAR)'; legend contains 'Visus (logMAR, bestkorrigiert)' in full.

### UIR-CASE-024

**Result: pass**

Short: 52 visible markers all filled (#10b981/#8b5cf6, white stroke); lines continuous; no 'Offene Kreise'/'interpoliert'

Steps: /case/pat-uka-003 (dates with only Visus or only CRT exist: 26 Visus vs 26 CRT points over 45 contacts); inspected markers and the page text.
Observed: 52 visible markers, all with fill #10b981 or #8b5cf6 and stroke #fff (0 unfilled; 37 further r=0 dot placeholders of the line-dot layer are invisible); lines drawn continuously; the strings 'Offene Kreise' / 'interpoliert' do not occur on the page.

### UIR-CASE-021

**Result: pass**

Short: 6th IVI line → 21 blue + 1 solid amber w2, row '6 23.5.2024 …' pressed; again → 22 blue, none pressed

Steps: /case/pat-uka-003, overlay off; clicked the 6th blue dashed 'IVI' line (mouse, on the line); clicked again.
Observed: after click: 21 blue dashed lines + 1 amber #f59e0b line without dasharray, stroke-width 2; list row '6 23.5.2024 Intravitreale Injektion OD Aflibercept' aria-pressed=true. Second click: 22 blue, 0 amber, no row pressed.

### UIR-CASE-025

**Result: pass**

Short: Off: only patient series legends, no 'Kohorten-…'; on: every IQR/median entry has a drawn area/dashed line, histograms % bars, scatter grey cloud, IOD band

Steps: /case/pat-uka-003; read every legend with overlay off; 'Kohorten vergleichen' → ticked 'Alle Patienten' and read again.
Observed off: Visus/CRT 'CRT (µm) | Visus (logMAR, bestkorrigiert)'; baseline 'CRT % | Visus %'; histograms, scatter and IOD without legend entries; no 'Kohorten-…' entry. On: Visus/CRT 'CRT (µm), Kohorten-IQR CRT (25.–75. Perz.), Kohorten-IQR Visus (25.–75. Perz.), Kohorten-Median CRT, Kohorten-Median Visus, Visus (logMAR, bestkorrigiert)' with 2 areas (#10b981/#8b5cf6 @0.15) + dashed medians #6ee7b7/#c4b5fd ('4 3'); baseline 6 entries with 2 areas + 2 dashed medians; histograms 'Patient (% der eigenen Messungen)' + 'Kohorten-Median (% pro Bin)' with both bar series (UIR-CASE-012); scatter 'Kohorte | Messungen' with 402 grey points; IOD 'Augeninnendruck (IOD) | Kohorten-IQR IOD (25.–75. Perz.) | Kohorten-Median IOD' with 1 area + dashed median. Each entry has a drawn element.

### UIR-CASE-028

**Result: pass**

Short: 22 IVI markers vs injection dates: 1.0155 px/day, max residual 0.00 px (29 d → 29.4 px, 48 d → 48.7 px); ticks MM/YY

Steps: /case/pat-uka-003, overlay off; compared horizontal distances with the date gaps (22 injection dates from the list vs the 22 IVI marker x positions in 'Visusverlauf und Netzhautdicke (CRT)').
Observed: gaps 29 d → 29.4 px, 48 d → 48.7 px, 48 d → 48.7 px, 32 d → 32.5 px, 31 d → 31.5 px; linear fit 1.0155 px/day, max residual 0.00 px (strictly proportional to time); x ticks '11/23, 12/23, 02/24, 03/24 … 02/26' (MM/YY); baseline chart '11/23, 02/24, 04/24 …' and IOD chart MM/YY as well (not measured separately).
Side observation: the IOD x-axis shows '11/23' twice at its start.

### UIR-CASE-029

**Result: pass**

Short: Overlay → ticks 0, 7, 14, 21 … 27,6 + 'Monate seit Erstvisite' (3 charts); amber 169→170, IVI 70,100,148,197→71,99,148,198; untick → MM/YY

Steps: /case/pat-uka-003; clicked tile 22.02.24 (amber line); noted ticks/positions; 'Kohorten vergleichen' → ticked 'Alle Patienten'; unticked.
Observed before: date ticks (MM/YY, 11/23 … 02/26), amber x=169 (Visus/CRT) / 240 (baseline), first IVI x=70,100,148,197 (Visus/CRT chart). After: ticks '0, 7, 14, 21 … 27,6', axis title 'Monate seit Erstvisite' in the Visus/CRT, baseline and IOD charts; amber x=170 (Visus/CRT), IVI x=71,99,148,198 (re-computed on the month axis; amber line visible in the zoom). Unticking restored the date ticks (11/23 … 02/26).

### UIR-CASE-030

**Result: pass**

Short: Areas #10b981/#8b5cf6 @0.15, dashed medians #6ee7b7/#c4b5fd behind solid patient lines; gone after untick

Steps: /case/pat-uka-003; ticked 'Alle Patienten' in 'Kohorten vergleichen'; inspected the Visus/CRT chart; unticked.
Observed: areas fill #10b981 and #8b5cf6 with fill-opacity 0.15; median curves #6ee7b7 and #c4b5fd with dasharray '4px, 3px' and width 1.5; patient lines #10b981/#8b5cf6 solid width 2 (readable in the zoom). After untick: 0 areas, no median curves. Readability is a visual judgement — zoom attached.

### UIR-CASE-031

**Result: pass**

Short: Six entries: CRT (µm), Kohorten-IQR CRT/Visus (25.–75. Perz.) with box swatches, Kohorten-Median CRT/Visus with line glyphs, Visus (logMAR, bestkorrigiert)

Steps: /case/pat-uka-003, 'Alle Patienten' ticked; read the Visus/CRT legend.
Observed entries: 'CRT (µm)', 'Kohorten-IQR CRT (25.–75. Perz.)', 'Kohorten-IQR Visus (25.–75. Perz.)', 'Kohorten-Median CRT', 'Kohorten-Median Visus', 'Visus (logMAR, bestkorrigiert)'; IQR entries with translucent filled box swatches, medians with line glyphs (zoom).

### UIR-CASE-032

**Result: pass**

Short: Bands 'Kohorten-IQR … (25.–75. Perz.)' in 3 charts; ℹ texts 'Interquartilsbereich (IQR, 25.–…'; no SD/Standardabweichung/σ

Steps: /case/pat-uka-003, 'Alle Patienten' ticked; read the legends of Visus/CRT, baseline and IOD and the ℹ title texts; searched the page text.
Observed: 'Kohorten-IQR CRT/Visus (25.–75. Perz.)', 'Kohorten-IQR CRT-/Visus-Änderung (25.–75. Perz.)', 'Kohorten-IQR IOD (25.–75. Perz.)'; ℹ texts speak of 'Median und IQR (25.–75. …)' and 'Interquartilsbereich (IQR, 25.–75. …)'; regex /SD|Standardabweichung|σ/ on body text: no match.

### UIR-CASE-033

**Result: pass**

Short: ℹ next to 'Kohorten vergleichen': relative time since each patient's first visit, median + IQR per relative month, patient excluded; axis 'Monate seit Erstvisite'

Steps: /case/pat-uka-003, 'Kohorten vergleichen' → 'Alle Patienten' ticked; read the ℹ next to the button (title = tooltip text; there is no toggle label any more since the checkbox was removed, see UIR-CASE-012).
Observed: 'Die Kohorten-Referenz aggregiert die Vergleichsgruppe nach relativer Zeit seit der jeweils ersten Visite jedes Patienten (nicht nach Kalenderdatum). Pro relativem Monat werden Median und IQR (25.–75. Perzentil) über die Peers berechnet; der aktuelle Patient ist ausgeschlossen. Diese Referenzwerte werden auf die Kalenderdaten des aktuellen Patienten abgebildet (gleiche verstrichene Behandlungszeit).'; x-axis title 'Monate seit Erstvisite' in 3 charts.

### UIR-CASE-034

**Result: pass**

Short: Tooltips '13,9 / 11 / 12,6 Monate seit Erstvisite' with patient values + 'Kohorten-Median …' rows; no band pairs

Steps: /case/pat-uka-003, 'Alle Patienten' ticked; hovered a visit point in Visus/CRT, a point in the baseline chart and in IOD (mouse).
Observed: Visus/CRT '13,9 Monate seit Erstvisite | Visus (logMAR): 0,37 | CRT (µm): 293 µm | Kohorten-Median Visus: 0,42 | Kohorten-Median CRT: 352 µm'; baseline '11 Monate seit Erstvisite | Visus %: 23,5% | CRT %: -8,4% | Kohorten-Median Änderung: 18,2% | Kohorten-Median Änderung: -12,1%'; IOD '12,6 Monate seit Erstvisite | Kohorten-Median IOD: 17,9 mmHg | Augeninnendruck (IOD): 22 mmHg'. No 'a,b' band pairs.
Side observation: in the baseline tooltip both cohort rows are labelled 'Kohorten-Median Änderung' (Visus/CRT distinguished only by colour), as in round 2.

### UIR-CASE-035

**Result: review**

Short: Off: plain plot texts; on: IQR band + 'Monate seit Erstvisite' in 2 of 3 (IOD says it in other words); ℹ focusable with teal ring

Steps: /case/pat-uka-003; read the ℹ texts (title) of Visus/CRT, baseline and IOD with the overlay off and on; clicked into the page and pressed Tab.
Observed (off): Visus/CRT 'Verlauf der gemessenen Sehschärfe (Visus, linke Achse) und der zentralen Netzhautdicke (CRT, rechte Achse) über die Kalenderdaten der Visiten.'; baseline 'Relative prozentuale Änderung gegenüber dem Ausgangswert — Visus bezogen auf den ersten Visus-Wert, CRT bezogen auf den ersten CRT-Wert (je eigener Ausgangswert).'; IOD 'Verlauf des Augeninnendrucks (IOD) je Visite. Die rote Linie markiert den kritischen Schwellenwert.' (On): Visus/CRT and baseline add '… Interquartilsbereich (IQR, 25.–75. Perzentil) … Die X-Achse wechselt auf „Monate seit Erstvisite“ …'; IOD adds 'Das schattierte Band ist der IQR (25.–75. Perzentil) des Augeninnendrucks der Vergleichsgruppe, die gestrichelte Linie der Kohorten-Median — aggregiert nach relativer Zeit seit der jeweils ersten Visite jedes Peers.' All three ℹ spans have tabIndex 0; Tab focused an ℹ span (role img, `:focus-visible` true) with a 2 px teal ring (box-shadow oklch(0.72 0.12 195), zoom).
Expected vs observed: 'the texts additionally mention … Monate seit Erstvisite' — literal for 2 of 3; the IOD text says it in other words. Tester to judge (round 2: T1 review → pass).

### UIR-CASE-036

**Result: pass**

Short: 'Intravitreale Injektionen (22)', rows 1..22 with date, OD, violet Aflibercept badge; list max-height 380px scrolls

Steps: /case/pat-uka-003; read the card right of the Visus/CRT chart; counted rows.
Observed: heading 'Intravitreale Injektionen (22)'; 22 rows numbered 1..22, '1 17.11.2023 Intravitreale Injektion OD Aflibercept' … '22 26.2.2026 Intravitreale Injektion OD Aflibercept'; agent badge text oklch(0.491 0.27 292.6) (violet) on background oklch(0.969 0.016 293.8) (very light — also in dark mode); list container max-height 380px, overflow auto (scrollHeight 1128 > 378). Step 3 (case without injections → '(0)') not exercised: no such case was identified.

### UIR-CASE-037

**Result: pass**

Short: Title unchanged with overlay; y '%'; grey dashed zero line '3 3'; green Visus % / violet CRT % both start on 0; ℹ explains

Steps: /case/pat-uka-003; card under the Visus/CRT row; read axes, lines, ℹ; with and without 'Alle Patienten'.
Observed: title 'Veränderung von Visus und CRT zum Ausgangswert (jeweils erste Messung)' (unchanged with overlay, UIR-CASE-039); y label '%'; reference line #94a3b8 dasharray '3 3' at y=110 (grey dashed zero line); series strokes #10b981 ('Visus %') and #8b5cf6 ('CRT %'); first point of each series at cy=110 = zero line; ℹ 'Relative prozentuale Änderung gegenüber dem Ausgangswert — Visus bezogen auf den ersten Visus-Wert, CRT bezogen auf den ersten CRT-Wert (je eigener Ausgangswert).'

### UIR-CASE-038

**Result: not testable**

Short: 34 sampled cases: first tile always has both Visus and CRT — no case with a later first CRT

Steps: searched for a case whose Behandlungsverlauf starts with an eye-only tile and has the first pulse (CRT) icon later (first Visus vs first CRT tile index read from the tile titles): pat-uka-001…020, 030, 035; pat-ukc-0001…0003; pat-ukg-0001/0002; pat-ukl-0001/0002; pat-ukm-0001/0002; pat-ukt-001/002/027.
Observed: in every sampled case first Visus index = first CRT index = 0, so the per-metric anchoring cannot be observed with this seed (as in round 2). Tester with a suitable case.

### UIR-CASE-039

**Result: pass**

Short: Baseline with overlay: 'Monate seit Erstvisite', bands @0.15 + dashed medians, 6 legend entries; amber at month 3.40 in both charts

Steps: /case/pat-uka-003; clicked tile 22.02.24 (amber line), 'Kohorten vergleichen' → 'Alle Patienten'; inspected the baseline chart.
Observed: axis title 'Monate seit Erstvisite', ticks 0 7 14 21 27,6; areas #10b981 and #8b5cf6 @0.15, dashed medians #6ee7b7/#c4b5fd; legend 'CRT % | Kohorten-IQR CRT-Änderung (25.–75. Perz.) | Kohorten-IQR Visus-Änderung (25.–75. Perz.) | Kohorten-Median CRT-Änderung | Kohorten-Median Visus-Änderung | Visus %' (same swatch style as the Visus/CRT legend); amber line (dash '4 2') at relative month 3.40 in both the baseline and the Visus/CRT chart (interpolated from the 7/14 tick positions).

### UIR-CASE-040

**Result: pass**

Short: Visus bins 0–0,2…0,8–1,0 green; CRT <200…>400 violet + red >400; 'Häufigkeit'; tooltips 'Messungen: 14 (53,8%)' / '3 (11,5%)'

Steps: /case/pat-uka-003, overlay off; hovered the 0,4–0,6 Visus bar and the >400 CRT bar.
Observed: Visus x labels '0–0,2, 0,2–0,4, 0,4–0,6, 0,6–0,8, 0,8–1,0' (decimal comma), bars #10b981 (heights 70/123/26/9 px); CRT labels '<200, 200–250, 250–300, 300–350, 350–400, >400', bars #8b5cf6 and #ef4444 for >400 (heights 35/140/123/105/53 px); both y titles 'Häufigkeit'; tooltips '0,4–0,6 | Messungen: 14 (53,8%)', '>400 | Messungen: 3 (11,5%)'.

### UIR-CASE-041

**Result: pass**

Short: Overlay: coloured + grey bar per bin on 0–60 % / 0–40 % axes, legend + ℹ; tooltip both % with counts; untick → count bars

Steps: /case/pat-uka-003; 'Alle Patienten' ticked; looked at both histograms; hovered the CRT 300–350 column; unticked.
Observed: two bars per bin (coloured rgb(139,92,246)/green + grey rgb(156,163,175)) on 0–60% / 0–40% axes, legend 'Patient (% der eigenen Messungen)' / 'Kohorten-Median (% pro Bin)', ℹ next to each title; tooltip '300–350 | Patient (% der eigenen Messungen): 26,9% (7 Messungen) | Kohorten-Median (% pro Bin): 0% (0 Messungen)'; after untick single count bars with 'Häufigkeit' axes (UIR-CASE-040). The round-2 side observation (overlay tooltip box staying on screen after untick) did not recur.

### UIR-CASE-042

**Result: pass**

Short: Axes 'Visus (dezimal)' / 'CRT (µm)'; 26 amber points; tooltip '2024-07-13', 'Visus: 0,74', 'CRT: 317 µm'

Steps: /case/pat-uka-003, card 'Visus vs. CRT'; hovered an amber point.
Observed: axis titles 'Visus (dezimal)' and 'CRT (µm)'; 26 points fill #f59e0b; tooltip '2024-07-13' (ISO), 'Visus: 0,74', 'CRT: 317 µm'.

### UIR-CASE-027

**Result: pass**

Short: Red 'Kritisch' line y=85 (400) → after 350 at y=105 (= 350 on the CRT axis); restored 400

Steps: admin; /case/pat-uka-003: red dashed line ('Kritisch', #ef4444, dash 3 3) at 400 on the CRT axis (y=85); /settings → 'Klinische Schwellenwerte' → 'CRT kritischer Schwellenwert (µm)' = 350 (together with IOD = 18 for UIR-CASE-044) → that card's 'Speichern' (banner 'Einstellungen gespeichert'; values set in the page, button clicked); reopened the case; afterwards restored 400/21 (fields 400/21, banner).
Observed: red line y=105; CRT ticks 300 → y=125, 450 → y=65, i.e. 350 → y=105 — the line sits at 350 (zoom).
Side observation (as in round 2, candidate for the team): with thresholds 350/18 the header badge read 'Kritische Überschreitungen: 9× CRT > 400 µm 12× IOD > 21 mmHg' — the counts follow the new thresholds (was 2×/6×) but the labels keep the default values 400 µm / 21 mmHg.

### UIR-CASE-044

**Result: pass**

Short: 'Augeninnendruck (IOD) (OD)', 'Messmethode: —', indigo line + filled points on 0–30; red line '21' → '18' at y=61

Steps: /case/pat-uka-003, card 'Augeninnendruck (IOD)'; then IOD threshold 18 in /settings (see UIR-CASE-027), reopened the case; restored 21.
Observed: title 'Augeninnendruck (IOD) (OD)', 'Messmethode: —', line and points #6366f1 (filled), y ticks 0, 8, 16, 24, 30, red line #ef4444 at y=47 with label '21'; after 18: red line y=61 with label '18' (16 → y 70, 24 → y 33 ⇒ 18 → y 61). Step 4 (case without IOP measurements → 'Keine Daten verfügbar') not exercised: no such case identified.

### UIR-CASE-046

**Result: pass**

Short: Two blocks 12.11.2023 / 28.2.2026 with Sphäre ±x.xx dpt, Zylinder, Achse n° (mono); pat-ukc-0001 'Keine Daten verfügbar'

Steps: /case/pat-uka-003, card 'Refraktion (OD)'; /case/pat-ukc-0001.
Observed: block '12.11.2023 | Sphäre -0.03 dpt | Zylinder -0.12 dpt | Achse 118°' and '28.2.2026 | Sphäre +1.83 dpt | Zylinder -0.20 dpt | Achse 142°' (values in JetBrains Mono). /case/pat-ukc-0001 (no refraction): 'Refraktion (OD) | Keine Daten verfügbar'.
Side observation (visual, IOD card, not part of this item): on /case/pat-ukc-0001 the IOD x-axis draws two overlapping tick-label sets ('11/23, 06/24, 10/24, 04/25, 06/25' and '04/23, 09/23, 03/24, 09/24, 03/25' at partly identical x positions, e.g. '11/23' and '04/23' both at x=65) — labels overprint each other (zoom in-session); on pat-uka-003 the same axis shows '11/23' twice. Candidate for the team.

### UIR-CASE-048

**Result: pass**

Short: 'NICHT-OPHTHALMOLOGISCH' (uppercase) 'Koronare Herzkrankheit seit 9.10.2021'; pat-ukc-0001 'Keine Anamnese dokumentiert'

Steps: /case/pat-uka-003, card 'Anamnese'; /case/pat-ukc-0001.
Observed: pat-uka-003 sub-heading 'NICHT-OPHTHALMOLOGISCH' (text-transform uppercase), row 'Koronare Herzkrankheit' 'seit 9.10.2021'; pat-ukc-0001 'Keine Anamnese dokumentiert'.

### UIR-CASE-049

**Result: pass**

Short: VORDERER: Katarakt / unauffällig; HINTERER: Makulaödem / Netzhautblutung, each with date + (OD); pat-ukc-0001 'Keine Befunde'

Steps: /case/pat-uka-003, card 'Befunde'; /case/pat-ukc-0001.
Observed: 'VORDERER AUGENABSCHNITT': 'Beginnende senile Katarakt 12.11.2023 (OD)', 'Vorderer Augenabschnitt unauffällig 28.2.2026 (OD)'; 'HINTERER AUGENABSCHNITT': 'Makulaödem 12.11.2023 (OD)', 'Netzhautblutung 28.2.2026 (OD)'; pat-ukc-0001: 'Keine Befunde'.

### UIR-CASE-043

**Result: pass**

Short: On: 402 grey points behind amber, legend 'Kohorte | Messungen'; off: amber only, no legend

Steps: /case/pat-uka-003; 'Kohorten vergleichen' → 'Alle Patienten'; looked at 'Visus vs. CRT'; unticked.
Observed: on: 402 grey points (fill in the grey family) behind the 26 amber ones, legend 'Kohorte' (grey) and 'Messungen' (amber) (screenshot, the cloud is visibly translucent); off: only amber points (fill #f59e0b), no legend. Opacity value not read from the DOM.

### UIR-CASE-045

**Result: pass**

Short: EM-UKT-0027 + Alle Patienten: IOD ticks 0, 10, 20 + 'Monate seit Erstvisite'; dashed #a5b4fc median, #6366f1 @0.15 band, legend; 0 bars

Steps: /cohort Detailansicht → EM-UKT-0027 (/case/pat-ukt-027, mouse); 'Kohorten vergleichen' → 'Alle Patienten'; inspected 'Augeninnendruck (IOD)'.
Observed: x tick labels '0, 10, 20' (integers only, no dd.mm./MM/YY) with axis title 'Monate seit Erstvisite'; dashed median curve #a5b4fc (light indigo, dash '4px, 3px'); band area #6366f1 fill-opacity 0.15; legend 'Augeninnendruck (IOD) | Kohorten-IQR IOD (25.–75. Perz.) | Kohorten-Median IOD'; 0 bar elements.
Side observation (visual): the IOD card is stretched to the row height (≈ 460 px) with the chart in its upper third and a large empty area below (zoom).

### UIR-CASE-047

**Result: review**

Short: Amber 'Diabetes mellitus Typ 2 / Diabetes seit 9.12.2020'; red > 7.0, green ≤ 7.0 — but '10%' / '7%' instead of 'x.x%'

Steps: opened EM-UKT-0027 (a diabetic case, reached from the Detailansicht directly instead of filtering by DMÖ/E11.9) and pat-uka-003; inspected 'HbA1c'.
Observed: amber box (bg oklab(0.414 0.078 0.080 / 0.3)) 'Diabetes mellitus Typ 2' / 'Diabetes seit 9.12.2020'; 10 rows date + value: 9.2% (red oklch(0.704 0.191 22.2)), 8.9%, 7.6%, 9.2%, 8.8%, '10%' (red), 5.7% (green oklch(0.792 0.209 151.7)), 9.4% (red), '7%' (green, = 7.0 not > 7.0), 7.6% (red). pat-uka-003: 'Keine Daten verfügbar'.
Expected vs observed: colour rule holds; the format 'x.x%' is not kept for whole numbers ('10%', '7%' instead of '10.0%' / '7.0%') — tester to judge (round 2: T1 review → pass).

### UIR-CASE-050

**Result: pass**

Short: pat-uka-004: 'Unerwünschte Ereignisse (1)', row 'Erhöhter IOD nach Injektion OS 10.1.2024' + green 'resolved'; no section on pat-uka-003/ukc-0001

Steps: from the Detailansicht/case pages: pat-uka-004 shows the orange header badge '1 Unerwünschte Ereignisse' (case id for later rounds: pat-uka-004 / EM-UKA-0004); scrolled to the section; opened pat-uka-003 and pat-ukc-0001 (no badge).
Observed: section 'Unerwünschte Ereignisse (1)' with one row 'Erhöhter IOD nach Injektion | OS | 10.1.2024 | resolved' (badge text oklch(0.871 0.15 154.4) on green-tinted background); pat-uka-003 and pat-ukc-0001: no 'Unerwünschte Ereignisse' text at all (no '(0)' heading).

### UIR-CASE-051

**Result: pass**

Short: pat-uka-009: Aflibercept/Eylea 'Beendet' 14.3.2024–9.11.2024 → amber 'Präparatwechsel' (arrow icon) → Faricimab/Vabysmo 'Aktiv'

Steps: /case/pat-uka-003 card 'Medikation'; /case/pat-uka-009 (two agents, first ended).
Observed: pat-uka-003 'Medikation (1) | Aflibercept | Eylea | Aktiv | seit 12.11.2023'. pat-uka-009 'Medikation (2)': 'Aflibercept | Eylea (blue tag oklch(0.809 0.105 251.8)) | Beendet (grey oklch(0.707 0.022 261.3)) | seit 14.3.2024 — bis 9.11.2024', then an amber (oklch(0.828 0.189 84.4)) row with lucide arrow-right-left 'Präparatwechsel', then 'Faricimab | Vabysmo | Aktiv (green oklch(0.871 0.15 154.4)) | seit 9.11.2024' (sorted by start date). The 'Keine Medikation dokumentiert.' clause was not exercised (pat-ukc-0001 has medication: Bevacizumab, without trade-name tag).

### UIR-CASE-052

**Result: review**

Short: Arrow/thumbnail move image + blue border; compare: left select changes only left image — caption date cannot change (3 images same date)

Steps: /case/pat-uka-009 ('OCT-Aufnahmen (3)'); clicked the right arrow (mouse); clicked the 3rd thumbnail; 'Vergleich' and changed the left select (form_input).
Observed: thumbnails labelled '2024-03-14' (all three), main image caption 'OCT Macula' / '14.3.2024 — CRT: 374 µm'; images are blob: URLs. Right arrow → main image changed, blue border (oklch(0.623 0.214 259.8)) moved from thumb 1 to thumb 2; thumb 3 → border on thumb 3, image changed (screenshot); caption unchanged ('14.3.2024 — CRT: 374 µm'). Compare: two images with selects (values 2 and 1, labels '3/3' '2/3'); left select 2 → 0 changed only the left image (left label → 1/3, right src unchanged).
Expected vs observed: 'image, caption date and the blue thumbnail border change' — the caption date cannot change because the demo data has three images of the same date and CRT; tester to judge with a case whose images have different dates (round 2: T1 → not testable).
**Side observation — candidate finding (outside the procedure, reproduced once via a normal user path):** with the OCT 'Vergleich' view open on pat-uka-009 (3 images), opening another case with fewer OCT images via the sidebar 'Fall öffnen (Pseudonym)' search (EM-UKA-0004, 1 image) replaces the whole app with 'Application Error / Cannot read properties of undefined (reading 'path') / Reload' (screenshot `registry-run/side-oct-compare-crash.jpg`). A full page load of the same URL works. First seen when I switched cases in-app after this item; reproduced by the user path described. Tester to reproduce by hand.

### UIR-CASE-053

**Result: pass**

Short: 2× Vergrößern → 150 %; min 50 %, max 300 %; Vollbild → black 0.9 overlay at 100 %; Schließen closes

Steps: /case/pat-uka-009, 'OCT-Aufnahmen'; 'Vergrößern' twice; 'Verkleinern' ×6; 'Vergrößern' ×10; 'Vollbild'; 'Schließen' (all mouse clicks).
Observed: label '150%' and image scaled up (transform matrix growing); after zoom-out clicks '50%' (not lower); after zoom-in clicks '300%' (not higher, transform scale ≈ 2.7 while animating); Vollbild → fixed full-window layer with background oklab(0 0 0 / 0.9) containing the viewer, label '100%', buttons Verkleinern/Vergrößern/Schließen; Schließen → overlay gone.

### UIR-CASE-054

**Result: pass**

Short: Vergleich: '1/3' + '2/3' with selects; right select → only right image changes ('3/3'); Vergleich again → single image + 3 thumbnails

Steps: /case/pat-uka-009 (3 images, first image shown); 'Vergleich'; right select → 3rd image (form_input); 'Vergleich' again.
Observed: compare view with two images and selects (values 0/1, labels '1/3' / '2/3'); right select 1 → 2: left image src unchanged, right changed, labels '1/3' / '3/3'; 'Vergleich' again → single image + 3 thumbnails, no selects. (Earlier in UIR-CASE-052, entering compare while image 3 was shown started with '3/3' / '2/3' — compare starts at the current image.)

### UIR-CASE-055

**Result: pass**

Short: All OCT img src blob:; /api/fhir/images/… without credentials → 401 {"error":"Authentication required"}

Steps: logged in, /case/pat-uka-009: images visible; read img src; took an /api/fhir/images/<file> URL from the resource timing entries; requested it with `fetch(url, {credentials:'omit'})` (no Authorization header, no cookies — stands in for the private window).
Observed: all 4 `<img>` in main have src 'blob:…'; the unauthenticated request → HTTP 401, body '{"error":"Authentication required"}'.

### UIR-CASE-056

**Result: pass**

Short: Off: grey dashed 'Visus Ø 0.51' (left) + lilac 'CRT Ø 360' (right); AMD-Test → lines stay, 'CRT Ø 345'

Steps: /case/pat-uka-003 with nothing ticked in 'Kohorten vergleichen'; read the reference lines; ticked AMD-Test; unticked again.
Observed off: line #94a3b8 dasharray '5 5' with label 'Visus Ø 0.51' (fill #94a3b8, x 70 = left) and #c4b5fd '5 5' with 'CRT Ø 360' (x 912 = right). With AMD-Test: 'Visus Ø 0.51', 'CRT Ø 345' and the line positions moved (y 122→112, 101→99) — values follow the cohort (the Visus mean equals 0.51 to two decimals for both). With 'Alle Patienten': 0.51 / 360.

### UIR-CASE-057

**Result: pass**

Short: Grey line 'Best corrected visual acuity' + '(contact lens)' under the title

Steps: /case/pat-uka-003; read the line under 'Visusverlauf und Netzhautdicke (CRT)'.
Observed: 'Best corrected visual acuity' followed by '(contact lens)' in grey (zoom). The absence clause (case without method) was not exercised.

### UIR-COH-001

**Result: pass**

Short: forscher1: only 'Universitätsklinikum Aachen', 'Kohorte: 35 Fälle / von 35 Gesamtfällen' = Startseite 35; admin: 6 centres

Steps: forscher1 → /cohort, read 'Zentren' checkboxes and header; Startseite centre card; logged in as admin → /cohort.
Observed: forscher1 'Zentren' lists only 'Universitätsklinikum Aachen'; 'Kohorte: 35 Fälle' / 'von 35 Gesamtfällen'; Startseite Aachen card 'FÄLLE 35' (M = 35). Admin: 6 centre checkboxes (Aachen, Chemnitz, Greifswald, Leipzig, Münster, Tübingen) (screenshot = admin view).

### UIR-COH-002

**Result: pass**

Short: Schnellauswahl, then Diagnose, Geschlecht, Zentren, Alter (Jahre), Visus (0.0 – 1.0), Netzhautdicke (µm)

Steps: admin, /cohort; read the 'Filterkriterien' panel top to bottom.
Observed (DOM order): 'Schnellauswahl' (presets), 'Diagnose', 'Geschlecht', 'Zentren', 'Alter (Jahre)', 'Visus (0.0 – 1.0)', 'Netzhautdicke (µm)'.

### UIR-COH-003

**Result: pass**

Short: AMD → 149, all rows 267718000; +DR → 168, rows AMD or DR (OR)

Steps: admin, /cohort, Detailansicht (245); ticked 'AMD (Altersbedingte Makuladegeneration)'; read the Diagnose column; additionally ticked 'Diabetische Retinopathie' (checkbox clicks in the page).
Observed: AMD only: 'Kohorte: 149 Fälle', every row's Diagnose contains 267718000 (AMD); +DR: 168, all 168 rows contain 267718000 or 312898008 (DR) — OR within diagnosis.
Side observation (as in round 2): the Diagnose column shows raw SNOMED/ICD codes (e.g. '267718000, I25.1, E11, T85.8'), not term names.

### UIR-COH-004

**Result: pass**

Short: Weiblich → 135 (< 245), every row 'W'

Steps: admin, /cohort, Detailansicht; ticked 'Weiblich'; read the Geschlecht column.
Observed: 'Kohorte: 135 Fälle' (< 245); every row 'W'.

### UIR-COH-005

**Result: pass**

Short: Aachen → 35, +Chemnitz → 80 immediately; Zentrum column only these two

Steps: admin, /cohort, Detailansicht; ticked 'Universitätsklinikum Aachen' then 'Universitätsklinikum Chemnitz'; read the Zentrum column and count.
Observed: after 1st tick 35, after 2nd 80 (changed immediately, no apply button); Zentrum values only 'Universitätsklinikum Aachen', 'Universitätsklinikum Chemnitz' (screenshot).

### UIR-COH-006

**Result: pass**

Short: Alter 60–70 → 80 Fälle, ages min 60 max 70

Steps: admin, /cohort, Detailansicht; 'Alter (Jahre)' Min 60, Max 70 (values set in the page).
Observed: 'Kohorte: 80 Fälle' (from 245); Alter column min 60, max 70. (Round 2 had 81 — ages are computed relative to today; the run crossed midnight.)

### UIR-COH-007

**Result: pass**

Short: '0,5' in '0,0' → 39, Visus min 0.5; '0.3' in '1,0' → red 'Untergrenze …', count 245

Steps: admin, /cohort, Detailansicht (245); '0,5' into the field with placeholder '0,0'; then '0.3' into the field with placeholder '1,0' (values set in the page).
Observed: 39 Fälle, Visus column min 0.5; with 0.3 as upper bound the red alert 'Untergrenze darf die Obergrenze nicht überschreiten' and the count 245 (invalid range ignored) (screenshot; the field displays '0,3').

### UIR-COH-008

**Result: pass**

Short: Netzhautdicke Min 400 → 100 Fälle, CRT min 400, no '—' rows

Steps: admin, /cohort, Detailansicht (245); 'Netzhautdicke (µm)' Min 400.
Observed: 'Kohorte: 100 Fälle'; CRT column min 400, 0 rows without a numeric value.

### UIR-COH-009

**Result: pass**

Short: Reset 245 = Startseite 245; N1 149, N2 135, N3 45; combined 12 ≤ 45

Steps: admin, /cohort 'Zurücksetzen' → read count; Startseite 'Pseudonymisierte Fälle'; N1 AMD, N2 Weiblich, N3 Universitätsklinikum Münster; all three.
Observed: 245 = Startseite 245 (no excluded case); N1 149, N2 135, N3 45; combined 12 ≤ min(149,135,45).

### UIR-COH-010

**Result: pass**

Short: 'Kohorte: 35 Fälle' + 'von 245 Gesamtfällen'; rows 245 → 35 right after the tick; no apply button in the panel

Steps: admin, /cohort, Detailansicht; ticked one centre (Aachen).
Observed: header 'Kohorte: 35 Fälle' and sub-line 'von 245 Gesamtfällen' visible; count and table rows (245 → 35) changed when read 0.5 s after the tick; the filter panel's buttons are only the four presets, 'Zurücksetzen', 'Erweiterte Filter', 'Kohorte speichern' — no apply button ('Filter anwenden' exists only inside the Erweiterte-Filter dialog).

### UIR-COH-011

**Result: pass**

Short: 80/20 → 'Untergrenze …', 245; -5 → 'Ungültige Eingabe: nur Zahlen ≥ 0 erlaubt'; Visus 1,5 → 'Visus muss im Bereich 0–1 liegen'; save disabled

Steps: admin, /cohort (245); Alter Min 80 / Max 20; cleared, Min -5; cleared; Visus '0,0' field '1,5' (values set in the page).
Observed: step 2 red 'Untergrenze darf die Obergrenze nicht überschreiten', count 245; step 3 red 'Ungültige Eingabe: nur Zahlen ≥ 0 erlaubt'; step 4 red 'Visus muss im Bereich 0–1 liegen'; 'Kohorte speichern' `disabled` in each alert state.

### UIR-COH-013

**Result: pass**

Short: Preset + AMD + age 60 + OD (87, 'Erweiterte Filter 1') → Zurücksetzen: nothing set, 245; after reload still empty

Steps: /cohort; 'Therapie-Abbrecher', ticked AMD, age Min 60, 'Erweiterte Filter' → 'OD (rechtes Auge)' (radio) → 'Filter anwenden' (count 87, button 'Erweiterte Filter 1'); 'Zurücksetzen'; reloaded.
Observed after reset: 0 ticked checkboxes, no non-empty filter input, no element with aria-pressed=true, button text 'Erweiterte Filter' (no badge), 'Kohorte: 245 Fälle'. After reload: 245, 0 ticked, no values, no pressed preset.
Note: after ticking AMD the 'Therapie-Abbrecher' preset already showed aria-pressed=false (cf. UIR-COH-016).

### UIR-COH-014

**Result: fail**

Short: Before reload AMD, 60/70, visus 0,5–(empty), 4 Fälle; after reload and after Analyse→Back: visus 0.5–2, red 'Visus muss im Bereich 0–1 liegen', 32 Fälle

Steps: /cohort; ticked AMD, age 60/70, visus '0,0' field '0,5' (count 4, no alert); reloaded; 'Kohorte analysieren' then browser Back.
Observed: before reload AMD ✓, age 60/70, visus lower '0,5', upper empty, 'Kohorte: 4 Fälle'. After reload: AMD ✓, age 60/70, visus lower '0.5', upper '2', red 'Visus muss im Bereich 0–1 liegen', 'Kohorte: 32 Fälle'; sessionStorage emd-cohort-filters = {diagnosis:[267718000], ageRange:[60,70], visusRange:[0.5,2]}. After Analyse → Back: same state (upper 2, alert, 32).
Expected vs observed: Expected the same values and an unchanged count after reload and navigation; observed an injected upper bound 2, a range error and a different count. Same as rounds 1 and 2 (round 2: T1 confirmed fail, Z0-R1-F6).

### UIR-COH-015

**Result: pass**

Short: Therapie-Abbrecher: pressed true, teal ring, 184 = /quality?therapy=breaker '184 gefiltert / 245'; again → false, 245

Steps: /cohort (245); clicked 'Therapie-Abbrecher'; opened /quality?therapy=breaker (in-app); back to /cohort (preset still pressed) and clicked the preset again.
Observed: pressed: aria-pressed 'true', classes ring-1 ring-[var(--color-teal)], 'Kohorte: 184 Fälle'; /quality?therapy=breaker lists 184 cases ('184 gefiltert / 245 Fälle'); second click: aria-pressed 'false', 245.

### UIR-COH-016

**Result: pass**

Short: 'Unplausible CRT-Werte' (98) → tick AMD → preset false, no ring, 149 (= AMD alone)

Steps: /cohort; clicked 'Unplausible CRT-Werte' (aria-pressed true, 98 Fälle); ticked AMD.
Observed: 150 ms after the tick: preset aria-pressed 'false', no ring classes; 'Kohorte: 149 Fälle' (= AMD alone, see UIR-COH-003).

### UIR-COH-017

**Result: pass**

Short: Open 'Unplausibler Wert' flag on EM-UKG-0003 → preset → 'Kohorte: 1 Fälle', single row EM-UKG-0003

Steps: /quality → searched/selected EM-UKG-0003 → 'Fehler melden' (mouse) on its visus value 2022-03-02 → Fehlerart 'Unplausibler Wert' → 'Fehler melden' (left open; row now 'Offen | Unplausibel'); /cohort → 'Zurücksetzen' → 'Markierte Qualitätsfälle' → Detailansicht.
Observed: 'Kohorte: 1 Fälle', single row EM-UKG-0003 (no other case had an open flag in this volume).
State change: open flag on EM-UKG-0003 (visus 2022-03-02).

### UIR-COH-018

**Result: pass**

Short: Exclude EM-UKA-0001 → 'Kohorte: 244 Fälle / von 244 Gesamtfällen', row gone; re-included afterwards

Steps: /cohort Detailansicht: 'von 245 Gesamtfällen', first row EM-UKA-0001; /quality → EM-UKA-0001 → 'Von Analysen ausschließen' (mouse; no confirm dialog); back to /cohort; afterwards re-included via 'In Analysen einschließen'.
Observed: /cohort 'Kohorte: 244 Fälle' / 'von 244 Gesamtfällen'; EM-UKA-0001 not in the table (first row EM-UKA-0002). After re-inclusion 'von 245 Gesamtfällen'.
State change: EM-UKA-0001 excluded and re-included (not part of the procedure).

### UIR-COH-019

**Result: pass**

Short: Modal aria-modal, 'Erweiterte Filterkriterien', focus on 'Änderungen verwerfen'; Escape closes; 20× Tab stays inside

Steps: /cohort → 'Erweiterte Filter' (mouse); Escape; reopened; pressed Tab 20 times (real keys) while logging every focusin.
Observed: `role=dialog` aria-modal=true, heading 'Erweiterte Filterkriterien', `document.activeElement` = button aria-label 'Änderungen verwerfen'; Escape → dialog gone; 20 focus moves, 0 outside the dialog, focus still inside afterwards.

### UIR-COH-020

**Result: pass**

Short: Diagnose-Untertyp (6), Komorbiditäten, HbA1c (%) Min/Max %, Wirkstoff (6 agents), Lateralität OD/OS/OU

Steps: /cohort → 'Erweiterte Filter'; read top to bottom.
Observed: 'Diagnose-Untertyp': AMD (Allgemein / General), AMD trocken / Dry AMD, AMD feucht / Wet AMD, DR (Allgemein / General), NPDR (nicht-proliferativ), PDR (proliferativ); 'Komorbiditäten': 'Hat Komorbiditäten'; 'HbA1c (%)': Min / Max inputs + '%'; 'Wirkstoff / Medikament': Aflibercept, Bevacizumab, Brolucizumab, Dexamethasone (intravitreal implant), Faricimab, Ranibizumab; 'Lateralität': radios 'OD (rechtes Auge)', 'OS (linkes Auge)', 'OU (beide Augen)'. Whether the agent list matches exactly the medications present in the loaded cases was not cross-checked.

### UIR-COH-021

**Result: pass**

Short: Dry AMD + OD → dialog closes, 245 → 0 ('Keine Fälle ausgewählt'), button teal with badge '2'

Steps: /cohort (245) → 'Erweiterte Filter' → ticked 'AMD trocken / Dry AMD', chose 'OD (rechtes Auge)' → 'Filter anwenden'.
Observed: dialog closed; 'Kohorte: 0 Fälle' ('Keine Fälle ausgewählt'); button 'Erweiterte Filter 2' background oklch(0.72 0.12 195) (teal), white text, badge '2'.
Note: the combination yields 0 cases in the demo data (no dry-AMD OD case).

### UIR-COH-023

**Result: pass**

Short: Cards ALTERSBEREICH/VISUSBEREICH/ZENTREN → table + blue 'Zusammenfassung' → cards + 'Detailansicht'

Steps: /cohort (after Zurücksetzen); 'Detailansicht'; 'Zusammenfassung'.
Observed: initially three cards 'Altersbereich', 'Visusbereich', 'Zentren' (CSS uppercase); after step 2 a table, button text 'Zusammenfassung' with background oklch(0.546 0.245 262.9) (blue); after step 3 no table, 3 cards back, button 'Detailansicht'.

### UIR-COH-024

**Result: pass**

Short: Headers PSEUDONYM, GESCHLECHT, ALTER, DIAGNOSE, VISUS, CRT (µM), ZENTRUM; 245 rows = 'Kohorte: 245 Fälle'

Steps: /cohort → Detailansicht; read the headers and counted rows.
Observed: header texts (rendered uppercase, text-transform uppercase) 'PSEUDONYM, GESCHLECHT, ALTER, DIAGNOSE, VISUS, CRT (ΜM), ZENTRUM'; 245 body rows = 'Kohorte: 245 Fälle'.

### UIR-COH-025

**Result: fail**

Short: Row click → /case/pat-uka-001 'EM-UKA-0001' (OK) — but diagnosis tooltip shows the raw code '267718000', not the term

Steps: /cohort → Detailansicht; hovered the diagnosis text of the first row (mouse; title attribute = native tooltip, not rendered in tool screenshots); clicked the first row (Visus cell).
Observed: first row EM-UKA-0001, Diagnose cell '267718000, I25.1, E11, T85.8' as four spans with titles '267718000', 'I25.1', 'E11', 'T85.8'; click → `/case/pat-uka-001`, h1 'EM-UKA-0001'.
Expected vs observed: Expected a native tooltip with the full diagnosis term; observed the raw SNOMED/ICD code as tooltip. Same as rounds 1 and 2 (round 2: T1 confirmed fail, Z0-R1-D2).

### UIR-COH-026

**Result: review**

Short: Tübingen 30 → CSV 30 rows, pseudonyms only, CSV/JSON disabled at Min 200 — but file named cohort-export-2026-12-09.csv at 00:36 local on 10.12.

Steps: /cohort; ticked centre Tübingen ('Kohorte: 30 Fälle'); clicked 'CSV' (title 'Als CSV'; blob captured in the page, the browser download suppressed); set age Min 200; reset both.
Observed: download name 'cohort-export-2026-12-09.csv'; header "Pseudonym","Gender","Age","Diagnosis","Visus","CRT (µm)","Center"; 30 rows, each with an EM-UKT pseudonym, no name columns; with Min 200 'Kohorte: 0 Fälle', CSV and JSON buttons `disabled`, opacity 0.5.
Expected vs observed: Expected 'cohort-export-<today>.csv'. The export ran at 00:36 on 10.12.2026 local time (browser time zone Europe/Berlin; UTC 2026-12-09T23:36) and the file is dated 2026-12-09 — the file name apparently uses the UTC date. The saved-search list of UIR-COH-028 shows the local date (10.12.2026) at the same time. Tester to judge whether '<today>' means the local date (edge case only between 00:00 and 01:00/02:00 local).

### UIR-COH-028

**Result: pass**

Short: 'AMD Test' saved (input emptied) → panel 'AMD Test 10.12.2026'; after reload still listed (3 entries)

Steps: /cohort, ticked AMD, entered 'AMD Test' into 'z.B. AMD Kohorte 2026' (value set in the page), 'Kohorte speichern'; opened 'Gespeicherte Suchen (3)'; reloaded and reopened.
Observed: name input empty after saving; panel 'Gespeicherte Suchdefinitionen' rows 'AMD Test | 10.12.2026', 'DR | 9.12.2026', 'AMD-Test | 9.12.2026'; after reload the same three rows, button 'Gespeicherte Suchen (3)'.
State change: admin saved search 'AMD Test' (AMD).

### UIR-COH-029

**Result: pass**

Short: 'amd test' → red 'Dieser Name ist bereits vergeben', disabled; 'A:B:C' → red 'nur einen Doppelpunkt', disabled; 'Unknown:sub' → amber hint, enabled

Steps: with 'AMD Test' saved entered 'amd test', 'A:B:C', 'Unknown:sub' into the cohort name field (values set in the page).
Observed: 1 'Dieser Name ist bereits vergeben' (oklch(0.577 0.245 27.3), red), 'Kohorte speichern' disabled; 2 'Name darf nur einen Doppelpunkt enthalten' (red), disabled; 3 'Übergeordnete Kohorte nicht gefunden – Speichern trotzdem möglich' (oklch(0.555 0.163 49.0), amber), button enabled.

### UIR-COH-030

**Result: review**

Short: Light: dark text on transparent, left, caret follows; dark: white on grey, caret white; split → 'AMD Test:' caret at 9

Steps: theme 'Hell' via the sidebar 'Design' menu; typed 'Test Kohorte' (real keys) into the cohort name field; theme 'Dunkel'; typed ' 2' at the end; clicked 'Als Unterkohorte aufteilen' (mouse) on 'AMD Test'.
Observed light: text colour oklch(0.21 0.034 264.7) (dark) on transparent background over the light card, text-align left, caret-color = text colour, selectionStart 12 = length (caret after the text) (zoom in-session). Dark: text rgb(255,255,255) on background oklch(0.373 0.034 259.7) (grey), text-align left, caret-color white, selectionStart 14 = length (zoom). After the split icon: input value 'AMD Test:', focused, selectionStart 9 = length 9 (caret after the prefilled name); a red hint appears under the field for the incomplete sub-name.
Legibility is a visual judgement → tester (round 2: T1 review → pass).

### UIR-COH-032

**Result: pass**

Short: No check list on /cohort; 'Checks Test' saved → /quality all 6 checks ticked

Steps: scanned /cohort; saved 'Checks Test' (no filter, after 'Zurücksetzen'); /quality → 'Kohorte' select → 'Checks Test'.
Observed: /cohort contains no check list ('Prüfungen'/'Checkliste'/'Qualitätsprüfung' text absent). /quality 'Qualitätsprüfungen für diese Kohorte': 'Kein Visus dokumentiert', 'Keine CRT dokumentiert', 'Keine Injektionen dokumentiert', 'CRT > 400 µm (kritisch)', 'Visus < 0.1 (kritisch)', 'Sprung > 0.3' — all checked.
State change: admin saved search 'Checks Test' (no filter, 245).

### UIR-COH-033

**Result: pass**

Short: 'Gespeicherte Suchen (4)' → 'Gespeicherte Suchdefinitionen' with 4 rows (name + date); 2nd click closes

Steps: /cohort with saved searches; clicked 'Gespeicherte Suchen (4)'; clicked it again.
Observed: panel heading 'Gespeicherte Suchdefinitionen', 4 rows (Checks Test, AMD Test, DR, AMD-Test) each with name and date (= count in the button); second click → panel gone. (Screenshot from UIR-COH-028 with 3 rows.)

### UIR-COH-034

**Result: pass**

Short: 'Nach Datum': Checks Test, AMD Test, DR, AMD-Test → 'Nach Name': AMD Test, AMD-Test, Checks Test, DR → back

Steps: panel with four searches; read the order; clicked 'Nach Datum'; clicked again.
Observed: initial label 'Nach Datum', order Checks Test, AMD Test, DR, AMD-Test (newest first); after click label 'Nach Name', order AMD Test, AMD-Test, Checks Test, DR (alphabetical); after 2nd click 'Nach Datum' and the original order.

### UIR-COH-036

**Result: pass**

Short: Löschen on 'AMD Test' → gone at once (4→3, no confirm); still gone after reload; absent from /quality 'Kohorte'

Steps: 'Gespeicherte Suchen (4)' → red (oklch(0.637 0.237 25.3)) 'Löschen' on 'AMD Test' (mouse); reloaded /cohort and reopened; /quality → 'Kohorte' options.
Observed: row gone immediately (no confirm), button 'Gespeicherte Suchen (3)', rows Checks Test, DR, AMD-Test; after reload still 3 and no 'AMD Test'; /quality options: Alle Fälle, Checks Test, DR, AMD-Test — no 'AMD Test'.
State change: 'AMD Test' deleted; re-created afterwards for UIR-COH-038 (same name, filter AMD).

### UIR-COH-037

**Result: pass**

Short: 'Outcomes anzeigen' on DR → /analysis?tab=trajectories&cohort=1e8a3951…, Verläufe selected, 'Aktive Kohorte: DR'

Steps: 'Gespeicherte Suchen' → violet 'Outcomes anzeigen' on 'DR' (mouse) (also AMD-Test in UIR-AGG-005).
Observed: URL `/analysis?tab=trajectories&cohort=1e8a3951-7940-4c83-b1ad-99f3e5842974`, 'Verläufe' tab aria-selected=true, header 'DR' / 'Aktive Kohorte: DR' (19 Patient:innen).

### UIR-COH-038

**Result: pass**

Short: Split icon → 'AMD Test:' caret 9; saved 'AMD Test:Jung' (+Weiblich); compare drawer lists it indented beneath 'AMD Test'

Steps: (re-created 'AMD Test' = AMD after UIR-COH-036, then 'Zurücksetzen') 'Gespeicherte Suchen' → teal (oklch(0.6 0.118 184.7)) 'Als Unterkohorte aufteilen' on 'AMD Test'; typed 'Jung' (real keys), ticked 'Weiblich', 'Kohorte speichern'; opened AMD Test via 'Outcomes anzeigen' → 'Kohorten vergleichen'.
Observed: input 'AMD Test:' focused with caret at position 9 (end); list now 'AMD Test:Jung', 'AMD Test', 'Checks Test', 'DR', 'AMD-Test'; drawer: 'Alle Patienten (N=245 …)', 'AMD Test (N=149 …) · Basis-Kohorte (fest)', 'AMD Test:Jung (N=135 Patient:innen)' with padding-left 24px directly below it (indented, screenshot), then 'AMD-Test', 'Checks Test', 'DR'.
Side observation (candidate, outside Expected): the split icon only prefills the name; it does not load the parent's filters. With the filters reset before the click, 'AMD Test:Jung' was saved with 'Weiblich' only and has N=135 — more patients than its parent 'AMD Test' (149 AMD; AMD + Weiblich would be 73, as in round 2 where the AMD filter happened to be still set).

### UIR-COH-039

**Result: pass**

Short: P:Sub row has no 'Kohorte aufteilen'; dialog with parent + 'Aufteilen nach' (6 options), Quantile radios, 3 groups: < 68 81 / 68–76 76 / ≥ 77 88

Steps: 'Gespeicherte Suchen' → icons per row; green (oklch(0.596 0.145 163.2)) 'Kohorte aufteilen' on 'Checks Test' (mouse); 'Aufteilen nach' = Alter (form_input), Quantile, Anzahl Gruppen 3 (default).
Observed: 'AMD Test:Jung' row icons 'Als Unterkohorte aufteilen / Outcomes anzeigen / Kohorte „…“ laden / Löschen' (no 'Kohorte aufteilen'); plain rows have it. Dialog 'Kohorte aufteilen': 'Übergeordnete Kohorte' select (Checks Test, DR, AMD-Test, AMD Test), 'Aufteilen nach' (Geschlecht, Diagnose, Zentrum, Alter, Visus, Netzhautdicke (CRT)), for Alter 'Bereichsmodus' radios 'Quantile (gleich große Gruppen)' (checked) / 'Eigene Grenzwerte', 'Anzahl Gruppen' 3; Vorschau 'Checks Test:< 68 81 Fälle', 'Checks Test:68–76 76 Fälle', 'Checks Test:≥ 77 88 Fälle'.

### UIR-COH-040

**Result: pass**

Short: Geschlecht (default) → Vorschau 'Checks Test:Weiblich 135 Fälle', 'Checks Test:Männlich 110 Fälle' before confirm

Steps: split icon on 'Checks Test', 'Aufteilen nach' = Geschlecht (default).
Observed (before confirming): Vorschau 'Checks Test:Weiblich' / '135 Fälle', 'Checks Test:Männlich' / '110 Fälle'.

### UIR-COH-041

**Result: pass**

Short: Created P:Männlich/P:Weiblich follow P (Nach Name); load Weiblich → 135 + Weiblich ticked; Löschen Männlich → gone; DR by Diagnose → disabled

Steps: split 'Checks Test' by Geschlecht → 'Unterkohorten erstellen'; /cohort → 'Gespeicherte Suchen' → 'Nach Name'; clicked the load button of 'Checks Test:Weiblich'; 'Löschen' (mouse) on 'Checks Test:Männlich'; split dialog on 'DR' with 'Diagnose'.
Observed: Nach-Name order 'AMD Test', 'AMD Test:Jung', 'AMD-Test', 'Checks Test', 'Checks Test:Männlich', (centre sub-cohorts of UIR-COH-042), 'Checks Test:Weiblich', 'DR' — the P:… rows follow P; load button aria-label 'Kohorte „Checks Test:Weiblich“ laden' → 'Kohorte: 135 Fälle', 'Weiblich' ticked (= preview 135); Löschen → row gone (no confirm), 'Gespeicherte Suchen (12)'. DR by Diagnose: preview only 'DR:Diabetische Retinopathie 19 Fälle' + 'Mindestens zwei nicht-leere Gruppen erforderlich.', 'Unterkohorten erstellen' disabled (screenshot).

### UIR-COH-042

**Result: pass**

Short: URL ?tab=trajectories&cohorts=<2 ids>&compare=open, drawer M+W ticked, P unticked, toggles work; Zentrum: 4 of 6 preselected

Steps: 'Unterkohorten erstellen' for 'Checks Test' by Geschlecht; read URL and drawer; unticked P:Weiblich, ticked P, ticked P:Weiblich (mouse); repeated the split by Zentrum (6 centres).
Observed: URL `/analysis?tab=trajectories&cohorts=050eeff4-…,6ed95ff0-…&compare=open`, 'Verläufe' selected, drawer open with 'Checks Test:Männlich' and 'Checks Test:Weiblich' ticked, 'Checks Test' unticked, no checkbox disabled. Toggles: [P off, M on, W off] → [P on, M on, W off] → [P on, M on, W on]. Zentrum split: preview lists 6 sub-cohorts with 'Nur die ersten 4 Unterkohorten werden im Vergleich geöffnet.'; URL cohorts = 4; Aachen, Chemnitz, Greifswald, Leipzig ticked, Münster/Tübingen unticked (disabled because the maximum of 4 is reached).
Side observation: after the split the Verläufe single-view header reads 'Alle Patienten' and 'Aktive Kohorte: Alle Patienten · verglichen mit: …' although 'Alle Patienten' is not among the compared cohorts (cf. round-2 UIR-TRAJ-032).

### UIR-COH-043

**Result: pass**

Short: forscher1 Weiblich + age 60 (14) → Abmelden → login → nothing ticked, age empty, 35 Fälle

Steps: forscher1, /cohort, ticked 'Weiblich', age Min 60 ('Kohorte: 14 Fälle'); sidebar 'Abmelden'; logged in again as forscher1 in the same tab; /cohort.
Observed: 'Weiblich' unticked (0 ticked checkboxes), age Min empty, 'Kohorte: 35 Fälle' (unfiltered total).

### UIR-DEPLOY-002

**Result: not testable**

Short: Host checks (EMD.container, ~/EMD/settings.yaml, systemctl restart) not available locally; container runs without -e/--env

Not executed: step 1 inspects ~/.config/containers/systemd/EMD.container on the deployment host, step 2 edits ~/EMD/settings.yaml and restarts the systemd unit — not available for the local run container (tester on EMD-accept). Local evidence: the run container was started without -e/--env; `docker inspect` lists only the image's own variables (PATH, NODE_VERSION, YARN_VERSION, NODE_ENV); the inactivity behaviour was exercised via /data/settings.yaml in UIR-AUTH-020…022.

### UIR-DEPLOY-003

**Result: pass**

Short: Fresh volume: 7 seed users, 6 centre cards; /data has users.json, centers.json, settings.yaml, jwt-secret.txt, audit.db, feedback/

Steps (adapted): instead of emptying ~/EMD on the host, this run started the image with a new empty volume (`emd-registry-vol`) — the same first-start condition; logged in as admin; Verwaltung; Startseite; `docker exec emd-registry ls -A /data`.
Observed: Verwaltung listed 7 users admin, diz_manager, epidemiologe, forscher1, forscher2, kliniker, klinikleitung before any user was created (UIR-ADMIN-002, screenshot); Startseite (admin) 6 centre cards (UKA…UKT, UIR-AGG-019 screenshot); /data: audit.db (+ -shm/-wal), centers.json, cohort-hash-secret.txt, data.db (+ -shm/-wal), feedback/, jwt-secret.txt, sessions.db (+ -shm/-wal), settings.yaml, users.json. Host-path variant (~/EMD) → tester on EMD-accept.

### UIR-DEPLOY-005

**Result: not testable**

Short: Needs another machine; locally all requests same origin 127.0.0.1:3313, no CORS message

Not executed as specified (another machine). Locally: login, /api/auth/*, /api/fhir/* and all other recorded requests went to http://127.0.0.1:3313 (same origin as the SPA; see the network reads in UIR-ADMIN-024/026, UIR-DEPLOY-011); the console reads in this run showed no CORS error. Tester on EMD-accept.

### UIR-DEPLOY-008

**Result: pass**

Short: Both <script> tags have src and empty bodies; /theme-init.js 200; after removing emd-theme the menu shows 'System' checked; no CSP message

Steps: fetched '/' (view-source equivalent) and listed <script> tags; removed localStorage 'emd-theme', reloaded (session still valid), read resource timing, opened the 'Design' menu; read console messages (pattern CSP/Refused/EvalError).
Observed: `<script src="/theme-init.js">` and `<script type="module" crossorigin src="/assets/index-DZWVUPmH.js">`, both with empty bodies; '/theme-init.js' responseStatus 200; menu items 'Hell:false, Dunkel:false, System:true'; no 'Content Security Policy'/'Refused'/EvalError console message (only a recharts width/height warning).

### UIR-DEPLOY-009

**Result: review**

Short: First painted frame not capturable; theme-init.js loads before the bundle, html.dark + dark body after each reload

Not executable as specified: the tool cannot capture the first painted frame of a hard reload. Steps done: 'Design' → 'Dunkel'; two full reloads with screenshots; read classes.
Indirect evidence: index.html loads `/theme-init.js` synchronously before the module bundle (UIR-DEPLOY-008); after the reloads `html.dark`, localStorage emd-theme 'dark', body background oklch(0.18 0.012 255) and both screenshots dark. Visual judgement of 'no light flash' over five hard reloads → tester (round 2: operator confirmed no flash).

### UIR-DEPLOY-011

**Result: pass**

Short: emd-refresh HttpOnly, SameSite=Strict, Path=/api/auth/refresh; emd-csrf no HttpOnly, Path=/; invalid token → 4× 401, exactly one POST refresh 200, page OK

Steps: cookie attributes read from the Set-Cookie headers of a login made inside the container (`docker exec … node fetch /api/auth/login` as epidemiologe — the extension cannot read cookie flags); in the browser (forscher1) appended 'x' to sessionStorage emd-token, navigated Startseite → Kohortenbildung → Datenqualität (no API call triggered there: data cached) → case EM-UKA-0003.
Observed: 'emd-refresh=…; Max-Age=28800; Path=/api/auth/refresh; …; HttpOnly; SameSite=Strict'; 'emd-csrf=…; Max-Age=28800; Path=/; …; SameSite=Strict' (no HttpOnly). Network: 4 parallel GET /api/fhir/images/… 401 → exactly one POST /api/auth/refresh 200 → the 4 images 200; page stayed on /case/pat-uka-003 (h1 EM-UKA-0003, images shown), no redirect to /login.
Side observation (as in round 2): no Secure flag — image default refreshCookieSecure: false.

### UIR-DEPLOY-012

**Result: not testable**

Short: 127.0.0.1 is a secure context — plain-HTTP non-localhost behaviour not reproducible locally

Not executed: the run container is reached via 127.0.0.1 (a secure context for cookies), so the plain-HTTP non-localhost behaviour cannot be reproduced; tester on EMD-accept. Note: the image default has refreshCookieSecure: false (UIR-DEPLOY-011).

### UIR-DEPLOY-013

**Result: pass**

Short: Full loads of /analysis?tab=trajectories (Verläufe selected) and /case/pat-uka-003 (EM-UKA-0003): 200, no 404 text

Steps: opened /analysis?tab=trajectories by full navigation (reload); opened /case/pat-uka-003 by full navigation.
Observed: navigation responseStatus 200 both times; Verläufe tab aria-selected after load; case page h1 'EM-UKA-0003'; neither '404' nor 'No built frontend found' in the page.

### UIR-DEPLOY-014

**Result: pass**

Short: Individuelle Kurven + Streupunkte: 1466 SVG circles, 101 paths, 0 canvas, no CSP/EvalError, no 'plotly' in any loaded JS

Steps: (container) forscher1 → /analysis?tab=trajectories; 'Diagramm-Anzeige' → 'Individuelle Kurven' (already ticked) and 'Streupunkte' (mouse); counted canvas elements; read console; fetched every loaded JS resource (4) and searched for 'plotly'.
Observed: both options ticked; 1466 SVG circles and 101 paths drawn; 0 `<canvas>` (no WebGL); no console error/CSP/EvalError message; no loaded script contains 'plotly' (equivalent of the smoke check).

### UIR-DEPLOY-018

**Result: pass**

Short: CRT 410 saved → /data/settings.yaml 'criticalCrtUm: 410' immediately; after docker restart Einstellungen still 410 (restored 400)

Steps: admin, Einstellungen → CRT kritischer Schwellenwert 400 → 410 → 'Speichern' (banner); `docker exec emd-registry grep -n criticalCrt /data/settings.yaml` (host-file equivalent); `docker restart emd-registry` (healthz 1.21.2, same image sha256:6d98…36b1); Einstellungen again.
Observed: '20:  criticalCrtUm: 410' right after saving; after the restart the field shows 410. Restored to 400 afterwards (banner).

### UIR-DEPLOY-019

**Result: pass**

Short: Report submitted → /data/feedback/issue-…json; '1 gemeldete(s) Problem(e)' before and after restart; export contains it

Steps: 'Problem melden' (mouse) on Einstellungen, waited 3 s for the dialog, description 'Registry-Run Testmeldung (Z0 R3)', 'Absenden'; admin Einstellungen count; `docker exec … ls /data/feedback`; `docker restart emd-registry`; Einstellungen → 'Issues exportieren' (blob captured, download suppressed).
Observed: file issue-2026-12-09T23-45-09-729Z_05d0ee33.json; '1 gemeldete(s) Problem(e)' before (after a page reload) and after the restart; export 'emd-issues-2026-12-09.json' contains 'Registry-Run Testmeldung'.
Side observation: right after submitting, the count line on the open Einstellungen page still read '0 …' until the page was reloaded; the export file name again carries the UTC date (cf. UIR-COH-026).

### UIR-DEPLOY-020

**Result: pass**

Short: admin on Startseite; docker restart; click Kohortenbildung → /cohort, 245 Fälle, no login form

Steps: admin logged in, on Startseite; `docker restart emd-registry` until healthz ok; clicked 'Kohortenbildung' (mouse).
Observed: /cohort with 'Kohorte: 245 Fälle', no login form, URL unchanged.

### UIR-DEPLOY-021

**Result: pass**

Short: Dialog 'Version: v1.21.2'; label org.opencontainers.image.version '1.21.2'

Steps: opened 'Problem melden', waited 3 s, read the Version line; `docker inspect emd-registry --format '{{index .Config.Labels "org.opencontainers.image.version"}}'` (docker instead of podman).
Observed: dialog 'Problem melden / Seite: Einstellungen / Version: v1.21.2'; label '1.21.2' — identical version.

### UIR-DOCQ-001

**Result: pass**

Short: 0 presets → 'Zeitraum' → bar 'Zeitraum:' with 5 presets, button blue-tinted; again → bar gone

Steps: admin, /doc-quality; observed the header; clicked 'Zeitraum' twice (in-page clicks).
Observed: initially 0 preset buttons; after 1st click a bar 'Zeitraum:' with 'Letzte 3 Monate', 'Letzte 6 Monate', 'Letztes Jahr', 'Gesamter Zeitraum', 'Benutzerdefiniert'; 'Zeitraum' button background oklab(0.379 -0.011 -0.146 / 0.2) (blue tint) with blue text oklch(0.488 0.243 264.4) (dark theme); after 2nd click 0 presets.

### UIR-DOCQ-002

**Result: pass**

Short: Presets 1/2/53/245, active blue; custom pre-filled last 30 days, max today; 2024-12-10–2025-12-10: 100 < 245, Beobachtungen shrink with earlier Bis

Steps: admin, /doc-quality → Zeitraum; clicked the four presets; 'Benutzerdefiniert'; Von 2024-12-10, Bis 2025-12-10; then Bis 2025-06-10 (date inputs set in the page).
Observed: Grundgesamtheit 3 Monate 1, 6 Monate 2, Letztes Jahr 53, Gesamter Zeitraum 245; active preset background oklch(0.546 0.245 262.9) (blue). Benutzerdefiniert: Von 2026-11-10, Bis 2026-12-10 (last 30 days), both inputs max=2026-12-10 (today). Custom range: Grundgesamtheit 100 (< 245); Beobachtungen per centre UKA 839, UKT 732, UKL 102, UKC 190, UKG 95, UKM 84 vs 2117, 1957, 985, 1000, 1133, 979 for Gesamter Zeitraum; Bis → 2025-06-10: 468, 416, 79, 119, 79, 67 (shrink; Grundgesamtheit stays 100).
Side observation (as in round 2): in the custom range the overview card 'Vollzähligkeit' shows 100 % / 100 Patienten while the per-centre table shows Vollzähligkeit 3–12 % (see UIR-DOCQ-011).

### UIR-DOCQ-004

**Result: pass**

Short: 'Letzte 6 Monate' blue rounded badge; custom '2026-11-10 – 2026-12-10'; Gesamter Zeitraum → no badge

Steps: admin, /doc-quality → Zeitraum → 'Letzte 6 Monate'; 'Benutzerdefiniert'; 'Gesamter Zeitraum'.
Observed: badge span 'Letzte 6 Monate' (classes bg-blue-100/dark:bg-blue-900/40, rounded-full) inside the subtitle 'Benchmarking der Dokumentationsqualität über alle Zentren'; custom: '2026-11-10 – 2026-12-10'; Gesamter Zeitraum: no badge.

### UIR-DOCQ-007

**Result: pass**

Short: 'Grundgesamtheit: 245' above KPIs; UKA detail without it; '← Alle Zentren' → back

Steps: admin, /doc-quality; read above the KPI cards; selected UKA in the header dropdown (form_input); clicked '← Alle Zentren' (mouse).
Observed: 'Grundgesamtheit: 245'; in the UKA detail no 'Grundgesamtheit' text; after '← Alle Zentren' the line 'Grundgesamtheit: 245' is back, select 'Alle Zentren'.

### UIR-DOCQ-008

**Result: pass**

Short: Cards Vollzähligkeit / Vollständigkeit / Plausibilität / Gesamtbewertung; four ℹ texts each starting with the metric name

Steps: admin, /doc-quality (Alle Zentren); read the card titles and the ℹ title attributes (native tooltips).
Observed: 'Vollzähligkeit: Anteil der im gewählten Zeitraum aktiven Patient:innen (mit ≥1 Messwert) …', 'Vollständigkeit: Anteil der Beobachtungen im gewählten Zeitraum, die einen Messwert enthalten (nicht leer) …', 'Plausibilität: Anteil der Messwerte (Visus, CRT, Augeninnendruck) im gewählten Zeitraum, die innerhalb der definierten Plausibilitätsbereiche liegen.', 'Gesamtbewertung: gewichteter Gesamtscore aus Vollzähligkeit (40 %), Vollständigkeit (30 %) und Plausibilität (30 %).'

### UIR-DOCQ-009

**Result: pass**

Short: Tooltip 40/30/30 exact; UKA 14/90/100 → 62.6 ≈ card 63; UKL 25/100/100 → 70 = 70

Steps: admin, /doc-quality; read the Gesamtbewertung ℹ; opened centre details (UKA via header select, UKL via row) and computed the weighted score.
Observed: tooltip 'Gesamtbewertung: gewichteter Gesamtscore aus Vollzähligkeit (40 %), Vollständigkeit (30 %) und Plausibilität (30 %).'; UKA cards 14 / 90 / 100 / 63 → computed 62.6 (±1); UKL 25 / 100 / 100 / 70 → 70.
Side observation: under 'Letztes Jahr' the overview cards read Vollzähligkeit 100 %, Vollständigkeit 87 %, Plausibilität 100 % but Gesamtbewertung 58 % (0.4·100+0.3·87+0.3·100 = 96) — the overview Gesamtbewertung apparently averages the per-centre scores while the overview Vollzähligkeit does not (cf. UIR-DOCQ-011).

### UIR-DOCQ-010

**Result: pass**

Short: Each card: %, '245 Patienten' (14 px), description, progress bar, 'Zielwert: 80%'; no 'Schwellenwert'

Steps: admin, /doc-quality (Alle Zentren); inspected the four cards.
Observed: 'Vollzähligkeit 14% | 245 Patienten | Vollzähligkeit | Zielwert: 80%', 'Vollständigkeit 97% | 245 Patienten | Vollständigkeit (Ø) | Zielwert: 80%', 'Plausibilität 100% | 245 Patienten | Plausibilität (Ø) | Zielwert: 80%', 'Gesamtbewertung 65% | 245 Patienten | Gesamtbewertung (Ø) | Zielwert: 80%'; 'Patienten' text 14 px; width-styled progress bars; the word 'Schwellenwert' does not occur.

### UIR-DOCQ-011

**Result: review**

Short: Landing 14 % / 245 of 1775 = card 14 % / 245; Letztes Jahr 100 % / 53 — but per-centre Vollzähligkeit 0–10 % in the same view

Steps: admin Startseite DATENVOLLZÄHLIGKEIT; /doc-quality Gesamter Zeitraum 'Vollzähligkeit'; 'Letztes Jahr'; ℹ text.
Observed: landing '14 %' / '245 / 1775 Patienten'; card '14%' / '245 Patienten' (equal); Letztes Jahr '100%' / '53 Patienten' (≤ 245); ℹ '… Ohne Zeitfilter: Anteil an allen registrierten Patient:innen (inkl. noch ohne Messwerte) — gleiche Definition wie auf der Startseite. Zähler und Nenner folgen dem Zeitfilter.'
Review reason: the Expected holds, but under 'Letztes Jahr' the per-centre table shows Vollzähligkeit UKC 2 %, UKL 1 %, UKM 0 %, UKA 10 %, UKT 8 % while the overview card shows 100 % (screenshot) — same inconsistency as round 2 (round 2: T1 review → fail). Tester to judge.

### UIR-DOCQ-012

**Result: pass**

Short: Plausibilität 100 % → CRT max 300 → card 80 %, badges 78–82 % (from 100 %); restored 800

Steps: admin, /doc-quality Gesamter Zeitraum: Plausibilität card 100 %, all centre badges 100 %; /settings 'Plausibilitätsbereiche' → 'CRT Maximum (µm)' 800 → 300 → that section's 'Speichern' (banner 'Einstellungen gespeichert'); sidebar 'Dokumentationsqualität' (mouse); restored 800 afterwards (field 800, card back to 100 %).
Observed: card 80 %; badges UKL 79 %, UKC 82 %, UKM 78 %, UKG 79 %, UKA 81 %, UKT 80 %.

### UIR-DOCQ-015

**Result: pass**

Short: Row 1 → '← Alle Zentren / UKL' + 'Zentrumsdetails — UKL', select UKL; header select UKA → same panel for UKA

Steps: admin, /doc-quality (Alle Zentren); clicked the first table row (mouse; last cell 'Details →'); '← Alle Zentren'; UKA via the header dropdown (done in UIR-DOCQ-007).
Observed: '← Alle Zentren / UKL' + heading 'Zentrumsdetails — UKL', header select 'UKL'; back → 'Alle Zentren'; UKA → '← Alle Zentren / UKA', 'Zentrumsdetails — UKA' (UIR-DOCQ-007 screenshot).

### UIR-DOCQ-019

**Result: review**

Short: Header + 6 centre lines identical to table — but file 'doc-quality-report-2026-12-09.csv' at 00:5x on 10.12. local

Steps: admin, /doc-quality (Alle Zentren, Gesamter Zeitraum); 'Bericht exportieren' (content read from the Blob via hook; browser download suppressed).
Observed: name 'doc-quality-report-2026-12-09.csv'; line 1 '"Zentrum","Patienten","Beobachtungen","Vollzähligkeit (%)","Vollständigkeit (%)","Plausibilität (%)","Gesamtbewertung (%)"'; 6 lines UKL 45/985/25/100/100/70, UKC 45/1000/14/100/100/66, UKM 45/979/13/100/100/65, UKG 45/1133/11/100/100/64, UKA 35/2117/14/90/100/63, UKT 30/1957/11/91/100/62 — identical to the table badges.
Expected vs observed: Expected 'doc-quality-report-<today yyyy-mm-dd>.csv'; exported on 10.12.2026 shortly before 01:00 local (Europe/Berlin) the file carries 2026-12-09 — the UTC date (same as UIR-COH-026). Tester to judge.

### UIR-FEEDBACK-001

**Result: pass**

Short: Amber 'Problem melden' tab (message-square-plus) at right edge, 50 % height on 5 forscher1 + 3 admin pages; absent on /login

Steps: forscher1: /, /cohort, /analysis, /case/pat-uka-003, /quality; admin: /admin, /audit, /settings; logged out → /login (in-app navigation).
Observed on each authenticated page: button text 'Problem melden', icon lucide message-square-plus, background oklch(0.769 0.188 70.1) (amber), 0 px from the right edge, vertical centre at 50 % of the viewport; on /login no such button (login screenshots of UIR-AUTH-001).

### UIR-FEEDBACK-002

**Result: pass**

Short: Dialog preview data:image/png, 128 px high, cover / 50% 0%, natural 1612 px = <main> width; Analyse content without dialog

Steps: forscher1, /analysis; clicked 'Problem melden' (mouse); waited 3 s.
Observed: dialog image src 'data:image/png;base64,…', rendered height 128 px, object-fit cover / object-position '50% 0%' (top-cropped), natural size 1612×1025 ≈ the width of `<main>` (1622 px; sidebar excluded); the preview shows the Analyse charts without dialog or overlay (screenshot).

### UIR-FEEDBACK-003

**Result: pass**

Short: 'Seite: Analyse', 'Version: v1.21.2' (= deployed version); also on /analysis?tab=trajectories

Steps: forscher1, /analysis; 'Problem melden'; read the grey line; repeated on /analysis?tab=trajectories.
Observed: 'Seite: Analyse', 'Version: v1.21.2' in both cases. The registry text names 'v1.20.2' as an example; the expectation 'equals the deployed package version' holds for 1.21.2 (healthz).

### UIR-FEEDBACK-004

**Result: pass**

Short: 'Seite: Vollständige Fallansicht (pat-uka-003)', 'Seite: Kohortenbildung', 'Seite: /account'; Escape closes

Steps: forscher1 on /case/pat-uka-003, /cohort and /account (in-app navigation instead of row/chip clicks); opened the dialog each time (≥ 2.5 s, tab clicked in the page) and closed with Escape (keydown dispatched).
Observed: 'Seite: Vollständige Fallansicht (pat-uka-003)', 'Seite: Kohortenbildung', 'Seite: /account'; Escape closed the dialog each time.

### UIR-FEEDBACK-005

**Result: pass**

Short: Textarea focused, Absenden disabled; 'x' → enabled; empty → disabled; ' ' → disabled

Steps: forscher1 /analysis (instead of Startseite), opened the dialog (mouse); typed 'x' (real keys); Ctrl+A Delete; typed a space.
Observed: `document.activeElement` = the textarea (placeholder 'Was ist Ihnen aufgefallen? Was sollte verbessert werden?'), 'Absenden' disabled; after 'x' enabled; empty → disabled; ' ' (value length 1) → disabled.

### UIR-FEEDBACK-008

**Result: pass**

Short: Absenden → 0.1 s green circle-check-big + 'Problem wurde gemeldet. Vielen Dank!'; 2.1 s dialog gone

Steps: forscher1, /cohort, dialog (mouse), typed 'Testmeldung' (real keys), 'Absenden' (mouse), sampled every 100 ms for 3 s.
Observed: 0.1 s: success view with lucide circle-check-big (colour oklch(0.723 0.219 149.6), green, w-12 h-12) and 'Problem wurde gemeldet. Vielen Dank!'; 2.1 s: dialog removed (the later screenshot shows the page without dialog/overlay).

### UIR-FEEDBACK-010

**Result: fail**

Short: Export {issues:[…]}, last 'Exporttest' with page/user/timestamp/appVersion 1.21.2 — but no screenshot (case-page dialog has no preview)

Steps: forscher1 on /case/pat-uka-003 → 'Problem melden' (mouse) → 'Exporttest' → Absenden (a first attempt missed the button and closed the dialog without sending; repeated); admin → Einstellungen ('3 gemeldete(s) Problem(e)') → 'Issues exportieren' (Blob read via hook; download suppressed).
Observed: file 'emd-issues-2026-12-09.json' (UTC date, see UIR-COH-026), top-level key 'issues', 3 entries; last entry 'Exporttest': page 'Vollständige Fallansicht (pat-uka-003)', user 'forscher1', timestamp '2026-12-09T23:52:14.243Z', appVersion '1.21.2', keys id/timestamp/user/page/description/appVersion — **no screenshot**. The dialog on the case page showed no preview image at all (screenshot), while the entries from /cohort and /settings carry 'data:image/png;base64,…'.
Expected vs observed: Expected the case-page entry to carry a screenshot starting with 'data:image/png;base64,'; it has none. Same as rounds 1 and 2 (round 2: T1 confirmed fail, Z0-R1-D3). The 'disabled when 0' clause was not checked in this run.

### UIR-FEEDBACK-011

**Result: pass**

Short: EN: 'Report Issue', 'Page: Cohort Builder', 'Version: v1.21.2', 'Describe the issue:', 'Submit'; DE back

Steps: forscher1, /cohort; sidebar 'English'; read the tab; opened the dialog; read title, info line, label, placeholder, button; Escape; 'Deutsch'; reopened (clicks in the page).
Observed EN: tab 'Report Issue'; 'Report Issue | Page: Cohort Builder | Version: v1.21.2 | Describe the issue: | Submit', placeholder 'What did you notice? What should be improved?'. DE: tab 'Problem melden'; 'Problem melden | Seite: Kohortenbildung | Version: v1.21.2 | Beschreiben Sie das Problem: | Absenden'.

### UIR-LAND-002

**Result: not testable (tooling)**

Short: No DevTools network throttling via the extension; bundles load < 1 s locally

Not executed: the extension cannot set DevTools network throttling, and on the local container the bundles load in well under a second, so the 'Daten werden geladen...' state cannot be observed reliably (as in round 2). Tester with DevTools throttling.

### UIR-LAND-003

**Result: pass**

Short: forscher1: 'Willkommen, Anna Müller.' / 'Klinischer Demonstrator — Datenübersicht'

Steps: logged in as forscher1 (fresh session); read h1 and the line below.
Observed: h1 'Willkommen, Anna Müller.'; next line 'Klinischer Demonstrator — Datenübersicht' (same line for admin: 'Willkommen, System Administrator.').

### UIR-LAND-004

**Result: pass**

Short: DE 'Klinischer Demonstrator · Donnerstag, 10. Dezember 2026' (uppercase CSS); EN 'Clinical Demonstrator · Thursday, December 10, 2026'

Steps: admin, Startseite (DE); read the caption above 'Willkommen'; sidebar 'English'; read again; back to 'Deutsch'.
Observed: DE text 'Klinischer Demonstrator · Donnerstag, 10. Dezember 2026' rendered uppercase (text-transform uppercase); EN 'Clinical Demonstrator · Thursday, December 10, 2026' (today, local date).

### UIR-LAND-005

**Result: pass**

Short: 4 tiles: 6 / 6 online; 245 / FHIR-Bundles; 8.171 / LOINC-Beobachtungen; 129 / modalitätenübergreifend; EN '8,171'

Steps: admin (DE) Startseite; read the KPI row; switched to EN and read 'Total Measurements'.
Observed: exactly four tiles: '6 | Angeschlossene Zentren | 6 online', '245 | Pseudonymisierte Fälle | FHIR-Bundles', '8.171 | Messwerte gesamt | LOINC-Beobachtungen', '129 | OCT-Aufnahmen | modalitätenübergreifend'; EN '8,171 | Total Measurements'.

### UIR-LAND-007

**Result: pass**

Short: '14 %' + '245 / 1775 Patienten'; aria-valuenow 14; bar/percent coral oklch(0.72 0.16 25) (< 25 %)

Steps: admin Startseite; card 'DATENVOLLZÄHLIGKEIT'; inspected `role=progressbar`.
Observed: '14 %', '245 / 1775 Patienten'; aria-valuenow '14'; bar fill and percentage colour oklch(0.72 0.16 25) (coral, consistent with the < 25 % band; dark theme).

### UIR-LAND-008

**Result: pass**

Short: ℹ title 'Vollzähligkeit: Anteil der Patient:innen mit Daten im System an allen registrierten Patient:innen (inkl. noch ohne Messwerte). …'

Steps: admin (DE) Startseite; read the title attribute (native tooltip) of the ℹ right of 'DATENVOLLZÄHLIGKEIT'.
Observed: 'Vollzähligkeit: Anteil der Patient:innen mit Daten im System an allen registrierten Patient:innen (inkl. noch ohne Messwerte). Dieselbe Definition wird auf der …' (continues).

### UIR-LAND-009

**Result: pass**

Short: Header 'Kohortenbildung' → /cohort with 'Filterkriterien'

Steps: admin Startseite; clicked 'Kohortenbildung' (top right; click in the page).
Observed: URL /cohort, 'Filterkriterien' panel rendered.

### UIR-LAND-010

**Result: pass**

Short: Export disabled, opacity 0.5, not-allowed, title 'Funktion noch nicht verfügbar'; click → stays '/', no console error

Steps: admin Startseite; hovered and clicked 'Export' (mouse); read console errors.
Observed: button `disabled`, opacity 0.5, cursor not-allowed, title 'Funktion noch nicht verfügbar' (native tooltip); after the click URL '/'; no console error.

### UIR-LAND-016

**Result: pass**

Short: Weitermachen: 'Analyse / Analyse', 'EM-UKA-0001 / Datenqualität'; click → /quality list, no case selected

Steps: admin (fresh session) → Datenqualität → clicked case EM-UKA-0001 (detail) → Analyse → Startseite (sidebar); read 'Weitermachen'; clicked the EM-UKA-0001 entry (mouse).
Observed: rows 'Analyse' (sub 'Analyse') and 'EM-UKA-0001' (sub 'Datenqualität') as the two newest entries (2 rows); click → URL /quality, list view with the hint 'Fall auswählen, um Datenqualität zu prüfen' (no case selected).

### UIR-LAND-017

**Result: pass**

Short: forscher1 fresh session: 'WEITERMACHEN | Noch keine kürzlichen Aktivitäten', no entries

Steps: forscher1 fresh session (after logout); read 'Weitermachen'.
Observed: 'WEITERMACHEN | Noch keine kürzlichen Aktivitäten' and no entry rows.

### UIR-LAND-019

**Result: pass**

Short: Prüfen → /quality?therapy=breaker THERAPIESTATUS=Therapieabbrecher 184; /quality?crt=implausible CRT-WERT=Unplausibel (> 400 µm) 98

Steps: admin Startseite → 'Prüfen' on 'Therapie-Abbrecher'; back to /; 'Prüfen' on 'Unplausible CRT-Werte' (clicks in the page).
Observed: 1 URL /quality?therapy=breaker, filter panel shown with 'THERAPIESTATUS = Therapieabbrecher', '184 gefiltert / 245 Fälle' (= breaker cases, cf. UIR-COH-015); 2 URL /quality?crt=implausible, 'CRT-WERT = Unplausibel (> 400 µm)', '98 gefiltert / 245 Fälle'.

### UIR-LAND-020

**Result: pass**

Short: On /cohort Kohortenbildung active; Startseite click → '/', 'Willkommen…', Startseite 2 px teal bar, weight 600

Steps: admin, /cohort; compared sidebar entries; clicked 'Startseite' (in the page).
Observed on /cohort: Kohortenbildung font-weight 600, teal icon, highlighted background; Startseite 500. After the click: URL '/', h1 'Willkommen, System Administrator.'; Startseite: 2 px span oklch(0.72 0.12 195) (teal bar), teal icon, weight 600, background oklch(0.26 0.012 255); Kohortenbildung back to weight 500, grey icon (zoom).

### UIR-LAND-021

**Result: pass**

Short: DE 'ANGESCHLOSSENE ZENTREN UND STANDORTE', subtitle, green 'Alle aktiv'; EN 'CONNECTED CENTERS AND LOCATIONS', 'All live'

Steps: admin (DE) Startseite; read the centre tile header; switched to EN.
Observed: DE heading 'ANGESCHLOSSENE ZENTREN UND STANDORTE' (uppercase styling), subtitle 'Übersicht der verfügbaren Datengrundlage je Zentrum', badge 'Alle aktiv' (text oklch(0.85 0.09 145) on oklch(0.3 0.05 145), green, dark theme); EN 'CONNECTED CENTERS AND LOCATIONS', 'Overview of available data basis per center', 'All live'.

### UIR-NAV-001

**Result: pass**

Short: main.overflow-auto scrolled (top 118), aside stays at 0, 232 px, brand 'EyeMatics / KLINISCHER DEMONSTRATOR' + logo

Steps: forscher1 → /analysis?tab=trajectories; scrolled the content area with the mouse wheel (10 ticks); measured the aside.
Observed: main (flex-1 overflow-auto) scrollTop 118 after scrolling, aside top 0 before and after (sidebar does not move); aside width 232 px; brand 'EyeMatics' / 'KLINISCHER DEMONSTRATOR' with logo still visible ('CLINICAL DEMONSTRATOR' in EN, UIR-NAV-010).

### UIR-NAV-002

**Result: pass**

Short: forscher1/kliniker: Startseite, Kohortenbildung, Analyse, Datenqualität; admin/diz_manager/klinikleitung + 'Dokumentationsqualität'

Steps: read the 'Forschung' group as forscher1, kliniker, diz_manager, klinikleitung, admin (scripted logins).
Observed: forscher1 and kliniker: Startseite, Kohortenbildung, Analyse, Datenqualität; diz_manager, klinikleitung, admin: the same four + 'Dokumentationsqualität' as fifth entry.

### UIR-NAV-003

**Result: pass**

Short: /analysis: Analyse 600 + 2 px teal bar + teal icon + bg; others 500 grey; after Kohortenbildung the accent moves

Steps: forscher1, 'Analyse' active (/analysis); compared entries; clicked 'Kohortenbildung'.
Observed on /analysis: Analyse weight 600, 2 px bar oklch(0.72 0.12 195) (teal), teal icon; Startseite/Kohortenbildung weight 500, grey icon oklch(0.78 0.008 90). After the click: Kohortenbildung 600 + bar + teal icon + background oklch(0.26 0.012 255); Analyse back to 500, grey icon, transparent background.

### UIR-NAV-004

**Result: pass**

Short: No entry for forscher1/kliniker; 5th item for diz_manager, klinikleitung, admin → /doc-quality renders

Steps: forscher1, kliniker: inspected 'Forschung'; diz_manager, klinikleitung, admin: opened /doc-quality (in-app navigation).
Observed: no 'Dokumentationsqualität' for forscher1/kliniker; for the three quality roles it is the fifth item and /doc-quality renders (cards with 'Vollzähligkeit').

### UIR-NAV-005

**Result: pass**

Short: forscher1 (address bar) and kliniker → '/' with Startseite; diz_manager stays on /doc-quality

Steps: forscher1 → /doc-quality via the address bar (full load) and in-app; kliniker and diz_manager in-app.
Observed: forscher1 → '/' with KPI tiles ('Angeschlossene Zentren'), kliniker → '/' with 'Willkommen, Markus Fischer.'; diz_manager → URL stays /doc-quality and the page renders.

### UIR-NAV-006

**Result: pass**

Short: admin: 'Forschung' + 'Verwaltung' with Protokoll, Verwaltung, Einstellungen; forscher1/diz_manager: no second group

Steps: read the sidebar as admin, forscher1, diz_manager.
Observed: admin headings 'Forschung', 'Verwaltung' (CSS uppercase), entries after the research group: Protokoll, Verwaltung, Einstellungen; forscher1 and diz_manager: only 'Forschung', none of the three entries.

### UIR-NAV-009

**Result: pass**

Short: 'Fall nicht gefunden.' grey + blue 'Zurück'; Zurück → '/' Startseite

Steps: forscher1 Startseite (full load); address bar /case/unknown-id; clicked 'Zurück' (mouse).
Observed: 'Fall nicht gefunden.' (oklch(0.707 0.022 261.3), grey), 'Zurück' (oklch(0.546 0.245 262.9), blue), no error screen; Zurück → '/' with 'Willkommen, Anna Müller.'.

### UIR-NAV-010

**Result: pass**

Short: 'English' → Home/Cohort Builder/Analysis/Data Quality, CLINICAL DEMONSTRATOR, 'Deutsch', no reload; back

Steps: forscher1 (German); read the globe button; clicked it; clicked again (a window marker variable was set before to detect reloads).
Observed: label 'English'; after click: nav 'Home, Cohort Builder, Analysis, Data Quality', caption 'CLINICAL DEMONSTRATOR', button 'Deutsch', marker still present (no reload); second click: 'Startseite, Kohortenbildung, Analyse, Datenqualität', 'KLINISCHER DEMONSTRATOR', 'English'.

### UIR-NAV-014

**Result: review**

Short: Row 'FO | forscher1 | Researcher', title 'Konto' → /account 'Konto' — line beneath 'Anna Müller · Researcher' (not 'forscher1 · researcher')

Steps: forscher1; read the bottom sidebar row; title attribute; hovered and clicked it (mouse).
Observed: circle 'FO' on teal-tinted oklch(0.3 0.06 195) (dark theme), 'forscher1', 'researcher' (text-transform capitalize → 'Researcher'); title 'Konto'; click → /account, h1 'Konto', line beneath 'Anna Müller · Researcher'.
Expected vs observed: Expected 'forscher1 · researcher' beneath the heading; the page shows the display name and the capitalised role. Wording/intent judgement → tester (round 2: T1 review → pass).

### UIR-NAV-015

**Result: pass**

Short: Field on 4 pages; 'EM-UKA-0' → 35 options over nav, Down×2 + Enter → EM-UKA-0002, field empty; forscher1 'Kein Fall gefunden'; dark legible; audit without text

Steps: klinikleitung on Startseite, Kohortenbildung, Datenqualität, Analyse; on Analyse typed 'EM-UKA-0' (real keys), Down ×2, Enter; forscher1 entered 'EM-UKC-0'; admin read /api/audit/export. The UI was already in 'Dunkel', so steps 2 and 4 coincide (light mode not repeated).
Observed: field present on all four pages; listbox with 35 options, overflow-y auto, max-height 256 px, z-index 30, drawn over the sidebar navigation (screenshot); Down ×2 highlighted EM-UKA-0002 (aria-selected), Enter → /case/pat-uka-002, h1 'EM-UKA-0002', field empty. forscher1: 'Kein Fall gefunden'. Dark: input text oklch(0.95 …) on oklch(0.22 …), list background oklch(0.22 …), options light text, highlighted option on oklch(0.26 …). Audit: 'case_search' events with filter {queryLength, matchCount} only (e.g. 8/35, 8/0, 11/1) — no typed text in body or query.

### UIR-QUAL-001

**Result: pass**

Short: Alle 245 / 'Ungeprüft 244 / 245' → DR: 19, 19 rows, tiles '/ 19' → Alle Fälle 245 restored

Steps: admin, /quality; read Grundgesamtheit/count; 'Kohorte' → saved search 'DR' (select set in the page); read list and tiles; 'Alle Fälle' again.
Observed: 245 / '245 Fälle', tiles 'Ungeprüft 244 / 245', 'In Bearbeitung 1 / 245', 'Geprüft 0 / 245'; DR: Grundgesamtheit 19, '19 Fälle', 19 rows (EM-UKA-0005, EM-UKA-0007, EM-UKA-0008 …), tiles 'Ungeprüft 19 / 19', 'In Bearbeitung 0 / 19', 'Geprüft 0 / 19'; Alle Fälle → 245 / '245 Fälle'.

### UIR-QUAL-002

**Result: pass**

Short: Alle Fälle: hint, no checkbox; DR: 6 checks; CRT>400 unticked persists over reload, EM-UKA-0005 0 CRT rows; re-tick → 4 rows

Steps: /quality 'Alle Fälle' → checklist card; 'Kohorte' = DR; unticked 'CRT > 400 µm (kritisch)'; opened EM-UKA-0005 (CRT 449/441/423/426 µm); reloaded (full load); reselected DR; opened EM-UKA-0005; re-ticked.
Observed: Alle Fälle: no checkbox, hint 'Wählen Sie oben eine Kohorte, um deren Qualitätsprüfungen zu konfigurieren.'; DR: 'Kein Visus dokumentiert', 'Keine CRT dokumentiert', 'Keine Injektionen dokumentiert', 'CRT > 400 µm (kritisch)', 'Visus < 0.1 (kritisch)', 'Sprung > 0.3' (all ticked). After reload the CRT check is still unticked and EM-UKA-0005 shows 0 rows with 'auffällig: CRT > 400 µm'; after re-ticking immediately 4 such rows (screenshot: re-ticked state).

### UIR-QUAL-004

**Result: pass**

Short: 245 → 3 Monate 1 (/ 1) → custom Jan 2024 72 (/ 72) → Gesamter Zeitraum 245

Steps: /quality (Alle Fälle); Zeitraum 'Letzte 3 Monate'; 'Benutzerdefiniert' Von 2024-01-01 Bis 2024-01-31; 'Gesamter Zeitraum'.
Observed: start 245, 'Ungeprüft 244 / 245', 'In Bearbeitung 1 / 245', 'Geprüft 0 / 245'; 3 Monate: 1 and denominators '/ 1'; custom: 72 and '/ 72'; Gesamter Zeitraum: 245 restored.

### UIR-QUAL-008

**Result: pass**

Short: 'EM-UKC-001' → EM-UKC-0010…0019, '10 gefiltert / 245 Fälle'; cleared → '245 Fälle'

Steps: /quality; entered 'EM-UKC-001' into 'Pseudonym suchen...'; cleared it (values set in the page).
Observed: only EM-UKC-0010 … EM-UKC-0019 remain, line '10 gefiltert / 245 Fälle'; cleared → '245 Fälle', 245 rows.

### UIR-QUAL-003

**Result: review**

Short: Visus 0.5: 0.39 row 'auffällig' but annotation 'Visus < 0.1'; restore → Offen. Breaker 60 not savable ('Unterbrecher … kleiner als Abbrecher')

Steps: admin /settings: 'Visus kritischer Schwellenwert' 0.1 → 0.5 ('Klinische Schwellenwerte' → Speichern) and 'Therapieabbrecher-Schwellenwert (Tage)' 365 → 60 ('Speichern' of the therapy card); /quality, Kohorte DR, case EM-UKA-0007 (Visus values incl. 0.22–0.39); restored 0.1 / 365 and repeated.
Observed: Visus 0.5 saved (GET /api/settings criticalVisus: 0.5): row 0.39 'auffällig' with annotation 'auffällig: Visus < 0.1'; rows 0.27/0.22/0.24 were 'auffällig' because of 'Sprung > 0.3'. After restoring 0.1 the 0.39 row is 'Offen' again. Therapieabbrecher 60: not saved — the card shows 'Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.' and therapyBreakerDays stays 365 (interrupter 120), so the header kept 'Therapieunterbrecher (291d)'.
Expected vs observed / review reasons: (1) the procedure's breaker value 60 is rejected by the app's own validation (would require lowering the interrupter threshold first) — procedure ambiguity; (2) the visus annotation text keeps 'Visus < 0.1' at threshold 0.5 (cf. the badge-label observation in UIR-CASE-027). Same as round 2 (T1: review → fail because of (2)). Tester to judge.

### UIR-QUAL-006

**Result: pass**

Short: epidemiologe: 3 chips only; Aachen+Chemnitz → 'ZENTRUM 2', 80 gefiltert / 125, only those centres; Zurücksetzen → 'Alle Zentren', 125 (UKA/UKC/UKG)

Steps: epidemiologe (UKA, UKC, UKG), /quality → funnel 'Filterkriterien' (mouse); under 'Zentrum' clicked Aachen, then Chemnitz; 'Zurücksetzen'.
Observed: chips only for the three assigned centres; after two chips heading 'ZENTRUM 2 | Zurücksetzen', list centres only Aachen (35) and Chemnitz (45), '80 gefiltert / 125 Fälle'; after reset 'ZENTRUM | Alle Zentren', '125 Fälle', centres Aachen 35 / Chemnitz 45 / Greifswald 45 (no other centre).

### UIR-QUAL-011

**Result: pass**

Short: UB sky (title 'Therapieunterbrecher – 289 Tage …'), AB slate (title 'Therapieabbrecher – 1034 Tage …'); interrupter 30 → UB 54 → 55; restored 120

Steps: /quality (defaults 120/365, dark mode); read UB/AB badges and titles; admin /settings 'Therapieunterbrecher-Schwellenwert (Tage)' = 30 → Speichern (banner) → /quality; restored 120.
Observed: UB text oklch(0.901 0.058 230.9) on translucent blue oklab(0.391 -0.044 -0.079 / 0.6) (sky), title 'Therapieunterbrecher – 289 Tage ohne Behandlung'; AB text oklch(0.968 …) on oklch(0.446 0.043 257.3) (slate), title 'Therapieabbrecher – 1034 Tage ohne Behandlung'; neither amber nor red. Counts UB 54 / AB 184 → at 30 days UB 55 / AB 184 (one more UB). Light-mode colours not re-checked in this item.

### UIR-QUAL-012

**Result: pass**

Short: Full loads: panel open; crt → 'Unplausibel (> 400 µm)'; flagged → Prüfstatus 'In Bearbeitung'; breaker → 'Therapieabbrecher'

Steps: opened /quality?crt=implausible, /quality?status=flagged, /quality?therapy=breaker by full navigation, without clicking the funnel.
Observed: filter panel open in each case; selects: crt → CRT-WERT 'Unplausibel (> 400 µm)'; flagged → PRÜFSTATUS 'In Bearbeitung'; breaker → THERAPIESTATUS 'Therapieabbrecher'.

### UIR-QUAL-015

**Result: pass**

Short: Hint 'Fall auswählen …' → row click → header card + active 'Zu prüfende Messwerte' with Parameter, Datum, Wert, Status, Annotation, Aktion

Steps: /quality?therapy=breaker; read the right column; clicked the first case row (EM-UKA-0002).
Observed: hint 'Fall auswählen, um Datenqualität zu prüfen' before; afterwards header card 'EM-UKA-0002' and the card with the active tab 'Zu prüfende Messwerte' (bottom border oklch(0.546 0.245 262.9), blue) and table header 'Parameter, Datum, Wert, Status, Annotation, Aktion'.

### UIR-QUAL-016

**Result: pass**

Short: As UIR-LAND-016: Weitermachen 'EM-UKA-0001 / Datenqualität' → /quality without query, no case selected

Steps: as UIR-LAND-016 (admin clicked EM-UKA-0001 on /quality, then Startseite, clicked the entry).
Observed: Weitermachen entry 'EM-UKA-0001' with sub-label 'Datenqualität'; click → URL /quality without query parameters, no case pre-selected.

### UIR-QUAL-017

**Result: pass**

Short: EM-UKG-0003 header: Fortschritt 0 / 17, 86 Alter, Diagnose, Zentrum, Therapieabbrecher (1384d), Messwerte 17, hint, exclude button; tooltip text exact

Steps: /quality → EM-UKG-0003; read the top card; read the 'Vollständige Fallansicht' tooltip (aria-describedby element); the button's navigation was exercised in UIR-CASE-002.
Observed: 'EM-UKG-0003 | Vollständige Fallansicht | Fortschritt: 0 / 17 beurteilt | 86 Alter | Diagnose: E78.0, I25.1, AMD | Zentrum: Universitätsklinikum Greifswald | Therapieabbruch/-unterbrechung: Therapieabbrecher (1384d) | Messwerte gesamt: 17 | In der vollständigen Fallansicht können Sie diesen Fall mit einer Kohorte vergleichen. | Von Analysen ausschließen'; tooltip 'Einzelfallansicht mit Verläufen und Vergleich mit einer Kohorte öffnen'; the button opens /case/<id> with the same pseudonym (UIR-CASE-002: EM-UKA-0003).
Side observation: 'Fortschritt: 0 / 17' although one of its values carries the open flag of UIR-COH-017.

### UIR-QUAL-018

**Result: pass**

Short: Breaker case 'Therapieabbrecher (1034d)' slate (1034 > 365); unbadged EM-UKC-0029 'Aktiv' green

Steps: /quality?therapy=breaker → first case (EM-UKA-0002); a case without list badge (EM-UKC-0029, filters reset).
Observed: 'Therapieabbrecher (1034d)' text oklch(0.968 …) on oklch(0.446 0.043 257.3) (slate), 1034 > 365; EM-UKC-0029 'Therapieabbruch/-unterbrechung: Aktiv' with 'Aktiv' oklch(0.627 0.194 149.2) (green).

### UIR-QUAL-020

**Result: pass**

Short: EM-UKA-0002 tab 'OCT-Aufnahmen 2' → viewer 'OCT-Aufnahmen (2)', 2 thumbnails; back → table (19 rows)

Steps: /quality?therapy=breaker → EM-UKA-0002; tab 'OCT-Aufnahmen'; tab 'Zu prüfende Messwerte'.
Observed: tab label 'OCT-Aufnahmen 2'; viewer heading 'OCT-Aufnahmen (2)', 2 thumbnails + main image; switching back shows the measurement table (19 rows).

### UIR-QUAL-013

**Result: pass**

Short: EM-UKC-0008 excluded: unticked → absent, '244 gefiltert / 245 Fälle'; ticked → row opacity 0.5 + red ban icon; header 'Ausgeschlossen'

Steps: excluded EM-UKC-0008 (UIR-QUAL-019); funnel → unticked 'Ausgeschlossene anzeigen'; ticked again.
Observed: off: row absent, '244 gefiltert / 245 Fälle'; on: row present, its button has class opacity-50 (opacity 0.5) and a lucide ban icon oklch(0.704 0.191 22.2) (red); detail header shows the red 'Ausgeschlossen' badge (screenshot).

### UIR-QUAL-019

**Result: pass**

Short: Exclude EM-UKC-0008 → red 'Ausgeschlossen', button 'In Analysen einschließen', tile 0 → 1, /cohort 244; include → tile 0, 245

Steps: /cohort total 'von 245 Gesamtfällen'; /quality → EM-UKC-0008 → 'Von Analysen ausschließen' (mouse); /cohort; back, 'In Analysen einschließen'.
Observed: header badge 'Ausgeschlossen' (text oklch(0.577 0.245 27.3) on light red), button text 'In Analysen einschließen', tile 'Ausgeschlossene Fälle' 0 → 1; /cohort 'von 244 Gesamtfällen'; after including: tile 0, /cohort 245.

### UIR-QUAL-021

**Result: pass**

Short: EM-UKA-0001 'Alle 70 / Nur auffällige 5 / Offen 70': 5 auffällig rows; 70 (65 Offen + 5 auffällig); 70; active chip inverted

Steps: /quality?crt=implausible (full load) → first case EM-UKA-0001; clicked 'Nur auffällige', 'Offen', 'Alle' (clicks in the page).
Observed: chips 'Alle 70', 'Nur auffällige 5', 'Offen 70'; 'Nur auffällige' 5 rows, all 'auffällig'; 'Offen' 70 rows (65 Offen + 5 auffällig, nothing judged yet); 'Alle' 70. Active chip background white, inactive oklch(0.278 …) (dark mode — the inverted equivalent of 'dark').

### UIR-QUAL-023

**Result: pass**

Short: CRT 412 µm row amber-tinted, 'auffällig' + 'auffällig: CRT > 400 µm'; IVOM 'fehlt' clause not observable (all cases have injections)

Steps: /quality?crt=implausible → EM-UKA-0001; looked at CRT rows > threshold; a case without injections was not searched again.
Observed: row 'Central retinal thickness | 2023-12-10 | 412 µm | auffällig | auffällig: CRT > 400 µm | Bestätigen', row background amber-tinted oklab(0.414 0.078 0.080 / 0.1). Step 3 not executable with this seed: in round 2 all 245 cases were found to contain intravitreal injections (Procedure 36189003), so no 'IVOM … fehlt' row can appear (seed unchanged).

### UIR-QUAL-024

**Result: pass**

Short: Legend ℹ: 'Noch nicht geprüft.' / 'Wert wurde als korrekt bestätigt.' / 'Vom System als auffällig erkannt …'

Steps: /quality → EM-UKA-0001; read the legend pills under the table and their ℹ titles.
Observed: Offen → 'Noch nicht geprüft.'; bestätigt → 'Wert wurde als korrekt bestätigt.'; auffällig → 'Vom System als auffällig erkannt (Schwellenwert über-/unterschritten oder Wert fehlt) – no…'. Row pills seen across cases: Offen, auffällig, bestätigt (UIR-QUAL-026), Unplausibel annotation (UIR-COH-017).

### UIR-QUAL-022

**Result: pass**

Short: Header Parameter…Aktion; Aktion x 1651 px and widths 200,120,100,140,281,140 identical before/after confirm + 'Sonstiger Fehler'

Steps: /quality → EM-UKC-0004; read header; recorded Aktion x and column widths for every row; 'Bestätigen' on a clean row (2024-03-20); 'Fehler melden' → 'Sonstiger Fehler' on another (2024-07-29) (clicks/select set in the page).
Observed: header 'Parameter | Datum | Wert | Status | Annotation | Aktion'; before and after: Aktion cell x 1651 px, column widths 200,120,100,140,281,140 for every row (judged and flagged rows included).

### UIR-QUAL-025

**Result: fail**

Short: 0 / 24 → two confirmations → 4 / 24 (twin rows same date also confirmed); Duplikat flag → still 4 / 24

Steps: /quality → EM-UKC-0004 ('Fortschritt: 0 / 24'); 'Bestätigen' on 'Visual acuity 2024-03-20 0.28' and '2024-04-24 0.27'; flag 'Visual acuity 2024-06-16 0.29' with 'Duplikat'.
Observed: after the two confirmations 'Fortschritt: 4 / 24'; rows 'Visual acuity 2024-03-20 0.38' and '2024-04-24 0.36' (rows with the same parameter and date but different values, presumably the other eye) became 'bestätigt' as well. After the flag: still 4 / 24 (the 2024-06-16 0.38 twin row also got 'Duplikat').
Expected vs observed: Expected +2; observed +4 because each confirmation also judges a second row with the same parameter+date. Same as round 2 (T1 confirmed fail).

### UIR-QUAL-026

**Result: pass**

Short: Title 'Bestätigen' + explanation box (hover/aria-describedby); → green 'bestätigt', only reset icon; survives reload; reset → Offen + both buttons

Steps: EM-UKC-0004, row 'Visual acuity 2024-12-19 0.27'; hovered 'Bestätigen' (mouse); clicked; reloaded and reselected; clicked the reset icon (title 'Zurücksetzen').
Observed: native title 'Bestätigen' and explanation box 'Markiert diesen Messwert als geprüft und korrekt. Die Markierung gilt nur für Ihr Benutzerkonto. Die Daten im Quellsystem werden nicht verändert.' (visible on hover, zoom; also the aria-describedby text, i.e. on focus); after click Status 'bestätigt' (oklch(0.527 0.154 150.1), green), Aktion only 'Zurücksetzen'; after reload still 'bestätigt'; reset → 'Offen' with 'Bestätigen' / 'Fehler melden'.

### UIR-QUAL-029

**Result: pass**

Short: Dialog 'Fehler kennzeichnen' with Parameter/Wert, 'Bitte auswählen...', submit disabled until chosen; 5 options; Duplikat → Annotation + log entry

Steps: EM-UKC-0004 → flag icon on 'Visual acuity 2024-06-16'; read dialog; chose 'Duplikat'; submitted; expanded the log.
Observed: 'Fehler kennzeichnen | Parameter: Visual acuity (2024-06-16) | Wert: 0.29 decimal | Fehlerart | Bitte auswählen...'; submit disabled before / enabled after choosing; options 'Unplausibler Wert', 'Fehlender Wert', 'Duplikat', 'Formatfehler', 'Sonstiger Fehler'; Annotation 'Duplikat'; log 'Visual acuity (2024-06-16) — als Fehler markiert · Duplikat' / 'gemeldet von admin · 10.12.2026'. (The twin row of the same date also received 'Duplikat', see UIR-QUAL-025.)

### UIR-QUAL-030

**Result: pass**

Short: 'Sonstiger Fehler' red badge, white-space normal; unflagged '—'; widths unchanged — window narrowing not done

Steps: EM-UKC-0004, flag → 'Sonstiger Fehler' on 'Visual acuity 2024-07-29'; read Annotation cells.
Observed: badge 'Sonstiger Fehler' colour oklch(0.808 0.114 19.6) (red), white-space normal (can wrap); unflagged rows '—'; column widths unchanged, Aktion cell not overlapped (UIR-QUAL-022). Narrowing the window to ~1100 px was not done (no resize in this run) — the wrap itself not observed.

### UIR-QUAL-031

**Result: pass**

Short: 2024-09-27 Duplikat + Bestätigen → 'bestätigt | Duplikat'; other confirmed row '—'; log 'als korrekt bestätigt · Duplikat'

Steps: EM-UKC-0004 row 'Visual acuity 2024-09-27': flag 'Duplikat', 'Bestätigen'; another clean row confirmed earlier (2024-04-24); expanded the log.
Observed: row 2024-09-27 Status 'bestätigt', Annotation 'Duplikat'; row 2024-04-24 Annotation '—'; log 'Visual acuity (2024-09-27) — als korrekt bestätigt · Duplikat'.

### UIR-QUAL-032

**Result: fail**

Short: Two entries, but confirmation lands on 'Formatfehler' (later flag) and 'Duplikat' stays 'als Fehler markiert'; heading counts whole case (7)

Steps: EM-UKC-0004 row 'Visual acuity 2024-11-20': flag 'Duplikat', flag 'Formatfehler', 'Bestätigen'; expanded the log.
Observed: two entries for the parameter: 'Visual acuity (2024-11-20) — als korrekt bestätigt · Formatfehler' and 'Visual acuity (2024-11-20) — als Fehler markiert · Duplikat'; row Annotation shows only 'Formatfehler'; heading count (whole case) '7 Einträge'.
Expected vs observed: Expected 'als korrekt bestätigt · Duplikat' and still 'als Fehler markiert · Formatfehler', heading '2 Einträge'; the confirmation was applied to the later flag (Formatfehler) instead. Same as round 2 (T1 withdrew it → pass: 'log is the protocol of the actions'); tester to decide.

### UIR-QUAL-028

**Result: review**

Short: Bulk: 61 confirmed, 5 auffällig kept, 4 value-less findings stay Offen; flag clause invalid (flag landed on a stale row of EM-UKC-0004 — see side finding)

Steps: /quality (in-app, after working on EM-UKC-0004) → EM-UKA-0001 (Fortschritt 0 / 70); flagged the first 'Offen' visus row 'Duplikat'; clicked 'Alle sichtbaren (unbeurteilten, unauffälligen) als bestätigt'; then re-read EM-UKA-0001 after a full page load.
Observed (fresh load): 70 rows — 61 bestätigt, 5 auffällig (kept), 4 Offen: 'Anterior/Posterior segment examination 2023-12-10 —' and '… 2026-02-22 —' (value-less finding rows); 'Fortschritt: 61 / 70'.
Review reasons: (1) as in round 2 (T1: review → fail) the value-less finding rows were not confirmed — tester to judge whether they count as 'clean'; (2) the flag step is not valid in this run: the table showed 81 rows, the flagged row 'Visual acuity 2024-06-16 0.29' belonged to EM-UKC-0004 (see side finding below), so 'flagged row is confirmed but keeps Duplikat' was not observed for EM-UKA-0001.
**Side observation — candidate finding (reproduced):** on /quality, after opening EM-UKA-0001, then EM-UKC-0004, then EM-UKA-0001 again in the same page (list clicks), the measurement table of EM-UKA-0001 shows 81 rows: the 70 own rows plus 11 rows of EM-UKC-0004 (its flagged/confirmed visus rows and CRT/IOP rows, screenshot `registry-run/side-quality-stale-rows.jpg`) while the header still reads 'Fortschritt: … / 70'. A full page load shows the correct 70 rows. Actions on such leaked rows are stored under the *currently selected* case: GET /api/data/quality-flags afterwards lists 'pat-uka-001 | Visual acuity (2024-06-16) | Duplikat | open' — a parameter/date that belongs to EM-UKC-0004 — which is why EM-UKA-0001 now appears under ?status=flagged ('In Bearbeitung') without a visible flagged row. Tester to reproduce by hand.
Side observation: the stored flags of EM-UKA-0001 use two spellings of the same parameters ('Visual acuity …' from single confirmations vs 'Visual Acuity …' / 'Intraocular Pressure …' from the bulk confirmation).

### UIR-QUAL-009

**Result: pass**

Short: Prüfstatus 'Geprüft' → EM-UKC-0006 + EM-UKC-0010 (circle-check), '2 gefiltert / 245 Fälle' = tile 'Geprüft 2 / 245'

Steps: (run after UIR-QUAL-037/035 had marked EM-UKC-0010 and EM-UKC-0006 as reviewed — order deviation needed for a non-empty result) /quality (full load) → funnel → 'Prüfstatus' = Geprüft.
Observed: EM-UKC-0006 and EM-UKC-0010, both icon lucide circle-check; '2 gefiltert / 245 Fälle'; tile 'Geprüft 2 / 245'.

### UIR-QUAL-014

**Result: pass**

Short: Geprüft (2) → 'quality-review-2026-12-10.csv' with Prüfstatus/Therapie…/Ausgeschlossen, 2 rows; empty list → disabled, no download

Steps: Prüfstatus = Geprüft (2 cases); 'CSV exportieren' (Blob via hook; browser download suppressed); entered 'xyzxyz' into 'Pseudonym suchen...' and clicked the button.
Observed: 'quality-review-2026-12-10.csv' (local and UTC date coincide at this time), header '"Pseudonym","Zentrum","Alter","Diagnose","Prüfstatus","Therapieabbruch/-unterbrechung","Ausgeschlossen"', 2 data rows (EM-UKC-0006, EM-UKC-0010). Empty list ('0 gefiltert / 245 Fälle'): button disabled, opacity 0.5, a click produced no blob.

### UIR-QUAL-034

**Result: pass**

Short: EM-UKC-0007: 'Fallstatus & Prüfprotokoll 2 Einträge', '… als korrekt bestätigt' / '… als Fehler markiert · Fehlend', 'gemeldet von admin · date', read-only footer

Steps: /quality (fresh load) → EM-UKC-0007; flagged 'Visual acuity 2022-02-06' as 'Fehlender Wert'; confirmed 'Intraocular pressure 2022-02-06'; expanded the log.
Observed: heading 'Fallstatus & Prüfprotokoll 2 Einträge'; 'Intraocular pressure (2022-02-06) — als korrekt bestätigt' and 'Visual acuity (2022-02-06) — als Fehler markiert · Fehlend', each 'gemeldet von admin · 10.12.2026'; footer 'Nur-Lese-Protokoll. Beurteilung erfolgt ausschließlich oben in der Messwert-Liste.'; only button 'Als geprüft markieren' (no edit/delete on entries).

### UIR-QUAL-035

**Result: pass**

Short: EM-UKC-0006: Ungeprüft 240 → 239, Geprüft 1 → 2, circle → circle-check, 'Prüfung aufheben', survives reload, Geprüft filter lists it; aufheben reverts

Steps: /quality; EM-UKC-0006 (icon lucide circle, unreviewed); expanded the log card; 'Als geprüft markieren'; reloaded; Prüfstatus = Geprüft; reselected, 'Prüfung aufheben'.
Observed: tiles Ungeprüft 240 → 239, Geprüft 1 → 2; row icon circle-check; button 'Prüfung aufheben'; after reload unchanged; Geprüft filter lists EM-UKC-0006 (with EM-UKC-0010); after 'Prüfung aufheben' Ungeprüft 240, Geprüft 1, icon circle, button 'Als geprüft markieren'.

### UIR-QUAL-037

**Result: pass**

Short: Rows: icon + mono pseudonym + centre; EM-UKC-0010 selected blue tint; circle → amber clock after flag → green check after marking

Steps: /quality list; clicked EM-UKC-0010 (fresh case; EM-UKC-0004 was already flagged); flagged a value 'Duplikat'; expanded the log and 'Als geprüft markieren'.
Observed: rows show icon, pseudonym (JetBrains Mono) and centre name (e.g. 'EM-UKC-0004 | AB | Universitätsklinikum Chemnitz'); selected row background oklab(0.379 … / 0.2) (blue tint); icon lucide circle (grey oklch(0.872 0.01 258.3)) → lucide clock oklch(0.769 0.188 70.1) (amber) after the flag → lucide circle-check oklch(0.723 0.219 149.6) (green) after marking.
State: EM-UKC-0010 stays 'geprüft'.

### UIR-QUAL-027

**Result: pass**

Short: EM-UKG-0003: 3 cards; all 17 rows only 'Bestätigen' + 'Fehler melden'; no Behoben button/select; log read-only with only 'Als geprüft markieren'

Steps: /quality?status=flagged (full load) → EM-UKG-0003; counted the detail cards and the Aktion buttons; expanded 'Fallstatus & Prüfprotokoll'.
Observed: list EM-UKA-0001, EM-UKC-0004, EM-UKC-0007, EM-UKG-0003; cards 'EM-UKG-0003' (header), 'Zu prüfende Messwerte', 'Fallstatus & Prüfprotokoll'; all 17 rows with buttons 'Bestätigen' + 'Fehler melden' (title); no 'Behoben' button, 0 selects in the table; log: '1 Einträge', 'Visual acuity (2022-03-02) — als Fehler markiert · Unplausibel', 'gemeldet von admin · 10.12.2026', footer 'Nur-Lese-Protokoll. Beurteilung erfolgt ausschließlich oben in der Messwert-Liste.' and only the 'Als geprüft markieren' button. Judged-row reset icon: see UIR-QUAL-026.

### UIR-QUAL-033

**Result: pass**

Short: PUT flag {pat-ukc-0005, 'Visual acuity (2023-12-21)', corrected, resolved} → 200; row 'Behoben' blue, Wert struck through, italic upstream note

Steps: admin bearer token: GET /api/data/quality-flags ({qualityFlags:[73]}) → PUT with the existing list + {caseId 'pat-ukc-0005', parameter 'Visual acuity (2023-12-21)', errorType 'corrected', status 'resolved'} → 200 (74 flags afterwards); reloaded /quality, clicked EM-UKC-0005.
Observed: row 'Visual acuity | 2023-12-21 | 0.38 decimal | Behoben | im Quellsystem korrigiert — Wert im Quell-EHR berichtigt'; pill colour oklch(0.488 0.243 264.4) (blue); Wert text-decoration line-through; annotation italic.

### UIR-SET-001

**Result: pass**

Short: forscher1: no Einstellungen/Protokoll/Verwaltung, /settings → '/'; admin: entry present, /settings 'Einstellungen'

Steps: forscher1: sidebar; /settings (in-app navigation); admin: /settings via sidebar.
Observed: forscher1 sidebar Startseite, Kohortenbildung, Analyse, Datenqualität; /settings → '/' ('Willkommen, Anna Müller.'), no settings page. Admin: 'Einstellungen' entry present, /settings h1 'Einstellungen'.

### UIR-SET-002

**Result: pass**

Short: 'settings.yaml' with twoFactorEnabled, therapy…, dataSource, outcomes, auth, thresholds, plausibility, server, stubs; values = UI; footer text exact

Steps: admin /settings → 'YAML exportieren' (Blob via hook; browser download suppressed); read the page bottom.
Observed: file 'settings.yaml'; top-level keys twoFactorEnabled, therapyInterrupterDays, therapyBreakerDays, (one more key), dataSource, outcomes, auth, thresholds, plausibility, server, stubs; values twoFactorEnabled: false, therapyInterrupterDays: 120, dataSource type: local, criticalCrtUm: 400, crtMax: 800 = displayed values (120/400/800); footer 'Einstellungen werden in settings.yaml geladen und gespeichert.'

### UIR-SET-003

**Result: pass**

Short: 120 → 121 Speichern: 'Einstellungen gespeichert' at 0.1 s (top 116 px, below header), gone at 3.0 s

Steps: admin /settings, 'Therapieunterbrecher-Schwellenwert (Tage)' 120 → 121, section 'Speichern'; sampled every 100 ms; reset to 120 afterwards.
Observed: 'Einstellungen gespeichert' visible from 0.1 s, banner top 116 px (h1 bottom 64 px), removed at 3.0 s without interaction.

### UIR-SET-004

**Result: pass**

Short: Blocked PUT → red 'Einstellungen konnten nicht gespeichert werden: Failed to fetch'; unblocked → green, red gone

Steps: admin /settings; instead of DevTools request blocking (not available to the tool) `window.fetch` was wrapped to reject PUT/POST /api/settings with 'Failed to fetch'; interrupter 122 → Speichern; removed the wrapper → Speichern; reset 120.
Observed: red banner (oklch(0.808 0.114 19.6)) 'Einstellungen konnten nicht gespeichert werden: Failed to fetch', no green; after unblocking the next save shows 'Einstellungen gespeichert' and the red text is gone.

### UIR-SET-007

**Result: pass**

Short: role=switch; off: amber warning; click → on (aria true, no warning, green banner) → off (aria false, warning back, banner); no Speichern

Steps: admin /settings; clicked the 'OTP-Prüfung bei Anmeldung' switch (on, mouse), waited 3 s, clicked again (off); no Speichern click.
Observed: initial aria-checked false with amber text (oklch(0.666 0.179 58.3)) '⚠ Zwei-Faktor-Authentisierung ist deaktiviert. Anmeldung erfolgt nur mit Benutzername und Passwort.'; on: aria-checked true, amber text absent, green 'Einstellungen gespeichert'; off: aria-checked false, amber text back, banner. role='switch'.

### UIR-SET-008

**Result: review**

Short: Newest admin row is the Protokoll's own 'Audit-Log' load; 'Einstellungen geändert | — | 200' directly below; 'twoFactorEnabled' → 20 rows, 'zzzz' → 0

Steps: admin toggled the 2FA switch (UIR-SET-007); sidebar 'Protokoll'; Benutzer = admin; read newest rows; entered 'twoFactorEnabled', then 'zzzz' into 'Kohorten-Hash suchen…'.
Observed: newest rows '01:11:46 | admin | Audit-Log | | 200' (request from opening the Protokoll), then '01:11:36 | admin | Einstellungen geändert | | 200' and '01:11:33 | …' (the two switch toggles). 'twoFactorEnabled': 20 rows, all 'Einstellungen geändert' (body search; every settings PUT carries the key); 'zzzz': 0 rows ('Einträge: 0').
Review reason: Expected 'The newest row shows … Einstellungen geändert'; the Protokoll's own load request is newer (cf. UIR-AUDIT-002). Round 2: T1 review → pass.

### UIR-SET-009

**Result: pass**

Short: 'TOTP ist nicht eingerichtet…' → QR, scan hint, 10 recovery codes in amber 2-column box; '12ab' → 'Ungültiger Code.'; valid → 'TOTP ist aktiv…' + banner

Steps: admin /settings 'Meine Authenticator-App (TOTP)'; 'TOTP einrichten' (the enroll response {otpauth, qrDataUrl, recoveryCodes} was read by a fetch hook to compute codes in the page — no phone app); entered '12ab' → Bestätigen; entered the computed 6-digit code → Bestätigen.
Observed: status 'TOTP ist nicht eingerichtet. Klicken Sie auf "Einrichten", um eine Authenticator-App zu verknüpfen.'; after the click QR `<img>`, hint 'Scannen Sie den QR-Code mit Ihrer Authenticator-App (Google Authenticator, 1Pass…', 'Recovery-Codes (einmalig anzeigen)' with 10 codes in a box with amber tint oklab(0.414 0.078 0.080 / 0.2) and amber border oklch(0.473 0.137 46.2), grid 2 columns; '12ab' → 'Ungültiger Code.'; valid code → QR gone, 'TOTP ist aktiv. Login erfordert einen 6-stelligen Code oder einen Recovery-Code.', 'Einstellungen gespeichert'.

### UIR-SET-010

**Result: fail**

Short: Empty → 'Bitte aktuellen Code eingeben.' (OK); '000000' → POST disable 401, refresh, 401, app on /login (forced logout) instead of 'Ungültiger Code.'; valid code → disabled

Steps: admin with TOTP enrolled (UIR-SET-009); 'Deaktivieren' with empty 'Aktueller Code'; with '000000'; after logging in again (password + computed TOTP code) with the current computed code.
Observed: status 'TOTP ist aktiv. …'; step 3 'Bitte aktuellen Code eingeben.'; step 4: network 'POST /api/auth/totp/disable 401', 'POST /api/auth/refresh 200', 'POST /api/auth/totp/disable 401', then the app went to /login (session ended) — 'Ungültiger Code.' was not shown (reproduced twice). Step 5: 'Einstellungen gespeichert', status 'TOTP ist nicht eingerichtet …', 'TOTP einrichten' back.
Expected vs observed: Expected 'Ungültiger Code.' for a wrong code; observed a forced logout. Same as rounds 1 and 2 (round 2: T1 confirmed fail).
State: admin per-user TOTP enrolled and disabled again (not enrolled).

### UIR-SET-011

**Result: pass**

Short: 'Refresh-Token-Gültigkeit (Stunden)' 8 + 'Maximale Sitzungsdauer (Stunden)' 12 with hints, one Speichern; no attempts/inactivity/warning fields

Steps: admin /settings, sub-section 'Sitzungstoken-Gültigkeiten' at the bottom of 'Meine Authenticator-App (TOTP)'.
Observed: two number inputs 'Refresh-Token-Gültigkeit (Stunden)' = 8 (hint 'Mindestens 1 Stunde. Bestimmt, wie lange ein Refresh-Token gültig bleibt.') and 'Maximale Sitzungsdauer (Stunden)' = 12 (hint 'Muss ≥ Refresh-TTL sein. Absolute Obergrenze der Sitzungsdauer.') (labels in the screenshot), one 'Speichern' (besides the card's 'TOTP einrichten'); no max-login-attempts, inactivity or warning field.

### UIR-SET-012

**Result: pass**

Short: Cap 4 (< 8) → red border, alert 'Absolute Grenze muss ≥ Refresh-TTL sein.', Speichern disabled; 12 → alert gone, enabled

Steps: admin /settings, 'Maximale Sitzungsdauer (Stunden)' = 4 (no save); then 12 (values set in the page).
Observed: field border oklch(0.704 0.191 22.2) (red), role=alert 'Absolute Grenze muss ≥ Refresh-TTL sein.', sub-section 'Speichern' disabled; with 12 no alert, button enabled.

### UIR-SET-013

**Result: pass**

Short: Defaults 120 / 365 → 90 / 300 saved (banner) → after reload 90 / 300

Steps: admin /settings 'Therapieunterbrechung': read; set 90/300; 'Speichern'; reloaded.
Observed: initial 120 / 365 (image defaults); green 'Einstellungen gespeichert'; after reload 90 / 300.

### UIR-SET-014

**Result: pass**

Short: 400/365 → both red + 'Unterbrecher-Schwellenwert muss kleiner …', 0 PUT, no banner; 0 → same; reload → 90/300 (previous)

Steps: (values 90/300 from UIR-SET-013) set 400 and 365 → 'Speichern'; counted PUT/POST /api/settings with a fetch wrapper; then 0 / 300 → 'Speichern'; reloaded.
Observed: both inputs border oklch(0.704 0.191 22.2), text 'Unterbrecher-Schwellenwert muss kleiner als Abbrecher-Schwellenwert sein.', 0 PUT requests, no green banner; with 0 the same error and no PUT. After reload the previously saved values 90 / 300 were shown (120/365 in the procedure assumes a fresh state).

### UIR-SET-015

**Result: pass**

Short: 90 / 410 / 900 saved → 'Auf Standardwerte zurücksetzen' → banner + all defaults, persisted after reload; server section + stubs survive

Steps: interrupter 90 (UIR-SET-013), CRT kritisch 410 (UIR-SET-016), CRT Maximum 900 (UIR-SET-018) saved (settings.yaml showed 90/410/900); clicked 'Auf Standardwerte zurücksetzen'; reloaded; `docker exec emd-registry sh -c 'grep -A6 "^server:" /data/settings.yaml; grep -c "^stubs:" /data/settings.yaml'` (run container instead of emd-verify).
Observed: green banner; fields 120/365, 400/0.1/21/0.3, 0/2, 100/800, 5/40; after reload the same; settings.yaml therapyInterrupterDays 120, criticalCrtUm 400, crtMax 800; 'server: host 0.0.0.0, port 3000, dataDir /data, serveFrontend true' and stubs count 1.

### UIR-SET-016

**Result: pass**

Short: Defaults 400 / 0.1 / 21 / 0.3; CRT 410 saved (banner); after reload 410; settings.yaml 'criticalCrtUm: 410'

Steps: admin /settings 'Klinische Schwellenwerte': read; CRT = 410 → Speichern; reloaded; `docker exec … grep criticalCrtUm /data/settings.yaml`.
Observed: 'CRT kritischer Schwellenwert (µm)=400', 'Visus kritischer Schwellenwert=0.1', 'IOD kritischer Schwellenwert (mmHg)=21', 'Visus-Sprung Schwellenwert=0.3'; banner; after reload 410; file '  criticalCrtUm: 410'. (Reset to defaults afterwards in UIR-SET-015.)

### UIR-SET-018

**Result: pass**

Short: Defaults 0/2, 100/800, 5/40; CRT Maximum 900 saved (banner); after reload 900

Steps: admin /settings 'Plausibilitätsbereiche': read; CRT Maximum = 900 → Speichern; reloaded.
Observed: 'Visus Minimum=0', 'Visus Maximum=2', 'CRT Minimum=100', 'CRT Maximum=800', 'IOD Minimum=5', 'IOD Maximum=40'; banner; after reload 900 (settings.yaml crtMax: 900). (Reset afterwards in UIR-SET-015.)

### UIR-SET-017

**Result: pass**

Short: CRT -5 → alert 'Ungültige Schwellenwerte. Bitte Eingaben prüfen.', 4 red borders, 0 PUT, no banner; 400 → alert gone + banner

Steps: CRT kritisch = -5 → card Speichern; 400 → Speichern (values set in the page; PUT/POST /api/settings counted with a fetch wrapper).
Observed: role=alert 'Ungültige Schwellenwerte. Bitte Eingaben prüfen.', all four inputs border oklch(0.704 0.191 22.2), 0 settings requests, no banner; with 400 no alert and 'Einstellungen gespeichert'.

### UIR-SET-019

**Result: pass**

Short: Visus Minimum 2.5 → alert 'Ungültige Plausibilitätsbereiche…', 6 red borders, no PUT/banner; 0 → banner

Steps: 'Visus Minimum' = 2.5 → Speichern; 0 → Speichern.
Observed: role=alert 'Ungültige Plausibilitätsbereiche. Bitte Eingaben prüfen.', all six inputs border oklch(0.704 0.191 22.2), 0 settings requests, no banner; with 0 no alert and 'Einstellungen gespeichert'.

### UIR-SET-020

**Result: pass**

Short: CRT max 600 → Dokumentationsqualität 'CRT | 100 – 600 µm' (overview and UKA detail); card 100 %; restored 800

Steps: admin /settings CRT Maximum = 600 → Speichern (banner); sidebar 'Dokumentationsqualität'; read 'Plausibilitätsbereiche'; selected UKA; restored 800 (field 800).
Observed: 'CRT | 100 – 600 µm | LP267955-5' in the overview and in the UKA detail panel; Plausibilität card stayed 100 % (rounded; only very few CRT values lie between 600 and 800 µm, cf. UIR-DOCQ-012 where 300 dropped it to 80 %).

### UIR-SET-021

**Result: pass**

Short: Blaze → URL field (http://localhost:8080/fhir) + 'Verbindung testen'; localhost:9 saved on blur; test → red 'Verbindung fehlgeschlagen — …fetch failed'; Lokale → field gone

Steps: admin /settings 'Datenquelle'; selected 'FHIR-Server (Blaze)'; entered http://localhost:9/fhir and blurred; 'Verbindung testen'; selected 'Lokale Dateien' (clicks/values in the page).
Observed: URL field 'FHIR-Server URL' (prefilled http://localhost:8080/fhir) and 'Verbindung testen' appear; after blur 'Einstellungen gespeichert'; test → 'Verbindung fehlgeschlagen — Cannot reach FHIR server at http://localhost:9/fhir/metadata: fetch failed' (red text in the card); 'Lokale Dateien' → URL field gone, settings.yaml dataSource type local. Step 5 (a reachable Blaze server) not available.

### UIR-SET-023

**Result: not testable**

Short: Zero state passed before the check: '0 gemeldete(s) Problem(e)' read in UIR-DEPLOY-018, disabled state not read; after report 1 → button enabled

Steps: (fresh volume) the count line was read on /settings before any report (UIR-DEPLOY-018: '0 gemeldete(s) Problem(e)'), but the button's disabled state was not inspected at that moment; after 'Problem melden' submissions the line read '1 gemeldete(s) Problem(e)' (after reload) and later '3 …', button enabled (export worked, UIR-DEPLOY-019/FEEDBACK-010).
Not testable in this run: the zero-report state (button disabled) can no longer be produced without deleting reports from the volume. Tester on a fresh deployment.

### UIR-THEME-001

**Result: pass**

Short: Popover above trigger: Hell/Dunkel/System (menuitemradio); 'Dunkel' → dark at once, menu closed, trigger 'Dunkel' + moon; reopen: only Dunkel checked; no cycling button

Steps: Startseite; set 'Hell' first; clicked 'Design' (chevron + current mode); read the popover; 'Dunkel'; reopened.
Observed: popover above the trigger with exactly 'Hell', 'Dunkel', 'System' (role menuitemradio; before: Hell aria-checked true); after 'Dunkel' `html.dark` set immediately, menu closed, trigger text 'Dunkel' with lucide-moon + chevron-down; reopened: 'Hell:false', 'Dunkel:true' (check icon), 'System:false'. No cycling button.

### UIR-THEME-007

**Result: review**

Short: Charts/tables dark (grid #374151, Rohdaten header dark), but the opened 'Diagramm-Anzeige' drawer is white (rgb 255,255,255) with near-white labels (oklch 0.95); Aggregiert 0 light elements; Verläufe/Intervall/Responder/Rohdaten only the closed off-screen drawer aside (bg-white); grid #374151, ticks #9ca3af, Rohdaten header dark

Steps: 'Dunkel'; Analyse 'Aggregiert'; 'Verläufe' with 'Streuband (IQR)' on; metric tabs 'Behandlungsintervall', 'Responder'; 'Rohdaten anzeigen'. A script listed every visible element in `main` with an opaque background of luminance > 0.75.
Observed: Aggregiert 0 light elements, grid stroke #374151, tick fill #9ca3af; Verläufe/Behandlungsintervall/Responder/Rohdaten: only `aside.bg-white.translate-x-full` (the closed settings drawer, left = 1854 = viewport width, i.e. off-screen); Verläufe grid #374151; Rohdaten table header background oklab(0.21 … / 0.4), text oklch(0.707 …) (dark; screenshot). Tooltip boxes: dark per UIR-AGG-018 (not re-hovered).
Side observation (as round 2): the settings drawer `aside` has class bg-white without a dark: variant; not visible while closed.
Addendum (found during UIR-TRAJ-011): with html.dark set, the opened settings drawer #outcomes-settings-drawer has background rgb(255,255,255) while its labels have color oklch(0.95 0.005 90) and the heading oklch(0.21 …) — the checkbox/radio labels are nearly invisible (zoom: [side-dark-drawer-white.png](registry-run/side-dark-drawer-white.png)). The earlier statement 'its visible content renders dark' (round 2) does not hold in this run.
Review reason: the expectation names figures, tooltips and the Rohdaten table (all dark); the drawer is a control panel on the same tab and not listed — tester to judge whether it falls under 'no … keeps a white/light background' or is a separate finding.

### UIR-THEME-008

**Result: fail**

Short: Dunkel /case/pat-uka-004: tooltip, grids, cards dark; 40 light elements remain: 'AMD (OS) seit 2.8.2023' pill bg-purple-50, injection number circles bg-blue-100, 'OS' bg-indigo-50, 'Aflibercept' bg-violet-50

Steps: 'Dunkel'; /case/pat-uka-004 (EM-UKA-0004); inspected header, timeline, cards (light-background scan as in UIR-THEME-007), hovered a point in the Visus/CRT chart.
Observed: tooltip '29.6.2024 Visus (logMAR): 0,47 CRT (µm): 298 µm' with background rgb(31,41,55) and light text; grid #374151; cards Anamnese/Befunde/Medikation/OCT-Aufnahmen oklch(0.278 0.033 256.8), Unerwünschte Ereignisse red tint; 40 light elements: 'AMD (OS) seit 2.8.2023' pill oklch(0.977 0.014 308.3) (bg-purple-50), injection list number circles bg-blue-100, 'OS' tags bg-indigo-50, 'Aflibercept' badges bg-violet-50 (visible in the screenshot); tooltip cursor stroke #ccc.
Expected vs observed: Expected header/cards dark with no white element; light pills/badges remain. Same as rounds 1 and 2 (Z0-R1-D4; round 2 T1 confirmed fail).

### UIR-THEME-009

**Result: fail**

Short: Dunkel: /quality list 0, OCT tab 0, /doc-quality (filter bar, cards, chart #374151, Zentrumsdetails) 0 light elements; case detail 21: active chip 'Alle 17' white, 'Offen' pills bg-gray-100

Steps: 'Dunkel'; /quality list; searched EM-UKG-0003 (flagged) and opened it; 'OCT-Aufnahmen' tab; /doc-quality with 'Zeitraum' bar; centre row UKA → Zentrumsdetails (light-background scan as in UIR-THEME-007).
Observed: /quality list 0 light elements; case detail 21 light elements: chip 'Alle 17' rgb(255,255,255) (class dark:bg-white), 'Offen' status pills oklch(0.967 0.003 264.5) (bg-gray-100) (visible in the screenshot); OCT tab 0; /doc-quality overview incl. filter bar 0, chart grid #374151, Zentrumsdetails 0.
Expected vs observed: Expected no light-background table/chart/filter element; status pills and the active filter chip keep light backgrounds. Same as rounds 1 and 2 (Z0-R1-D5; round 2 T1 confirmed fail).

### UIR-THEME-010

**Result: fail**

Short: EN: nav/headings English, doc-quality cards 'Completeness'/'Data Completeness'/'Plausibility'/'Overall Score'; German leftovers 'Visus …' (cohort, Verläufe, case, settings), Weitermachen sub-labels 'Analyse'/'Datenqualität'; DE: no English label

Steps: (locale already German) sidebar 'English'; visited without reload Startseite, Kohortenbildung, Analyse (Aggregiert + Verläufe), /case/pat-uka-003, Datenqualität, Dokumentationsqualität, Verwaltung, Protokoll, Einstellungen, Konto (in-app navigation), scanning `main` text for a list of German words; on /doc-quality read the cards; 'Deutsch' and the reverse scan for English words.
Observed EN: nav 'Home, Cohort Builder, Analysis, Data Quality, Documentation Quality, Audit Log, Administration, Settings'; doc-quality cards 'Completeness', 'Data Completeness', 'Plausibility', 'Overall Score'. German leftovers: 'Implausible Visus' (Kohortenbildung preset), 'Visus' metric tab (Verläufe), 'Visus Ø 0.51', 'Visus %', 'Visus Distribution', 'Visus vs. CRT', 'Visus (decimal)' (case), 'Visus critical threshold', 'Visus jump threshold', 'Visus minimum', 'Visus maximum' (Einstellungen); Startseite 'Weitermachen' rows keep sub-labels 'Analyse', 'Analyse', 'Datenqualität'. ('Weiblich' hits are the user-entered saved-search name 'Checks Test:Weiblich'.) DE after switching back: nav German, cards 'Vollzähligkeit', 'Vollständigkeit', 'Plausibilität', 'Gesamtbewertung'; no English label except 'Export' (Startseite button) and 'Administration' (Protokoll category name), both also German usage; screenshot shows the German Startseite with the Weitermachen rows ('Outcomes' title).
Expected vs observed: Expected no German label in English; 'Visus' remains and the stored Weitermachen sub-labels are not translated. Same as rounds 1 and 2 (Z0-R1-D6; round 2 T1 confirmed fail).

### UIR-THEME-011

**Result: pass**

Short: /doc-quality 'Letzte 6 Monate' + UKC → English: URL /doc-quality, 'Last 6 Months' active, UKC, 'Time Range:' → Deutsch: unchanged state

Steps: /doc-quality; 'Zeitraum' bar → 'Letzte 6 Monate'; centre select UKC; sidebar 'English'; read URL and filter bar; 'Deutsch'.
Observed: DE: active preset 'Letzte 6 Monate', centre UKC, label 'Zeitraum:'; EN: URL /doc-quality, active 'Last 6 Months', centre UKC, label 'Time Range:'; DE again: same state, German labels. The centre select has no visible 'Zentrum'/'Center' label (as round 2).

### UIR-THEME-013

**Result: pass**

Short: body 'Inter Variable', …; KPI '6' and .font-mono 'JetBrains Mono Variable', …; both faces loaded, fonts.check true

Steps: Startseite; computed font-family of body, of a KPI number (class font-data) and of an element with class font-mono (a probe span with the countdown's class; the inactivity banner was not waited for); document.fonts.
Observed: body '"Inter Variable", ui-sans-serif, system-ui, …'; KPI '6' → '"JetBrains Mono Variable", ui-monospace, "SF Mono"…'; .font-mono → same; loaded faces 'Inter Variable 100 900', 'JetBrains Mono Variable 100 800'; document.fonts.check true for both (Chrome's 'Rendered Fonts' panel is not accessible to the tool).

### UIR-TRAJ-001

**Result: fail**

Short: Click CRT → metric=crt, y 'CRT-Veränderung zum Ausgangswert (µm)'; ArrowRight → metric=interval but focus stays on CRT (tabIndex -1); ArrowLeft → metric=visus (CRT skipped)

Steps: admin, sessionStorage view keys cleared, Verläufe (all cases); clicked 'CRT' (real click); ArrowRight; ArrowLeft (real keys).
Observed: after the click URL metric=crt, OD data-ylabel 'CRT-Veränderung zum Ausgangswert (µm)', focus 'CRT' tabIndex 0. ArrowRight: URL metric=interval, 'Behandlungsintervall' selected (tabIndex 0), but `document.activeElement` is still 'CRT' (tabIndex -1). ArrowLeft: URL metric=visus, 'Visus' selected, focus still on 'CRT' (screenshot: focus ring on CRT, Visus underlined).
Expected vs observed: Expected 'Behandlungsintervall' focused after ArrowRight and 'CRT' active again after one ArrowLeft; focus does not follow the selection. Same as rounds 1 and 2 (Z0-R1-D7; round 2 T1 confirmed fail).

### UIR-TRAJ-002

**Result: pass**

Short: title 'Anzeigeebenen & Achsen einstellen (…)'; drawer 'Einstellungen', aria-expanded true, aria-controls outcomes-settings-drawer; compare drawer titled 'Kohorten vergleichen'

Steps: Verläufe; read the 'Diagramm-Anzeige' title attribute (native tooltip text); clicked it; compare drawer: see UIR-TRAJ-030.
Observed: title 'Anzeigeebenen & Achsen einstellen (Median, Einzelverläufe, Streupunkte, IQR-Band, Zeitachse)'; drawer #outcomes-settings-drawer heading 'Einstellungen'; button aria-expanded 'true', aria-controls 'outcomes-settings-drawer'; 'Kohorten vergleichen' opens a drawer titled 'Kohorten vergleichen' (UIR-TRAJ-030).

### UIR-TRAJ-003

**Result: pass**

Short: Cards Patient:innen / Messungen gesamt / OD ('86 ausgeschlossen') / OS ('92 ausgeschlossen'); panels OD/OS/kombiniert '159 · 1836', '153 · 1729', '245 · 3565'

Steps: Verläufe (Visus), waited for the computing text to disappear.
Observed: cards 'Patient:innen' 245, 'Messungen gesamt' 3.565, 'Messungen OD' 1.836 ('86 ausgeschlossen'), 'Messungen OS' 1.729 ('92 ausgeschlossen'); panels 'Rechtes Auge (OD)', 'Linkes Auge (OS)', 'OD + OS kombiniert' with subtitles '159 · 1836', '153 · 1729', '245 · 3565'.

### UIR-TRAJ-006

**Result: pass**

Short: After clearing emd.outcomesView.v1*: y 'Visus-Veränderung zum Ausgangswert (logMAR)'; drawer 'Tage seit Baseline' + 'Δ (Differenz zur Baseline)' selected, '120 Stützstellen'

Steps: removed all sessionStorage keys starting with 'emd.outcomesView'; opened Verläufe (Visus); read the OD y-label; opened 'Diagramm-Anzeige'.
Observed: data-ylabel 'Visus-Veränderung zum Ausgangswert (logMAR)'; radios 'Tage seit Baseline' checked, 'Δ (Differenz zur Baseline)' checked; slider 120, caption '120 Stützstellen'.

### UIR-TRAJ-007

**Result: pass**

Short: Δ % + Anzahl Behandlungen → all 3 'Visus-Veränderung zum Ausgangswert (%)' / 'Behandlung #'; CRT keeps (%)/#; Absolut + Tage → 'Netzhautdicke (µm)' / 'Tag' = data-ylabel; ℹ text present

Steps: drawer: Y 'Δ % (prozentuale Änderung)', X 'Anzahl Behandlungen'; tab CRT; Y 'Absolut (µm)', X 'Tage seit Baseline'; inspected [data-testid=outcomes-panel-od-ylabel] and the ℹ above the y-axis (focus/mouseenter).
Observed: all three panels 'Visus-Veränderung zum Ausgangswert (%)' / x 'Behandlung #'; CRT: 'CRT-Veränderung zum Ausgangswert (%)' / 'Behandlung #' (kept); then all three 'Netzhautdicke (µm)' / 'Tag'; data-ylabel 'Netzhautdicke (µm)' = SVG axis title text; ℹ 'Erläuterung der Y-Achse' tooltip 'Ausgangswert = erste Messung der jeweiligen Kennzahl je Auge. Δ zeigt die Differenz, Δ % die prozentuale Änderung zum Ausgangswert.'

### UIR-TRAJ-009

**Result: pass**

Short: role=img, aria-label 'Rechtes Auge (OD) — 159 Patient:innen — Datenpunkt anklicken, um den Fall zu öffnen'; subtitle '159 · 1836'

Steps: Verläufe single cohort (all cases); inspected [data-testid=outcomes-panel-od]. Compare part: see UIR-TRAJ-030.
Observed: aria-label 'Rechtes Auge (OD) — 159 Patient:innen — Datenpunkt anklicken, um den Fall zu öffnen' (OS 153, combined 245 likewise); role 'img'; subtitle '159 · 1836'.

### UIR-TRAJ-010

**Result: pass**

Short: Sections X-ACHSE / Y-METRIK / ANZEIGEEBENEN / interpolation slider as listed; Δ % → '(%)' title; slider 20 → '20 Stützstellen', 300 → '300 Stützstellen'

Steps: Verläufe (Visus) → 'Diagramm-Anzeige'; read sections; selected 'Δ % (prozentuale Änderung)'; set the slider to min, then max (value set in the page), with X 'Tage seit Baseline'.
Observed: 'X-ACHSE' (Tage seit Baseline, Anzahl Behandlungen), 'Y-METRIK' (Absolut (logMAR), Δ (Differenz zur Baseline), Δ % (prozentuale Änderung)), 'ANZEIGEEBENEN' (Median, Individuelle Kurven, Streupunkte, Streuband (IQR) + 'Fälle mit kritischen Werten hervorheben'), slider ('120 Stützstellen'), 'Auf Standard zurücksetzen'; Δ % → y 'Visus-Veränderung zum Ausgangswert (%)'; slider min 20 → '20 Stützstellen', max 300 → '300 Stützstellen'. (With X 'Anzahl Behandlungen' the caption is replaced by 'Bei „Anzahl Behandlungen“ ist das Raster auf ganze Behandlungszahlen festgelegt.')

### UIR-TRAJ-004

**Result: pass**

Short: role=status 'Verläufe werden berechnet…' (italic) at 70 ms, panels from 279 ms, all 3 at 624 ms; no white card; drawer opened in 3 ms, IQR toggled in 1 ms while computing

Steps: cleared emd.outcomesView keys; opened Verläufe (all 245) by in-app navigation and sampled every 50 ms; in a second load, 80 ms after navigation (status still shown) clicked 'Diagramm-Anzeige' and unticked 'Streuband (IQR)' (clicks in the page), re-ticked afterwards.
Observed: `role=status` 'Verläufe werden berechnet…', font-style italic, at 70 ms; first panel at 279 ms, all three at 624 ms, status gone; no visible white card (the only white element is the closed off-screen drawer aside). Drawer click returned in 3 ms, checkbox unticked in 1 ms (no freeze).
Tooling note: a first attempt ended on /login (session ended during in-app navigation; cause not investigated, logged in again — candidate for the tester only if reproducible).

### UIR-TRAJ-005

**Result: pass**

Short: Tick Individuelle Kurven + Streupunkte: 150 ms OD drawn, OS + kombiniert placeholders 'Verläufe werden berechnet…'; 463 ms all drawn (1955/1845/3684 circles)

Steps: Verläufe all cases; in the drawer ticked 'Individuelle Kurven' and 'Streupunkte'; sampled the three panel slots every ~25 ms; unticked both afterwards.
Observed: at ~150 ms OD panel present, 'Linkes Auge (OS)' and 'OD + OS kombiniert' slots showing the 'Verläufe werden berechnet…' placeholder card; at ~463 ms OS and combined drawn (final 1955 / 1845 / 3684 circles). OS and combined filled within one sample, so their mutual order was not resolvable (as round 2).

### UIR-TRAJ-008

**Result: pass**

Short: Drag → ticks 400–500 + 'Zoom zurücksetzen', Brush follows; brush handle drag → 375–450; reset → 0–800, median + IQR; X-axis change removes zoom; no Plotly modebar

Steps: Verläufe (all 245, Visus); real mouse drag across the OD plot; read ticks and Brush travellers; dragged the right Brush handle left; 'Zoom zurücksetzen'; dragged again; switched X to 'Anzahl Behandlungen' (and back). Plotly steps not applicable: no .modebar/.plotly element exists.
Observed: before x ticks 0,200,400,600,800; after drag 400,450,500 and the 'Zoom zurücksetzen' link (screenshot), Brush travellers moved to the zoomed span; after the handle drag 375,400,425,450; reset → 0–800, link gone, median line and IQR band present; after the second drag, changing the X-axis removed the zoom (link gone).

### UIR-TRAJ-011

**Result: pass**

Short: Real click → Space: focus on radio 'Tage seit Baseline' (checked, :focus-visible); Escape → drawer off-screen, aria-expanded false

Steps: Verläufe; 'Diagramm-Anzeige' (real click); Space; Escape (real keys).
Observed: `document.activeElement` = radio 'Tage seit Baseline', checked, :focus-visible true; after Escape the drawer has translate-x-full (x 1854 = viewport width) and the button aria-expanded 'false'.
Side observation: in dark mode the drawer renders white with near-white labels (see UIR-THEME-007 addendum; visible in the screenshot).

### UIR-TRAJ-012

**Result: pass**

Short: metric=interval drawer: 'Einstellungen' / 'Keine Einstellungen für dieses Intervall-Diagramm.' (italic) / 'Auf Standard zurücksetzen'; 0 inputs

Steps: tab 'Behandlungsintervall' (URL metric=interval); drawer open.
Observed: drawer text 'Einstellungen' / 'Keine Einstellungen für dieses Intervall-Diagramm.' (font-style italic) / 'Auf Standard zurücksetzen'; 0 input elements.

### UIR-TRAJ-013

**Result: pass**

Short: 'Responder-Schwelle: Δvisus ≥ 5 Buchstaben @ 12 Monate', input min 0; 15 → label '≥ 15', bars change (Responder bars 67/65/111 → 8/5/11)

Steps: tab Responder; read bar heights; drawer → number input 5 → 15; read bars; reset to 5 (bars identical to the start).
Observed: label 'Responder-Schwelle: Δvisus ≥ 5 Buchstaben @ 12 Monate', input min '0'; after change 'Responder-Schwelle: Δvisus ≥ 15 Buchstaben @ 12 Monate'; bar heights (px, Recharts order) 67,65,111,123,117,179,6,14,17 → 8,5,11,109,112,172,1,1 (Responder bars drop, the others change). Tooltip counts not read individually (bar heights used instead).

### UIR-TRAJ-014

**Result: review**

Short: Reset → Tage + Absolut, '120 Stützstellen', Streupunkte off, y 'Visus (logMAR)'; storage key is 'emd.outcomesView.v1.session' (layers {}, days, absolute, 120), no '…__adhoc__' key

Steps: Verläufe (all 245); drawer: slider 200 ('200 Stützstellen'), Δ %, Anzahl Behandlungen, Streupunkte on; 'Auf Standard zurücksetzen'; read sessionStorage.
Observed: radios 'Tage seit Baseline' and 'Absolut (logMAR)' selected, slider 120 ('120 Stützstellen'), 'Streupunkte' unticked, Median + IQR ticked, OD y-label 'Visus (logMAR)'. sessionStorage only 'emd.outcomesView.v1.session' = {"layers":{},"axisMode":"days","metric":"visus","gridPoints":120,"yMetric":"absolute","highlightCritical":false}; no key 'emd.outcomesView.v1.__adhoc__'.
Review reason: values as expected; the storage key differs from the one named in the procedure (persistence model changed, cf. Z0-P06) — tester to judge. Round 2: T1 review → pass.

### UIR-TRAJ-015

**Result: pass**

Short: Tübingen (30) via 'Outcomes anzeigen': all 4 layers ticked; each untick removes only its element in all 3 panels (median 1→0, IQR 1→0, dots 405→119, curves paths 21/17/34→4/4/4), re-tick restores

Steps: /cohort → 'Gespeicherte Suchen' → 'Outcomes anzeigen' of 'Checks Test:Universitätsklinikum Tübingen' (30 Patient:innen · 30 Fälle); 'Diagramm-Anzeige'; toggled Median, Streuband (IQR), Streupunkte, Individuelle Kurven off and on (clicks in the page) and counted SVG elements per panel.
Observed: initial Median/Individuelle Kurven/Streupunkte/Streuband (IQR) all ticked. Median off → median curve 1→0 in OD/OS/combined (median markers also gone: circles 405/345/631 → 287/227/513), on → restored; IQR off → area 1→0, on → 1; Streupunkte off → circles → 119 each (median markers only), on → 405/345/631; Individuelle Kurven off → paths 21/17/34 → 4/4/4, on → 21/17/34. All three panels present in every state, no white card.

### UIR-TRAJ-017

**Result: not testable**

Short: Step 1–2 OK ('Keine Patient:innen in dieser Kohorte', 'Zur Kohortenbildung' → /cohort); no-CRT cohort cannot be built (all 245 patients have CRT)

Steps: /analysis?tab=trajectories&cohort=does-not-exist (in-app navigation); clicked the link.
Observed: card 'Keine Patient:innen in dieser Kohorte', link 'Zur Kohortenbildung' → /cohort.
Not testable: as established in round 2, all 245 seed patients have ≥ 1 CRT observation, so the 'Keine CRT-Messungen in dieser Kohorte' state (step 3) cannot be produced with the image's seed data.

### UIR-TRAJ-018

**Result: pass**

Short: All 245 (cleared state): Kurven + Streupunkte unticked, both notes shown; ticked → circles 119 → 1955, paths 4 → 163; 'Einzelverläufe…' note gone, scatter advisory stays; 0 canvas

Steps: cleared emd.outcomesView keys; Verläufe all 245; 'Diagramm-Anzeige'; ticked 'Individuelle Kurven' and 'Streupunkte'.
Observed: both unticked by default; 'Einzelverläufe bei großen Kohorten standardmäßig ausgeblendet' and 'Streupunkte bei Kohorten > 30 Patient:innen standardmäßig aus (Performance)' shown; after ticking OD/OS/combined circles 119/116/119 → 1955/1845/3684, paths 4 → 163/157/249; 'Einzelverläufe…' note gone, scatter advisory still shown; 0 canvas.

### UIR-TRAJ-019

**Result: pass**

Short: Streupunkte on: CRT 1149/1070/2098, Visus 1955/1845/3684, ticked; compare (Alle + DR + AMD-Test) dots in 3 colours; 'Einzelne Kohorte anzeigen' → 1955/1845/3684, still ticked

Steps: all 245 (cleared state), drawer → Streupunkte on; tabs CRT, Visus; 'Kohorten vergleichen' → ticked DR and AMD-Test (plus the current 'Alle Patienten'); 'Einzelne Kohorte anzeigen'; reopened drawer.
Observed: CRT dots 1149/1070/2098 with checkbox ticked, Visus 1955/1845/3684 ticked; compare: OD 4002 circles with fills rgba(110,231,183,.7), rgba(252,211,77,.7), rgba(103,232,249,.7) (screenshot); after leaving compare 1955/1845/3684, checkbox ticked.
Side observation (corrected 2026-12-10 during the manual pre-run): the earlier note here said the 'Kohorten vergleichen' drawer is white in dark mode; that is wrong — this drawer is dark in dark mode (background oklch(0.278 …), labels oklch(0.928 …); re-checked on Aggregiert, Verläufe, ?compare=open and the case view; the registry screenshot UIR-TRAJ-035 also shows it dark). Only the settings drawer 'Einstellungen' is white (UIR-THEME-007 addendum).

### UIR-TRAJ-021

**Result: pass**

Short: All 245 + Streupunkte: OD 1955 SVG circles, 0 canvas (no [data-testid=outcomes-plotly-od]); IQR toggles 103/153/116/97/106/108 ms; no downsampled/WebGL console line

Steps: all 245; Streupunkte on; counted canvas elements; toggled 'Streuband (IQR)' six times measuring until the band disappeared/appeared; console filtered for downsampl|WebGL|rror|Warning.
Observed: OD 1955 circles (SVG chart), 0 canvas, [data-testid=outcomes-plotly-od] does not exist; toggle times 103, 153, 116, 97, 106, 108 ms; console: no 'downsampled' or WebGL line — only one '[settingsService] Persist failed … Failed to fetch' at 01:11:12, caused by my own deliberate fetch block in UIR-SET-004.

### UIR-TRAJ-022

**Result: pass**

Short: Kurven + Streupunkte on, IQR ×6, CRT→Visus→CRT→Visus: each panel median 1, dots 1955/1845/3684, paths 163/157/249, IQR 1; no render/WebGL console error

Steps: all 245; Individuelle Kurven + Streupunkte on; IQR toggled six times; metric tabs CRT, Visus, CRT, Visus; read the three panels; console filtered (same read as UIR-TRAJ-021).
Observed: OD/OS/combined median path 1, circles 1955/1845/3684, paths 163/157/249, IQR band 1; no render error or WebGL warning in the console during these steps.

### UIR-TRAJ-023

**Result: pass**

Short: Stacked dots: 'Tage seit Baseline: 333 | Patient: EM-UKT-0007 | Visus-Veränderung zum Ausgangswert (logMAR): 0,32 | Klicken öffnet die Einzelfallansicht' → 334 / EM-UKT-0024 / 0,15; cursor pointer; gone off-plot

Steps: Tübingen cohort (30; Streupunkte on by default via the cohort link); real hover on two vertically stacked dots at about the same x (positions computed from the SVG); moved off the plot. Compare-mode text: see UIR-TRAJ-030.
Observed: first dot tooltip 'Tage seit Baseline: 333', 'Patient: EM-UKT-0007', 'Visus-Veränderung zum Ausgangswert (logMAR): 0,32', 'Klicken öffnet die Einzelfallansicht' (italic); second dot 'Tage seit Baseline: 334', 'Patient: EM-UKT-0024', '… 0,15', same closing line (read from zoomed screenshots); cursor on the dot 'pointer'; after moving off the plot no tooltip visible. In compare mode the line above the charts reads 'Einzelfallansicht nur ohne Kohortenvergleich' (UIR-TRAJ-019 run).
Note: hovering a median marker instead shows the median tooltip ('Tage seit Baseline: 118 | IQR: -0,09 – -0,01 | Kohorten-Median Visus: -0,02') — expected behaviour for the median layer.

### UIR-TRAJ-024

**Result: pass**

Short: One tooltip box at a time; median: 'Tage seit Baseline: 118 | IQR: -0,09 – -0,01 | Kohorten-Median Visus: -0,02' with white ring; X 'Anzahl Behandlungen' → heading 'Anzahl Behandlungen: 10'; no x-axis label

Steps: Tübingen cohort, Streupunkte + Individuelle Kurven on; hovered the median and dots in dense regions (real mouse); switched X to 'Anzahl Behandlungen' and hovered a dot; compare-mode rows: see round-2 note below.
Observed: exactly one visible tooltip heading element at a time; median point: 'Tage seit Baseline: 118 | IQR: -0,09 – -0,01 | Kohorten-Median Visus: -0,02', hovered median point enlarged with a white ring (zoom screenshot); dot: 'Tage seit Baseline: 333 | Patient: EM-UKT-0007 | …'; with X 'Anzahl Behandlungen' the heading reads 'Anzahl Behandlungen: 10'. No extra label attached to the x-axis. Compare-mode per-cohort median rows were not hovered in this run (round 2: 'Checks Test · Median: -0,13 logMAR | Alle Patienten · Median: …').

### UIR-TRAJ-025

**Result: pass**

Short: Hovered dot → ring r=8 stroke #f9fafb (y 618), neighbour → ring at y 640; tooltip EM-UKT-0007 → EM-UKT-0024; leaving → ring gone

Steps: Tübingen cohort, Streupunkte on; hovered a dot, then its neighbour below (same x); moved off the plot.
Observed: ring circle r=8, stroke #f9fafb (light ring in dark mode), fill none at y 618, then at y 640 for the neighbour; tooltip pseudonyms EM-UKT-0007 / EM-UKT-0024 for the ringed dots (zoom screenshot); after leaving no r=8 ring (only an unrelated r=10 circle remains).

### UIR-TRAJ-026

**Result: pass**

Short: Kurven only: hover grey line → stroke-width 1.5 → 3.75 + tooltip 'Patient: EM-UKT-0027'; leave → restored; with Streupunkte: dot tooltip, no thickened line

Steps: Tübingen cohort (30); Streupunkte off, Individuelle Kurven on; hovered a grey line between two vertices (positions computed from the SVG, away from the median line); moved away; Streupunkte on; hovered a dot lying on that line.
Observed: hovered line drawn #9ca3af with stroke-width 3.75 (others 1.5) and brighter (zoom screenshot), tooltip 'Tage seit Baseline: 380 | Patient: EM-UKT-0027 | Visus-Veränderung zum Ausgangswert (logMAR): 0,12 | Klicken öffnet die Einzelfallansicht'; after leaving 0 thick lines; with dots on: ringed dot tooltip 'Tage seit Baseline: 499 | Patient: EM-UKT-0027 | … 0,23', 0 thickened lines.
Note: a first hover on a segment that crossed the median line showed the median tooltip instead (the median catches the hover there).

### UIR-TRAJ-027

**Result: pass**

Short: Segment middle → line thick + 'Tage seit Baseline: 380 | Patient: EM-UKT-0027 | … 0,12' (nearer visit); vertex → 'Tage seit Baseline: 499 | … 0,23', still thick

Steps: Streupunkte off, Individuelle Kurven on; hovered the midpoint of a long segment of a line (away from the median); then its end vertex.
Observed: midpoint: line stroke-width 3.75, tooltip 'Tage seit Baseline: 380 | Patient: EM-UKT-0027 | … 0,12' (values of a visit, not interpolated); vertex: 'Tage seit Baseline: 499 | Patient: EM-UKT-0027 | … 0,23', line still thick (1 highlighted path).
Note: whether day 380 is the nearer of the two visits bounding that segment was not computed separately.

### UIR-TRAJ-028

**Result: pass**

Short: Ringed dot tooltip EM-UKT-0027 → real click → /case/pat-ukt-027, Fallansicht 'EM-UKT-0027'

Steps: Tübingen cohort, Streupunkte on; hovered a dot until ringed (tooltip EM-UKT-0027); real click.
Observed: navigation to /case/pat-ukt-027, Fallansicht pseudonym EM-UKT-0027. The centre-restricted-user part was not repeated here.
Side observation: the Fallansicht opened scrolled down (Behandlungsverlauf/charts at the top of the viewport, header out of view; screenshot), presumably keeping the Analyse scroll position.

### UIR-TRAJ-029

**Result: pass**

Short: Kurven only: hover line between vertices (tooltip EM-UKT-0027) → real click → /case/pat-ukt-027 'EM-UKT-0027'

Steps: back to Verläufe (Tübingen), Streupunkte off, Individuelle Kurven on; hovered the line between two vertices until highlighted (tooltip 'Patient: EM-UKT-0027'); real click.
Observed: /case/pat-ukt-027 with pseudonym EM-UKT-0027.

### UIR-TRAJ-030

**Result: pass**

Short: Compare (Checks Test + Alle + DR + AMD-Test): dot click and line-vertex click keep /analysis?…cohorts=…; tooltip 'Einzelfallansicht nur ohne Kohortenvergleich'; aria-label without hint

Steps: base cohort 'Checks Test' via 'Outcomes anzeigen'; 'Kohorten vergleichen' → DR, AMD-Test (plus preselected 'Alle Patienten'); Streupunkte on; real click on a coloured dot; Individuelle Kurven on; real click on a line vertex (position computed from the SVG).
Observed: URL stays /analysis?tab=trajectories&cohorts=…&cohort=… after both clicks, no Fallansicht opened; patient tooltip on the line ends with 'Einzelfallansicht nur ohne Kohortenvergleich' ('Tage seit Baseline: 94 | Patient: EM-UKM-0044 | …'); median tooltip lists 'Checks Test · Median: 0 logMAR | Alle Patienten · Median: 0 logMAR | DR · Median: 0 logMAR | AMD-Test · Median: 0 logMAR' (covers the compare part of UIR-TRAJ-024); OD aria-label 'Rechtes Auge (OD) — 159 Patient:innen' without the 'Datenpunkt anklicken…' hint (UIR-TRAJ-009 step 2).

### UIR-TRAJ-031

**Result: pass**

Short: 13 rows, first 'Alle Patienten (N=245 Patient:innen)' ticked; 'Checks Test (N=245 Patient:innen)· Basis-Kohorte (fest)' ticked + disabled; 4 selected → all 9 unticked disabled; chevron → 6 rows; 'Einzelne Kohorte anzeigen' → closed, cohorts= gone

Steps: ?cohort=<Checks Test>&tab=trajectories (via 'Outcomes anzeigen'); 'Kohorten vergleichen'; ticked DR and AMD-Test (4 incl. Alle Patienten + base); chevron left of 'Checks Test'; 'Einzelne Kohorte anzeigen'.
Observed: rows 'Alle Patienten (N=245 Patient:innen)' (ticked), 'AMD Test (N=149 …)', 'AMD Test:Jung (N=135 …)' (indented 24 px), 'AMD-Test (N=149 …)', 'Checks Test (N=245 Patient:innen)· Basis-Kohorte (fest)' (checked + disabled), seven 'Checks Test:…' sub-cohorts indented 24 px, 'DR (N=19 …)'; after 4 selected 10 of 13 checkboxes disabled (the 9 unticked + the base); chevron aria-label 'Untergruppe ausblenden' (expanded true) → 6 rows, label 'Untergruppe einblenden', aria-expanded false; 'Einzelne Kohorte anzeigen' → drawer off-screen (x 1854), URL '?tab=trajectories&cohort=<id>' without cohorts=.

### UIR-TRAJ-032

**Result: review**

Short: cohorts=<DR>,<AMD-Test> → untick AMD-Test: 0 disabled, URL cohorts=<DR>, no compare subtitle, but view shows 'Alle Patienten' / 245 (OD 159) not DR (19); re-tick → 2 medians, + AMD Test:Jung → 3; drawer stays open

Steps: /analysis?tab=trajectories&cohorts=<DR>,<AMD-Test> (no cohort=, in-app navigation); 'Kohorten vergleichen'; unticked AMD-Test; read URL/header; ticked AMD-Test; ticked 'AMD Test:Jung'. Header also read after loading ?cohorts=<DR> directly.
Observed: after the untick 0 disabled checkboxes, URL cohorts=<DR> only, no '… Kohorten verglichen' subtitle; OD aria-label 'Rechtes Auge (OD) — 159 Patient:innen — Datenpunkt anklicken, um den Fall zu öffnen' (= all patients); with ?cohorts=<DR> the header reads 'Alle Patienten' / '245 Patient:innen · 245 Fälle' while the drawer has only DR ticked. Re-tick: 2 distinct median strokes (#6ee7b7, #fcd34d); third cohort: 3. Drawer stayed open throughout.
Review reason: expected wording only says 'single-cohort layout'; the view shows all patients although the only selected cohort is DR (N=19) — tester to judge. Same observation as round 2 (T1 review → pass).

### UIR-TRAJ-033

**Result: pass**

Short: '2 Kohorten verglichen · DR, AMD-Test'; two thick medians #6ee7b7 / #fcd34d per panel; legend 'DR (N=19 Patient:innen)', 'AMD-Test (N=149 Patient:innen)'

Steps: two saved cohorts in compare mode (URL cohorts=<DR>,<AMD-Test>; the drawer route from ?cohort= was exercised in UIR-TRAJ-030/031); read subtitle, median strokes and legend.
Observed: subtitle '2 Kohorten verglichen · DR, AMD-Test'; OD medians in two colours #6ee7b7 (emerald) and #fcd34d (amber) (dark-mode shades); legend under each panel 'DR (N=19 Patient:innen)', 'AMD-Test (N=149 Patient:innen)'. Legend text reads 'Patient:innen' (expected text says 'patients', English wording).

### UIR-TRAJ-034

**Result: pass**

Short: Note 'Streupunkte und Einzelkurven werden im Vergleichsmodus je Kohorte in ihrer Farbe angezeigt.'; dots rgba(110,231,183)/(252,211,77), lines #6ee7b7/#fcd34d; unticked → none

Steps: compare mode DR + AMD-Test; 'Diagramm-Anzeige'; both layers off; Streupunkte on; Individuelle Kurven on; both off; (Streupunkte on again for the screenshot).
Observed: note 'Streupunkte und Einzelkurven werden im Vergleichsmodus je Kohorte in ihrer Farbe angezeigt.'; dots fill rgba(110,231,183,0.7) / rgba(252,211,77,0.7) = cohort median colours; thin lines stroke #6ee7b7 / #fcd34d (not grey); after unticking both no coloured dots or thin lines remain.

### UIR-TRAJ-035

**Result: pass**

Short: Loaded ?compare=open: drawer at x 1470 (closed 1854), title 'Kohorten vergleichen', hint 'Bis zu 4 Kohorten auswählen', no click

Steps: loaded /analysis?tab=trajectories&compare=open in the address bar (full navigation).
Observed: compare drawer aside at x 1470 (open; closed position 1854 = viewport width), title 'Kohorten vergleichen', hint 'Bis zu 4 Kohorten auswählen', without clicking (screenshot; the drawer is dark in dark mode — an earlier note here said 'white', corrected 2026-12-10, see UIR-TRAJ-030).

### UIR-TRAJ-036

**Result: review**

Short: Group aria-label 'Auge'; pressed button violet oklch(0.491 0.27 292.6), aria-pressed exclusive; bars change (18,272,7 → OD 20,276,7 → OS 16,268,8) but 'Median 43d' in all three states

Steps: tab Behandlungsintervall (all cases); read 'Median <n>d' and bar heights; clicked OD, then OS (clicks in the page); back to OD + OS.
Observed: title 'Behandlungsintervalle (Injektionsgaps)'; group aria-label 'Auge' (OD / OS / OD + OS); pressed button background oklch(0.491 0.27 292.6) (violet), aria-pressed true only on the clicked one; bar heights (px) OD + OS 18,272,7,0,1 → OD 20,276,7,0,1 → OS 16,268,8,0,1; median text 'Median 43d' in all three states.
Review reason: expected 'the bars and the Median <n>d text change with each click'; the median value is identical for all eyes (possibly genuine for this data) — tester to judge. Same as round 2 (T1 review → pass).

### UIR-TRAJ-037

**Result: pass**

Short: cohorts=<DR>,<AMD-Test> interval: lines '<swatch> DR · Median 42 Tage' / 'AMD-Test · Median 43 Tage'; bars #047857 / #b45309 side by side; legend 'AMD-Test', 'DR'

Steps: /analysis?tab=trajectories&metric=interval&cohorts=<DR>,<AMD-Test> (in-app navigation).
Observed: above the chart two lines ending '· Median 42 Tage' / '· Median 43 Tage', each preceded by swatch + cohort name; bar fills #047857 and #b45309 side by side per bin; Recharts legend 'AMD-Test', 'DR'.

### UIR-TRAJ-038

**Result: pass**

Short: Responder: grouped bars OD / OS / OD + OS, legend Non-Responder/Partial/Responder (#dc2626/#ca8a04/#16a34a), divider, 'Medianverlauf nach Bucket' 3 lines; cross mode: bordered panels 'DR (N=19)', 'AMD-Test (N=149)' with name in cohort colour

Steps: tab Responder (all cases); read the card 'Responder-Klassifikation'; /analysis?tab=trajectories&metric=responder&cohorts=<DR>,<AMD-Test>.
Observed: grouped bars with categories OD / OS / OD + OS (screenshot), bar fills #16a34a / #ca8a04 / #dc2626, legend 'Non-Responder' (rgb 220,38,38), 'Partial' (202,138,4), 'Responder' (22,163,74); a divider element; 'Medianverlauf nach Bucket' with line strokes #16a34a/#ca8a04/#dc2626. Cross mode: two bordered panels (border oklch(0.373 …)), headed by a swatch, cohort name in cohort colour (DR rgb(4,120,87), AMD-Test rgb(180,83,9)) and '(N=19)' / '(N=149)' in grey.

### UIR-TRAJ-039

**Result: pass**

Short: Both ℹ titles: 'Responder: Visus-Verbesserung ≥ 5 Buchstaben ETDRS oder CRT-Reduktion ≥ 10 % gegenüber Baseline'

Steps: tab Responder; read the title attribute of the ℹ glyph in the 'Responder' tab label and of the ℹ next to 'Responder-Klassifikation' (native tooltip source; hover display not captured by the tool).
Observed: both titles 'Responder: Visus-Verbesserung ≥ 5 Buchstaben ETDRS oder CRT-Reduktion ≥ 10 % gegenüber Baseline'.

### UIR-TRAJ-040

**Result: pass**

Short: Tübingen: CRT table Pseudonym/Auge/Datum/CRT (µm)/Δ CRT (µm), '512 Messzeilen · identisch zum CSV-Export', outcomes-crt-2026-12-10.csv 512 rows; intervals 469, responder 30, cohort 512; no links; pseudonym → case, 'Zurück' → Verläufe

Steps: Tübingen cohort; per metric (CRT, Behandlungsintervall, Responder, Visus) opened 'Rohdaten anzeigen' (details) and clicked 'CSV exportieren (…)' (Blob captured in the page, browser download suppressed); clicked the first pseudonym in the Visus table; 'Zurück'.
Observed: CRT: table columns 'Pseudonym, Auge, Datum, CRT (µm), Δ CRT (µm)' (displayed upper-case via CSS), caption '512 Messzeilen · identisch zum CSV-Export', 512 rows; 'CSV exportieren (CRT)' → outcomes-crt-2026-12-10.csv, header "Pseudonym","Auge","Datum","CRT (µm)","Δ CRT (µm)", 512 rows. Intervall: 'CSV exportieren (Intervalle)' → outcomes-intervals-2026-12-10.csv, Pseudonym,Auge,Lücken-Index,Tage (Lücke),Behandlungsdatum, 469/469. Responder: 'CSV exportieren (Responder)' → outcomes-responder-2026-12-10.csv, Pseudonym,Auge,Responder-Bucket,Δ Visus (Buchstaben),Messdatum, 30/30. Visus: 'CSV exportieren' → outcomes-cohort-2026-12-10.csv (Pseudonym,Auge,Datum,Tage seit Baseline,Behandlungsindex,Visus (logMAR),Snellen Zähler,Snellen Nenner), 512/512. No URLs/links in any CSV. Pseudonym EM-UKT-0001 → /case/pat-ukt-001 showing 'Pseudonym' + EM-UKT-0001; 'Zurück' → /analysis?tab=trajectories&cohort=<Tübingen>&metric=visus.

### UIR-TRAJ-041

**Result: pass**

Short: Dark: ticks #9ca3af, axis titles rgb(209,213,219), legend oklch(0.872…), grid #374151; light: ticks #6b7280, titles rgb(55,65,81), grid #e5e7eb; median #10b981 in all 3 panels, both themes

Steps: Verläufe (Visus, Tübingen) in dark mode, read SVG fills/strokes per panel; switched to 'Hell' via the sidebar 'Design' menu; read again; switched back to 'Dunkel' (procedure order reversed because the run was in dark mode).
Observed: dark: tick fill #9ca3af, axis title fill rgb(209,213,219), legend 'Kohorten-Median Visus' color oklch(0.872 0.01 258.3) (light grey), grid #374151; light: tick #6b7280, axis title rgb(55,65,81), grid #e5e7eb, card background white; median stroke #10b981 in OD, OS and combined in both themes (clearly visible, screenshot).

### UIR-TRAJ-042

**Result: pass**

Short: No cohort: 'Alle Patienten' / '245 Patient:innen · 245 Fälle'; via 'Outcomes anzeigen': 'Checks Test:Universitätsklinikum Tübingen' / '30 Patient:innen · 30 Fälle' (no 'Outcomes' prefix)

Steps: Verläufe without ?cohort= (UIR-TRAJ-032 run, header read); then 'Outcomes anzeigen' of the Tübingen search (UIR-TRAJ-015) and ?cohort=<Tübingen> (screenshot); also 'Checks Test' (UIR-TRAJ-030).
Observed: 'Alle Patienten' / '245 Patient:innen · 245 Fälle'; 'Checks Test:Universitätsklinikum Tübingen' / '30 Patient:innen · 30 Fälle'; 'Checks Test' / '245 Patient:innen · 245 Fälle'; no 'Outcomes' prefix.

### UIR-TRAJ-043

**Result: pass**

Short: Layers off: 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, …'; curves on: 'Klicken Sie auf eine Kurve oder einen Messpunkt, …' (Visus + CRT); compare: 'Einzelfallansicht nur ohne Kohortenvergleich'; EN: 'Click a curve or a measurement point to open the case view.'

Steps: all 245 (no 'Testkohorte' in this seed; layer states set explicitly): curves + points off; curves on; CRT tab; compare via ?cohorts=<DR>,<AMD-Test>; single cohort again with curves on, sidebar 'English'. Read the element directly preceding the panel grid.
Observed: 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.'; 'Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.' (Visus and CRT); 'Einzelfallansicht nur ohne Kohortenvergleich'; EN 'Click a curve or a measurement point to open the case view.' — in each case the element directly before the panel grid.

### UIR-TRAJ-044

**Result: pass**

Short: 'Hilfe' → dialog 'Hilfe zu Verläufen' with 'Einzelfallansicht öffnen', 'Kohorten vergleichen', 'Diagramm-Anzeige', 'Rohdaten anzeigen'; Tab ×6 stays inside ('Schließen'); Escape → focus on help button; EN 'Help on trajectories'

Steps: 'Hilfe' (real click); read sections; Tab ×6, Escape (real keys); English, opened help.
Observed: dialog 'Hilfe zu Verläufen' with sections 'Einzelfallansicht öffnen' (click on curve/point, requires curves or points shown; pseudonym under 'Rohdaten anzeigen'; in compare mode a chart click opens no case and the raw data show only the base cohort), 'Kohorten vergleichen' (up to 4 cohorts, own colours, 'Einzelne Kohorte anzeigen' ends it), 'Diagramm-Anzeige' (layers, time axis, Y-metric), 'Rohdaten anzeigen' — consistent with UIR-TRAJ-023/030/040/043. After 6 Tabs focus on 'Schließen' inside the dialog; Escape → dialog gone, focus on the button with aria-label 'Hilfe zu Verläufen'; EN title 'Help on trajectories'.

### UIR-TRAJ-045

**Result: pass**

Short: CRT Δ ticks x 0…1000, y -100 0 100; Visus y '-0,5' (DE) / '-0.5' (EN); median tooltip DE '-0,19 – -0,03 … -0,1', EN '-0.19 – -0.03 … -0.1'; 0 unclipped data shapes

Steps: Verläufe all 245, CRT with Y 'Δ (µm zur Baseline)', then Visus, DE and EN; curves on; hovered a median point (EN and DE); counted path/circle elements of the OD panel outside a clip-path.
Observed: CRT (y-label 'CRT-Veränderung zum Ausgangswert (µm)') ticks x 0 200 400 600 800 1000, y -100 0 100; Visus DE x 0 250 500 750 1000, y -1 -0,5 0 0,5 1; EN y -1 -0.5 0 0.5 1; median tooltip EN 'Days since baseline: 453 | IQR: -0.19 – -0.03 | Cohort median visual acuity: -0.1', DE 'Tage seit Baseline: 453 | IQR: -0,19 – -0,03 | Kohorten-Median Visus: -0,1'; no thousands separators seen; 0 data shapes outside the clip-path (zoom screenshot shows curves inside the plot area). 'Alter vs. Visus' (Aggregiert) and the case-view visus tooltip were not re-hovered in this item (round 2: 'Age: 51 yr | Visual Acuity: 0.35' / 'Alter: 51 J. | Visus: 0,35').
