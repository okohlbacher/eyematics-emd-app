# Release-only checks (`/uat-release` §2) — release 1.21.3, round 4 of Z0 (defect phase)

Image: `ghcr.io/okohlbacher/eyematics-emd-app:1.21.3` = `:dev` =
`sha256:770512b08196b1aba729ac25102f61d9c11490b14877ccbc7d01ca71a054a529` (OCI index, linux/amd64 + linux/arm64),
recorded in `.planning/useavibe/Z0/releases.json` (commit `3f17d2e`). Run on 2026-12-11 on the developer host (x86_64)
against the published image pulled by digest — never a local build. Times are Europe/Berlin (CET). Raw operator output:
`release-checks-operator.txt` (this directory).

## Published-image pull-tests (`scripts/container-smoke.sh`)

From the release record (`.planning/v1.21-ROADMAP.md` § "Release v1.21.3", commit `abe6dbc`); not re-run here.

| Image | Platform | Result |
|---|---|---|
| `:1.21.3` | linux/amd64 (native) | 18 passed, 0 failed (`/healthz` version 1.21.3) |
| `:1.21.3` | linux/arm64 (QEMU) | 18 passed, 0 failed (after the operator re-installed binfmt; first attempt BLOCKED with `exec format error`) |

## Channel check (O-37) — anonymous manifest HEAD/GET by the operator, 2026-12-11 13:58 CET

```
1.21.3 200 sha256:770512b08196b1aba729ac25102f61d9c11490b14877ccbc7d01ca71a054a529
dev 200 sha256:770512b08196b1aba729ac25102f61d9c11490b14877ccbc7d01ca71a054a529
latest 200 sha256:06f1c85606d58e5c93503187d995807ef84f40bd1716b756fd8ee9bbdebd5631
```

`:dev` = `:1.21.3` = the recorded digest; `:latest` still 1.20.3 (`06f1c856…`) — as required.

## Release-only requirements (`npm run requirements -- --browser --area DEPLOY --release`, `when: release`)

Upgrade path: container `emd-release` on `127.0.0.1:3312`, fresh volume `emd-release-vol`, first 1.21.2
(`--platform linux/amd64 …@sha256:d63535a3…`, `/healthz` `{"status":"ok","version":"1.21.2"}` at 13:55:35), then
stopped and removed and replaced by `--platform linux/amd64 …@sha256:770512b0…` on the same volume (`/healthz`
`{"status":"ok","version":"1.21.3"}` at 13:58:09). Docker and `curl` commands run by the operator (script
`r4-release.sh a|b|c`; the permission gate denies them to Claude). Browser: the Claude desktop app's built-in browser
(Chromium), user `admin` (seeded test account); fresh login after the swap (session and local storage cleared).

| Requirement | Result | Observation |
|---|---|---|
| UIR-DEPLOY-022 | PASS | Before (1.21.2, 13:56–13:57): saved search "R4 Upgrade AMD" (Diagnose AMD, "Kohorte: 149 Fälle" von 245) → "Gespeicherte Suchen (1)"; Datenqualität EM-UKA-0001: Visual acuity 2023-12-10 0.38 "bestätigt", Central retinal thickness 2023-12-10 412 µm flagged "Unplausibler Wert" → annotation "Unplausibel"; counters In Bearbeitung 1/245, Ungeprüft 244/245; dialog "Problem melden" Version v1.21.2 (13:57:24). After (1.21.3, same volume, 13:58): login OK on the same port; "Gespeicherte Suchen (1)" lists "R4 Upgrade AMD", loading it gives "Geladene Kohorte: R4 Upgrade AMD", AMD ticked, "Kohorte: 149 Fälle"; the cohort also appears in the Datenqualität "Kohorte" selector; EM-UKA-0001 rows read "Visual acuity 2023-12-10 0.38 decimal bestätigt" and "Central retinal thickness 2023-12-10 412 µm auffällig … Unplausibel" (13:58:45); In Bearbeitung 1/245; dialog Version v1.21.3. |
| UIR-DEPLOY-021 | PASS | role=dialog "Problem melden" Version `v1.21.3` (13:58:57); `docker inspect emd-release … org.opencontainers.image.version` = `1.21.3` (13:58:09; identical). |
| UIR-DEPLOY-001 | PASS | Steps 1–2 run by the operator without GHCR login (13:58): `token-ok`; HTTP 200, `docker-content-digest` `sha256:770512b0…`, `mediaType` `application/vnd.oci.image.index.v1+json`, platforms linux/amd64 + linux/arm64. Steps 3–4: the image pulled by digest ran on 127.0.0.1:3312; dialog version v1.21.3 = tag `1.21.3`. |

Deviations from the procedure (unchanged from rounds 1–3): "podman auto-update" (022 step 2) was emulated by replacing
the container on the same volume with Docker; 001 step 3 ran the image by digest instead of by tag (same digest as the
tag, see the channel check). Browser: built-in browser instead of Claude in Chrome (rounds 2–3).

Side observation (not a release-only check, no finding): on 1.21.2 at a 1024×768 viewport "Kohorte speichern" in the
Kohortenbildung filter column was covered by the results column (`DIV.col-span-8` took the click; saved at 1440×900).
On 1.21.3 at 1024×768 the same button was the top element at its centre (clickable). Not pursued further.

Container and volume: removed by the operator afterwards (step c, 13:59:34; see `release-checks-operator.txt`).

## Deploy smoke check (O-19)

Run by the operator from the workstation against the acceptance instance `https://emd-dev.ukaachen.de`
(2026-12-11T13:06:38Z, `--version 1.21.3`): **10/10 passed** (UIR-DEPLOY-004, -006, -007, -008, -010, -013, -015,
-016, -017, -021). Report: `deploy-smoke.md` (this directory). HTTP-observable parts only; the "still manual" column,
UIR-DEPLOY-011 (cookies), the host-level entries (018–020, 022–024) and the visual entries (009, 014) stay in the
checklist. The running digest (DEPLOYMENT.md step 3) is not covered by this check.
