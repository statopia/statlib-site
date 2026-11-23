# Proof narrative — debiasedLasso_growing_dimension_studentized_wald_transfer

Root: **debiasedLasso_growing_dimension_studentized_wald_transfer** (theorem) `Statlib/HighDim/Regression/DebiasingLasso/RandomDesign.lean:138` · topic `HighDim`
Closure: 6 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `debiasedLassoBiasMatrix` — noncomputable abbrev · `Statlib/HighDim/Vocabulary/DebiasingLasso.lean:22`  _(also used by 3: debiasedLasso_biasRemainder_coordinate_abs_le_l1_real, hasCoordinatewiseIsLittleOInProbability_debiasedLasso_scaledBiasRemainder_of_l1Error_and_rowApproxError_real, HasDebiasedLassoRowApproxError)_
  ◆ `l1Norm` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:17`  _(also used by 226: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
  ◆ `debiasedLassoEstimator` — noncomputable abbrev · `Statlib/HighDim/Vocabulary/DebiasingLasso.lean:39`  _(also used by 30: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_linearScore_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, …)_
  ◆ `debiasedLassoBiasRemainder` — noncomputable abbrev · `Statlib/HighDim/Vocabulary/DebiasingLasso.lean:28`  _(also used by 6: debiasedLasso_biasRemainder_coordinate_abs_le_l1_real, hasCoordinatewiseIsLittleOInProbability_debiasedLasso_scaledBiasRemainder_of_l1Error_and_rowApproxError_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, …)_
  ★ `debiasedLasso_scaledCentered_decomposition_real` — theorem · `Statlib/HighDim/Regression/DebiasingLasso.lean:35`  _(also used by 4: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_linearScore_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_scoreCoordinate_and_l1_rowApprox_real, …)_
★ `debiasedLasso_growing_dimension_studentized_wald_transfer` — theorem · `Statlib/HighDim/Regression/DebiasingLasso/RandomDesign.lean:138` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ debiasedLassoBiasMatrix"]
  n1["◆ l1Norm"]
  n2["◆ debiasedLassoEstimator"]
  n3["◆ debiasedLassoBiasRemainder"]
  n4["★ debiasedLasso_scaledCentered_decomposition_real"]
  n5["★ debiasedLasso_growing_dimension_studentized_wald_transfer"]
  n3 --> n0
  n4 --> n2
  n4 --> n3
  n4 --> n0
  n5 --> n0
  n5 --> n1
  n5 --> n2
  n5 --> n3
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
