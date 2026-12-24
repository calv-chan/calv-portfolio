---
name: content-mode
description: Route a content task through the portfolio lifecycle. Use at the start of any content request, case, or review. Picks a playbook and runs stage skills in order.
disable-model-invocation: true
---

# content-mode

Router for this repo’s content system. Inspired by rigorous multi-step agent modes: one entry point, explicit playbooks, stage skills do the work.

## When to use

- Any new content request (string, notice, empty state, rejection, disruption)
- Building or extending an end-to-end case under `work/`
- Re-running evaluate or audit on existing copy
- Unsure which stage skill to invoke

## Procedure

1. Read the user request and identify **brand**, **surface**, and **target locale(s)** if known.
2. Match a **playbook** below. If none fit, default to `full-case`.
3. Open a short todo list whose first items are the playbook steps, copied in order.
4. For each step, follow the named stage skill (do not invent a parallel process).
5. Stop at human-review gates from prioritize; do not treat high rubric scores as clearing that flag.
6. Write outputs into the paths the playbook names (or the user’s requested paths).

## Playbooks

### full-case

**For:** A complete request → scored case (like `work/lumen-route-irregular-ops/`).

1. `content-prioritize` → write `01-prioritize.md` (or equivalent)
2. `content-brief` → write `02-brief.md`
3. `content-draft` → write source draft
4. `content-adapt-zh-hk` (and/or other locale packs per brief) → write adaptation notes + target strings
5. `content-evaluate` → write scores against all four rubrics
6. Revise if any score ≤ 2 or Risk ≤ 2
7. `content-audit` → audit notes + final strings (still pending human review if flagged)

Case folder layout: see `work/lumen-route-irregular-ops/README.md`.

### single-stage

**For:** User names one stage only (e.g. “only adapt”, “score this”, “prioritize this request”).

1. Confirm brand + locale + which stage
2. Run only that stage skill
3. Do not invent missing brief fields; list what’s missing and stop if the stage requires them

### audit-only

**For:** Copy already drafted and scored; need post-production check.

1. Read final (or candidate) strings in both source and target locales
2. Run `content-audit`
3. Log glossary / guideline follow-ups; do not silently expand scope into a rewrite unless Risk or locale-quality fails

### revise-from-scores

**For:** Evaluate already ran; scores or review comments require changes.

1. Read evaluate notes and the lowest scores first (Risk, then anything ≤ 2)
2. Patch draft and/or adaptation only as needed
3. Re-run `content-evaluate` on changed strings
4. Re-run `content-audit` if release-bound

## Routing rules

| Signal in the request | Playbook |
|----------------------|----------|
| “full case”, “end-to-end”, “work/…”, new disruption/rejection case | `full-case` |
| “only prioritize / brief / draft / adapt / evaluate / audit” | `single-stage` |
| “audit”, “glossary drift”, “siblings”, “Simplified leak” | `audit-only` |
| “revise”, “scores failed”, “fix Risk” | `revise-from-scores` |
| Unclear | `full-case` with a one-line note on the assumption |

## Paths to read (always)

- `system/lifecycle.md`
- `system/adaptation.md`
- `system/locales/README.md`
- Active brand under `brands/<brand>/`
- `rubrics/` when evaluating
- Stage skills under `.cursor/skills/content-*/`

## Non-goals

- Do not copy brand voice into this skill.
- Do not invent claims outside `system/claims-policy.md`.
- Do not skip prioritize when the request is new and high-impact.
- Do not clear a prioritize human-review flag with rubric scores alone.
