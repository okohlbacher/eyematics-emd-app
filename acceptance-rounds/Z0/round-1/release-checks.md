# Release-only checks (`/uat-release` §2) — release 1.21.0, round 1 of Z0

Image: `ghcr.io/okohlbacher/eyematics-emd-app:1.21` = `:dev` =
`sha256:793cb22ac5925fbcbb3f7378f0cfb96e272b2628e61cd915e771673c54d70860` (OCI index, linux/amd64 + linux/arm64),
recorded in `.planning/useavibe/Z0/releases.json`. Run on 2026-11-24/25 against the published image on the developer host
(x86_64); the full record is `.planning/v1.21-ROADMAP.md` § "Release (2026-11-24)" (commits `691e43c`, `77ce739`,
`fe88609`). This file summarises it for the round; it is not a re-run.

## Published-image pull-tests (`scripts/container-smoke.sh`)

| Image | Platform | Result |
|---|---|---|
| `:1.21` | linux/amd64 (native) | 18 passed, 0 failed |
| `:1.21` | linux/arm64 (QEMU) | 18 passed, 0 failed |
| `:dev` | linux/amd64 (native) | 18 passed, 0 failed |
| `:dev` | linux/arm64 (QEMU) | 18 passed, 0 failed |

## Release-only requirements (`npm run requirements -- --browser --area DEPLOY --release`)

Upgrade path: container `emd-release` on `127.0.0.1:3312`, volume `emd-release-vol`, first 1.20.3 (`@sha256:06f1c856…`),
then replaced by `--platform linux/amd64 …:1.21` on the same volume.

| Requirement | Result | Note |
|---|---|---|
| UIR-DEPLOY-022 | PASS | Saved search, Datenqualität verdict and flag survive the upgrade; login OK; `/healthz` 1.21.0 |
| UIR-DEPLOY-021 | PASS (amended requirement) | UI `v1.21.0` vs image label `1.21`: same version (owner decision NF 2026-11-24, registry amended) |
| UIR-DEPLOY-001 | PASS | Multi-arch index confirmed (2026-11-24); anonymous token/tag list/manifest pull run by the operator 2026-11-25 (output below) |

## Channel check (O-37)

`:latest` was moved to the candidate by the tag push (incident, rolled back to 1.20.3 `sha256:06f1c856…`); fixed for
later tags by `cd40828` (`flavor: latest=false`). Re-checked 2026-11-25 10:02 UTC (output below): `:dev` = `:1.21` =
`sha256:793cb22a…`, `:latest` = `sha256:06f1c856…` (1.20.3) — as required.

## Deploy smoke check (O-19)

`deploy-smoke.md` (commit `3aedad2`, 2026-11-25 10:05 UTC): 10/10 PASS against `https://emd.ukaachen.de`. Operator
statement 2026-11-25: this host routes to the acceptance container following `:dev` (1.21), not to the study container
`EMD` — the report therefore describes the acceptance deployment. UIR-DEPLOY-021 in it confirms `/healthz` = 1.21.0.
The running digest is still checked by the team under `deployment_check` in `RESULT.yaml`.

### Output: anonymous GHCR check (operator, 2026-11-25)

`/uat-release` §2 `curl` block without credentials (token from `ghcr.io/token`, scope `pull`), tags filtered to
`latest|dev|1.20*|1.21*`:

```
["1.20","latest","1.20.1","1.20.2","1.20.3","1.21","dev"]
dev 200 sha256:793cb22ac5925fbcbb3f7378f0cfb96e272b2628e61cd915e771673c54d70860
1.21 200 sha256:793cb22ac5925fbcbb3f7378f0cfb96e272b2628e61cd915e771673c54d70860
latest 200 sha256:06f1c85606d58e5c93503187d995807ef84f40bd1716b756fd8ee9bbdebd5631
2026-11-25T10:02:06Z
```
