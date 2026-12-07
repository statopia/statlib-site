# Proof narrative — IsCenteredGaussianVector.map_eq_canonicalGaussianVector

Root: **IsCenteredGaussianVector.map_eq_canonicalGaussianVector** (lemma) `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:4471` · topic `StatFoundation`
Closure: 21 declarations across 6 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `IsCenteredGaussianVector` — structure · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:62`  _(also used by 43: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, gaussianMax_lowerTail_of_positiveCorrelation_sum, gaussianVector_max_expectation_le_sqrt_two_log, …)_
  ◆ `canonicalGaussianVector` — noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:408`  _(also used by 14: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, stein_standardPi_moments, stein_canonical_covariance_moments, …)_
      ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 114: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
  ◆ `standardPi` — def · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:36`  _(also used by 124: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, sum_sq_standardPi_chisq_d, …)_
      ◆ `finiteCoordinateVector` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:25`  _(also used by 45: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreVector_l1_rowApprox_and_se_real, …)_
      · `charFun_map_innerSL` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:22`  _(also used by 4: gaussian_whitening_from_projection_laws, isTight_of_charFun_tendsto_inner, cramer_wold_reverse, …)_
    · `map_eq_map_of_centeredGaussianVector` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:317`  _(also used by 5: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, gaussianVector_max_deviation_le_exp, gaussian_regression_residual_law, …)_
        · `star_dot_mulVec_adjoint'` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:412`
      · `canonicalGaussianVector_linearCombination` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:422`  _(also used by 4: stein_standardPi_moments, stein_canonical_covariance_moments, stein_covariance_root_identity, …)_
          · `standardPi_piFinSuccAbove` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:379`  _(also used by 9: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, stein_product_coordinate_mul_integrable, …)_
          · `standardReal_const_mul_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:389`  _(also used by 7: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, steinIdentity_1D_gaussianReal, …)_
        · `standardPi_projection_gaussian_one` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:397`
        · `standardPi_projection_gaussian_step` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:438`
      ★ `standardPi_projection_gaussian` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:513`  _(also used by 10: gaussian_krr_empirical_prediction_risk, gaussianVector_max_deviation_le_exp, stein_standardPi_moments, …)_
      · `canonicalGaussianVector_quadratic` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:441`  _(also used by 1: gaussianVector_rectangle_increment_le)_
    · `canonicalGaussianVector_isCenteredGaussianVector` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:466`  _(also used by 10: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, stein_standardPi_moments, Statlib.StatFoundation.RandomVariable.Gaussian.gaussian_stein_integration_by_parts, …)_
  · `map_eq_canonicalGaussianVector` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:529`  _(also used by 2: Statlib.StatFoundation.RandomVariable.Gaussian.gaussian_stein_integration_by_parts, orthant_measure_eq_canonicalGaussianVector)_
      · `real_isHermitian_of_isSymm` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:187`  _(also used by 3: sampleCovariance_concentration, subgaussian_rip_tail, pca_eigvec_perturbation)_
    · `centeredGaussianVector_symmetrizedCovariance_posSemidef_aux` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:2156`  _(also used by 1: IsCenteredGaussianVector.posSemidef_symmetrizedCovariance)_
  · `centeredGaussianVector_symmetrizedCovariance_properties` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:2297`  _(also used by 1: gaussianVector_rectangle_increment_le)_
· `IsCenteredGaussianVector.map_eq_canonicalGaussianVector` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:4471` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ IsCenteredGaussianVector"]
  n1["◆ canonicalGaussianVector"]
  n2["◆ standardReal"]
  n3["◆ standardPi"]
  n4["◆ finiteCoordinateVector"]
  n5["· charFun_map_innerSL"]
  n6["· map_eq_map_of_centeredGaussianVector"]
  n7["· star_dot_mulVec_adjoint'"]
  n8["· canonicalGaussianVector_linearCombination"]
  n9["· standardPi_piFinSuccAbove"]
  n10["· standardReal_const_mul_gaussian"]
  n11["· standardPi_projection_gaussian_one"]
  n12["· standardPi_projection_gaussian_step"]
  n13["★ standardPi_projection_gaussian"]
  n14["· canonicalGaussianVector_quadratic"]
  n15["· canonicalGaussianVector_isCenteredGaussianVector"]
  n16["· map_eq_canonicalGaussianVector"]
  n17["· real_isHermitian_of_isSymm"]
  n18["· centeredGaussianVector_symmetrizedCovariance_posSemidef_aux"]
  n19["· centeredGaussianVector_symmetrizedCovariance_properties"]
  n20["· IsCenteredGaussianVector.map_eq_canonicalGaussianVector"]
  n3 --> n2
  n6 --> n0
  n6 --> n4
  n6 --> n5
  n8 --> n1
  n8 --> n7
  n9 --> n3
  n9 --> n2
  n10 --> n2
  n11 --> n3
  n11 --> n9
  n11 --> n2
  n11 --> n10
  n12 --> n3
  n12 --> n9
  n12 --> n2
  n12 --> n10
  n13 --> n3
  n13 --> n11
  n13 --> n12
  n14 --> n7
  n15 --> n0
  n15 --> n3
  n15 --> n1
  n15 --> n8
  n15 --> n13
  n15 --> n14
  n16 --> n0
  n16 --> n1
  n16 --> n3
  n16 --> n6
  n16 --> n15
  n18 --> n0
  n18 --> n17
  n19 --> n0
  n19 --> n1
  n19 --> n3
  n19 --> n18
  n19 --> n15
  n19 --> n6
  n20 --> n16
  n20 --> n0
  n20 --> n1
  n20 --> n3
  n20 --> n19
  class n20 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
