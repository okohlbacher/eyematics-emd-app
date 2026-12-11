# Deployment for round 4

Deployment (O-46): the acceptance container `EMD-accept` follows `:dev` with `AutoUpdate=registry`. `EMD-accept.container` (this directory) is the digest-pinned reference only and is not deployed.

1. On the study host (amd64), once: install `EMD-accept-dev.container` (this directory) next to the study unit — same unit and settings, port 3001, own volume `%h/EMD-accept`. Never touch the study container `EMD`.
2. Stop `EMD-accept`, remove its volume, run `podman auto-update` (or `systemctl --user restart EMD-accept`), and seed the fresh volume exactly as for participant sessions (same study accounts, C-9); `auth.refreshCookieSecure: true` behind the reverse proxy; production CSP, fonts and cookies.
3. Verify `GET /healthz` = 1.21.3 and the running digest = `sha256:770512b08196b1aba729ac25102f61d9c11490b14877ccbc7d01ca71a054a529` (`podman inspect --format '{{.ImageDigest}}' EMD-accept`); enter it under `deployment_check` in `RESULT.yaml`. A different digest stops the round: `:dev` follows push order, so a later or re-pushed tag moves it — no `v*` tag is pushed while a round runs.
4. Release-only checks of `/uat-release` §2 against this container; keep their output in this directory. From a workstation, the scripted DEPLOY smoke check (O-19): `node scripts/useavibe/deploy-smoke.mjs <acceptance URL> --version 1.21.3 --out acceptance-rounds/Z0/round-4/deploy-smoke.md` — its PASS/FAIL covers only the HTTP-observable part; the 'still manual' column stays in the checklist.
5. After the round: stop `EMD-accept` and remove its volume (fresh volume per round, C-23).
