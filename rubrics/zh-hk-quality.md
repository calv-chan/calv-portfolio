# Rubric: zh-HK Quality (locale-quality pattern)

Score term accuracy, register, naturalness, and character-set integrity for Hong Kong Traditional Chinese.

This is the **locale-quality** rubric for the `zh-HK` pack. Future locales follow the same pattern: one rubric (or section) per pack, anchors tied to that pack’s script, lexicon, and register rules. See `system/locales/README.md`.

**Scored independently.** A piece is not passed on average; a low Risk score blocks release. When multiple target locales ship, score locale-quality **per locale**; any locale ≤ 2 blocks that locale’s release.

**Scale**: 1–4.

| Score | Anchor |
|-------|--------|
| **4** | Natural Hong Kong usage. Correct Traditional characters. Preferred local terms (e.g. 資訊, 登入, 應用程式). Register matches the brand’s Chinese voice. English retention is intentional and consistent with guidelines. No Simplified leaks. |
| **3** | Mostly natural. One or two term or register choices that a local reviewer would gently correct. Still clearly written for Hong Kong rather than a generic Chinese market. |
| **2** | Readable but off. Mainland-leaning terms, awkward formality, or translationese. Character set is correct but the voice does not feel local. |
| **1** | Incorrect character set, serious term errors, or language that would feel foreign or unprofessional to a Hong Kong reader. Requires re-adaptation. |

## How to use

- Apply the locale pack (`system/locales/zh-HK.md`) and the brand’s zh-HK voice.
- Check pronouns against the brand’s zh-HK voice (你 / 您 policy is a brand decision).
- Check English retention and punctuation against brand rules.
- A line that is technically accurate but sounds Mainland or overly formal still scores low.
