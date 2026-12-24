# Playbook: audit-only

Use when strings already exist and the job is post-production check.

## Steps

1. Locate source + target strings and any prior evaluate notes.
2. Run `content-audit` (glossary drift, siblings, source leftovers, script leaks, unadapted tone).
3. If Risk or locale-quality issues appear, recommend `revise-from-scores` rather than patching claims ad hoc.
4. Record decision-log candidates (glossary / guideline updates).
