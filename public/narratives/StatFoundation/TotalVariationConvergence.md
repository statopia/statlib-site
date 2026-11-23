# Proof narrative — TotalVariationConvergence

Root: **TotalVariationConvergence** (def) `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:145` · topic `StatFoundation`
Closure: 3 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `totalVariationDist` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:129`  _(also used by 1: mh_rejection_tv_lower_bound)_
  ◆ `WeakConvergence` — def · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:163`  _(also used by 16: mle_asymptotic_normal, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
◆ `TotalVariationConvergence` — def · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:145` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ totalVariationDist"]
  n1["◆ WeakConvergence"]
  n2["◆ TotalVariationConvergence"]
  n2 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
