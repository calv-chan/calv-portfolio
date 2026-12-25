# Open-source design systems (compliance notes)

This repo is **content-system first**. A rendered product UI is optional and not required to judge the writing method.

If you later add a public front door or mock screens, pick a system you can use under its license without implying affiliation with the system’s owner.

## Fit for this portfolio

| Need | Why it matters here |
|------|---------------------|
| Clear license | Apache-2.0 / MIT preferred for commercial portfolio use |
| Neutral chrome | Must not fight Halden / Lumen / Folio voice samples |
| Bilingual UI | Support Traditional Chinese layout (line length, density) |
| No fake metrics | Screens illustrate strings, not invented KPIs |

## Candidates (evaluate before adopting)

| System | License (verify upstream) | Notes |
|--------|---------------------------|-------|
| [Shopify Polaris](https://polaris.shopify.com/) | See current LICENSE | Strong admin/product patterns; heavy brand association — use carefully |
| [GitHub Primer](https://primer.style/) | MIT | Familiar to reviewers of this repo; good for docs-like chrome |
| [Adobe Spectrum](https://spectrum.adobe.com/) | Apache-2.0 | Broad components; check package licenses per use |
| [Carbon (IBM)](https://carbondesignsystem.com/) | Apache-2.0 | Enterprise density; good for status / form patterns |
| [Radix Themes](https://www.radix-ui.com/) | MIT | Headless-friendly; more work to theme per brand |

**Always re-check the license file on the version you pin.** Tables above are orientation, not legal advice.

## Compliant use in this project

1. **Attribute** as the license requires (NOTICE / LICENSE copy in any app that vendors the system).
2. **Do not** present mocks as official work for the design-system owner or for any real airline / HR / apparel company.
3. **Keep method separate** — design tokens may live under `docs/visuals/` or a future `site/`; brand *voice* stays in `brands/`.
4. **No real logos** from private briefs or live companies.
5. Prefer **static frames** (screenshots of string placement) over a full app until the content system is the story.

## What we are not doing in this PR

- Vendoring a design system into the repo
- Building a deployed website
- Replacing markdown cases with Figma-only artifacts
