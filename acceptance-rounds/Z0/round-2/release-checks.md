# Release-only checks (`/uat-release` §2) — release 1.21.1, round 2 of Z0

Image: `ghcr.io/okohlbacher/eyematics-emd-app:1.21.1` = `:dev` =
`sha256:c62c07ab36cf93d0901241c6ea410b1cd25ec70696bcabe28121abd3db768f4a` (OCI index, linux/amd64 + linux/arm64),
recorded in `.planning/useavibe/Z0/releases.json` (commit `d679341`). Run on 2026-12-09 on the developer host (x86_64)
against the published image pulled by digest — never a local build.

## Published-image pull-tests (`scripts/container-smoke.sh`)

From the release record (`.planning/v1.21-ROADMAP.md` § "Release v1.21.1", commit `e0eb709`); not re-run here.

| Image | Platform | Result |
|---|---|---|
| `:1.21.1` | linux/amd64 (native) | 18 passed, 0 failed (`/healthz` version 1.21.1) |
| `:1.21.1` | linux/arm64 (QEMU) | 18 passed, 0 failed (after the operator installed binfmt) |

## Channel check (O-37) — re-run 2026-12-09 13:49 UTC

`docker buildx imagetools inspect ghcr.io/okohlbacher/eyematics-emd-app:<tag>`:

```
1.21.1 Digest: sha256:c62c07ab36cf93d0901241c6ea410b1cd25ec70696bcabe28121abd3db768f4a  Platform: linux/amd64  Platform: linux/arm64
dev    Digest: sha256:c62c07ab36cf93d0901241c6ea410b1cd25ec70696bcabe28121abd3db768f4a  Platform: linux/amd64  Platform: linux/arm64
latest Digest: sha256:06f1c85606d58e5c93503187d995807ef84f40bd1716b756fd8ee9bbdebd5631  Platform: linux/amd64  Platform: linux/arm64
```

`:dev` = `:1.21.1` = the recorded digest; `:latest` still 1.20.3 — as required.

## Release-only requirements (`npm run requirements -- --browser --area DEPLOY --release`, `when: release`)

Upgrade path: container `emd-release` on `127.0.0.1:3312`, fresh volume `emd-release-vol`, first 1.21.0
(`…@sha256:793cb22a…`, `/healthz` `{"status":"ok","version":"1.21.0"}`), then stopped, removed and replaced by
`--platform linux/amd64 …@sha256:c62c07ab…` on the same volume (13:51 UTC, healthy, `/healthz`
`{"status":"ok","version":"1.21.1"}`). Browser: Chrome (Claude in Chrome), user `admin` (seeded test account).
Container and volume removed afterwards.

| Requirement | Result | Observation |
|---|---|---|
| UIR-DEPLOY-022 | PASS | Before (1.21.0): saved search "R2 Upgrade AMD" (AMD, 149 Fälle), EM-UKA-0001: first Visus value "bestätigt", CRT 412 µm (2023-12-10) flagged "Unplausibel" (case "In Bearbeitung" 1/245); dialog "Problem melden" Version v1.21.0. After (1.21.1, same volume): login OK on the same port; "Gespeicherte Suchen (1)" lists "R2 Upgrade AMD" (9.12.2026, 149 Fälle); EM-UKA-0001 still shows "bestätigt" and "Unplausibel", "In Bearbeitung" 1/245; dialog Version v1.21.1. |
| UIR-DEPLOY-021 | PASS | Dialog "Problem melden" Version `v1.21.1`; `docker inspect … org.opencontainers.image.version` = `1.21.1` (identical). |
| UIR-DEPLOY-001 | PASS | Steps 1–2 run by the operator without login (output at the end): `token-ok`; HTTP 200, OCI image index `sha256:c62c07ab…` with linux/amd64 + linux/arm64. Step 4: dialog version v1.21.1 = tag `1.21.1`. |

Deviation from the procedure: "podman auto-update" (022 step 2) was emulated by replacing the container on the same
volume with Docker, as in round 1.

## Deploy smoke check (O-19)

Not yet run for round 2 — after deploying `EMD-accept` (DEPLOYMENT.md step 4):
`node scripts/useavibe/deploy-smoke.mjs <acceptance URL> --version 1.21.1 --out acceptance-rounds/Z0/round-2/deploy-smoke.md`.

## Operator: anonymous GHCR check (UIR-DEPLOY-001 steps 1–2)

Output appended below by the operator (`ghcr-anon.sh`).

Run 2026-12-09T13:59:24Z by the operator:

```
token-ok
HTTP 200 sha256:c62c07ab36cf93d0901241c6ea410b1cd25ec70696bcabe28121abd3db768f4a
{"mediaType":"application/vnd.oci.image.index.v1+json","platforms":["linux/amd64","linux/arm64"]}
```
