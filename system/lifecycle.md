# Content Lifecycle

The content system runs as a sequence of deliberate stages. Each stage has a clear input, a decision, and an output that the next stage can use without guesswork.

```
request → prioritize → brief → draft (source) → adapt (per target locale) → evaluate → revise → audit
```

Glossary and brand voice feed draft, adapt, and evaluate. Rubrics feed evaluate and audit. Locale packs under `system/locales/` supply market rules for each target language; see `system/adaptation.md` and `system/locales/README.md`.

## Stages

### 1. Request
A content need arrives. It may be a new surface, a change to an existing string, a disruption notice, an empty state, or a policy update. Capture the surface, audience, and any known constraints.

### 2. Prioritize
Run the Language Impact Review (see `system/prioritize.md`). Output: **now / next / later**, plus a required human-review flag when the content touches harm, employment status, money, safety, or legal claims. Airline disruption and employment-status language always require the flag.

### 3. Brief
Fill the brief schema (`system/brief-schema.md`). Lock the audience, job-to-be-done, surface, source locale, **target locale(s)**, character budget, locked terms, forbidden claims, and definition of done. The brief is the contract for draft and adapt.

### 4. Draft (source locale)
Usually English. Write against the active brand voice and glossary. List any terms that had to be invented so they can be accepted or rejected into the glossary. Stay inside the character budget and claims policy.

### 5. Adapt (per target locale)
Adaptation, not translation (`system/adaptation.md`). For each target locale:

- Apply the locale pack (`system/locales/<pack>.md`)
- Apply the brand’s locale-specific voice and guidelines
- Record structural changes, source terms kept, and lines over budget

Pronouns, register, and source-language retention follow locale defaults unless the brand documents an override.

### 6. Evaluate
Score with the rubrics (`rubrics/`). A piece does not pass on average. A low risk score blocks release. Voice fit, UX writing, **locale quality** (for each target locale), and risk are scored independently on a 4-point scale with anchored examples. Today the locale-quality rubric in active use is `rubrics/zh-hk-quality.md`.

### 7. Revise
Address the lowest scores and any blocking risk findings. Re-evaluate if the changes are material.

### 8. Audit
Post-production check for glossary drift, mismatched siblings (button vs email), leftover source language, script/lexical leaks defined by each locale pack, and tone that was never actually adapted. Capture decisions that should become glossary updates or guideline changes.

## Principles

- Method stays separate from brand. The same workflow produces different copy because the brands disagree on purpose.
- Source and target locale documents are parallel, not a dump of one into the other.
- Locale packs are pluggable; zh-HK is the first complete pack, not the only possible one.
- Claims are constrained by sector and by the claims policy. Invent nothing that creates legal or safety risk.
- Human review is required for high-impact or high-risk content; the prioritize stage makes that explicit.
