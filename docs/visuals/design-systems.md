# Open-source design systems (compliance notes)

This repo is **content-system first**. A rendered product UI is optional and not required to judge the writing method.

## Choice for this portfolio

| Decision | Detail |
|----------|--------|
| **Selected** | [Radix Themes](https://www.radix-ui.com/themes) (`@radix-ui/themes`) |
| **License** | **MIT** (WorkOS) — verify on the pinned package version |
| **Why** | Neutral chrome; themeable without locking to one product ecosystem; does not fight Halden / Lumen Route / Folio Lane voice samples |
| **Where** | Optional app shell under `preview/` (not required to read the content system) |

Attribution: keep the MIT copyright notice when distributing built UI. Do **not** present this portfolio as affiliated with WorkOS or Radix.

## Hard bans (non-negotiable)

| Ban | Rule |
|-----|------|
| **Real logos** | No logos, wordmarks, or app icons from live companies or private briefs |
| **Brand fonts** | No proprietary brand typefaces (e.g. airline/HR/apparel custom fonts). Use system stack or fonts licensed for this project |
| **“Looks like Company X”** | No deliberate visual clone of a real product UI, marketing site, or app chrome |
| **Real company names in UI** | Fictional brand names only (Halden, Lumen Route, Folio Lane) as **plain text**, not as trademarked marks |
| **Fake metrics** | Screens illustrate **strings**, not invented KPIs, ratings, or growth charts |

## Other candidates (not selected)

| System | License (verify upstream) | Notes |
|--------|---------------------------|-------|
| [GitHub Primer](https://primer.style/) | MIT | Strong alternative; more “docs/admin” feel |
| [Carbon (IBM)](https://carbondesignsystem.com/) | Apache-2.0 | Fine legally; heavier enterprise density |
| [Adobe Spectrum](https://spectrum.adobe.com/) OSS packages | Apache-2.0 | Check package LICENSE; no Adobe trademark misuse |
| [Shopify Polaris](https://polaris.shopify.com/) | Restricted | **Avoid** for this general portfolio |
| Airbnb internal DLS / unofficial token packs | Not a general product license | **Avoid** |

**Always re-check the license file on the version you pin.** This page is orientation, not legal advice.

## Compliant use checklist

1. Pin `@radix-ui/themes` and keep MIT notice as required.
2. Theme neutrally (gray/accent tokens) — not a clone of a real airline, job board, or apparel app.
3. Brand *voice* stays in `brands/`; chrome stays in `preview/`.
4. Prefer string placement frames over a full product narrative.
5. No real logos, brand fonts, or “looks like Company X.”
