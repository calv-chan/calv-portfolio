# Playbook: full-case

Use for a complete content request that should become a scored case under `work/`.

## Inputs

- Brand (Halden / Lumen Route / Folio Lane)
- Rough request (surface, audience, problem)
- Target locale(s) — default includes zh-HK when Hong Kong is in scope

## Steps

1. **Prioritize** — `content-prioritize`  
   Output: priority, human-review flag, notes.  
   Forced review: disruption, employment status, medical, refund/waiver/visa/safety, harm or legal score 4.

2. **Brief** — `content-brief`  
   Output: completed brief schema. Do not draft until complete.

3. **Draft (source)** — `content-draft`  
   Output: source strings + invented-term list.

4. **Adapt** — per target locale (`content-adapt-zh-hk` for zh-HK; other packs via `system/adaptation.md` + locale file)  
   Output: target strings + adaptation notes.

5. **Evaluate** — `content-evaluate`  
   Output: four scores per relevant locale. Risk ≤ 2 blocks. Locale quality ≤ 2 blocks that locale.

6. **Revise** if needed — then re-evaluate material changes.

7. **Audit** — `content-audit`  
   Output: checklist + final strings. Human review still required if prioritize said yes.

## Suggested folder

```
work/<brand>-<short-slug>/
  README.md
  01-prioritize.md
  02-brief.md
  03-draft-en.md
  04-adapt-<locale>.md
  05-evaluate.md
  06-revise-and-audit.md
  final-strings.md
```

Mirror `work/lumen-route-irregular-ops/` unless the user specifies otherwise.
