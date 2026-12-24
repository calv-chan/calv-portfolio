# Content System Portfolio

This repository (`calv-space`) is a working content system, not a personal marketing site.

It shows how to design a reusable method, write to three deliberately different brands, adapt across locales (zh-HK first), and evaluate the result with anchored rubrics.

Real company names from any private brief stay out of every file.

## Ten-minute reading path

1. **System overview** — start in `system/` (lifecycle, adaptation, locale packs, brief schema, prioritization, claims policy).
2. **One voice** — open any brand under `brands/` (voice + guidelines + glossary + annotated strings + **channel depth**). Try `brands/lumen-route/` first.
3. **One rubric** — look at `rubrics/` for the four anchored scorecards used in evaluation and audit.
4. **One case** — fully scored irregular-operations case: [`work/lumen-route-irregular-ops/`](work/lumen-route-irregular-ops/).

## How the work is structured

| Folder | Purpose |
|--------|---------|
| `system/` | Method: lifecycle, adaptation, locale packs, schemas, prioritization, claims policy |
| `brands/` | Source of truth per brand: voice, guidelines, **channels**, glossary, annotated examples (EN + zh-HK) |
| `rubrics/` | Anchored scorecards for voice, UX writing, locale quality, and risk |
| `.cursor/skills/` | Stage skills plus **content-mode** (router) that runs the lifecycle |
| `work/` | End-to-end cases that show judgment: request → priority → brief → draft → adapt → score → audit |

## Skills

Stage skills: `content-prioritize`, `content-brief`, `content-draft`, `content-adapt-zh-hk`, `content-evaluate`, `content-audit`.

**Router:** `content-mode` — pick this at the start of a content task. It matches a playbook (`full-case`, `single-stage`, `audit-only`, `revise-from-scores`) and runs the stage skills in order.

## Brands (provisional names)

| Brand | Sector | Channel depth |
|-------|--------|----------------|
| **Halden** | Everyday movement apparel + community | [`brands/halden/channels.md`](brands/halden/channels.md) — community, class booking |
| **Lumen Route** | Premium long-haul / HK travelers | [`brands/lumen-route/channels.md`](brands/lumen-route/channels.md) — pre-trip, day-of-travel |
| **Folio Lane** | Professional profiles + opportunities | [`brands/folio-lane/channels.md`](brands/folio-lane/channels.md) — profile, status, rejection |

The method is reusable. The brands disagree with each other on purpose so the same workflow produces different copy.

## Sequence

1. Spine on `main` (README).
2. System + three core brand packs + six stage skills + one scored Lumen Route case.
3. Multi-locale architecture (locale packs, adaptation principles, zh-CN / en-HK stubs).
4. content-mode router skill.
5. **Channel-depth guidelines per brand** (this change).
6. Two additional cases (Halden + Folio Lane).
7. Reviewer layer (how to read a case + decision log).

---

*No invented biography, client lists, metrics, or real brand names. No rendered website yet.*
