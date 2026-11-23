# Proof narrative — quantile_le_of_coverage

Root: **quantile_le_of_coverage** (theorem) `Statlib/StatFoundation/Convergence/AnalysisTools/CdfQuantile.lean:282` · topic `StatFoundation`
Closure: 3 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `IsQuantileLevel` — def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:61`  _(also used by 13: quantile_coverage_exact, quantile_antitone, quantile_comparison_of_kolmogorov, …)_
  ◆ `quantile` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/CdfQuantile.lean:125`  _(also used by 7: quantile_coverage_exact, quantile_antitone, quantile_comparison_of_kolmogorov, …)_
★ `quantile_le_of_coverage` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CdfQuantile.lean:282` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsQuantileLevel"]
  n1["◆ quantile"]
  n2["★ quantile_le_of_coverage"]
  n2 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
