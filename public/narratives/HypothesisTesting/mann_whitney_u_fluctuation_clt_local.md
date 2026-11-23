# Proof narrative — mann_whitney_u_fluctuation_clt_local

Root: **mann_whitney_u_fluctuation_clt_local** (theorem) `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:7373` · topic `HypothesisTesting`
Closure: 40 declarations across 8 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `pM` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2936`  _(also used by 1: mann_whitney_u_pitman_power)_
  ◆ `gXloc` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2953`
  ◆ `gYloc` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2961`
  ◆ `mannWhitneyU` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:14`  _(also used by 18: mann_whitney_u_expectation, mann_whitney_u_expectation_general, mann_whitney_u_expectation_iid, …)_
  ◆ `sigmaM` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2945`  _(also used by 1: mann_whitney_u_pitman_power)_
    · `mann_whitney_u_affine_aemeasurable` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2906`
  ◆ `mannWhitneyUFluctuationLocal` — noncomputable def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2977`  _(also used by 1: mann_whitney_u_pitman_power)_
  ★ `tendstoInMeasure_iff_measureReal_dist` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:617`  _(also used by 6: mann_whitney_u_asymptotic_normal, mann_whitney_u_asymptotic_normal_general, asymptotic_normality_of_sample_variance_step_5, …)_
  · `measurable_cdf_toReal` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:606`  _(also used by 1: indep_cdf_projection_second_moment_eq)_
  · `measure_eq_integral_indicator` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:593`  _(also used by 5: off_tangent_residual_operator_bound, mann_whitney_u_variance, mann_whitney_u_asymptotic_normal, …)_
      · `integral_cdf_toReal_prod_gt` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:631`
    · `indepFun_map_pair` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:430`  _(also used by 8: two_sample_ks_distribution_freeness_step_2, prob_gt_half, mann_whitney_u_variance, …)_
    · `indep_cdf_expect_eq_compare_prob` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:669`  _(also used by 1: indep_cdf_projection_second_moment_eq)_
  · `indep_cdf_projection_first_moment_zero` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:716`
  · `mann_whitney_u_degenerate_kernel_second_moment` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2393`
  · `iIndepFun_fin_add_of_blocks` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:18`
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
  · `probMeasure_eq_of_charFun_eq` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:180`  _(also used by 11: t_statistic_asymptotic_normal, z_statistic_asymptotic_normal, mann_whitney_u_asymptotic_normal, …)_
    ★ `levy_continuity` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:223`  _(also used by 3: iid_central_limit_theorem, martingale_triangular_array_clt_from_conditional_lindeberg_profile_real, asymptotic_normality_of_sample_variance_step_6)_
  ★ `lindeberg_feller_central_limit_theorem` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/LindebergFeller.lean:675`  _(also used by 8: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lindeberg_feller_scoreArray_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_lindeberg_feller_scoreArray_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lyapunov_scoreArray_and_l1_rowApprox_real, …)_
  ▸ `instTopologicalSpace_ProbabilityMeasure_Real` — instance · `Statlib/StatFoundation/Convergence/Resampling/BootstrapInterface.lean:805`  _(also used by 1: multiplierBootstrap_conditional_clt)_
★ `mann_whitney_u_fluctuation_clt_local` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:7373` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ pM"]
  n1["◆ gXloc"]
  n2["◆ gYloc"]
  n3["◆ mannWhitneyU"]
  n4["◆ sigmaM"]
  n5["· mann_whitney_u_affine_aemeasurable"]
  n6["◆ mannWhitneyUFluctuationLocal"]
  n7["★ tendstoInMeasure_iff_measureReal_dist"]
  n8["· measurable_cdf_toReal"]
  n9["· measure_eq_integral_indicator"]
  n10["· integral_cdf_toReal_prod_gt"]
  n11["· indepFun_map_pair"]
  n12["· indep_cdf_expect_eq_compare_prob"]
  n13["· indep_cdf_projection_first_moment_zero"]
  n14["· mann_whitney_u_degenerate_kernel_second_moment"]
  n15["· iIndepFun_fin_add_of_blocks"]
  n16["◆ LindebergSum"]
  n17["· charFun_gaussianReal_standard"]
  n18["· charfun_indep_sum_eq_prod"]
  n19["· var_ratio_le_lindeberg"]
  n20["· lindeberg_implies_max_var_tendsto"]
  n21["· norm_prod_sub_prod_le_sum_mul_pow"]
  n22["· prod_one_sub_tendsto_exp_neg"]
  n23["· norm_ofReal_mul_I"]
  n24["· norm_cexp_sub_quadratic_le"]
  n25["· norm_cexp_sub_quadratic_le_sq"]
  n26["· charfun_error_le_j"]
  n27["· sum_charfun_errors_le"]
  n28["★ charfun_lindeberg_pointwise"]
  n29["· compl_Icc_eq_abs_gt"]
  n30["★ isTightMeasureSet_singleton"]
  n31["★ isTight_finiteRange"]
  n32["★ isTight_of_charFun_tendsto"]
  n33["★ levy_forward"]
  n34["· charFun_eq_of_subseq"]
  n35["· probMeasure_eq_of_charFun_eq"]
  n36["★ levy_continuity"]
  n37["★ lindeberg_feller_central_limit_theorem"]
  n38["▸ instTopologicalSpace_ProbabilityMeasure_Real"]
  n39["★ mann_whitney_u_fluctuation_clt_local"]
  n1 --> n0
  n2 --> n0
  n5 --> n3
  n6 --> n3
  n6 --> n0
  n6 --> n4
  n6 --> n5
  n10 --> n9
  n12 --> n8
  n12 --> n10
  n12 --> n11
  n13 --> n12
  n13 --> n8
  n14 --> n11
  n19 --> n16
  n20 --> n16
  n20 --> n19
  n22 --> n21
  n24 --> n23
  n25 --> n24
  n26 --> n25
  n26 --> n24
  n27 --> n16
  n27 --> n26
  n28 --> n16
  n28 --> n18
  n28 --> n20
  n28 --> n22
  n28 --> n21
  n28 --> n27
  n31 --> n30
  n32 --> n29
  n32 --> n31
  n34 --> n33
  n36 --> n32
  n36 --> n34
  n36 --> n35
  n37 --> n16
  n37 --> n17
  n37 --> n28
  n37 --> n36
  n39 --> n1
  n39 --> n2
  n39 --> n6
  n39 --> n3
  n39 --> n0
  n39 --> n4
  n39 --> n7
  n39 --> n13
  n39 --> n9
  n39 --> n8
  n39 --> n14
  n39 --> n15
  n39 --> n16
  n39 --> n37
  n39 --> n35
  n39 --> n38
  class n39 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
