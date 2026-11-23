# Proof narrative — mann_whitney_u_asymptotic_normal_general

Root: **mann_whitney_u_asymptotic_normal_general** (theorem) `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:3018` · topic `HypothesisTesting`
Closure: 41 declarations across 7 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `mannWhitneyU` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:14`  _(also used by 18: mann_whitney_u_expectation, mann_whitney_u_expectation_general, mann_whitney_u_expectation_iid, …)_
    · `mann_whitney_u_statistic_aemeasurable_mn` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2242`
  ◆ `mannWhitneyUNormalizedMN` — noncomputable def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2275`
  · `measure_eq_integral_indicator` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:593`  _(also used by 6: off_tangent_residual_operator_bound, integral_cdf_toReal_prod_gt, mann_whitney_u_variance, …)_
  · `prod2_gt_measure` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:523`  _(also used by 2: prod4_gt_flat, mann_whitney_u_asymptotic_normal)_
    · `prod3_max_measure` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:861`
  · `prod3_max_flat` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:1094`  _(also used by 2: mann_whitney_u_variance, mann_whitney_u_asymptotic_normal)_
  ◆ `LindebergSum` — def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/LindebergFeller.lean:25`  _(also used by 14: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lindeberg_feller_scoreArray_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_lindeberg_feller_scoreArray_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lyapunov_scoreArray_and_l1_rowApprox_real, …)_
  · `charFun_gaussianReal_standard` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:272`  _(also used by 1: charfun_normalized_sum_bound)_
      · `charfun_indep_sum_eq_prod` — lemma · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/LindebergFeller.lean:34`
        · `var_ratio_le_lindeberg` — lemma · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/LindebergFeller.lean:274`
      · `lindeberg_implies_max_var_tendsto` — lemma · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/LindebergFeller.lean:327`
      · `norm_prod_sub_prod_le_sum_mul_pow` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:227`
      · `prod_one_sub_tendsto_exp_neg` — lemma · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/LindebergFeller.lean:379`
            · `norm_ofReal_mul_I` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:16`  _(also used by 1: norm_cexp_sub_quadratic_le_third)_
          · `norm_cexp_sub_quadratic_le` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:22`  _(also used by 1: charfun_taylor_third_moment)_
          · `norm_cexp_sub_quadratic_le_sq` — lemma · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/LindebergFeller.lean:79`
        · `charfun_error_le_j` — lemma · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/LindebergFeller.lean:110`
      · `sum_charfun_errors_le` — lemma · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/LindebergFeller.lean:243`
    ★ `charfun_lindeberg_pointwise` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/LindebergFeller.lean:475`  _(also used by 1: asymptotic_normality_of_sample_variance_step_6)_
        · `compl_Icc_eq_abs_gt` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:15`
          ★ `isTightMeasureSet_singleton` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:113`  _(also used by 1: isTightMeasureSet_finiteRange)_
        ★ `isTight_finiteRange` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:18`  _(also used by 1: isTightMeasureSet_range_map_of_isBigOInProbability_one_real)_
      ★ `isTight_of_charFun_tendsto` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:44`  _(also used by 1: isTight_of_charFun_tendsto_inner)_
  ★ `levy_forward` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:31`  _(also used by 1: cramer_wold_reverse)_
      · `charFun_eq_of_subseq` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:168`
  · `probMeasure_eq_of_charFun_eq` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:180`  _(also used by 10: t_statistic_asymptotic_normal, z_statistic_asymptotic_normal, mann_whitney_u_asymptotic_normal, …)_
    ★ `levy_continuity` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:223`  _(also used by 3: iid_central_limit_theorem, martingale_triangular_array_clt_from_conditional_lindeberg_profile_real, asymptotic_normality_of_sample_variance_step_6)_
  ★ `lindeberg_feller_central_limit_theorem` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/LindebergFeller.lean:675`  _(also used by 8: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lindeberg_feller_scoreArray_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_lindeberg_feller_scoreArray_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lyapunov_scoreArray_and_l1_rowApprox_real, …)_
  · `indepFun_map_pair` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:430`  _(also used by 9: two_sample_ks_distribution_freeness_step_2, prob_gt_half, indep_cdf_expect_eq_compare_prob, …)_
  ★ `tendstoInMeasure_iff_measureReal_norm` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:628`  _(also used by 3: mann_whitney_u_asymptotic_normal, mestimator_asymptotic_normal_of_linearization, mestimator_asymptotic_normal)_
  ◆ `WeakConvergence` — def · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:163`  _(also used by 13: mle_asymptotic_normal, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
  ★ `tendstoInDistribution_iff_weakConvergence_law` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:175`  _(also used by 1: mann_whitney_u_asymptotic_normal)_
    ★ `tendstoInDistribution_of_weakConvergence_law` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:204`  _(also used by 3: t_statistic_asymptotic_normal, asymptotic_normality_of_sample_variance_step_7, mestimator_asymptotic_normal)_
  ★ `tendstoInDistribution_of_probabilityMeasure_tendsto_and_gaussianReal_charFun` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:189`  _(also used by 9: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_scoreCoordinate_gaussian_clt_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreCoordinate_gaussian_clt_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lindeberg_feller_scoreArray_and_l1_rowApprox_real, …)_
  ★ `tendstoInMeasure_iff_measureReal_dist` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:617`  _(also used by 6: mann_whitney_u_asymptotic_normal, mann_whitney_u_fluctuation_clt_local, asymptotic_normality_of_sample_variance_step_5, …)_
  ★ `tendstoInDistribution_continuous_comp_prodMk_of_tendstoInMeasure_const` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:409`  _(also used by 3: tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_lyapunov_scoreArray_l1_rowApprox_and_se_real, t_statistic_asymptotic_normal, mann_whitney_u_asymptotic_normal)_
  ★ `tendstoInDistribution_congr_right` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:281`  _(also used by 3: tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_lyapunov_scoreArray_l1_rowApprox_and_se_real, mann_whitney_u_asymptotic_normal, asymptotic_normality_of_sample_variance)_
    ★ `tendstoInDistribution_of_tendstoInMeasure_sub` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:354`  _(also used by 12: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_scoreCoordinate_and_l1_rowApprox_real, tendstoInDistribution_add_of_tendstoInMeasure_zero_left, tendstoInDistribution_sub_of_tendstoInMeasure_zero_right, …)_
  ★ `tendstoInDistribution_add_of_tendstoInMeasure_zero_right` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:476`  _(also used by 3: mann_whitney_u_asymptotic_normal, z_estimator_asymptotic_normal_of_linearization, z_estimator_asymptotic_normal)_
★ `mann_whitney_u_asymptotic_normal_general` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:3018` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ mannWhitneyU"]
  n1["· mann_whitney_u_statistic_aemeasurable_mn"]
  n2["◆ mannWhitneyUNormalizedMN"]
  n3["· measure_eq_integral_indicator"]
  n4["· prod2_gt_measure"]
  n5["· prod3_max_measure"]
  n6["· prod3_max_flat"]
  n7["◆ LindebergSum"]
  n8["· charFun_gaussianReal_standard"]
  n9["· charfun_indep_sum_eq_prod"]
  n10["· var_ratio_le_lindeberg"]
  n11["· lindeberg_implies_max_var_tendsto"]
  n12["· norm_prod_sub_prod_le_sum_mul_pow"]
  n13["· prod_one_sub_tendsto_exp_neg"]
  n14["· norm_ofReal_mul_I"]
  n15["· norm_cexp_sub_quadratic_le"]
  n16["· norm_cexp_sub_quadratic_le_sq"]
  n17["· charfun_error_le_j"]
  n18["· sum_charfun_errors_le"]
  n19["★ charfun_lindeberg_pointwise"]
  n20["· compl_Icc_eq_abs_gt"]
  n21["★ isTightMeasureSet_singleton"]
  n22["★ isTight_finiteRange"]
  n23["★ isTight_of_charFun_tendsto"]
  n24["★ levy_forward"]
  n25["· charFun_eq_of_subseq"]
  n26["· probMeasure_eq_of_charFun_eq"]
  n27["★ levy_continuity"]
  n28["★ lindeberg_feller_central_limit_theorem"]
  n29["· indepFun_map_pair"]
  n30["★ tendstoInMeasure_iff_measureReal_norm"]
  n31["◆ WeakConvergence"]
  n32["★ tendstoInDistribution_iff_weakConvergence_law"]
  n33["★ tendstoInDistribution_of_weakConvergence_law"]
  n34["★ tendstoInDistribution_of_probabilityMeasure_tendsto_and_gaussianReal_charFun"]
  n35["★ tendstoInMeasure_iff_measureReal_dist"]
  n36["★ tendstoInDistribution_continuous_comp_prodMk_of_tendstoInMeasure_const"]
  n37["★ tendstoInDistribution_congr_right"]
  n38["★ tendstoInDistribution_of_tendstoInMeasure_sub"]
  n39["★ tendstoInDistribution_add_of_tendstoInMeasure_zero_right"]
  n40["★ mann_whitney_u_asymptotic_normal_general"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n6 --> n5
  n10 --> n7
  n11 --> n7
  n11 --> n10
  n13 --> n12
  n15 --> n14
  n16 --> n15
  n17 --> n16
  n17 --> n15
  n18 --> n7
  n18 --> n17
  n19 --> n7
  n19 --> n9
  n19 --> n11
  n19 --> n13
  n19 --> n12
  n19 --> n18
  n22 --> n21
  n23 --> n20
  n23 --> n22
  n25 --> n24
  n27 --> n23
  n27 --> n25
  n27 --> n26
  n28 --> n7
  n28 --> n8
  n28 --> n19
  n28 --> n27
  n32 --> n31
  n33 --> n31
  n33 --> n32
  n34 --> n26
  n34 --> n33
  n34 --> n31
  n39 --> n38
  n40 --> n2
  n40 --> n0
  n40 --> n3
  n40 --> n4
  n40 --> n6
  n40 --> n7
  n40 --> n28
  n40 --> n26
  n40 --> n29
  n40 --> n24
  n40 --> n8
  n40 --> n30
  n40 --> n34
  n40 --> n35
  n40 --> n36
  n40 --> n37
  n40 --> n39
  n40 --> n31
  n40 --> n32
  class n40 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
