# Release-only checks (`/uat-release` §2) — release 1.21.2, round 3 of Z0

Image: `ghcr.io/okohlbacher/eyematics-emd-app:1.21.2` = `:dev` =
`sha256:d63535a327fe00b5bcecb7a56cdddbbed8d9323f12a251bf2a9948a5f1ada81c` (OCI index, linux/amd64 + linux/arm64),
recorded in `.planning/useavibe/Z0/releases.json` (commit `c109ac1`). Run on 2026-12-09 on the developer host (x86_64)
against the published image pulled by digest — never a local build. Times are Europe/Berlin (CET).

## Published-image pull-tests (`scripts/container-smoke.sh`)

From the release record (`.planning/v1.21-ROADMAP.md` § "Release v1.21.2", commit `a7879ea`); not re-run here.

| Image | Platform | Result |
|---|---|---|
| `:1.21.2` | linux/amd64 (native) | 18 passed, 0 failed (`/healthz` version 1.21.2) |
| `:1.21.2` | linux/arm64 (QEMU) | 18 passed, 0 failed (after the operator re-installed binfmt; first attempt BLOCKED with `exec format error`) |

## Channel check (O-37) — run by the operator (NF) on 2026-12-09

`docker buildx imagetools inspect ghcr.io/okohlbacher/eyematics-emd-app:<tag>`, as reported by the operator:

```
1.21.2 Digest: sha256:d63535a327fe00b5bcecb7a56cdddbbed8d9323f12a251bf2a9948a5f1ada81c  (linux/amd64 sha256:6567e5f0fe47…, linux/arm64 sha256:b1ef35bba9ce…)
dev    Digest: sha256:d63535a327fe00b5bcecb7a56cdddbbed8d9323f12a251bf2a9948a5f1ada81c
latest Digest: sha256:06f1c85606d58e5c93503187d995807ef84f40bd1716b756fd8ee9bbdebd5631  (1.20.3, unchanged)
```

`:dev` = `:1.21.2` = the recorded digest; `:latest` still 1.20.3 — as required.

## Release-only requirements (`npm run requirements -- --browser --area DEPLOY --release`, `when: release`)

Upgrade path: container `emd-release` on `127.0.0.1:3312`, fresh volume `emd-release-vol`, first 1.21.1
(`--platform linux/amd64 …@sha256:c62c07ab…`, started 23:16:45, `/healthz` `{"status":"ok","version":"1.21.1"}`), then
stopped and removed and replaced by `--platform linux/amd64 …@sha256:d63535a3…` on the same volume (23:18:39, running,
`/healthz` `{"status":"ok","version":"1.21.2"}`). Docker commands run by the operator; browser: Chrome (Claude in
Chrome), user `admin` (seeded test account), fresh login after the swap (local storage cleared).
Container and volume removed afterwards by the operator (23:23:23).

| Requirement | Result | Observation |
|---|---|---|
| UIR-DEPLOY-022 | PASS | Before (1.21.1, 23:18): saved search "R3 Upgrade AMD" (AMD, 149 Fälle); EM-UKA-0001: first Visus value (2023-12-10) "bestätigt", CRT 412 µm (2023-12-10) flagged "Unplausibel" (case "In Bearbeitung" 1/245); dialog "Problem melden" Version v1.21.1. After (1.21.2, same volume, 23:19): login OK on the same port; "Gespeicherte Suchen (1)" lists "R3 Upgrade AMD" (9.12.2026), loading it gives AMD, 149 Fälle; EM-UKA-0001 still shows "bestätigt" and "Unplausibel", "In Bearbeitung" 1/245; dialog Version v1.21.2. |
| UIR-DEPLOY-021 | PASS | role=dialog "Problem melden" Version `v1.21.2` (23:19:30); `docker inspect emd-release … org.opencontainers.image.version` = `1.21.2` (23:19:38; identical). |
| UIR-DEPLOY-001 | PASS | Steps 1–2 run by the operator without login (output at the end): `token-ok`; HTTP 200, OCI image index `sha256:d63535a3…` with linux/amd64 + linux/arm64. Steps 3–4: the image pulled by digest ran on 127.0.0.1:3312; dialog version v1.21.2 = tag `1.21.2`. |

Deviation from the procedure: "podman auto-update" (022 step 2) was emulated by replacing the container on the same
volume with Docker, as in rounds 1 and 2; 001 step 3 ran the image by digest instead of by tag (same digest as the tag,
see the channel check).

## Deploy smoke check (O-19)

Not yet run for round 3 — after deploying `EMD-accept` (DEPLOYMENT.md step 4):
`node scripts/useavibe/deploy-smoke.mjs <acceptance URL> --version 1.21.2 --out acceptance-rounds/Z0/round-3/deploy-smoke.md`.

## Operator: anonymous GHCR check (UIR-DEPLOY-001 steps 1–2)

Run 2026-12-09 23:22:46 CET by the operator:

```
token-ok
HTTP 200 sha256:d63535a327fe00b5bcecb7a56cdddbbed8d9323f12a251bf2a9948a5f1ada81c
{"mediaType":"application/vnd.oci.image.index.v1+json","platforms":["linux/amd64","linux/arm64"]}
```
