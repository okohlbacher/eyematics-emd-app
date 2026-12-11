# DEPLOY smoke check — https://emd-dev.ukaachen.de

2026-12-11T13:06:38.733Z · scripts/useavibe/deploy-smoke.mjs · 10/10 passed. Covers only the HTTP-observable part of each entry; "still manual" must be checked in the round as before. Not covered: UIR-DEPLOY-011 cookies (needs a login), host-level entries (018–020, 022–024; operator on the server), visual entries (009, 014).

| Entry | Check | Result | Detail | Still manual |
|---|---|---|---|---|
| UIR-DEPLOY-004 | GET /healthz → 200 {"status":"ok"} without a token | PASS | — | no audit row for /healthz (Protokoll, needs login); container status healthy (host) |
| UIR-DEPLOY-006 | plain HTTP: page not empty, relative asset URLs, no upgrade-insecure-requests | PASS | — | page renders and assets load over http (browser, Network tab) |
| UIR-DEPLOY-007 | CSP: script-src 'self', style-src + unsafe-inline, img-src data: blob:, frame-ancestors | PASS | — | zero CSP violations in the console (browser) |
| UIR-DEPLOY-008 | index.html without inline script; /theme-init.js served | PASS | — | theme menu shows "System" checked (browser) |
| UIR-DEPLOY-010 | no Google Fonts or third-party font host in index.html and its stylesheets | PASS | — | all woff2 requests from /assets/ (browser, Network tab) |
| UIR-DEPLOY-013 | deep links fall back to the SPA (200 text/html, built frontend) | PASS | — | the reloaded page renders the same view (browser) |
| UIR-DEPLOY-015 | GET /data/centers.json → 403 JSON error | PASS | — | UI centre data from /api/fhir/centers (browser, needs login) |
| UIR-DEPLOY-016 | GET /settings.yaml → SPA index (text/html), never YAML | PASS | — | — |
| UIR-DEPLOY-017 | unmatched /api/* → JSON 401/404, never the index page | PASS | — | with a token: exactly {"error":"Not found"} and 404 (needs login) |
| UIR-DEPLOY-021 | running version matches the release | PASS | — | "Problem melden" dialog shows v<version>; image label org.opencontainers.image.version (host) |
