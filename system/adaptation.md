# Adaptation (locale-agnostic)

Adaptation is a system-level skill. Locale packs supply market rules; this document states what never changes.

## Adaptation is not translation

| Translation dump | Adaptation |
|------------------|------------|
| Preserves English information order even when it hurts scanning | Restructures for the reader’s language and expectations |
| Swaps words; keeps source rhythm | Matches local rhythm and register |
| Forces full localization of every token | Retains source terms when the market and brand say so |
| Success = dictionary accuracy | Success = naturalness + task completion + policy safety |

## Shared procedure (any target locale)

1. Read the **brief** (job-to-be-done, budget, locked terms, forbidden claims).
2. Read the **source draft** and the **active locale pack**.
3. Read the **brand’s locale-specific voice and guidelines** (not only the English voice).
4. Produce the target strings.
5. Record:
   - structural changes
   - source-language terms kept
   - lines over budget
   - open glossary candidates
6. Run script/lexical leak checks defined by the locale pack.
7. Hand off to evaluate (voice, UX, locale-quality, risk).

## What brands control vs what locales control

| Concern | Locale pack | Brand locale voice/guidelines |
|---------|-------------|-------------------------------|
| Script and core lexicon | Yes | May add product terms only |
| Date/number/currency defaults | Yes | May follow product UI patterns if already shipped |
| Pronoun default | Market default | Brand may override within documented range |
| Tone personality | No | Yes |
| Claims and risk | Claims policy (system) | Sector rules in brand guidelines |

## Multi-locale releases

When more than one target locale ships:

- Complete the brief with every target locale listed.
- Draft source once; adapt per locale (do not chain A→B→C if quality drops).
- Score locale-quality per locale; any locale ≤ 2 blocks that locale’s release.
- Audit sibling consistency *within* each locale and critical locked terms *across* locales.

## Extending beyond Chinese and English

The same procedure applies. Add a locale pack from the template, add rubric anchors for that pack when you will score it, and only then run brand content through adapt → evaluate.
