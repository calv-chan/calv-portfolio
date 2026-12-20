---
name: content-prioritize
description: Run the Language Impact Review for a content request. Use when a new request arrives and you need now/next/later plus a human-review flag.
disable-model-invocation: true
---

# content-prioritize

## When to use
Before writing a brief. Any new content request.

## Procedure
1. Read `system/prioritize.md`.
2. Score the five dimensions (harm, audience size, locale gap, brand/legal sensitivity, glossary impact) 1–4.
3. Apply forced-review rules (disruption, employment status, medical, refund/waiver/visa/safety, any 4 on harm or legal).
4. Output: priority (`now` / `next` / `later`), human-review required (yes/no), and short decision notes.
5. If a new glossary term is likely, flag it for the draft stage.

## Paths to read
- `system/prioritize.md`
- `system/claims-policy.md`
- Active brand guidelines if known
