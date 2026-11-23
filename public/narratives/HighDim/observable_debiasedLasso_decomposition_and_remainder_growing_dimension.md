# Proof narrative — observable_debiasedLasso_decomposition_and_remainder_growing_dimension

Root: **observable_debiasedLasso_decomposition_and_remainder_growing_dimension** (theorem) `Statlib/HighDim/Regression/DebiasingLasso/RandomDesign.lean:28` · topic `HighDim`
Closure: 9 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `debiasedLassoBiasMatrix` — noncomputable abbrev · `Statlib/HighDim/Vocabulary/DebiasingLasso.lean:22`  _(also used by 2: hasCoordinatewiseIsLittleOInProbability_debiasedLasso_scaledBiasRemainder_of_l1Error_and_rowApproxError_real, debiasedLasso_growing_dimension_studentized_wald_transfer)_
  ◆ `HasDebiasedLassoRowApproxError` — def · `Statlib/HighDim/Vocabulary/DebiasingLasso.lean:47`  _(also used by 30: hasCoordinatewiseIsLittleOInProbability_debiasedLasso_scaledBiasRemainder_of_l1Error_and_rowApproxError_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_linearScore_l1_rowApprox_and_se_real, …)_
  ◆ `debiasedLassoBiasRemainder` — noncomputable abbrev · `Statlib/HighDim/Vocabulary/DebiasingLasso.lean:28`  _(also used by 5: hasCoordinatewiseIsLittleOInProbability_debiasedLasso_scaledBiasRemainder_of_l1Error_and_rowApproxError_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_linearScore_l1_rowApprox_and_se_real, …)_
  ◆ `l1Norm` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:17`  _(also used by 224: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
  ◆ `debiasedLassoEstimator` — noncomputable abbrev · `Statlib/HighDim/Vocabulary/DebiasingLasso.lean:39`  _(also used by 30: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_linearScore_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, …)_
  ★ `debiasedLasso_scaledCentered_decomposition_real` — theorem · `Statlib/HighDim/Regression/DebiasingLasso.lean:35`  _(also used by 4: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_linearScore_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_scoreCoordinate_and_l1_rowApprox_real, …)_
    · `abs_sum_mul_le_l1Norm_mul_coord_bound` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:38`  _(also used by 8: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_sample_envelope_entrywise_good_bound, …)_
  ★ `debiasedLasso_biasRemainder_coordinate_abs_le_l1_real` — theorem · `Statlib/HighDim/Regression/DebiasingLasso.lean:47`  _(also used by 1: hasCoordinatewiseIsLittleOInProbability_debiasedLasso_scaledBiasRemainder_of_l1Error_and_rowApproxError_real)_
★ `observable_debiasedLasso_decomposition_and_remainder_growing_dimension` — theorem · `Statlib/HighDim/Regression/DebiasingLasso/RandomDesign.lean:28` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ debiasedLassoBiasMatrix"]
  n1["◆ HasDebiasedLassoRowApproxError"]
  n2["◆ debiasedLassoBiasRemainder"]
  n3["◆ l1Norm"]
  n4["◆ debiasedLassoEstimator"]
  n5["★ debiasedLasso_scaledCentered_decomposition_real"]
  n6["· abs_sum_mul_le_l1Norm_mul_coord_bound"]
  n7["★ debiasedLasso_biasRemainder_coordinate_abs_le_l1_real"]
  n8["★ observable_debiasedLasso_decomposition_and_remainder_growing_dimension"]
  n1 --> n0
  n2 --> n0
  n5 --> n4
  n5 --> n2
  n5 --> n0
  n6 --> n3
  n7 --> n1
  n7 --> n2
  n7 --> n3
  n7 --> n0
  n7 --> n6
  n8 --> n1
  n8 --> n2
  n8 --> n3
  n8 --> n4
  n8 --> n5
  n8 --> n7
  class n8 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
