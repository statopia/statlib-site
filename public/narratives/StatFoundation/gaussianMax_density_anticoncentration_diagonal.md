# Proof narrative — gaussianMax_density_anticoncentration_diagonal

Root: **gaussianMax_density_anticoncentration_diagonal** (theorem) `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianMaxAnticoncentration.lean:2236` · topic `StatFoundation`
Closure: 15 declarations across 6 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `maxCoord` — noncomputable def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:34`  _(also used by 25: gaussianMax_deviation_diagonal, gaussianMax_nazarov_anticoncentration, smoothMax_expectation_comparison_bounded, …)_
  ◆ `finiteCoordinateVector` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:25`  _(also used by 45: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreVector_l1_rowApprox_and_se_real, …)_
  ◆ `HasIntervalAntiConcentration` — def · `Statlib/StatFoundation/Vocabulary/Resampling.lean:36`  _(also used by 9: statopia_math_node_4199699171_4fee564d, standardPi_polyhedron_increment_le, finite_max_antiConcentration_union, …)_
  ★ `gaussianReal_interval_antiConcentration` — theorem · `Statlib/StatFoundation/Convergence/Resampling/AntiConcentration.lean:22`  _(also used by 6: statopia_math_node_4199699171_4fee564d, statopia_math_node_4230594404_1b492660, standardPi_polyhedron_increment_le, …)_
  ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 115: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
  · `standardReal_const_mul_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:389`  _(also used by 8: gaussianMax_deviation_diagonal, steinIdentity_1D_gaussianReal, stein_one_dimensional_coordinate_integrable, …)_
    ★ `max_cdf_product_gaussian` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianMaxAnticoncentration.lean:47`
    · `hasDerivAt_standardGaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:180`  _(also used by 10: steinIdentity_1D_gaussianReal, stein_gaussian_tail_bound, stein_weighted_gaussian_tail_bound, …)_
  ★ `max_density_independent_gaussian` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianMaxAnticoncentration.lean:103`
  ★ `max_density_factor_monotone_independent_gaussian` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianMaxAnticoncentration.lean:406`
      · `memLp_pow_id_gaussianReal_aux` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:116`
    · `memLp_pow_id_gaussianReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:141`  _(also used by 18: gaussian_krr_empirical_prediction_risk, centered_gaussian_square_moments, gaussian_quadraticForm_fourth_moment_and_tail, …)_
    · `integrable_mul_pdf_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:86`  _(also used by 1: standard_stein_identity)_
  ★ `mills_ratio_gaussian` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianMaxAnticoncentration.lean:471`
★ `gaussianMax_density_anticoncentration_diagonal` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianMaxAnticoncentration.lean:2236` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ maxCoord"]
  n1["◆ finiteCoordinateVector"]
  n2["◆ HasIntervalAntiConcentration"]
  n3["★ gaussianReal_interval_antiConcentration"]
  n4["◆ standardReal"]
  n5["· standardReal_const_mul_gaussian"]
  n6["★ max_cdf_product_gaussian"]
  n7["· hasDerivAt_standardGaussianPDFReal"]
  n8["★ max_density_independent_gaussian"]
  n9["★ max_density_factor_monotone_independent_gaussian"]
  n10["· memLp_pow_id_gaussianReal_aux"]
  n11["· memLp_pow_id_gaussianReal"]
  n12["· integrable_mul_pdf_of_memLp_standard"]
  n13["★ mills_ratio_gaussian"]
  n14["★ gaussianMax_density_anticoncentration_diagonal"]
  n3 --> n2
  n5 --> n4
  n8 --> n6
  n8 --> n7
  n11 --> n10
  n12 --> n4
  n13 --> n4
  n13 --> n11
  n13 --> n12
  n13 --> n7
  n14 --> n0
  n14 --> n1
  n14 --> n2
  n14 --> n3
  n14 --> n5
  n14 --> n8
  n14 --> n9
  n14 --> n4
  n14 --> n13
  class n14 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
