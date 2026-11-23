# Proof narrative — asymptotic_normality_of_sample_variance

Root: **asymptotic_normality_of_sample_variance** (theorem) `Statlib/StatFoundation/Statistics/Asymptotic/SampleVariance.lean:905` · topic `StatFoundation`
Closure: 39 declarations across 7 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ★ `asymptotic_normality_of_sample_variance_step_1` — private theorem · `Statlib/StatFoundation/Statistics/Asymptotic/SampleVariance.lean:14`
    ★ `asymptotic_normality_of_sample_variance_step_2` — private theorem · `Statlib/StatFoundation/Statistics/Asymptotic/SampleVariance.lean:104`
    ◆ `WeakConvergence` — def · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:163`  _(also used by 13: mle_asymptotic_normal, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
        ◆ `LindebergSum` — def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/LindebergFeller.lean:25`  _(also used by 15: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lindeberg_feller_scoreArray_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_lindeberg_feller_scoreArray_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lyapunov_scoreArray_and_l1_rowApprox_real, …)_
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
      ★ `charfun_lindeberg_pointwise` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/LindebergFeller.lean:475`  _(also used by 1: lindeberg_feller_central_limit_theorem)_
        ★ `memLp_two` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/HilbertSpace.lean:78`  _(also used by 3: integral_sq, inner_eq_integral_mul, HasUnitVariance)_
        ★ `integral_eq_zero` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/HilbertSpace.lean:66`  _(also used by 1: integral_sq)_
      ★ `variance_eq` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/HilbertSpace.lean:87`  _(also used by 1: integral_sq)_
      ★ `asymptotic_normality_of_sample_variance_step_3` — private theorem · `Statlib/StatFoundation/Statistics/Asymptotic/SampleVariance.lean:187`
          · `compl_Icc_eq_abs_gt` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:15`
            ★ `isTightMeasureSet_singleton` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:113`  _(also used by 1: isTightMeasureSet_finiteRange)_
          ★ `isTight_finiteRange` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:18`  _(also used by 1: isTightMeasureSet_range_map_of_isBigOInProbability_one_real)_
        ★ `isTight_of_charFun_tendsto` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:44`  _(also used by 1: isTight_of_charFun_tendsto_inner)_
          ★ `levy_forward` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:31`  _(also used by 2: mann_whitney_u_asymptotic_normal_general, cramer_wold_reverse)_
        · `charFun_eq_of_subseq` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:168`
      · `probMeasure_eq_of_charFun_eq` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:180`  _(also used by 11: t_statistic_asymptotic_normal, z_statistic_asymptotic_normal, mann_whitney_u_asymptotic_normal, …)_
      ★ `levy_continuity` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:223`  _(also used by 3: iid_central_limit_theorem, lindeberg_feller_central_limit_theorem, martingale_triangular_array_clt_from_conditional_lindeberg_profile_real)_
    ★ `asymptotic_normality_of_sample_variance_step_6` — private theorem · `Statlib/StatFoundation/Statistics/Asymptotic/SampleVariance.lean:625`
      ★ `tendstoInDistribution_iff_weakConvergence_law` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:175`  _(also used by 2: mann_whitney_u_asymptotic_normal, mann_whitney_u_asymptotic_normal_general)_
    ★ `tendstoInDistribution_of_weakConvergence_law` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:204`  _(also used by 3: t_statistic_asymptotic_normal, tendstoInDistribution_of_probabilityMeasure_tendsto_and_gaussianReal_charFun, mestimator_asymptotic_normal)_
  ★ `asymptotic_normality_of_sample_variance_step_7` — private theorem · `Statlib/StatFoundation/Statistics/Asymptotic/SampleVariance.lean:847`
    ★ `tendstoInMeasure_iff_measureReal_dist` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:617`  _(also used by 6: mann_whitney_u_asymptotic_normal, mann_whitney_u_asymptotic_normal_general, mann_whitney_u_fluctuation_clt_local, …)_
    ★ `tendstoInMeasure_neg` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:307`  _(also used by 1: tendstoInDistribution_sub_of_tendstoInMeasure_zero_right)_
  ★ `asymptotic_normality_of_sample_variance_step_5` — private theorem · `Statlib/StatFoundation/Statistics/Asymptotic/SampleVariance.lean:423`
  ★ `tendstoInDistribution_add_of_tendstoInMeasure_const` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:429`  _(also used by 1: u_statistic_asymptotic_normal_of_hoeffding_remainder)_
  ★ `tendstoInDistribution_congr_right` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:281`  _(also used by 3: tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_lyapunov_scoreArray_l1_rowApprox_and_se_real, mann_whitney_u_asymptotic_normal, mann_whitney_u_asymptotic_normal_general)_
  ★ `asymptotic_normality_of_sample_variance_step_4` — private theorem · `Statlib/StatFoundation/Statistics/Asymptotic/SampleVariance.lean:340`
  ★ `tendstoInDistribution_congr_left` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:257`  _(also used by 4: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lindeberg_feller_scoreArray_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_lindeberg_feller_scoreArray_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lyapunov_scoreArray_and_l1_rowApprox_real, …)_
★ `asymptotic_normality_of_sample_variance` — theorem · `Statlib/StatFoundation/Statistics/Asymptotic/SampleVariance.lean:905` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ asymptotic_normality_of_sample_variance_step_1"]
  n1["★ asymptotic_normality_of_sample_variance_step_2"]
  n2["◆ WeakConvergence"]
  n3["◆ LindebergSum"]
  n4["· charfun_indep_sum_eq_prod"]
  n5["· var_ratio_le_lindeberg"]
  n6["· lindeberg_implies_max_var_tendsto"]
  n7["· norm_prod_sub_prod_le_sum_mul_pow"]
  n8["· prod_one_sub_tendsto_exp_neg"]
  n9["· norm_ofReal_mul_I"]
  n10["· norm_cexp_sub_quadratic_le"]
  n11["· norm_cexp_sub_quadratic_le_sq"]
  n12["· charfun_error_le_j"]
  n13["· sum_charfun_errors_le"]
  n14["★ charfun_lindeberg_pointwise"]
  n15["★ memLp_two"]
  n16["★ integral_eq_zero"]
  n17["★ variance_eq"]
  n18["★ asymptotic_normality_of_sample_variance_step_3"]
  n19["· compl_Icc_eq_abs_gt"]
  n20["★ isTightMeasureSet_singleton"]
  n21["★ isTight_finiteRange"]
  n22["★ isTight_of_charFun_tendsto"]
  n23["★ levy_forward"]
  n24["· charFun_eq_of_subseq"]
  n25["· probMeasure_eq_of_charFun_eq"]
  n26["★ levy_continuity"]
  n27["★ asymptotic_normality_of_sample_variance_step_6"]
  n28["★ tendstoInDistribution_iff_weakConvergence_law"]
  n29["★ tendstoInDistribution_of_weakConvergence_law"]
  n30["★ asymptotic_normality_of_sample_variance_step_7"]
  n31["★ tendstoInMeasure_iff_measureReal_dist"]
  n32["★ tendstoInMeasure_neg"]
  n33["★ asymptotic_normality_of_sample_variance_step_5"]
  n34["★ tendstoInDistribution_add_of_tendstoInMeasure_const"]
  n35["★ tendstoInDistribution_congr_right"]
  n36["★ asymptotic_normality_of_sample_variance_step_4"]
  n37["★ tendstoInDistribution_congr_left"]
  n38["★ asymptotic_normality_of_sample_variance"]
  n1 --> n0
  n5 --> n3
  n6 --> n3
  n6 --> n5
  n8 --> n7
  n10 --> n9
  n11 --> n10
  n12 --> n11
  n12 --> n10
  n13 --> n3
  n13 --> n12
  n14 --> n3
  n14 --> n4
  n14 --> n6
  n14 --> n8
  n14 --> n7
  n14 --> n13
  n17 --> n15
  n17 --> n16
  n18 --> n3
  n21 --> n20
  n22 --> n19
  n22 --> n21
  n24 --> n23
  n26 --> n22
  n26 --> n24
  n26 --> n25
  n27 --> n2
  n27 --> n14
  n27 --> n17
  n27 --> n18
  n27 --> n26
  n27 --> n25
  n28 --> n2
  n29 --> n2
  n29 --> n28
  n30 --> n1
  n30 --> n27
  n30 --> n2
  n30 --> n29
  n33 --> n0
  n33 --> n31
  n33 --> n32
  n38 --> n30
  n38 --> n33
  n38 --> n34
  n38 --> n35
  n38 --> n36
  n38 --> n37
  class n38 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
