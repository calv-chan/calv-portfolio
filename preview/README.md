# Optional UI preview (Radix Themes)

**Not required** to judge the content system. Cases under `work/` remain the source of truth.

This folder is a thin React shell so reviewers can see **final strings in neutral chrome**.

## Stack

- React + Vite
- [`@radix-ui/themes`](https://www.radix-ui.com/themes) — **MIT** (WorkOS). Re-check LICENSE on the pinned version.

## Hard bans

- No real company logos or wordmarks
- No proprietary brand fonts
- No deliberate “looks like Company X” UI
- Fictional names only as plain text: Halden, Lumen Route, Folio Lane
- No invented metrics

## Run locally

```bash
cd preview
npm install
npm run dev
```

Open the URL Vite prints. Pages:

| Route | Strings from |
|-------|----------------|
| `/` | Index |
| `/lumen` | Lumen Route irregular-ops (push / connection risk) |
| `/halden` | Halden empty state |
| `/folio` | Folio Lane not selected |

EN / zh-HK toggle is local UI only; adaptation judgment stays in the case folders.

## Attribution

Radix Themes is MIT-licensed. This portfolio is not affiliated with WorkOS or Radix.
