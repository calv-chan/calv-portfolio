# Language Impact Review (Prioritize)

Before a brief is written, score the request so effort and review gates match the real risk.

## Scoring dimensions

Each dimension is scored 1–4. Higher means more impact or more risk.

| Dimension | 1 | 2 | 3 | 4 |
|-----------|---|---|---|---|
| **Harm if wrong** | Cosmetic, low user impact | Confusion or mild frustration | Material delay, money, or status impact | Safety, legal, employment, or medical risk |
| **Audience size** | Internal or single user | Small cohort | Product-wide or frequent surface | Mass notification or public channel |
| **Locale gap** | Source locale only, no adaptation needed | Adaptation needed but low stakes | Missing locale for a core market | zh-HK (or other) required and currently absent |
| **Brand / legal sensitivity** | Purely functional UI | Brand voice matters | Claims, money, or status language | Regulated, safety, or employment language |
| **Glossary impact** | No new terms | Possible new term | Term likely to be reused | Decision should become a glossary entry |

## Output

- **Priority**: `now` / `next` / `later`
- **Human review required**: yes / no

### Rules that force “human review required = yes”

- Airline disruption / irregular operations
- Anything touching employment status, rejection, or hiring outcomes
- Medical or body-outcome language
- Refund, waiver, visa, or safety claims
- Any score of 4 on Harm or Brand/legal sensitivity

## Decision notes

Record why the priority and review flag were chosen. If a new glossary term is likely, flag it for the draft stage so the invented term is captured.
