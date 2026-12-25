# Lifecycle (visual)

Source of truth for the stages remains `system/lifecycle.md`. This diagram is the quick map.

```mermaid
flowchart LR
  request[Content request] --> prioritize[Prioritize]
  prioritize --> brief[Brief]
  brief --> draft[Draft in English]
  draft --> adapt[Adapt for locale]
  adapt --> evaluate[Evaluate]
  evaluate --> revise[Revise if needed]
  revise --> audit[Audit]
  audit --> release[Release candidate]
```

```mermaid
flowchart TB
  subgraph gates [Hard gates]
    HR[Human review flag from prioritize]
    RISK[Risk score ≤ 2 blocks]
    LOC[Locale quality ≤ 2 blocks that locale]
  end
  evaluate[Evaluate] --> RISK
  evaluate --> LOC
  prioritize[Prioritize] --> HR
  HR -.->|scores never clear this| release[Human-cleared release]
```

**Read with:** `system/lifecycle.md`, `system/prioritize.md`, `rubrics/risk.md`.
