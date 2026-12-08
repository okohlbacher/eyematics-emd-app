# Manual-item pre-run — cycle Z0, round 1 (pretest)

Executed by Claude at the operator's request (pretest time pressure, 2026-12-07) for the fix scenarios, AT cases and
the Pflichtenheft item that were still open in `RESULT.yaml`. **This extends O-51 (registry items only) — the
operator records it in `deviations.md`.** Every result must be reviewed and transferred by a tester; every fail is
reproduced manually before it becomes a finding. `RESULT.yaml` is not edited.

| Field | Value |
|---|---|
| Round / cycle | round 1 / Z0 |
| Version | 1.21.0 |
| Digest | `sha256:793cb22ac5925fbcbb3f7378f0cfb96e272b2628e61cd915e771673c54d70860` |
| Container | `emd-registry`, `docker run -d -p 127.0.0.1:3313:3000 -v emd-registry-vol:/data ghcr.io/okohlbacher/eyematics-emd-app@<digest>` (started by the operator via `!`, fresh volume) |
| `healthz` | `{"status":"ok","version":"1.21.0"}` — equals `version` |
| `docker inspect` | not run (Docker not reachable from the agent sandbox); image pulled by digest |
| Differences to EMD-accept | local plain HTTP on `127.0.0.1:3313`, no reverse proxy, fresh default seed, image-default `settings.yaml` |
| Browser tool | `mcp__claude-in-chrome__*` |
| Date | 2026-12-07 (Europe/Berlin) |
| Claude Code | 2.1.337 (cycle pins 2.1.327 — deviation) |
| Seeded test cohorts (klinikleitung, via API, as in the acceptance specs) | Testkohorte `ageRange [70,null]`, Vergleichskohorte `[null,60]`, Alterskohorte `[50,null]` |

Result values: `pass`, `fail`, `not testable` (reason), `review` (visual judgement or ambiguous — tester decides).

## Summary

**Totals (84 items):** pass 63 · fail 6 · review 6 · not testable 9

| Item            | Result       | Observed (short)                                                                                                                                                                                                                                                                                       | Screenshot                                                        |
| --------------- | ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------- |
| Z0-P22/S1       | pass         | Analyse from nav: header has 'Kohorte wählen' with Alle Patienten, Alterskohorte, Testkohorte, Vergleichskohorte                                                                                                                                                                                       | [Z0-P22-S1.jpg](manual-run/Z0-P22-S1.jpg)                         |
| Z0-P22/S2       | pass         | Testkohorte chosen; Verläufe heading 'Testkohorte'; 147 patients in header and Verläufe subtitle (heading invisible in dark mode, cf. UIR-TRAJ-042)                                                                                                                                                    | [Z0-P22-S2.jpg](manual-run/Z0-P22-S2.jpg)                         |
| Z0-P22/S3       | pass         | Switch to Vergleichskohorte in Verläufe → Aggregiert header 'Aktive Kohorte: Vergleichskohorte', 33 Fälle = Kohortenbildung 'Kohorte: 33 Fälle'                                                                                                                                                        | [Z0-P22-S3.jpg](manual-run/Z0-P22-S3.jpg)                         |
| Z0-P22/S4       | pass         | Testkohorte vs. Alle Patienten, then Vergleichskohorte chosen → legend 'Vergleichskohorte (N=33)', 'Alle Patienten (N=245)'; no Testkohorte                                                                                                                                                            | [Z0-P22-S4.jpg](manual-run/Z0-P22-S4.jpg)                         |
| Z0-P23/S1       | pass         | Aggregiert: 'Kohorten vergleichen' at same position as on Verläufe (x1619,y352,w193); drawer shows 'Testkohorte (N=147) · Basis-Kohorte (fest)'                                                                                                                                                        | [Z0-P23-S1.jpg](manual-run/Z0-P23-S1.jpg)                         |
| Z0-P26/S1       | pass         | Drawer on Aggregiert: 'Alle Patienten (N=245)' first and checked                                                                                                                                                                                                                                       | [Z0-P23-S1.jpg](manual-run/Z0-P23-S1.jpg)                         |
| Z0-P26/S2       | pass         | After closing: legend 'Testkohorte (N=147 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'; 'Diagnoseverteilung nach Kohorte' has 2 pies                                                                                                                                                        | [Z0-P26-S4.jpg](manual-run/Z0-P26-S4.jpg)                         |
| Z0-P26/S4       | pass         | Age-vs-visus: Testkohorte scatter (147 points, #6ee7b7) rendered after Alle Patienten (245, #fcd34d) = on top; colour = legend colour                                                                                                                                                                  | [Z0-P26-S4.jpg](manual-run/Z0-P26-S4.jpg)                         |
| Z0-P23/S2       | pass         | Testkohorte vs. Vergleichskohorte on Aggregiert: legend with N; diagnosis 2 pies; age-vs-visus 2 series 'Testkohorte', 'Vergleichskohorte'                                                                                                                                                             | [Z0-P23-S2.jpg](manual-run/Z0-P23-S2.jpg)                         |
| Z0-P23/S4       | pass         | Comparison made on Aggregiert → Verläufe shows '2 Kohorten verglichen · Testkohorte, Vergleichskohorte'; back on Aggregiert legend still lists Vergleichskohorte                                                                                                                                       | [Z0-P23-S4.jpg](manual-run/Z0-P23-S4.jpg)                         |
| Z0-P23/S5       | pass         | Legend colours equal in both tabs: Testkohorte rgb(110,231,183), Vergleichskohorte rgb(252,211,77)                                                                                                                                                                                                     | [Z0-P23-S4.jpg](manual-run/Z0-P23-S4.jpg)                         |
| Z0-P23/S3       | pass         | 'Einzelne Kohorte anzeigen' on Aggregiert: no Vergleichskohorte legend, 1 pie, 1 scatter series; header 'Aktive Kohorte: Testkohorte'                                                                                                                                                                  | [Z0-P23-S3.jpg](manual-run/Z0-P23-S3.jpg)                         |
| Z0-P23/S17      | pass         | Alter Min 70 → 'Kohorte analysieren': drawer shows 'Gefilterte Kohorte · Alter ≥ 70 (N=147) · Basis-Kohorte (fest)'; legend Gefilterte + Alle Patienten with N, also on Verläufe                                                                                                                       | [Z0-P23-S17.jpg](manual-run/Z0-P23-S17.jpg)                       |
| Z0-P23/S18      | pass         | Order Alle Patienten, Gefilterte, Alterskohorte, Testkohorte, Vergleichskohorte in drawer and selector (EN: 'All patients', 'Filtered cohort · Age ≥ 70'); Testkohorte → back to filtered: header and legend correct                                                                                   | [Z0-P23-S18.jpg](manual-run/Z0-P23-S18.jpg)                       |
| Z0-P26/S3       | pass         | 'Alle Patienten' N=245 in the comparison (Aggregiert/Verläufe) = 'Alle Patienten (N=245 Patient:innen)' in the case view 'Vergleichskohorte wählen'                                                                                                                                                    | [Z0-P23-S10.jpg](manual-run/Z0-P23-S10.jpg)                       |
| Z0-P23/S10      | pass         | Case view EM-UKA-0001: 'Kohorten vergleichen' opens aside 'Vergleichskohorte wählen' (radios, exactly 1); lists Alle Patienten, Alterskohorte, Testkohorte — not Vergleichskohorte (case is 70 y)                                                                                                      | [Z0-P23-S10.jpg](manual-run/Z0-P23-S10.jpg)                       |
| Z0-P23/S9       | pass         | All three opened by 'Kohorten vergleichen'; 'Alle Patienten' first; options '<Name> (N=<n> Patient:innen)'; same relative order (Alle Patienten, Alterskohorte, Testkohorte, [Vergleichskohorte])                                                                                                      | [Z0-P23-S10.jpg](manual-run/Z0-P23-S10.jpg)                       |
| Z0-P23/S11      | review       | Same drawer layout and colour swatches; case view uses radios (Aggregiert/Verläufe checkboxes) and a different hint text; all panels light with very low-contrast labels in dark mode                                                                                                                  | [Z0-P23-S11-case-panel.png](manual-run/Z0-P23-S11-case-panel.png) |
| Z0-P23/S6       | pass         | Visus axis 'Visus (logMAR)' and CRT axis 'Netzhautdicke (µm)' in Verläufe (absolute) and in the case view                                                                                                                                                                                              | [Z0-P23-S7.jpg](manual-run/Z0-P23-S7.jpg)                         |
| Z0-P23/S7       | pass         | Median line named 'Kohorten-Median CRT' in Verläufe (CRT) and in the case view with 'Kohorten-Referenz anzeigen' ticked                                                                                                                                                                                | [Z0-P23-S7-case.jpg](manual-run/Z0-P23-S7-case.jpg)               |
| Z0-P23/S8       | fail         | Tooltip formats differ: Aggregiert has no heading line ('Alter: 72 J.' / 'Visus: 0,66'); Verläufe 'Tage seit Baseline: 410'; case '7,8 Monate seit Erstvisite'                                                                                                                                         | [Z0-P23-S8-aggregiert.jpg](manual-run/Z0-P23-S8-aggregiert.jpg)   |
| Z0-P23/S16      | pass         | DE: decimal commas in all tooltips and tick labels (0,66 / -0,08 / 0,17 / 0,25…); EN: decimal points (0.66 / -0.07 / 0.11 / 0.25…). Chart labels 'Median: 0.34' and 'Visus Ø 0.51' use a point in DE                                                                                                   | [Z0-P23-S16-case-en.jpg](manual-run/Z0-P23-S16-case-en.jpg)       |
| Z0-P23/S14      | pass         | Verläufe x ticks 0/200/400/600/800 (Behandlung: 0/5/10/15/20/25); y CRT Δ -50/0/50, CRT abs 0–800 step 200, Visus Δ -1/-0,5/0/0,5/1                                                                                                                                                                    | [Z0-P23-S19.jpg](manual-run/Z0-P23-S19.jpg)                       |
| Z0-P23/S19      | pass         | 'Tag' / 'Behandlung #' below the slider, above the legend, inside the SVG, not on tick labels — Visus, CRT, Anzahl Behandlungen and Testkohorte vs. Alle Patienten (DOM geometry)                                                                                                                      | [Z0-P23-S19.jpg](manual-run/Z0-P23-S19.jpg)                       |
| Z0-P23/S12      | pass         | Alle Patienten (245), Visus, Individuelle Kurven on: IQR untick → chart updated after 118 ms, re-tick after 149 ms (≤ 2 s)                                                                                                                                                                             | [Z0-P23-S12.jpg](manual-run/Z0-P23-S12.jpg)                       |
| Z0-P23/S15      | pass         | CRT with Individuelle Kurven: every path/point outside the plot grid sits under a clip-path (OD 15, OS 23, OD+OS 32 such elements, 0 unclipped); visually clipped at the plot edge                                                                                                                     | [Z0-P23-S15.jpg](manual-run/Z0-P23-S15.jpg)                       |
| Z0-P23/S13      | review       | All three views use Recharts cards with the same frame/title style, dashed grid and dark tooltip box; Visus green (#10b981 family), CRT violet (#8b5cf6 family) in all views — visual judgement                                                                                                        | [Z0-P23-S8-verlaeufe.jpg](manual-run/Z0-P23-S8-verlaeufe.jpg)     |
| Z0-P11/S1       | pass         | Button text 'Hilfe', accessible name 'Hilfe zu Verläufen', in the same toolbar row directly right of 'Diagramm-Anzeige' (y 352)                                                                                                                                                                        | [Z0-P19-S1.jpg](manual-run/Z0-P19-S1.jpg)                         |
| Z0-P13/S1       | pass         | With 'Individuelle Kurven' ticked: 'Klicken Sie auf eine Kurve oder einen Messpunkt, um die Einzelfallansicht zu öffnen.' visible directly above the chart cards (text bottom 681 px, card top 689 px)                                                                                                 | [Z0-P19-S1.jpg](manual-run/Z0-P19-S1.jpg)                         |
| Z0-P19/S1       | pass         | 'Rohdaten anzeigen': column 'Pseudonym' — 2282/2282 cells are links (e.g. EM-UKA-0001 → /case/pat-uka-001)                                                                                                                                                                                             | [Z0-P19-S1.jpg](manual-run/Z0-P19-S1.jpg)                         |
| Z0-P21/S2       | pass         | Hover mid-segment of a per-patient curve: an emphasis path of 3.75 px appears (others 1.5 px); tooltip 'Patient: EM-UKM-0001'; cursor pointer                                                                                                                                                          | [Z0-P21-S2.png](manual-run/Z0-P21-S2.png)                         |
| Z0-P21/S1       | pass         | Click at the same mid-segment position → /case/pat-ukm-0001, h1 'EM-UKM-0001' = tooltip 'Patient: EM-UKM-0001'                                                                                                                                                                                         | [Z0-P21-S1.jpg](manual-run/Z0-P21-S1.jpg)                         |
| Z0-P21/S3       | pass         | Click on a measurement point (vertex at 641 d, tooltip 'Patient: EM-UKA-0017') → /case/pat-uka-017, h1 'EM-UKA-0017'                                                                                                                                                                                   | [Z0-P21-S3.png](manual-run/Z0-P21-S3.png)                         |
| Z0-P24/S1       | pass         | Hover first 'Bestätigen' (EM-UKA-0001): tooltip 'Markiert diesen Messwert als geprüft und korrekt. Die Markierung gilt nur für Ihr Benutzerkonto. Die Daten im Quellsystem werden nicht verändert.'                                                                                                    | [Z0-P24-S1.jpg](manual-run/Z0-P24-S1.jpg)                         |
| Z0-P24/S2       | pass         | Hover 'Von Analysen ausschließen': 'Dieser Fall wird in Ihren Kohortenanalysen nicht mehr berücksichtigt. Der Ausschluss gilt nur für Ihr Benutzerkonto und ist jederzeit rückgängig zu machen …'                                                                                                      | [Z0-P24-S2.png](manual-run/Z0-P24-S2.png)                         |
| Z0-P24/S3       | pass         | Focus on 'Von Analysen ausschließen' shows the same tooltip; it is also the accessible description (aria-describedby)                                                                                                                                                                                  | [Z0-P24-S3.png](manual-run/Z0-P24-S3.png)                         |
| Z0-P24/S4       | pass         | EN: hover 'Exclude from analyses' → 'This case will no longer be included in your cohort analyses. The exclusion applies to your user account only and can be undone at any time via “Include in analyses”.'                                                                                           | [Z0-P24-S4.png](manual-run/Z0-P24-S4.png)                         |
| Z0-P25/S1       | pass         | AB slate (oklch 0.446 0.043 257, low chroma), UB sky blue (oklab 0.391 -0.044 -0.079 /0.6, text sky); neither amber ('auffällig' oklch 0.666 0.179 58) nor red ('Kritisch' = red family per spec); AB ≠ UB                                                                                             | [Z0-P25.png](manual-run/Z0-P25.png)                               |
| Z0-P25/S2       | pass         | AB: title 'Therapieabbrecher – 1032 Tage ohne Behandlung', aria-label 'Therapieabbrecher'; UB: title 'Therapieunterbrecher – 287 Tage ohne Behandlung', aria-label 'Therapieunterbrecher'                                                                                                              | [Z0-P25.png](manual-run/Z0-P25.png)                               |
| Z0-P25/S3       | pass         | EM-UKA-0001 (UB, has 'auffällig' CRT 412 µm): panel badge 'Therapieunterbrecher (287d)' sky blue vs. value pill 'auffällig' amber — clearly different                                                                                                                                                  | [Z0-P25.png](manual-run/Z0-P25.png)                               |
| AT-USM-005-03   | pass         | No session: /cohort, /admin, /analysis, /case/pat-uka-001 → /login; 8 API endpoints without token → 401 'Authentication required', no data                                                                                                                                                             | —                                                                 |
| AT-USM-006-01   | pass         | forscher1 wrong password → 'Falsches Passwort. Bitte versuchen Sie es erneut. Noch 4 Versuch(e) übrig.'; then correct password → logged in (/)                                                                                                                                                         | [AT-USM-006-01.jpg](manual-run/AT-USM-006-01.jpg)                 |
| AT-DAT-001-01   | pass         | After login landing page '/' with data-basis figures and 'Angeschlossene Zentren und Standorte'; via Kohortenbildung → 'Startseite' back to it; logout button present on every page                                                                                                                    | [AT-DAT-001-01.jpg](manual-run/AT-DAT-001-01.jpg)                 |
| AT-USM-004-01   | pass         | forscher1: nav Startseite/Kohortenbildung/Analyse/Datenqualität; /admin, /settings, /audit → '/'; API /api/auth/users 403, PUT /api/settings 403 'admin role required', DELETE user 403                                                                                                                | [AT-DAT-001-01.jpg](manual-run/AT-DAT-001-01.jpg)                 |
| AT-USM-004-03   | pass         | forscher1 (UKA): API bundles only 'Universitätsklinikum Aachen' even with ?center=org-ukc; /case/pat-ukc-001 → 'Fall nicht gefunden.'                                                                                                                                                                  | [AT-USM-004-03.jpg](manual-run/AT-USM-004-03.jpg)                 |
| AT-USM-007-01   | pass         | 'Abmelden' present on /, /cohort, /analysis, /quality, /case, /account; logout from the case view → /login; Back and the previous URL stay on /login; API 401                                                                                                                                          | —                                                                 |
| AT-DAT-002-01   | pass         | klinikleitung (O-11): landing lists 6 centres UKA/UKC/UKG/UKL/UKM/UKT with full name and location = data/centers.json (6 entries); none missing/extra                                                                                                                                                  | [AT-DAT-002-01.jpg](manual-run/AT-DAT-002-01.jpg)                 |
| AT-DAT-003-01   | pass         | Per centre 'Fälle' and date match the FHIR bundles: UKA 35/08.04.26, UKC 45/24.04.26, UKG 45/28.04.26, UKL 45/03.04.26, UKM 45/05.04.26, UKT 30/08.04.26                                                                                                                                               | [AT-DAT-002-01.jpg](manual-run/AT-DAT-002-01.jpg)                 |
| AT-DAT-003-02   | not testable | Variant 'total delivered' holds (245 / 1775 shown); variant 'total not delivered' needs a dataset without stub patients — not available in the image seed                                                                                                                                              | [AT-DAT-002-01.jpg](manual-run/AT-DAT-002-01.jpg)                 |
| AT-KOH-002-01   | fail         | Numeric range filter correct (Visus 0,5–0,6: 20 = reference 20, boundaries inclusive); no range filter for a time period exists in Kohortenbildung                                                                                                                                                     | [AT-KOH-002-02.jpg](manual-run/AT-KOH-002-02.jpg)                 |
| AT-KOH-002-02   | pass         | Multi-select: AMD → 149, AMD+DR → 168; + Weiblich + UKA + UKC → 39 = reference 39, identical case IDs                                                                                                                                                                                                  | [AT-KOH-002-02.jpg](manual-run/AT-KOH-002-02.jpg)                 |
| AT-KOH-003-01   | pass         | Cohort counts and case lists equal the reference sets (Visus 0,5–0,6: 20; AMD∪DR ∧ W ∧ UKA/UKC: 39)                                                                                                                                                                                                    | [AT-KOH-002-02.jpg](manual-run/AT-KOH-002-02.jpg)                 |
| AT-KOH-002-03   | fail         | Min > Max: red message 'Untergrenze darf die Obergrenze nicht überschreiten', filter not applied; non-numeric 'abc' in Visus Min accepted without any message; no date fields to test                                                                                                                  | [AT-KOH-002-03.png](manual-run/AT-KOH-002-03.png)                 |
| AT-KOH-003-03   | pass         | Alter Min 110 → 'Kohorte: 0 Fälle', empty table, CSV/JSON/'Kohorte analysieren' disabled, no error                                                                                                                                                                                                     | [AT-KOH-003-03.jpg](manual-run/AT-KOH-003-03.jpg)                 |
| AT-KOH-003-02   | fail         | Level 1 OK (Testkohorte 147 → 'Testkohorte:W' 84, saved as gender female + age ≥ 70); level 2 filters to 9 UKA cases, but saving the prefilled name 'Testkohorte:W:UKA' is rejected: 'Name darf nur einen Doppelpunkt enthalten'                                                                       | [AT-KOH-003-02.jpg](manual-run/AT-KOH-003-02.jpg)                 |
| AT-KOH-004-02   | pass         | Empty name → 'Kohorte speichern' disabled; existing name 'Testkohorte' → 'Dieser Name ist bereits vergeben', nothing overwritten                                                                                                                                                                       | [AT-KOH-004-02.png](manual-run/AT-KOH-004-02.png)                 |
| AT-KOH-005-01   | fail         | All 4 saved searches listed and loadable; one toggle 'Nach Datum' (newest first) ⇄ 'Nach Name' (A→Z) — no ascending/descending choice per key                                                                                                                                                          | [AT-KOH-005-01.jpg](manual-run/AT-KOH-005-01.jpg)                 |
| AT-KOH-004-01   | pass         | 'Testkohorte:W' saved, logout, login, load → 'Geladene Kohorte: Testkohorte:W', Weiblich ticked, Alter Min 70, 84 Fälle (as saved)                                                                                                                                                                     | [AT-KOH-004-01.jpg](manual-run/AT-KOH-004-01.jpg)                 |
| AT-FALL-001-01  | pass         | Testkohorte:W Detailansicht, row 'EM-UKA-0011' clicked → /case/pat-uka-011, heading 'EM-UKA-0011'                                                                                                                                                                                                      | [AT-FALL.jpg](manual-run/AT-FALL.jpg)                             |
| AT-FALL-002-01  | pass         | Case view shows only pseudonym EM-UKA-0011, age, sex, site; source Patient has only identifier urn:eyematics:pseudonym; no name/address/KIS number; birth date not shown; URL uses internal id pat-uka-011; title 'emd-app'                                                                            | [AT-FALL.jpg](manual-run/AT-FALL.jpg)                             |
| AT-FALL-003-01  | pass         | Injections: 17 listed = 17 Procedure resources, chronological 5.3.2024 … 24.1.2026; '85 Kontakte' = 68 Observations + 17 Procedures                                                                                                                                                                    | [AT-FALL.jpg](manual-run/AT-FALL.jpg)                             |
| AT-FALL-004-01  | review       | Single values, Δ chart and distributions present; reference lines 'Visus Ø 0.51' and 'CRT Ø 360' are identical on EM-UKA-0001 and EM-UKA-0011 — not patient values; CRT Ø = mean of all CRT observations (360); Visus Ø 0.51 matches neither the all-patient mean (0,349) nor the patient mean (0,457) | [AT-FALL.jpg](manual-run/AT-FALL.jpg)                             |
| AT-FALL-005-01  | pass         | Header 'Kritische Überschreitungen: 1× CRT > 400 µm, 5× IOD > 21 mmHg' = data (1 CRT > 400, 5 IOD > 21); 'Kritisch' line in the chart; no AE badge for a case without AE (EM-UKA-0001 shows '1 Unerwünschte Ereignisse')                                                                               | [AT-FALL.jpg](manual-run/AT-FALL.jpg)                             |
| AT-FALL-006-01  | review       | 'Kohorten-Referenz anzeigen' overlays 'Kohorten-Median Visus/CRT' and 'Kohorten-IQR … (25.–75. Perz.)' with the patient values; method (median, IQR) is labelled; aggregate not recomputed                                                                                                             | [AT-FALL-006-01.jpg](manual-run/AT-FALL-006-01.jpg)               |
| AT-ANL-002-01   | review       | Verläufe show Visus/CRT over time per eye with axis titles and units ('Tag', 'Visus (logMAR)', 'Netzhautdicke (µm)', 'Δ (µm zur Baseline)'); values not recomputed against a reference                                                                                                                 | [Z0-P23-S19.jpg](manual-run/Z0-P23-S19.jpg)                       |
| AT-ANL-002-02   | pass         | Two cohorts compared in Verläufe and Aggregiert: distinct colours (#6ee7b7 / #fcd34d) with legend '<Name> (N=… Patient:innen)'; up to 4 cohorts; sub-cohorts (e.g. Testkohorte:W) selectable                                                                                                           | [Z0-P23-S4.jpg](manual-run/Z0-P23-S4.jpg)                         |
| AT-QUAL-010-01  | pass         | /quality 'Therapiestatus' = Therapieabbrecher → 183 rows, all AB; = Therapieunterbrecher → 55 rows, all UB; equals the reference (183 / 55); Kohortenbildung preset 'Therapie-Abbrecher' → 183 Fälle                                                                                                   | —                                                                 |
| AT-USM-004-02   | fail         | admin (IT-Administrator): Verwaltung/Einstellungen/Protokoll accessible — but data views are too: menu shows Kohortenbildung/Analyse/Datenqualität/Dokumentationsqualität, /cohort 245 Fälle, /case/pat-ukc-0001 opens, API bundles 200 (6 sites)                                                      | [AT-USM-004-02.jpg](manual-run/AT-USM-004-02.jpg)                 |
| AT-USM-001-01   | pass         | admin → Verwaltung → 'Nutzer anlegen': attest1 / Forscher/in / UKA saved, listed 'attest1 · Test Eins · Forscher/in · UKA · 7.12.2026'; login with a newly created account works (attest2, generated password → 200)                                                                                   | [AT-USM-001-01.jpg](manual-run/AT-USM-001-01.jpg)                 |
| AT-USM-001-02   | pass         | attest2 with UKA + UKC: list 'Forscher/in · UKA UKC'; edit view shows UKA and UKC selected; login → bundles of Aachen and Chemnitz only                                                                                                                                                                | [AT-USM-001-01.jpg](manual-run/AT-USM-001-01.jpg)                 |
| AT-USM-001-03   | pass         | Empty form → 'Pflichtfeld' under Benutzerkennung/Vorname/Nachname + 'Mindestens ein Standort muss zugewiesen werden'; without Kennung → 'Pflichtfeld', not saved; no role → impossible (role select has no empty option, default Forscher/in)                                                          | [AT-USM-001-03.png](manual-run/AT-USM-001-03.png)                 |
| AT-QUAL-009-01  | pass         | Criteria in Einstellungen 'Therapieunterbrechung' (t = 120, t' = 365 days, with explanation); AB/UB of all 245 cases = rule (183/55/7); badge tooltip states the gap ('Therapieunterbrecher – 287 Tage ohne Behandlung'); t → 200: UB 54 / active 8 = recomputed reference; restored to 120            | —                                                                 |
| EMDREQ-QUAL-009 | pass         | Same evidence as AT-QUAL-009-01: therapy breaker/interrupter flags follow the configured day thresholds, are shown per case (AB/UB badge with gap days) and change with the criterion                                                                                                                  | —                                                                 |
| AT-USM-006-02   | pass         | maxLoginAttempts: 5 (settings.yaml): attempts 1–4 → 401 attemptsRemaining 4…1; 5th → 429 'Account locked' retryAfterMs 32000; 6th and the correct password → 429 (locked); configurable only in settings.yaml (no UI field)                                                                            | —                                                                 |
| AT-USM-005-01   | not testable | Requires an enrolled second factor and a real authenticator app (TOTP)                                                                                                                                                                                                                                 | —                                                                 |
| AT-USM-005-02   | not testable | Requires an account with enrolled TOTP (see AT-USM-005-01); the wrong-OTP path relates to UIR-AUTH-014 (registry fail: no lockout after 6 wrong OTPs)                                                                                                                                                  | —                                                                 |
| AT-USM-008-03   | not testable | Inactivity timeout is configured only in settings.yaml (auth.inactivityTimeoutMs = 600000, warningBeforeMs = 180000); no UI field — change needs host access                                                                                                                                           | —                                                                 |
| AT-USM-008-02   | not testable | Needs ≥ 15 min of controlled idle/activity timing in one session (timeout 10 min); not run in this pass                                                                                                                                                                                                | —                                                                 |
| AT-KOH-001-01   | not testable | No UI for configuring the offered filter parameters (Einstellungen has 2FA, session, therapy thresholds, clinical thresholds, plausibility ranges, data source); configuration would need host access                                                                                                  | —                                                                 |
| AT-KOH-001-02   | review       | Offered filters: Diagnose (AMD/DR + subtypes), Geschlecht, Zentren, Alter, Visus, Netzhautdicke, Komorbiditäten, HbA1c, Wirkstoff, Lateralität, presets — all backed by FHIR resources in the data; no core-dataset feature list in the repo to compare against                                        | —                                                                 |
| AT-KOH-006-01   | not testable | Needs a data update with changed test data in /data (host access) before re-running a saved definition                                                                                                                                                                                                 | —                                                                 |
| AT-KOH-007-01   | pass         | forscher1 (UKA): CSV 35 rows, column Center only 'Universitätsklinikum Aachen'; JSON 35 records, centerId only org-uka; pseudonyms EM-UKA-*; no name/address/KIS; JSON contains full birthDate                                                                                                         | —                                                                 |
| UIR-AUTH-014    | not testable | Needs a user with enrolled TOTP (authenticator app) to reach the OTP step; registry run had 'fail' (no lockout after 6 password+wrong-OTP cycles)                                                                                                                                                      | —                                                                 |
| AT-USM-008-01   | not testable | Not completed by the agent (idle run aborted); the tester reports having verified the inactivity logout manually — enter the tester's own result                                                                                                                                                       | —                                                                 |

## Items

### Z0-P22/S1

**Result: pass**

Clicked 'Analyse' in the navigation (/analysis). Header (h1 'Kohortenanalyse' block) contains combobox 'Kohorte wählen' (inside header: true), options `Alle Patienten, Alterskohorte, Testkohorte, Vergleichskohorte`; 'Aktive Kohorte: Alle Patienten', '245 Fälle in der aktuellen Kohorte · 245 Patient:innen'.

### Z0-P22/S2

**Result: pass**

From /analysis chose 'Testkohorte' in 'Kohorte wählen', opened 'Verläufe'. Header: 'Aktive Kohorte: Testkohorte', '147 Fälle in der aktuellen Kohorte · 147 Patient:innen'. Verläufe heading (DOM) 'Testkohorte', subtitle 'outcomes-subtitle' = '147 Patient:innen · 147 Fälle' — same patient count. Note: in dark mode the heading text is not visible in the screenshot (same defect as UIR-TRAJ-042).

### Z0-P22/S3

**Result: pass**

In Verläufe (Testkohorte) chose 'Vergleichskohorte' in 'Kohorte wählen', opened 'Aggregiert': header 'Aktive Kohorte: Vergleichskohorte', '33 Fälle in der aktuellen Kohorte · 33 Patient:innen'. On /cohort after 'Zurücksetzen' and loading the saved search: 'Geladene Kohorte: Vergleichskohorte', 'Kohorte: 33 Fälle' — equal.

### Z0-P22/S4

**Result: pass**

Opened /analysis?cohort=<Testkohorte>&tab=trajectories (equivalent of 'Outcomes anzeigen'), 'Kohorten vergleichen': 'Alle Patienten (N=245 Patient:innen)' preselected, Testkohorte '· Basis-Kohorte (fest)'. Closed with Escape: legend 'Testkohorte (N=147 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'. Chose 'Vergleichskohorte' in 'Kohorte wählen': header 'Aktive Kohorte: Vergleichskohorte · verglichen mit: Alle Patienten'; legend 'Vergleichskohorte (N=33 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'; no 'Testkohorte'. Side observation: in dark mode the option labels in the drawer have very low contrast (screenshot).

### Z0-P23/S1 

**Result: pass**

Testkohorte analysis, tab 'Verläufe': button 'Kohorten vergleichen' bounding box x=1619, y=352, w=193; tab 'Aggregiert' (fresh load): x=1619, y=352, w=193 — identical. Click on Aggregiert opens the drawer 'Kohorten vergleichen' with 'Testkohorte (N=147 Patient:innen)· Basis-Kohorte (fest)' (checked, disabled).

### Z0-P26/S1

**Result: pass**

Same drawer opening as Z0-P23/S1 (first open on Aggregiert): options in order 'Alle Patienten (N=245 Patient:innen)' (checked), 'Alterskohorte (N=245)', 'Testkohorte (N=147) · Basis-Kohorte (fest)', 'Vergleichskohorte (N=33)'.

### Z0-P26/S2

**Result: pass**

Closed the drawer (Escape). Legend above the charts: 'Testkohorte (N=147 Patient:innen)' (swatch rgb(110,231,183)), 'Alle Patienten (N=245 Patient:innen)' (rgb(252,211,77)); '2 Kohorten verglichen'. Diagnosis card 'Diagnoseverteilung nach Kohorte' contains 2 pies headed 'Testkohorte' and 'Alle Patienten'. Side observation: pie labels overlap and are clipped at the card edge (screenshot Z0-P26-S4.jpg, top right).

### Z0-P26/S4

**Result: pass**

Card 'Alter vs. Visus nach Kohorte': two '.recharts-scatter' layers in DOM order Alle Patienten (245 symbols, fill #fcd34d) then Testkohorte (147 symbols, fill #6ee7b7) — the later layer is drawn on top. Chart legend 'Testkohorte' swatch #6ee7b7 = point colour; green points visible in the screenshot.

### Z0-P23/S2

**Result: pass**

Drawer on Aggregiert: ticked 'Vergleichskohorte', unticked 'Alle Patienten', Escape. '2 Kohorten verglichen'; legend 'Testkohorte (N=147 Patient:innen)', 'Vergleichskohorte (N=33 Patient:innen)'; 'Diagnoseverteilung nach Kohorte' 2 pies ('Testkohorte', 'Vergleichskohorte'); 'Alter vs. Visus nach Kohorte' 2 scatter series (147 #6ee7b7, 33 #fcd34d), chart legend 'Testkohorte', 'Vergleichskohorte'.

### Z0-P23/S4

**Result: pass**

After Z0-P23/S2 opened 'Verläufe': '2 Kohorten verglichen · Testkohorte, Vergleichskohorte'. Back on 'Aggregiert': legend 'Testkohorte (N=147 Patient:innen)', 'Vergleichskohorte (N=33 Patient:innen)'.

### Z0-P23/S5

**Result: pass**

Legend swatches (computed background colour): Aggregiert Testkohorte rgb(110,231,183), Vergleichskohorte rgb(252,211,77); Verläufe legend (ul.legend) Testkohorte rgb(110,231,183), Vergleichskohorte rgb(252,211,77); median lines use the same strokes. Note: colours are assigned by position — the second cohort got the same yellow that 'Alle Patienten' had in Z0-P26/S2.

### Z0-P23/S3

**Result: pass**

From the Testkohorte/Vergleichskohorte comparison on Aggregiert opened the drawer and clicked 'Einzelne Kohorte anzeigen': URL without 'cohorts=', header 'Aktive Kohorte: Testkohorte', no 'N Kohorten verglichen', no visible cohort legend, card title 'Diagnoseverteilung' with 1 pie, 'Alter vs. Visus' 1 scatter series; no visible 'Vergleichskohorte' text outside the selector.

### Z0-P23/S17

**Result: pass**

/cohort: 'Zurücksetzen', Alter Min = 70, 'Kohorte analysieren' → /analysis (Aggregiert), header 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70'. Drawer: 'Gefilterte Kohorte · Alter ≥ 70 (N=147 Patient:innen)· Basis-Kohorte (fest)' (checked, disabled), 'Alle Patienten' checked. After Escape legend 'Gefilterte Kohorte · Alter ≥ 70 (N=147 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'. Verläufe: '2 Kohorten verglichen · Gefilterte Kohorte · Alter ≥ 70, Alle Patienten', legend lists both.

### Z0-P23/S18

**Result: pass**

Saved cohorts Alterskohorte/Testkohorte/Vergleichskohorte present. Drawer (Aggregiert, filtered cohort Alter ≥ 70): 'Alle Patienten', 'Gefilterte Kohorte · Alter ≥ 70 … Basis-Kohorte (fest)', 'Alterskohorte', 'Testkohorte', 'Vergleichskohorte'; 'Kohorte wählen' same order. English: selector 'All patients', 'Filtered cohort · Age ≥ 70', 'Alterskohorte', 'Testkohorte', 'Vergleichskohorte'; drawer 'All patients (N=245 patients)', 'Filtered cohort · Age ≥ 70 (N=147 patients)· Primary cohort (locked)', … With 'Alle Patienten' selected: chose 'Testkohorte' → header 'Aktive Kohorte: Testkohorte · verglichen mit: Alle Patienten'; chose the filtered entry → 'Aktive Kohorte: Gefilterte Kohorte · Alter ≥ 70 · verglichen mit: Alle Patienten', legend 'Gefilterte Kohorte · Alter ≥ 70 (N=147 Patient:innen)', 'Alle Patienten (N=245 Patient:innen)'. Side observation: in 'Verteilung über Zentren' the yellow (Alle Patienten) bar is drawn left of the green (base cohort) bar, reverse of the legend order (screenshot).

### Z0-P26/S3

**Result: pass**

Comparison Testkohorte vs. Alle Patienten (Z0-P26/S2): 'Alle Patienten (N=245 Patient:innen)'. Case view EM-UKA-0001 (Testkohorte case), 'Kohorten vergleichen' → aside 'Vergleichskohorte wählen': 'Alle Patienten (N=245 Patient:innen)'. Equal.

### Z0-P23/S10

**Result: pass**

Opened Testkohorte on /cohort, 'Detailansicht', first row EM-UKA-0001 (W, 70) → /case/pat-uka-001. Button 'Kohorten vergleichen' opens aside 'Vergleichskohorte wählen', hint 'Genau eine Vergleichskohorte auswählen (Kohorten, die diesen Fall enthalten)', 3 radio inputs: 'Alle Patienten (N=245)' (checked), 'Alterskohorte (N=245)', 'Testkohorte (N=147)'; 'Vergleichskohorte' (age ≤ 60) not listed. Same drawer position/layout as on Verläufe; the heading and the hint text differ (per acceptance spec comment Q22 the case panel is 'analogous'). Side observation: in dark mode the panel has a white background and the option labels are very light grey — hardly legible (Z0-P23-S11-case-panel.png).

### Z0-P23/S9

**Result: pass**

Aggregiert and Verläufe drawers: 'Alle Patienten (N=245 Patient:innen)', 'Alterskohorte (N=245 Patient:innen)', 'Testkohorte (N=147 Patient:innen)· Basis-Kohorte (fest)', 'Vergleichskohorte (N=33 Patient:innen)'. Case view (EM-UKA-0001): 'Alle Patienten (N=245 Patient:innen)', 'Alterskohorte (N=245 Patient:innen)', 'Testkohorte (N=147 Patient:innen)' (Vergleichskohorte excluded because the case is not in it). Every button labelled 'Kohorten vergleichen'; order consistent.

### Z0-P23/S11

**Result: review**

Aggregiert/Verläufe: right-side drawer 'Kohorten vergleichen', hint 'Bis zu 4 Kohorten auswählen', checkbox + colour swatch per option, link 'Einzelne Kohorte anzeigen'. Case view: right-side drawer 'Vergleichskohorte wählen', hint 'Genau eine Vergleichskohorte auswählen (Kohorten, die diesen Fall enthalten)', radio + swatch per option. Expected 'checkbox or radio style … and the hint text look the same in all three views' — the input type and the hint differ by design (one vs. up to four cohorts); whether that counts as 'the same' is a judgement. All drawers render with a white background in dark mode; option labels are very light grey on white (low contrast).

### Z0-P23/S6

**Result: pass**

Verläufe (Testkohorte), Diagramm-Anzeige 'Absolut (logMAR)': y-axis label 'Visus (logMAR)'; metric tab CRT, 'Absolut (µm)': 'Netzhautdicke (µm)'. Case view EM-UKA-0001 'Visusverlauf und Netzhautdicke (CRT)': axis labels 'Visus (logMAR)' and 'Netzhautdicke (µm)'.

### Z0-P23/S7

**Result: pass**

Verläufe metric CRT: legend 'Kohorten-Median CRT' (all three panels). Case view EM-UKA-0001 after ticking 'Kohorten-Referenz anzeigen': line/legend 'Kohorten-Median CRT' (also 'Kohorten-Median Visus'). Note: 'Kohorten-Referenz anzeigen' was unticked when the case view opened (cf. UIR-CASE-018).

### Z0-P23/S8

**Result: fail**

Expected: each tooltip has 1 heading line with the x-axis value, then rows '<Bezeichnung>: <Wert>'. Observed (DE): Aggregiert age-vs-visus point: 'Alter: 72 J.' / 'Visus: 0,66' — the x value is a value row, there is no separate heading line. Verläufe median point (Testkohorte vs. Alle Patienten): heading 'Tage seit Baseline: 410', rows 'Testkohorte · Median: -0,08 logMAR', 'Alle Patienten · Median: -0,09 logMAR'. Case view visus point (Kohorten-Referenz on): heading '7,8 Monate seit Erstvisite', rows 'Visus (logMAR): 0,17', 'CRT (µm): 416 µm', 'Kohorten-Median Visus: 0,47', 'Kohorten-Median CRT: 344 µm'; without Kohorten-Referenz the heading is a date ('9/23/2024' in EN). Verläufe and case view match the pattern (heading styles differ: with/without label); Aggregiert does not. Reproduce manually.

### Z0-P23/S16

**Result: pass**

DE: Aggregiert tooltip 'Visus: 0,66', ticks '0,25 0,5 0,75'; Verläufe tooltip '-0,08 logMAR', ticks '-0,5 0,5'; case tooltip 'Visus (logMAR): 0,17', ticks '0,25 0,5 0,75'. EN: Aggregiert 'Visual Acuity: 0.66', ticks '0.25 0.5 0.75'; Verläufe 'Median: -0.07 logMAR', ticks '-0.5 0.5'; case 'Visual acuity (logMAR): 0.11', ticks '0.25…'. No thousands separators seen. Outside the wording (tooltips/ticks) but relevant: in German the reference-line labels read 'Median: 0.34' (Aggregiert scatter) and 'Visus Ø 0.51' (case view) with a decimal point; English age tooltip 'Age: 72 J.' keeps the German unit (cf. UIR-TRAJ-045).

### Z0-P23/S14

**Result: pass**

Testkohorte, Verläufe. CRT with 'Δ (µm zur Baseline)': x ticks '0, 200, 400, 600, 800', y '-50, 0, 50' in all 3 panels. Visus (Δ): x '0…800', y '-1, -0,5, 0, 0,5, 1'. All whole x values, y multiples of 1/2/2.5/5×10^n, ≤ 2 decimals.

### Z0-P23/S19

**Result: pass**

Per chart card (OD, OS, OD+OS) compared bounding boxes: title top ≥ brush bottom, title top ≥ x-tick bottom, title bottom ≤ legend top, title inside the SVG. All true for: Visus/Tage ('Tag'), CRT/Tage ('Tag', e.g. title 903–917 px, brush 882–900, legend 932), Visus/'Anzahl Behandlungen' ('Behandlung #'), and Visus with the comparison 'Testkohorte, Alle Patienten'. Zoomed screenshot Z0-P23-S19-zoom.png.

### Z0-P23/S12

**Result: pass**

/analysis?tab=trajectories without cohort: 'Aktive Kohorte: Alle Patienten', metric 'Visus'. In 'Diagramm-Anzeige' ticked 'Individuelle Kurven' (curves rendered after 274 ms, grey per-patient lines visible). Unticked 'Streuband (IQR)': IQR area paths 3 → 0 after 118 ms (next paint 122 ms). Re-ticked: 0 → 3 after 149 ms (153 ms). Measured in the page with requestAnimationFrame polling after a scripted click (not a stopwatch on a physical click).

### Z0-P23/S15

**Result: pass**

Alle Patienten, Verläufe, metric 'CRT' (Δ), 'Individuelle Kurven' on. Per chart card compared each path/circle bounding box with the cartesian grid: elements extending beyond the grid OD 15/262, OS 23/262, OD+OS 32/349 — all inside a 'clip-path' group, unclipped 0. Screenshot shows the curves cut at the plot boundary (e.g. OS top right).

### Z0-P23/S13

**Result: review**

Compared Aggregiert, Verläufe and the case view (EM-UKA-0001) in dark mode: rounded dark cards with bold white titles, dashed grey grid, grey tick font, dark tooltip box with light text in all three. Colours: Visus line/median green (case #10b981, Verläufe median and Aggregiert 'Mittlerer Visus' green), CRT violet (case #8b5cf6, Verläufe 'Kohorten-Median CRT' violet, Aggregiert 'Netzhautdicke (CRT) Verteilung' violet bars). Differences: Aggregiert 'Verteilung über Zentren' uses blue bars; the Aggregiert age-vs-visus scatter uses the cohort colour (green) when not comparing. Tester to judge 'look the same'.

### Z0-P11/S1

**Result: pass**

Testkohorte, Verläufe: toolbar buttons 'Diagramm-Anzeige' (x 1343, y 352), 'Hilfe' with aria-label 'Hilfe zu Verläufen' (x 1530, y 352), 'Kohorten vergleichen' (x 1619, y 352).

### Z0-P13/S1

**Result: pass**

Testkohorte, Verläufe, 'Individuelle Kurven' ticked (persisted from earlier): hint text exactly as expected, bounding box 661–681 px; first chart card starts at 689 px. Without curves the line reads 'Blenden Sie unter „Diagramm-Anzeige“ individuelle Kurven ein, um einzelne Fälle zu öffnen.' (seen in Z0-P22/S2).

### Z0-P19/S1

**Result: pass**

Testkohorte, Verläufe, clicked 'Rohdaten anzeigen': '2282 Messzeilen · identisch zum CSV-Export'; first column 'PSEUDONYM'; all 2282 cells contain an <a href> (sample 'EM-UKA-0001' → '/case/pat-uka-001'); no non-link cell.

### Z0-P21/S2

**Result: pass**

Testkohorte, Verläufe, Visus, 'Individuelle Kurven' on. Hovered the midpoint of the longest straight segment of a grey curve (from the SVG path 'd'): DOM then contains 94 grey paths at stroke-width 1.5 and one at 3.75 (+2.25 px); tooltip 'Tage seit Baseline: 164 / Patient: EM-UKM-0001 / Visus-Veränderung zum Ausgangswert (logMAR): -0,11 / Klicken öffnet die Einzelfallansicht'; CSS cursor 'pointer'.

### Z0-P21/S1

**Result: pass**

Clicked at the hover position of Z0-P21/S2: navigated to /case/pat-ukm-0001, heading 'EM-UKM-0001'. Side observation: the case view opened scrolled down (patient header out of view; screenshot), scroll position of the analysis page kept.

### Z0-P21/S3

**Result: pass**

Chose the most isolated vertex of all per-patient curves (≥ 27 px from other curves), hover tooltip 'Tage seit Baseline: 641 / Patient: EM-UKA-0017 / … 0,35'; click → /case/pat-uka-017, heading 'EM-UKA-0017'. (A first attempt with a mis-computed vertex hit the median band and showed the median tooltip 'IQR: -0,08 – 0 / Kohorten-Median Visus: -0,03'; no navigation — tooling error, not counted.)

### Z0-P24/S1

**Result: pass**

Datenqualität, first case EM-UKA-0001, hovered the first 'Bestätigen' (row 'Visual acuity 2023-12-10'): visible tooltip with exactly that text (screenshot); also aria-describedby. Side observation: German UI shows English parameter names ('Visual acuity', 'Central retinal thickness', 'Intraocular pressure') and aria-label 'Bestätigen Visual acuity 2023-12-10'.

### Z0-P24/S2

**Result: pass**

Same case; hover tooltip text 'Dieser Fall wird in Ihren Kohortenanalysen nicht mehr berücksichtigt. Der Ausschluss gilt nur für Ihr Benutzerkonto und ist jederzeit rückgängig zu machen über „In Analysen einschließen“.' — contains all three expected fragments.

### Z0-P24/S3

**Result: pass**

Focused the button with element.focus() (scripted, not via Tab key): tooltip visible (opacity 1) with the same text; aria-describedby points to it ('… gilt nur für Ihr Benutzerkonto …'). :focus-visible false because of the scripted focus — a Tab-key check by the tester would confirm the visible focus ring.

### Z0-P24/S4

**Result: pass**

English UI, same case: visible tooltip with that text. Side observation: in English the case header loses the line 'Therapieabbruch/-unterbrechung: Therapieunterbrecher (287d)' shown in German (only 'Total Measurements: 70') — to be confirmed.

### Z0-P25/S1

**Result: pass**

Datenqualität case list: 183 'AB', 55 'UB' badges. Computed colours: AB background oklch(0.446 0.043 257.281) / text oklch(0.968 …) — desaturated slate; UB background oklab(0.391 -0.044 -0.079 / 0.6) / text oklch(0.901 0.058 230.9) — sky blue. 'auffällig' pill: text/border oklch(0.666 0.179 58.3) amber on oklch(0.987 0.022 95.3). 'Kritisch' is not rendered on the quality page; the acceptance spec takes it as the red family — AB/UB are outside it.

### Z0-P25/S2

**Result: pass**

First AB badge (EM-UKA-0002) and first UB badge (EM-UKA-0001) in the case list: native title and aria-label as quoted.

### Z0-P25/S3

**Result: pass**

Selected EM-UKA-0001: header 'Therapieabbruch/-unterbrechung: Therapieunterbrecher (287d)' (sky-blue chip), row 'Central retinal thickness 2023-12-10 412 µm' with status pill 'auffällig' (amber text/border, very light background) and annotation 'auffällig: CRT > 400 µm'. Side observations: the 'auffällig'/'Offen' pills keep a light background in dark mode (cf. UIR-THEME-009); the value column shows '0.38 decimal' with a decimal point and English parameter names in the German UI.

### AT-USM-005-03

**Result: pass**

After logout (no session, no token): direct URLs /cohort, /admin, /analysis, /case/pat-uka-001 all end on /login without data. fetch without credentials: /api/fhir/bundles, /api/fhir/centers, /api/data/saved-searches, /api/data/quality-flags, /api/auth/users, /api/admin/users, /api/settings, /api/audit → 401 {"error":"Authentication required"}.

### AT-USM-006-01

**Result: pass**

Login form: 'forscher1' + wrong password → stays on /login, red box 'Falsches Passwort. Bitte versuchen Sie es erneut.' / 'Noch 4 Versuch(e) übrig.'; user name kept. Replaced the password with the seeded one → '/', sidebar user 'forscher1'. Side observation: the wrong password stays in the field (grey field in the screenshot).

### AT-DAT-001-01

**Result: pass**

forscher1 login → '/': 'Willkommen, Anna Müller.', cards 'Angeschlossene Zentren 1', 'Pseudonymisierte Fälle 35', 'Messwerte gesamt 2.117', 'OCT-Aufnahmen 69', 'Datenvollzähligkeit 14 % 35 / 245 Patienten', section 'Angeschlossene Zentren und Standorte'. Navigated to /cohort and back via nav link 'Startseite' → same landing page. Side observation: 'Datenvollzähligkeit 35 / 245 Patienten' — 245 is the UKA bundle total incl. 210 stub patients (FHIR bundle: 245 Patient resources, 35 with data).

### AT-USM-004-01

**Result: pass**

Data views reachable (/, /cohort, /analysis, /quality). No 'Verwaltung'/'Einstellungen'/'Protokoll' in the menu. Direct URLs /admin, /settings, /audit redirect to '/'. API with forscher1 token: GET /api/auth/users 403, PUT /api/settings 403 {"error":"Forbidden: admin role required"}, DELETE /api/auth/users/forscher2 403. Note: GET /api/settings returns 200 with the full settings YAML (thresholds, server host/port/dataDir) and GET /api/audit returns 200 with forscher1's own 59 entries — read access, tester to judge whether that is 'Systemadministration'.

### AT-USM-004-03

**Result: pass**

GET /api/fhir/bundles (forscher1 token): 1 bundle, meta.source 'Universitätsklinikum Aachen', all Patient ids pat-uka-*; GET /api/fhir/bundles?center=org-ukc → same UKA bundle (parameter ignored, no UKC data). Direct URL /case/pat-ukc-001 → 'Fall nicht gefunden.' Landing page shows 1 connected centre (UKA).

### AT-USM-007-01

**Result: pass**

forscher1: sidebar button 'Abmelden' found on /, /cohort, /analysis (both tabs), /quality, /case/pat-uka-001, /account. Clicked it on /case/pat-uka-001 → /login. Browser Back → /login, no case data; direct URL /case/pat-uka-001 → /login; fetch /api/fhir/bundles with the browser's cookies → 401.

### AT-DAT-002-01

**Result: pass**

Reference: repository data/centers.json — org-uka … org-ukt (6). Landing section 'Angeschlossene Zentren und Standorte': 'UKA Universitätsklinikum Aachen · Aachen, NRW', 'UKC … Chemnitz, SN', 'UKG … Greifswald, MV', 'UKL … Leipzig, SN', 'UKM … Münster, NRW', 'UKT … Tübingen, Baden-Württemberg'; '6 Angeschlossene Zentren · 6 online'; /api/fhir/centers returns the same 6. As forscher1 only UKA is listed (site restriction, AT-USM-004-03).

### AT-DAT-003-01

**Result: pass**

Sollwerte derived from GET /api/fhir/bundles (klinikleitung): Patient resources without 'stub' per bundle and meta.lastUpdated: UKA 35 / 2026-04-08, UKC 45 / 2026-04-24, UKG 45 / 2026-04-28, UKL 45 / 2026-04-03, UKM 45 / 2026-04-05, UKT 30 / 2026-04-08 — identical to the landing page. Totals: 'Pseudonymisierte Fälle 245', 'Datenvollzähligkeit 14 % 245 / 1775 Patienten' (1775 = sum of all Patient resources incl. stubs). Limitation: the Sollwerte come from the app's own API, not from an independent reference dataset.

### AT-DAT-003-02

**Result: not testable**

With the seeded bundles the total number of treated patients is delivered (stub Patient resources) and shown as 'Datenvollzähligkeit 14 % · 245 / 1775 Patienten'. The second variant (no total delivered → no wrong/placeholder value) requires replacing the bundles in /data (host access / different test data).

### AT-KOH-002-01

**Result: fail**

Expected: range filters for numeric AND temporal features work; boundaries handled as documented. Observed: Visus 0,5–0,6 → 'Kohorte: 20 Fälle'; reference computed from /api/fhir/bundles (latest visus LOINC 79880-1 per non-stub patient, inclusive bounds as in shared/patientCases.ts applyFilters) = 20, identical IDs incl. the 6 boundary cases (EM-UKA-0005/0014/0026, EM-UKC-0039, EM-UKG-0030, EM-UKT-0020). Filter panel (incl. 'Erweiterte Filter'): Diagnose, Geschlecht, Zentren, Alter, Visus, Netzhautdicke, Diagnose-Untertyp, Komorbiditäten, HbA1c, Wirkstoff, Lateralität — no date/period ('Zeitraum') filter. ('Zeitraum' exists only on /quality.) Reproduce manually / decide whether a period filter is required.

### AT-KOH-002-02

**Result: pass**

Reference from the FHIR bundles (Condition codes 267718000 AMD / 312898008 DR, Patient.gender, bundle organisation): AMD 149, AMD∪DR 168, (AMD∪DR) ∧ female ∧ {UKA,UKC} 39. UI after ticking the same boxes: 'Kohorte: 149 Fälle', '168 Fälle', '39 Fälle'; Detailansicht list of 39 pseudonyms equals the reference set (no extra, none missing).

### AT-KOH-003-01

**Result: pass**

See AT-KOH-002-01/-02: for both cohorts the count ('Kohorte: n Fälle') and the Detailansicht pseudonym list are identical to the sets computed independently from /api/fhir/bundles. Limitation: reference computed from the app's API data, not from a separate reference dataset.

### AT-KOH-002-03

**Result: fail**

Expected: input validated, understandable error message, no faulty query. Observed: Alter 80–70 → message 'Untergrenze darf die Obergrenze nicht überschreiten', count stays 'Kohorte: 245 Fälle' (no query). Visus Min (text field, placeholder '0,0') accepts 'abc' — no message, no aria-invalid, count unchanged 245 (filter silently ignored). Alter/CRT are number inputs (letters cannot be typed). No date inputs exist in Kohortenbildung (see AT-KOH-002-01). Side observation: the error box has a light background in dark mode. Reproduce manually.

### AT-KOH-003-03

**Result: pass**

Reset, Alter Min = 110: header 'Kohorte: 0 Fälle · von 245 Gesamtfällen', table with header only (0 rows), export buttons and 'Kohorte analysieren' greyed out; no error message.

### AT-KOH-003-02

**Result: fail**

Loaded Testkohorte (age ≥ 70, 'Kohorte: 147 Fälle'), ticked 'Weiblich' (84), row button 'Als Unterkohorte aufteilen' prefilled the name 'Testkohorte:'; typed 'W', 'Kohorte speichern' → saved search 'Testkohorte:W' {gender:[female], ageRange:[70,null]} (subset of the parent). Pressing Enter in the name field did not save. Level 2: loaded 'Testkohorte:W' (84), ticked 'Universitätsklinikum Aachen' → 9 cases, all W, ≥ 70, Aachen (subset, cases displayed). 'Als Unterkohorte aufteilen' on 'Testkohorte:W' prefilled 'Testkohorte:W:'; with 'UKA' appended 'Kohorte speichern' shows 'Name darf nur einen Doppelpunkt enthalten' and nothing is saved. Expected: multi-level subdivision possible. The second level can be filtered but not saved as a sub-sub-cohort; the button proposes a name the validation rejects. Reproduce manually.

### AT-KOH-004-02

**Result: pass**

Name field cleared: button 'Kohorte speichern' disabled (no save possible, no message). Name 'Testkohorte' (exists) + 'Kohorte speichern' → inline message 'Dieser Name ist bereits vergeben'; saved searches unchanged (Testkohorte keeps {ageRange:[70,null]}), no duplicate created.

### AT-KOH-005-01

**Result: fail**

Expected: sort by name ascending/descending and by date ascending/descending; selection loads the definition. Observed (4 definitions, createdAt 15:29:50.634/.637/.638 and 15:54:06): 'Nach Datum': Testkohorte:W, Alterskohorte, Vergleichskohorte, Testkohorte (descending by createdAt — correct); the toggle switches to 'Nach Name': Alterskohorte, Testkohorte, Testkohorte:W, Vergleichskohorte (ascending — correct); further clicks alternate between these two orders only — no descending name / ascending date order. The list shows only the date (7.12.2026), no time. Loading via 'Kohorte „…“ laden' works (AT-KOH-003-02: 'Geladene Kohorte: Testkohorte', 147 Fälle). Reproduce manually.

### AT-KOH-004-01

**Result: pass**

Saved 'Testkohorte:W' (filters gender female, age ≥ 70; AT-KOH-003-02). Logged out (→ /login), logged in again as klinikleitung, /cohort → 'Zurücksetzen' → 'Gespeicherte Suchen (4)' → 'Kohorte „Testkohorte:W“ laden': 'Geladene Kohorte: Testkohorte:W', 'Weiblich' checked, 'Männlich' unchecked, Alter Min '70', 'Kohorte: 84 Fälle' — identical to before saving.

### AT-FALL-001-01

**Result: pass**

klinikleitung (O-11), cohort 'Testkohorte:W', 'Detailansicht', third row pseudonym 'EM-UKA-0011' clicked → /case/pat-uka-011 with h1 'EM-UKA-0011'. (The 'Zurück' defect of UIR-CASE-001 is not part of this AT case.)

### AT-FALL-002-01

**Result: pass**

FHIR Patient pat-uka-011 keys: resourceType, id, meta, gender, birthDate, identifier [{system urn:eyematics:pseudonym, value EM-UKA-0011}] — no name, address or clinical numbers in the source. Searched page text, all title and aria-label attributes, URL and document.title: only the pseudonym; birthDate 1940-09-06 not shown in ISO or German format (header 'Alter: 86 Jahre'). Downloads: the case view offers none. Limitation: synthetic data contain no direct identifiers, so the check shows that none are added, not that existing ones are suppressed.

### AT-FALL-003-01

**Result: pass**

EM-UKA-0011: FHIR has 68 Observations (19 Visus, 19 CRT, 24 IOD, 2 refraction, 2+2 segment exams), 17 Procedures (2024-03-05 … 2026-01-24), 4 Conditions. UI: 'Intravitreale Injektionen (17)', dates 5.3.2024 … 24.1.2026 in ascending order; header '85 Kontakte' (= 68 + 17). Chart points per measurement were not counted individually (Recharts renders no dot elements).

### AT-FALL-004-01

**Result: review**

EM-UKA-0011: single values in 'Visusverlauf und Netzhautdicke (CRT)', derived 'Veränderung von Visus und CRT zum Ausgangswert', summary cards 'Visus-Verteilung', 'CRT-Verteilung (µm)', 'Visus vs. CRT' — all three display types present. Recalculation from /api/fhir/bundles: patient mean Visus 0,457, mean CRT 319; mean over all Visus observations 0,349, all CRT 360; mean of latest Visus per patient 0,357. The chart labels 'Visus Ø 0.51' / 'CRT Ø 360' (decimal point in DE) appear unchanged on EM-UKA-0001 too, i.e. they are a population reference, not the case's own mean; their definition is not stated. Tester to decide what the reference should be.

### AT-FALL-005-01

**Result: pass**

EM-UKA-0011 FHIR: CRT values > 400 µm: 1; IOD (56844-4) > 21 mmHg: 5 — matches the red header chip. Chart has a red dashed 'Kritisch' reference line. No adverse-event badge here; EM-UKA-0001 shows '1 Unerwünschte Ereignisse' (Z0-P23 screenshots). Strong deviations ('starke Abweichung') are marked on /quality as 'auffällig: Sprung > 0.3' (seen for EM-UKA-0001). AE count of EM-UKA-0001 not cross-checked against FHIR.

### AT-FALL-006-01

**Result: review**

Case EM-UKA-0001 with 'Kohorten-Referenz anzeigen' (Z0-P23/S7): lines 'Kohorten-Median Visus', 'Kohorten-Median CRT', bands 'Kohorten-IQR Visus (25.–75. Perz.)', tooltip 'Kohorten-Median Visus: 0,47', 'Kohorten-Median CRT: 344 µm' at '7,8 Monate seit Erstvisite'; reference cohort 'Alle Patienten (N=245)'. Aggregation method stated (Median, IQR). The aggregate values were not recomputed (time-alignment rule 'Monate seit Erstvisite' not documented in the UI) — tester to verify a sample.

### AT-ANL-002-01

**Result: review**

Testkohorte, Verläufe: three panels OD/OS/OD+OS, x-axis 'Tag' / 'Behandlung #', y-axis 'Visus (logMAR)' / 'Netzhautdicke (µm)' (absolute) or 'Visus-Veränderung zum Ausgangswert (logMAR)' (Δ), median line, IQR band, optional individual curves (see Z0-P23/S6, S14, S19). Sample tooltip 'Tage seit Baseline: 410 · Testkohorte · Median: -0,08 logMAR'. The median values were not recomputed (interpolation grid '120 Stützstellen' and baseline rule would have to be re-implemented) — tester to compare samples with the reference dataset.

### AT-ANL-002-02

**Result: pass**

Z0-P23/S2–S5, S17: comparisons Testkohorte vs. Vergleichskohorte / Alle Patienten / filtered cohort render one coloured median per cohort with legend entries and '2 Kohorten verglichen'. The saved sub-cohort 'Testkohorte:W' appears as an option of 'Kohorten vergleichen' (drawer lists all saved searches).

### AT-QUAL-010-01

**Result: pass**

Reference: rule of shared/qualityPredicates.ts getTherapyStatus re-implemented on /api/fhir/bundles (IVI SNOMED 36189003, max gap incl. today, thresholds from /api/settings 120/365): AB 183, UB 55, active 7. /quality filter panel 'Therapiestatus' options Alle/Aktiv/Therapieunterbrecher/Therapieabbrecher: Unterbrecher → 55 list rows (all badge UB), Abbrecher → 183 (all AB). /cohort preset 'Therapie-Abbrecher' → 'Kohorte: 183 Fälle'. No unterbrecher preset in Kohortenbildung (only on /quality).

### AT-USM-004-02

**Result: fail**

Expected: user/system administration accessible; data processing/display refused (menu and direct URL). Observed: menu 'Startseite, Kohortenbildung, Analyse, Datenqualität, Dokumentationsqualität, Protokoll, Verwaltung, Einstellungen'; /admin 'Nutzerverwaltung' with 7 users; /cohort 'Kohorte: 245 Fälle'; /case/pat-ukc-0001 shows 'EM-UKC-0001 · Alter: 72 Jahre · Männlich'; GET /api/fhir/bundles with admin token → 200, 6 bundles; GET /api/auth/users → 200. The seeded admin has all six sites assigned. Reproduce / clarify the intended role separation.

### AT-USM-001-01

**Result: pass**

Created 'attest1' (Vorname Test, Nachname Eins, Rolle Forscher/in, Zentrum UKA) → list shows it with Kennung, Name, Rolle and Zentrum, '8 Nutzer'. The success banner with the one-time generated password ('Benutzer erfolgreich erstellt / Generiertes Passwort: … / Passwort jetzt speichern … Wird in 30s automatisch ausgeblendet') was not captured for attest1, so its login was verified with attest2 created the same way: POST /api/auth/login with the generated password → 200, role researcher. (The generated password is not stored in this record.)

### AT-USM-001-02

**Result: pass**

Created 'attest2' (Test Zwei, Forscher/in, Zentren UKA + UKC). Row 'attest2 Test Zwei Forscher/in UKA UKC 7.12.2026'. 'Bearbeiten': centre buttons UKA and UKC highlighted, others not (cancelled without saving). Login as attest2 (API) → /api/fhir/bundles returns 'Universitätsklinikum Aachen' and 'Universitätsklinikum Chemnitz'.

### AT-USM-001-03

**Result: pass**

Speichern on the empty form: red borders and 'Pflichtfeld' under Benutzerkennung, Vorname, Nachname; under 'Zentren zuweisen': 'Mindestens ein Standort muss zugewiesen werden'; nothing saved (7 Nutzer). With names + UKA but no Benutzerkennung: 'Pflichtfeld' at Benutzerkennung, still 7 Nutzer. Without centre: centre message (first attempt). 'Rolle' is a select with 6 roles and no empty option (preselected 'Forscher/in'), so an account without role cannot be created — the validation message for a missing role cannot occur. The messages say 'Pflichtfeld' below the field rather than naming it.

### AT-QUAL-009-01

**Result: pass**

Settings section 'Therapieunterbrechung': 'Therapieunterbrecher-Schwellenwert (Tage)(t) … Behandlungspause > t Tage …' = 120, 'Therapieabbrecher-Schwellenwert (Tage)(t')' = 365. Reference = getTherapyStatus rule (max gap between IVI procedures incl. today) on /api/fhir/bundles: 183 AB / 55 UB / 7 active = /quality badges, gap days in the tooltips identical for all cases. Changed t to 200 and saved ('therapyInterrupterDays: 200' in /api/settings) → /quality 54 UB / 183 AB / 8 active = reference with t = 200. Restored t = 120 (verified via /api/settings). The criterion itself (threshold) is shown in Settings and on the landing card 'Fälle mit Lücke > 365 Tagen prüfen'; the case badge shows the gap, not the threshold.

### EMDREQ-QUAL-009

**Result: pass**

No steps of its own (Pflichtenheft Must without automated check); executed via its AT case AT-QUAL-009-01 — see there.

### AT-USM-006-02

**Result: pass**

Via the login API for forscher2: 1–4 → 401 {"error":"Invalid credentials","attemptsRemaining":4…1}; 5 → 429 {"error":"Account locked","retryAfterMs":32000}; 6 → 429; correct password → 429 'Account locked' (retryAfterMs 31992). Documented value: maxLoginAttempts 5, lockoutCapMs 900000 (from GET /api/settings). Configurability: key in settings.yaml; no field on /settings — changing it needs host access (not done). UI shows 'Noch 4 Versuch(e) übrig.' (AT-USM-006-01). forscher2 unlocks after the backoff.

### AT-USM-005-01

**Result: not testable**

2FA can be switched on in Einstellungen 'Zwei-Faktor-Authentisierung' / 'Meine Authenticator-App (TOTP)', but completing the login needs codes from an authenticator app; not done by the agent (cf. UIR-ADMIN-024, UIR-AUTH-025).

### AT-USM-005-02

**Result: not testable**

Not executed: enrolment needs an authenticator app. Tester: enrol TOTP for a test user, then (a) omit the OTP, (b) enter 000000, (c) enter an expired code.

### AT-USM-008-03

**Result: not testable**

/settings offers 'Refresh-Token-Gültigkeit (Stunden)' 8/12 (session lifetime), not the inactivity timeout. GET /api/settings shows inactivityTimeoutMs: 600000. Changing it requires editing /data/settings.yaml and a restart (cf. UIR-AUTH-020/-022).

### AT-USM-008-02

**Result: not testable**

Configured: inactivityTimeoutMs 600000 (10 min), warning 3 min before. Tester: log in, act at ~9 min, wait another ~5 min, confirm no logout.

### AT-KOH-001-01

**Result: not testable**

As admin, /settings sections: Zwei-Faktor-Authentisierung, Meine Authenticator-App (TOTP), Therapieunterbrechung, Klinische Schwellenwerte, Plausibilitätsbereiche, Datenquelle, Issues exportieren — none configures cohort filter parameters; no such key visible in GET /api/settings. If configuration is meant to be in code/settings.yaml, the tester needs host access; if it is meant to be in the UI, this is a fail.

### AT-KOH-001-02

**Result: review**

Filters on /cohort incl. 'Erweiterte Filter' as listed. Each maps to data present in the bundles (Condition codes, Patient gender/birthDate, Organization, Observation LOINC 79880-1/LP267955-5/HbA1c, MedicationStatement, laterality). docs/Pflichtenheft.md refers to the EyeMatics-Kerndatensatz but contains no feature list — tester to compare with the Kerndatensatz.

### AT-KOH-006-01

**Result: not testable**

Saved definitions are re-evaluated on load ('Kohorte „…“ laden' recomputes counts from the current bundles, AT-KOH-004-01), but replacing the bundles requires host access.

### AT-KOH-007-01

**Result: pass**

Clicked 'CSV' and 'JSON' on /cohort (all filters reset) as forscher1; the generated Blobs were read in the page and the download anchor click was suppressed (no file written). CSV 'cohort-export-2026-12-07.csv': header Pseudonym, Gender, Age, Diagnosis, Visus, CRT (µm), Center; 35 rows, Center = 'Universitätsklinikum Aachen' only. JSON 'cohort-export-2026-12-07.json': 35 objects, keys pseudonym, gender, birthDate, centerId, centerName, conditions, observations, procedures, medications; centerId org-uka only. No direct identifiers (name, address, case numbers) — but the JSON includes the exact birthDate (e.g. 1956-11-19), an indirect identifier, while the UI shows only the age. Tester to judge.

### UIR-AUTH-014

**Result: not testable**

Not re-run: reaching the OTP step requires 2FA enrolment with an authenticator app. Related evidence from this pass: password-only lockout works after 5 failures (AT-USM-006-02: 429 'Account locked', retryAfterMs 32000). The OTP-step lockout remains for manual reproduction.

### AT-USM-008-01

**Result: not testable**

Configured inactivityTimeoutMs 600000 (10 min), warningBeforeMs 180000. An 11.5-min idle run as forscher1 was started at 16:03:36 UTC and abandoned on the operator's statement that this was already tested manually. No agent evidence.


## Addendum 2026-12-08 — recomputation after exclusion (AT-FALL-006-01, AT-ANL-002-01)

Requested by the tester (NF): are cohort aggregates recomputed after a case is excluded in Datenqualität? Fresh
container of the same digest (`emd-registry`, fresh volume, started by the operator), user `klinikleitung`.

| Check | Before | After excluding EM-UKA-0001 ('Von Analysen ausschließen') |
|---|---|---|
| Verläufe header / subtitle / card 'Patient:innen' | 245 / '245 Patient:innen · 245 Fälle' / 245 | 244 / '244 Patient:innen · 244 Fälle' / 244 |
| Verläufe 'Messungen gesamt', Rohdaten | 3.565, '3565 Messzeilen', EM-UKA-0001 present | 3.545, '3545 Messzeilen', EM-UKA-0001 absent |
| Aggregiert header | 245 Fälle · 245 Patient:innen | 244 Fälle · 244 Patient:innen |
| Case EM-UKA-0002, Kohorten-Referenz chip | 'Vergleichskohorte: Alle Patienten (N=245)' | '… (N=244)' |
| Case EM-UKA-0002 tooltip at '4,8 Monate seit Erstvisite' | Kohorten-Median Visus 0,54 / CRT 381 µm | unchanged 0,54 / 381 µm |

Restored with 'In Analysen einschließen' → 0 excluded, 245 patients. The cohort membership (N, rows) is recomputed
everywhere; the sampled median value did not change (one of 245 cases — plausible, not a proof of recomputation of the
median values). The data-update variant needs host access and was not run. Screenshot:
[AT-FALL-006-01-exclusion.jpg](manual-run/AT-FALL-006-01-exclusion.jpg).

### Re-test with 80 exclusions (tester request)

The 80 non-stub cases with the highest latest Visus value (0,41–0,90; EM-UKA-0002 kept) were put on klinikleitung's
exclusion list via `PUT /api/data/excluded-cases` — the same per-user list the button 'Von Analysen ausschließen' writes
(/quality then showed '80 Ausgeschlossene Fälle').

| Check | Before | 80 excluded | Restored (list emptied) |
|---|---|---|---|
| Verläufe header / subtitle | 245 / 245 | 165 / '165 Patient:innen · 165 Fälle' | 245 |
| Verläufe 'Messungen gesamt' | 3.565 | 2.177 | — |
| Case EM-UKA-0002 reference chip | Alle Patienten (N=245) | (N=165) | (N=245) |
| Tooltip at '4,8 Monate seit Erstvisite' | Visus 0,54 / CRT 381 µm | Visus 0,60 / CRT 384 µm | Visus 0,54 / CRT 381 µm |

The cohort median values are recomputed from the remaining cases and return to the original values after restoring.
Screenshot: [AT-FALL-006-01-exclusion-80.jpg](manual-run/AT-FALL-006-01-exclusion-80.jpg).
