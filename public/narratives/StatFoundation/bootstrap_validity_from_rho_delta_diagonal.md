# Proof narrative — bootstrap_validity_from_rho_delta_diagonal

Root: **bootstrap_validity_from_rho_delta_diagonal** (theorem) `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:8813` · topic `StatFoundation`
Closure: 7 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `IsQuantileLevel` — def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:61`  _(also used by 12: quantile_coverage_exact, quantile_le_of_coverage, quantile_antitone, …)_
  ◆ `KolmogorovDistanceLe` — def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:56`  _(also used by 9: quantile_comparison_of_kolmogorov, quantile_comparison_of_kolmogorov_reverse, symmDiff_coverage_of_kolmogorov, …)_
  ◆ `maxCoord` — noncomputable def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:34`  _(also used by 24: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, gaussianMax_nazarov_anticoncentration, …)_
  ◆ `finiteCoordinateVector` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:25`  _(also used by 45: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreVector_l1_rowApprox_and_se_real, …)_
  ◆ `IsBootstrapCriticalValue` — def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:67`  _(also used by 1: gaussianMax_bootstrap_critical_value_coverage_diagonal)_
  ★ `maxCoord_measurable` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MaxType.lean:29`  _(also used by 12: finite_max_antiConcentration_union, bootstrapMaxLaw_isProbabilityMeasure, bootstrap_coverage_from_distance_and_anticonc, …)_
★ `bootstrap_validity_from_rho_delta_diagonal` — theorem · `Statlib/StatFoundation/Convergence/Resampling/GaussianMaxComparison.lean:8813` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsQuantileLevel"]
  n1["◆ KolmogorovDistanceLe"]
  n2["◆ maxCoord"]
  n3["◆ finiteCoordinateVector"]
  n4["◆ IsBootstrapCriticalValue"]
  n5["★ maxCoord_measurable"]
  n6["★ bootstrap_validity_from_rho_delta_diagonal"]
  n4 --> n0
  n5 --> n2
  n6 --> n0
  n6 --> n1
  n6 --> n2
  n6 --> n3
  n6 --> n4
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
