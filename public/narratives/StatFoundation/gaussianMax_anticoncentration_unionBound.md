# Proof narrative — gaussianMax_anticoncentration_unionBound

Root: **gaussianMax_anticoncentration_unionBound** (theorem) `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:43` · topic `StatFoundation`
Closure: 7 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `HasIntervalAntiConcentration` — def · `Statlib/StatFoundation/Vocabulary/Resampling.lean:36`  _(also used by 8: gaussianMax_density_anticoncentration_diagonal, statopia_math_node_4199699171_4fee564d, standardPi_polyhedron_increment_le, …)_
    ◆ `maxCoord` — noncomputable def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:34`  _(also used by 23: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, gaussianMax_nazarov_anticoncentration, …)_
  ◆ `maxCoordLaw` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/MaxType.lean:45`  _(also used by 2: bootstrap_coverage_from_distance_and_anticonc, smooth_comparison_to_kolmogorov)_
  ★ `gaussianReal_interval_antiConcentration` — theorem · `Statlib/StatFoundation/Convergence/Resampling/AntiConcentration.lean:22`  _(also used by 6: gaussianMax_density_anticoncentration_diagonal, statopia_math_node_4199699171_4fee564d, statopia_math_node_4230594404_1b492660, …)_
    ★ `maxCoord_measurable` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MaxType.lean:29`  _(also used by 12: bootstrapMaxLaw_isProbabilityMeasure, bootstrap_coverage_from_distance_and_anticonc, maxLaw_CDF_bound_of_coordinatewise_proximity, …)_
  ★ `finite_max_antiConcentration_union` — theorem · `Statlib/StatFoundation/Convergence/Resampling/AntiConcentration.lean:67`  _(also used by 2: bootstrap_coverage_from_distance_and_anticonc, gaussianMax_cube_root_quantile_coverage_diagonal)_
★ `gaussianMax_anticoncentration_unionBound` — theorem · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:43` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ HasIntervalAntiConcentration"]
  n1["◆ maxCoord"]
  n2["◆ maxCoordLaw"]
  n3["★ gaussianReal_interval_antiConcentration"]
  n4["★ maxCoord_measurable"]
  n5["★ finite_max_antiConcentration_union"]
  n6["★ gaussianMax_anticoncentration_unionBound"]
  n2 --> n1
  n3 --> n0
  n4 --> n1
  n5 --> n0
  n5 --> n1
  n5 --> n4
  n6 --> n0
  n6 --> n2
  n6 --> n3
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
