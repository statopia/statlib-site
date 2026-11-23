# Proof narrative — maxLaw_CDF_bound_of_coordinatewise_proximity

Root: **maxLaw_CDF_bound_of_coordinatewise_proximity** (theorem) `Statlib/StatFoundation/Convergence/Resampling/BootstrapInterface.lean:695` · topic `StatFoundation`
Closure: 4 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `HasIntervalAntiConcentration` — def · `Statlib/StatFoundation/Vocabulary/Resampling.lean:36`  _(also used by 10: gaussianMax_density_anticoncentration_diagonal, statopia_math_node_4199699171_4fee564d, standardPi_polyhedron_increment_le, …)_
  ◆ `maxCoord` — noncomputable def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:34`  _(also used by 24: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, gaussianMax_nazarov_anticoncentration, …)_
  ★ `maxCoord_measurable` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MaxType.lean:29`  _(also used by 12: finite_max_antiConcentration_union, bootstrapMaxLaw_isProbabilityMeasure, bootstrap_coverage_from_distance_and_anticonc, …)_
★ `maxLaw_CDF_bound_of_coordinatewise_proximity` — theorem · `Statlib/StatFoundation/Convergence/Resampling/BootstrapInterface.lean:695` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ HasIntervalAntiConcentration"]
  n1["◆ maxCoord"]
  n2["★ maxCoord_measurable"]
  n3["★ maxLaw_CDF_bound_of_coordinatewise_proximity"]
  n2 --> n1
  n3 --> n0
  n3 --> n1
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
