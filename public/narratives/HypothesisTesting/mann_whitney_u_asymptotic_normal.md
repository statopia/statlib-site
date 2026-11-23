# Proof narrative — mann_whitney_u_asymptotic_normal

Root: **mann_whitney_u_asymptotic_normal** (theorem) `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:105` · topic `HypothesisTesting`
Closure: 46 declarations across 7 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `mannWhitneyU` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:14`  _(also used by 16: mann_whitney_u_expectation_general, mann_whitney_u_expectation_iid, rank_sum_eq_mn_sub_u, …)_
  · `mann_whitney_u_statistic_aemeasurable` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2194`
  ◆ `mannWhitneyUNormalized` — noncomputable def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2224`
  ★ `mann_whitney_u_expectation` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:39`  _(also used by 2: wilcoxon_rank_sum_expectation, mann_whitney_u_level)_
  · `indepFun_map_pair` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:430`  _(also used by 7: two_sample_ks_distribution_freeness_step_2, indep_cdf_expect_eq_compare_prob, wilcoxon_rank_sum_variance, …)_
    · `prob_gt_half` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:436`
  · `measure_eq_integral_indicator` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:593`  _(also used by 5: off_tangent_residual_operator_bound, integral_cdf_toReal_prod_gt, mann_whitney_u_asymptotic_normal_general, …)_
      · `prod3_max_measure` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:861`
  · `prod3_max_flat` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:1094`  _(also used by 1: mann_whitney_u_asymptotic_normal_general)_
    · `prod3_min_flat` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:1125`
  · `prod2_gt_measure` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:523`  _(also used by 1: mann_whitney_u_asymptotic_normal_general)_
    · `prod4_gt_flat` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:1354`
  ★ `mann_whitney_u_variance` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:1435`  _(also used by 2: wilcoxon_rank_sum_variance, mann_whitney_u_level)_
  ◆ `LindebergSum` — def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/LindebergFeller.lean:25`  _(also used by 14: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lindeberg_feller_scoreArray_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_lindeberg_feller_scoreArray_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lyapunov_scoreArray_and_l1_rowApprox_real, …)_
    · `charFun_gaussianReal_standard` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:272`  _(also used by 2: mann_whitney_u_asymptotic_normal_general, charfun_normalized_sum_bound)_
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
        ★ `levy_forward` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:31`  _(also used by 2: mann_whitney_u_asymptotic_normal_general, cramer_wold_reverse)_
      · `charFun_eq_of_subseq` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:168`
  · `probMeasure_eq_of_charFun_eq` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:180`  _(also used by 10: t_statistic_asymptotic_normal, z_statistic_asymptotic_normal, mann_whitney_u_asymptotic_normal_general, …)_
    ★ `levy_continuity` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:223`  _(also used by 3: iid_central_limit_theorem, martingale_triangular_array_clt_from_conditional_lindeberg_profile_real, asymptotic_normality_of_sample_variance_step_6)_
  ★ `lindeberg_feller_central_limit_theorem` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/LindebergFeller.lean:675`  _(also used by 8: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lindeberg_feller_scoreArray_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_lindeberg_feller_scoreArray_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lyapunov_scoreArray_and_l1_rowApprox_real, …)_
  ★ `tendstoInMeasure_iff_measureReal_norm` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:628`  _(also used by 3: mann_whitney_u_asymptotic_normal_general, mestimator_asymptotic_normal_of_linearization, mestimator_asymptotic_normal)_
  ◆ `WeakConvergence` — def · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:163`  _(also used by 13: mle_asymptotic_normal, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
  ★ `tendstoInDistribution_iff_weakConvergence_law` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:175`  _(also used by 1: mann_whitney_u_asymptotic_normal_general)_
    ★ `tendstoInDistribution_of_weakConvergence_law` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:204`  _(also used by 3: t_statistic_asymptotic_normal, asymptotic_normality_of_sample_variance_step_7, mestimator_asymptotic_normal)_
  ★ `tendstoInDistribution_of_probabilityMeasure_tendsto_and_gaussianReal_charFun` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:189`  _(also used by 9: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_scoreCoordinate_gaussian_clt_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreCoordinate_gaussian_clt_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lindeberg_feller_scoreArray_and_l1_rowApprox_real, …)_
  ★ `tendstoInMeasure_iff_measureReal_dist` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:617`  _(also used by 6: mann_whitney_u_asymptotic_normal_general, mann_whitney_u_fluctuation_clt_local, asymptotic_normality_of_sample_variance_step_5, …)_
  ★ `tendstoInDistribution_continuous_comp_prodMk_of_tendstoInMeasure_const` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:409`  _(also used by 3: tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_lyapunov_scoreArray_l1_rowApprox_and_se_real, t_statistic_asymptotic_normal, mann_whitney_u_asymptotic_normal_general)_
  ★ `tendstoInDistribution_congr_right` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:281`  _(also used by 3: tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_lyapunov_scoreArray_l1_rowApprox_and_se_real, mann_whitney_u_asymptotic_normal_general, asymptotic_normality_of_sample_variance)_
    ★ `tendstoInDistribution_of_tendstoInMeasure_sub` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:354`  _(also used by 12: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_scoreCoordinate_and_l1_rowApprox_real, tendstoInDistribution_add_of_tendstoInMeasure_zero_left, tendstoInDistribution_sub_of_tendstoInMeasure_zero_right, …)_
  ★ `tendstoInDistribution_add_of_tendstoInMeasure_zero_right` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:476`  _(also used by 3: mann_whitney_u_asymptotic_normal_general, z_estimator_asymptotic_normal_of_linearization, z_estimator_asymptotic_normal)_
★ `mann_whitney_u_asymptotic_normal` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:105` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ mannWhitneyU"]
  n1["· mann_whitney_u_statistic_aemeasurable"]
  n2["◆ mannWhitneyUNormalized"]
  n3["★ mann_whitney_u_expectation"]
  n4["· indepFun_map_pair"]
  n5["· prob_gt_half"]
  n6["· measure_eq_integral_indicator"]
  n7["· prod3_max_measure"]
  n8["· prod3_max_flat"]
  n9["· prod3_min_flat"]
  n10["· prod2_gt_measure"]
  n11["· prod4_gt_flat"]
  n12["★ mann_whitney_u_variance"]
  n13["◆ LindebergSum"]
  n14["· charFun_gaussianReal_standard"]
  n15["· charfun_indep_sum_eq_prod"]
  n16["· var_ratio_le_lindeberg"]
  n17["· lindeberg_implies_max_var_tendsto"]
  n18["· norm_prod_sub_prod_le_sum_mul_pow"]
  n19["· prod_one_sub_tendsto_exp_neg"]
  n20["· norm_ofReal_mul_I"]
  n21["· norm_cexp_sub_quadratic_le"]
  n22["· norm_cexp_sub_quadratic_le_sq"]
  n23["· charfun_error_le_j"]
  n24["· sum_charfun_errors_le"]
  n25["★ charfun_lindeberg_pointwise"]
  n26["· compl_Icc_eq_abs_gt"]
  n27["★ isTightMeasureSet_singleton"]
  n28["★ isTight_finiteRange"]
  n29["★ isTight_of_charFun_tendsto"]
  n30["★ levy_forward"]
  n31["· charFun_eq_of_subseq"]
  n32["· probMeasure_eq_of_charFun_eq"]
  n33["★ levy_continuity"]
  n34["★ lindeberg_feller_central_limit_theorem"]
  n35["★ tendstoInMeasure_iff_measureReal_norm"]
  n36["◆ WeakConvergence"]
  n37["★ tendstoInDistribution_iff_weakConvergence_law"]
  n38["★ tendstoInDistribution_of_weakConvergence_law"]
  n39["★ tendstoInDistribution_of_probabilityMeasure_tendsto_and_gaussianReal_charFun"]
  n40["★ tendstoInMeasure_iff_measureReal_dist"]
  n41["★ tendstoInDistribution_continuous_comp_prodMk_of_tendstoInMeasure_const"]
  n42["★ tendstoInDistribution_congr_right"]
  n43["★ tendstoInDistribution_of_tendstoInMeasure_sub"]
  n44["★ tendstoInDistribution_add_of_tendstoInMeasure_zero_right"]
  n45["★ mann_whitney_u_asymptotic_normal"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n5 --> n4
  n8 --> n7
  n11 --> n10
  n12 --> n0
  n12 --> n5
  n12 --> n4
  n12 --> n6
  n12 --> n8
  n12 --> n9
  n12 --> n11
  n16 --> n13
  n17 --> n13
  n17 --> n16
  n19 --> n18
  n21 --> n20
  n22 --> n21
  n23 --> n22
  n23 --> n21
  n24 --> n13
  n24 --> n23
  n25 --> n13
  n25 --> n15
  n25 --> n17
  n25 --> n19
  n25 --> n18
  n25 --> n24
  n28 --> n27
  n29 --> n26
  n29 --> n28
  n31 --> n30
  n33 --> n29
  n33 --> n31
  n33 --> n32
  n34 --> n13
  n34 --> n14
  n34 --> n25
  n34 --> n33
  n37 --> n36
  n38 --> n36
  n38 --> n37
  n39 --> n32
  n39 --> n38
  n39 --> n36
  n44 --> n43
  n45 --> n2
  n45 --> n0
  n45 --> n3
  n45 --> n12
  n45 --> n6
  n45 --> n10
  n45 --> n8
  n45 --> n13
  n45 --> n34
  n45 --> n4
  n45 --> n35
  n45 --> n32
  n45 --> n39
  n45 --> n40
  n45 --> n41
  n45 --> n42
  n45 --> n1
  n45 --> n44
  n45 --> n36
  n45 --> n37
  class n45 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
