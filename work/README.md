# How to read the work cases

This folder holds end-to-end cases. Each case is a judgment record, not a dump of final copy alone.

## Suggested order

1. Open the case `README.md` for the request and surface list.
2. Read `01-prioritize.md` — priority, human-review flag, and why.
3. Read `02-brief.md` — locked terms and forbidden claims.
4. Skim draft → adapt → evaluate in order.
5. Check `06-revise-and-audit.md` for what changed and glossary notes.
6. Use `final-strings.md` as the candidate release set (still subject to human review if prioritize required it).

## What to judge

| Question | Where to look |
|----------|----------------|
| Was risk gated correctly? | Prioritize + Risk score in evaluate |
| Did EN and zh-HK get independent scores? | `05-evaluate.md` |
| Are claims invented? | Brief + Risk + final strings |
| Did adaptation change structure, not only words? | `04-adapt-*.md` notes |
| Do buttons match body copy? | Final strings + audit siblings |
| Did scores clear a human-review flag? | They must not — flag stands until a human clears it |

## Cases on main

| Case | Brand | What it stresses |
|------|-------|------------------|
| [`lumen-route-irregular-ops`](lumen-route-irregular-ops/) | Lumen Route | Disruption, connection risk, claims discipline |
| [`halden-empty-and-push`](halden-empty-and-push/) | Halden | Empty state + push; body-aware without outcomes |
| [`folio-lane-rejection`](folio-lane-rejection/) | Folio Lane | Employment status; human review forced |

## Related system paths

- Lifecycle: `system/lifecycle.md`
- Adaptation: `system/adaptation.md`
- Locale packs: `system/locales/`
- Rubrics: `rubrics/`
- Glossary change log: [`decision-log.md`](decision-log.md)
- Visuals: `docs/visuals/`
- Router skill: `.cursor/skills/content-mode/`
