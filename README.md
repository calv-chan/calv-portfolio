# Content System Portfolio

This repository (`calv-space`) is a working content system, not a personal marketing site.

It shows how to design a reusable method, write to three deliberately different brands, adapt across locales (zh-HK first), and evaluate the result with anchored rubrics.

Real company names from any private brief stay out of every file.

## Ten-minute reading path

1. **System overview** — start in `system/` (lifecycle, adaptation, locale packs, brief schema, prioritization, claims policy).
2. **One voice** — open any brand under `brands/` (voice + guidelines + channels + glossary + annotated strings). Try `brands/lumen-route/` first.
3. **One rubric** — look at `rubrics/` for the four anchored scorecards.
4. **How to read a case** — [`work/README.md`](work/README.md).
5. **Cases** under `work/`:
   - [`lumen-route-irregular-ops`](work/lumen-route-irregular-ops/) — disruption / connection at risk
   - [`halden-empty-and-push`](work/halden-empty-and-push/) — empty state + reminder push
   - [`folio-lane-rejection`](work/folio-lane-rejection/) — application not selected
6. **Visuals** — [`docs/visuals/`](docs/visuals/) (lifecycle, method vs brand, score card, side-by-side, design-system notes).
7. **Decision log** — [`work/decision-log.md`](work/decision-log.md).
8. **Optional string preview** — [`preview/`](preview/) (Radix Themes; run locally; not required to judge the method).

## How the work is structured

| Folder | Purpose |
|--------|---------|
| `system/` | Method: lifecycle, adaptation, locale packs, schemas, prioritization, claims policy |
| `brands/` | Source of truth per brand: voice, guidelines, channels, glossary, annotated examples (EN + zh-HK) |
| `rubrics/` | Anchored scorecards for voice, UX writing, locale quality, and risk |
| `.cursor/skills/` | Stage skills plus **content-mode** (router) |
| `work/` | Cases + how to read them + decision log |
| `docs/visuals/` | Markdown/Mermaid illustrations for reviewers |
| `preview/` | Optional Radix Themes frames for string placement (local run) |

## Skills

Stage skills: `content-prioritize`, `content-brief`, `content-draft`, `content-adapt-zh-hk`, `content-evaluate`, `content-audit`.

**Router:** `content-mode` — playbooks `full-case`, `single-stage`, `audit-only`, `revise-from-scores`.

## Brands (provisional names)

| Brand | Sector | Channel depth |
|-------|--------|----------------|
| **Halden** | Everyday movement apparel + community | [`channels.md`](brands/halden/channels.md) |
| **Lumen Route** | Premium long-haul / HK travelers | [`channels.md`](brands/lumen-route/channels.md) |
| **Folio Lane** | Professional profiles + opportunities | [`channels.md`](brands/folio-lane/channels.md) |

The method is reusable. The brands disagree with each other on purpose so the same workflow produces different copy.

## Sequence

1. Spine on `main`.
2. System + brand packs + stage skills + Lumen Route case.
3. Multi-locale architecture.
4. content-mode router.
5. Channel-depth guidelines.
6. Additional cases (Halden + Folio Lane).
7. Reviewer layer.
8. Visual layer (Mermaid + design-system notes).
9. **Optional UI preview** (this change) — Radix Themes scaffold + hard bans.

---

*No invented biography, client lists, metrics, or real brand names. No real logos, brand fonts, or “looks like Company X.”*
