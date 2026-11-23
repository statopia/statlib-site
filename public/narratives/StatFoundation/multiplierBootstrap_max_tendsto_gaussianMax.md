# Proof narrative — multiplierBootstrap_max_tendsto_gaussianMax

Root: **multiplierBootstrap_max_tendsto_gaussianMax** (theorem) `Statlib/StatFoundation/Convergence/Resampling/BootstrapInterface.lean:1175` · topic `StatFoundation`
Closure: 4 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `finiteLinearCombination` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:29`  _(also used by 21: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, gaussian_whitening_from_projection_laws, wald_parametric_asymptotic_chisq_d, …)_
  ◆ `maxCoord` — noncomputable def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:34`  _(also used by 25: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, gaussianMax_nazarov_anticoncentration, …)_
  ◆ `finiteCoordinateVector` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:25`  _(also used by 45: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreVector_l1_rowApprox_and_se_real, …)_
★ `multiplierBootstrap_max_tendsto_gaussianMax` — theorem · `Statlib/StatFoundation/Convergence/Resampling/BootstrapInterface.lean:1175` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ finiteLinearCombination"]
  n1["◆ maxCoord"]
  n2["◆ finiteCoordinateVector"]
  n3["★ multiplierBootstrap_max_tendsto_gaussianMax"]
  n3 --> n0
  n3 --> n1
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
