# Proof narrative — signed_rank_statistic_asymptotic_normal

Root: **signed_rank_statistic_asymptotic_normal** (theorem) `Statlib/HypothesisTesting/Nonparametric/SignedRank.lean:1819` · topic `HypothesisTesting`
Closure: 29 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `absRank` — def · `Statlib/HypothesisTesting/Nonparametric/SignedRank.lean:14`  _(also used by 3: signed_rank_statistic_expectation_zero, signed_rank_statistic_variance, signed_rank_statistic_level)_
  ◆ `signedRankStatistic` — def · `Statlib/HypothesisTesting/Nonparametric/SignedRank.lean:19`  _(also used by 3: signed_rank_statistic_expectation_zero, signed_rank_statistic_variance, signed_rank_statistic_level)_
  · `measurable_finset_sum_rv` — private lemma · `Statlib/HypothesisTesting/Nonparametric/SignedRank.lean:1770`
    · `absRank_measurable` — private lemma · `Statlib/HypothesisTesting/Nonparametric/SignedRank.lean:1781`
  · `signed_rank_statistic_measurable` — private lemma · `Statlib/HypothesisTesting/Nonparametric/SignedRank.lean:1804`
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
  ★ `signed_rank_statistic_dist_eq_weighted` — theorem · `Statlib/HypothesisTesting/Nonparametric/SignedRank.lean:1119`
★ `signed_rank_statistic_asymptotic_normal` — theorem · `Statlib/HypothesisTesting/Nonparametric/SignedRank.lean:1819` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ absRank"]
  n1["◆ signedRankStatistic"]
  n2["· measurable_finset_sum_rv"]
  n3["· absRank_measurable"]
  n4["· signed_rank_statistic_measurable"]
  n5["◆ LindebergSum"]
  n6["· charFun_gaussianReal_standard"]
  n7["· charfun_indep_sum_eq_prod"]
  n8["· var_ratio_le_lindeberg"]
  n9["· lindeberg_implies_max_var_tendsto"]
  n10["· norm_prod_sub_prod_le_sum_mul_pow"]
  n11["· prod_one_sub_tendsto_exp_neg"]
  n12["· norm_ofReal_mul_I"]
  n13["· norm_cexp_sub_quadratic_le"]
  n14["· norm_cexp_sub_quadratic_le_sq"]
  n15["· charfun_error_le_j"]
  n16["· sum_charfun_errors_le"]
  n17["★ charfun_lindeberg_pointwise"]
  n18["· compl_Icc_eq_abs_gt"]
  n19["★ isTightMeasureSet_singleton"]
  n20["★ isTight_finiteRange"]
  n21["★ isTight_of_charFun_tendsto"]
  n22["★ levy_forward"]
  n23["· charFun_eq_of_subseq"]
  n24["· probMeasure_eq_of_charFun_eq"]
  n25["★ levy_continuity"]
  n26["★ lindeberg_feller_central_limit_theorem"]
  n27["★ signed_rank_statistic_dist_eq_weighted"]
  n28["★ signed_rank_statistic_asymptotic_normal"]
  n1 --> n0
  n3 --> n0
  n3 --> n2
  n4 --> n1
  n4 --> n2
  n4 --> n0
  n4 --> n3
  n8 --> n5
  n9 --> n5
  n9 --> n8
  n11 --> n10
  n13 --> n12
  n14 --> n13
  n15 --> n14
  n15 --> n13
  n16 --> n5
  n16 --> n15
  n17 --> n5
  n17 --> n7
  n17 --> n9
  n17 --> n11
  n17 --> n10
  n17 --> n16
  n20 --> n19
  n21 --> n18
  n21 --> n20
  n23 --> n22
  n25 --> n21
  n25 --> n23
  n25 --> n24
  n26 --> n5
  n26 --> n6
  n26 --> n17
  n26 --> n25
  n27 --> n1
  n27 --> n0
  n28 --> n1
  n28 --> n4
  n28 --> n2
  n28 --> n5
  n28 --> n26
  n28 --> n24
  n28 --> n27
  class n28 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
