# Playbook: single-stage

Use when the user asks for exactly one lifecycle stage.

## Steps

1. Name the stage and the stage skill.
2. Confirm brand and locale if the stage needs them.
3. List missing inputs (e.g. no brief for draft). Stop and ask rather than inventing.
4. Run only that stage skill.
5. Hand back outputs in the format that stage expects; do not auto-chain to the next stage unless the user says so.

## Stage map

| Stage | Skill |
|-------|--------|
| Prioritize | `content-prioritize` |
| Brief | `content-brief` |
| Draft | `content-draft` |
| Adapt (zh-HK) | `content-adapt-zh-hk` |
| Evaluate | `content-evaluate` |
| Audit | `content-audit` |
