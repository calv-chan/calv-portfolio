---
name: content-evaluate
description: Score draft + adaptation with the four rubrics. Use before treating copy as final.
disable-model-invocation: true
---

# content-evaluate

## When to use
Required languages are drafted.

## Procedure
1. Read all four rubrics in `rubrics/`.
2. Score voice fit, UX writing, locale quality, and risk independently (1–4).
3. For locale quality, use the rubric that matches each target locale (today: `rubrics/zh-hk-quality.md` for zh-HK). Score each target locale separately; any locale ≤ 2 blocks that locale.
4. A low risk score blocks release.
5. Note specific phrases that support or undermine each score.
6. If scores require revision, send back to draft/adapt before audit.

## Paths to read
- `rubrics/voice-fit.md`
- `rubrics/ux-writing.md`
- `rubrics/zh-hk-quality.md` (or future locale-quality rubric)
- `rubrics/risk.md`
- `system/locales/README.md`
- Brand voice + guidelines
- Current source + target locale copy
