# Proof narrative — gaussianMax_smoothStep_deriv2_formula

Root: **gaussianMax_smoothStep_deriv2_formula** (private lemma) `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:4934` · topic `StatFoundation`
Closure: 3 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `smoothStep` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothCutoff.lean:32`  _(also used by 12: smoothCutoff, smooth_cutoff_indicator_sandwich, smooth_cutoff_derivative_bounds, …)_
  · `gaussianMax_smoothStep_deriv_formula` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:3486`  _(also used by 4: gaussianMax_smoothStep_deriv_lipschitz, gaussianMax_smoothStep_hasDerivAt, gaussianMax_smoothStep_deriv_cont, …)_
· `gaussianMax_smoothStep_deriv2_formula` — private lemma · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:4934` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ smoothStep"]
  n1["· gaussianMax_smoothStep_deriv_formula"]
  n2["· gaussianMax_smoothStep_deriv2_formula"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
