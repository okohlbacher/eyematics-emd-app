---
name: useavibe-registry-run
description: Execute the registry browser procedures (kind registry) of an open UseAVibe team acceptance round in the browser against a local container of the round's exact image digest, and record the results in round-<r>/registry-run.md for a tester to review and transfer (decision O-51). Never edits RESULT.yaml.
disable-model-invocation: true
argument-hint: <cycle number k> [round r]
---
Registry run for cycle Z$ARGUMENTS (decision O-51). The team tests the fix scenarios, AT cases and Pflichtenheft items
by hand; you execute the round's **registry browser procedures** and write the evidence. You never judge the round,
never write `RESULT.yaml` (protected; the tester transfers your results under their own code), and never change code,
tests, the registry or `.feature` files. A deviation you observe is a candidate finding for the team, nothing else.

## 1. Preconditions — stop on any failure
- No fix session: `.planning/useavibe/ACTIVE` does not exist.
- The round is open: `acceptance-rounds/Z<k>/round-<r>/round.json` exists (highest `<r>` unless given) and the round
  has no closing record. Read `version`, `digest` and the items with `"kind": "registry"`.
- No Cisco VPN (`ip -br addr | grep cscotun` is empty; it makes Docker bridges unreachable).
- Browser tools: the Claude desktop Browser pane (`mcp__Claude_Browser__*`, reaches only `localhost`/`127.0.0.1`);
  fallback `mcp__claude-in-chrome__*` with the same procedure. Neither → stop and tell the operator.

## 2. Container of the round's digest
The acceptance container on the study host is not reachable from the Browser pane, so run the **same image by
digest** locally (never a local build, never a tag):
```bash
IMG=ghcr.io/okohlbacher/eyematics-emd-app@<digest from round.json>
docker rm -f emd-registry 2>/dev/null; docker volume rm emd-registry-vol 2>/dev/null
docker run -d --name emd-registry -p 127.0.0.1:3313:3000 -v emd-registry-vol:/data "$IMG"
```
Wait for `curl -sf --max-time 5 http://127.0.0.1:3313/healthz`, then record in the report header: the `healthz`
version (must equal `version`), `docker inspect --format '{{.Image}}' emd-registry` and
`docker image inspect --format '{{join .RepoDigests ","}}' "$IMG"` (must contain the round digest). Any mismatch →
stop. Differences to the acceptance deployment go in the header: local HTTP without reverse proxy, fresh default
seed of the image, port 3313.

## 3. Procedures
For each registry item, in `round.json` order: take `browser.route`, `browser.steps` and `browser.expect` from its
entry in `handoff/requirements/*.yaml` (the same text the tester sees in `RESULT.yaml`). Users and passwords: the
seeded accounts of the image (`server/index.ts`, `docs/Konfiguration.md` "Standardbenutzer"). Browser pane recipe and
pitfalls: `/uat-verify` §3 (login by `ref`, `read_page`/`find`/`javascript_tool` for facts, `hover` + 1 s for
tooltips, wait for dialogs, re-read refs after panels open).
- Follow the steps literally first (the nominal procedure the tester would run). Read facts from the DOM/JS, not from
  pixels. Take one screenshot per item as proof; store it as `round-<r>/registry-run/<ID>.png` when the tool can
  write files, otherwise name the in-session screenshot and say in the header that screenshots are not stored.
- Result per item: `pass` (everything under Expected holds), `fail` (quote expected vs observed), `not testable`
  (reason, e.g. needs a second device, mail, a real TOTP app, a release-only host check), or `review` — the
  expectation needs a visual judgement (colour, overlap, layout, "readable") or is ambiguous; give what you saw and
  leave the judgement to the tester.
- Do not refute beyond the procedure (that is `/uat-verify`); do not retry a fail until it passes. If a step fails
  because of your tooling (lost ref, timeout), retry once and say so; then `not testable (tooling)`.
- State you change (users, saved cohorts, settings) stays in this throwaway volume; note it when a later item may
  depend on it, and order nothing around it.

## 4. Output — `acceptance-rounds/Z<k>/round-<r>/registry-run.md`
Header: round, cycle, version, digest, container checks of §2, browser tool, date/time (Europe/Berlin), Claude Code
version, the line "Executed by Claude (O-51); every result must be reviewed and transferred by a tester; every
fail is reproduced manually before it becomes a finding."
Then a summary table `| Item | Result | Observed (short) | Screenshot |` and per item a section with the steps as
executed, the observed texts/values (quoted), and for `fail`/`review` expected vs observed. Write the file
incrementally (after each item), so an interrupted run resumes at the first item without a section. Keep every
item of `round.json` with `kind: registry` — none skipped silently.

## 5. End
- Stop and remove the container and its volume (`docker rm -f emd-registry; docker volume rm emd-registry-vol`).
- Commit only the run's files: `git add acceptance-rounds/Z<k>/round-<r>/registry-run.md
  acceptance-rounds/Z<k>/round-<r>/registry-run/` and `git commit -m "docs(useavibe): Z<k> round <r> — registry run
  executed by Claude (O-51)"`. Never stage `RESULT.yaml` (the team may be editing it).
- Report: counts per result, the list of `fail` and `review` items, and the hand-over for the tester: review each item
  in `registry-run.md`, transfer the result into `RESULT.yaml` under their own code with
  `note: "executed by Claude (registry-run.md), reviewed T<n>"`, reproduce every `fail` by hand before writing a
  finding, and judge every `review` item themselves. `round-validate` only after that (`/useavibe-accept`, step 3).
