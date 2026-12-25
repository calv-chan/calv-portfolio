# Method vs brand (visual)

The interesting part of this portfolio is that the **method is reusable** while the **brands disagree on purpose**.

```mermaid
flowchart TB
  subgraph method [system/ — method]
    life[lifecycle]
    adapt[adaptation + locale packs]
    claims[claims policy]
    rubrics[rubrics/]
  end
  subgraph brands [brands/ — voice packs]
    H[Halden]
    L[Lumen Route]
    F[Folio Lane]
  end
  subgraph work [work/ — judgment]
    cases[scored cases]
  end
  method --> work
  brands --> work
```

| Layer | Changes when… | Does not contain |
|-------|----------------|------------------|
| `system/` | Process improves | Brand tone samples |
| `brands/<name>/` | A product voice shifts | Lifecycle rules |
| `rubrics/` | Scoring anchors improve | Marketing claims |
| `work/` | A new case is judged | Real client names |

Same workflow → three different results. That is the point.
