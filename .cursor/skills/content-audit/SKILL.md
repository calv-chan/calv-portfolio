---
name: content-audit
description: Post-production audit for glossary drift, mismatched siblings, source-language leftovers, Simplified leaks, and unadapted tone.
disable-model-invocation: true
---

# content-audit

## When to use
After evaluate passes (or after revision from evaluate).

## Procedure
1. Check glossary consistency against `brands/<brand>/glossary.md`.
2. Compare siblings (button vs email vs push) for mismatched wording.
3. Scan zh-HK for Simplified characters and Mainland-leaning defaults.
4. Confirm tone was actually adapted, not just translated.
5. Log any decision that should become a glossary or guideline update.

## Paths to read
- `brands/<brand>/glossary.md`
- `system/locales/zh-HK.md`
- All strings in the case / release set
- Prior evaluate notes
