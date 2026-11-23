# Proof narrative — martingale_triangular_array_clt_from_conditional_lindeberg_profile_real

Root: **martingale_triangular_array_clt_from_conditional_lindeberg_profile_real** (theorem) `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:840` · topic `StatFoundation`
Closure: 27 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `oldb063p_delta_back_eta` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:21`
  ◆ `oldb063p_delta_back_suf` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:27`
  ◆ `oldb063p_delta_back_btailS` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:35`  _(also used by 1: oldb063p_delta_back_innovSum)_
  ◆ `oldb063p_delta_back_delta` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:44`
  ◆ `oldb063p_delta_back_DSq` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:55`
  · `probMeasure_eq_of_charFun_eq` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:180`  _(also used by 10: t_statistic_asymptotic_normal, z_statistic_asymptotic_normal, mann_whitney_u_asymptotic_normal, …)_
    ◆ `WeakConvergence` — def · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:163`  _(also used by 14: mle_asymptotic_normal, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
      ★ `tendstoInDistribution_iff_weakConvergence_law` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:175`  _(also used by 2: mann_whitney_u_asymptotic_normal, mann_whitney_u_asymptotic_normal_general)_
    ★ `tendstoInDistribution_of_weakConvergence_law` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:204`  _(also used by 3: t_statistic_asymptotic_normal, asymptotic_normality_of_sample_variance_step_7, mestimator_asymptotic_normal)_
  ★ `tendstoInDistribution_of_probabilityMeasure_tendsto_and_gaussianReal_charFun` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:189`  _(also used by 9: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_scoreCoordinate_gaussian_clt_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreCoordinate_gaussian_clt_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_lindeberg_feller_scoreArray_and_l1_rowApprox_real, …)_
  ★ `tendstoInMeasure_iff_dist` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:574`  _(also used by 5: tendstoInMeasure_of_inProbabilityConvergence, tendstoInMeasure_inv_of_ne_zero, tendstoInMeasure_const_of_rescaled_tendstoInDistribution, …)_
    ★ `tendstoInMeasure_lipschitz` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:746`  _(also used by 1: tendstoInMeasure_norm)_
  ★ `tendstoInMeasure_continuousLinearMap` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:783`
  ◆ `oldb063_A_leaf_phi` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:126`
  ◆ `oldb063_A_leaf_pre` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:137`
  ◆ `oldb063_A_leaf_eta` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:120`
  ◆ `oldb063_A_leaf_A` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:147`
  ◆ `oldb063_A_leaf_ASq` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:158`
  ★ `martingale_triangular_array_clt_A_square_eventually_bounded_short_real` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:168`
      · `compl_Icc_eq_abs_gt` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:15`
        ★ `isTightMeasureSet_singleton` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:113`  _(also used by 1: isTightMeasureSet_finiteRange)_
      ★ `isTight_finiteRange` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:18`  _(also used by 1: isTightMeasureSet_range_map_of_isBigOInProbability_one_real)_
    ★ `isTight_of_charFun_tendsto` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:44`  _(also used by 1: isTight_of_charFun_tendsto_inner)_
      ★ `levy_forward` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:31`  _(also used by 2: mann_whitney_u_asymptotic_normal_general, cramer_wold_reverse)_
    · `charFun_eq_of_subseq` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:168`
  ★ `levy_continuity` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:223`  _(also used by 3: iid_central_limit_theorem, lindeberg_feller_central_limit_theorem, asymptotic_normality_of_sample_variance_step_6)_
★ `martingale_triangular_array_clt_from_conditional_lindeberg_profile_real` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MartingaleTriangularArray.lean:840` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ oldb063p_delta_back_eta"]
  n1["◆ oldb063p_delta_back_suf"]
  n2["◆ oldb063p_delta_back_btailS"]
  n3["◆ oldb063p_delta_back_delta"]
  n4["◆ oldb063p_delta_back_DSq"]
  n5["· probMeasure_eq_of_charFun_eq"]
  n6["◆ WeakConvergence"]
  n7["★ tendstoInDistribution_iff_weakConvergence_law"]
  n8["★ tendstoInDistribution_of_weakConvergence_law"]
  n9["★ tendstoInDistribution_of_probabilityMeasure_tendsto_and_gaussianReal_charFun"]
  n10["★ tendstoInMeasure_iff_dist"]
  n11["★ tendstoInMeasure_lipschitz"]
  n12["★ tendstoInMeasure_continuousLinearMap"]
  n13["◆ oldb063_A_leaf_phi"]
  n14["◆ oldb063_A_leaf_pre"]
  n15["◆ oldb063_A_leaf_eta"]
  n16["◆ oldb063_A_leaf_A"]
  n17["◆ oldb063_A_leaf_ASq"]
  n18["★ martingale_triangular_array_clt_A_square_eventually_bounded_short_real"]
  n19["· compl_Icc_eq_abs_gt"]
  n20["★ isTightMeasureSet_singleton"]
  n21["★ isTight_finiteRange"]
  n22["★ isTight_of_charFun_tendsto"]
  n23["★ levy_forward"]
  n24["· charFun_eq_of_subseq"]
  n25["★ levy_continuity"]
  n26["★ martingale_triangular_array_clt_from_conditional_lindeberg_profile_real"]
  n1 --> n0
  n2 --> n1
  n3 --> n2
  n4 --> n3
  n7 --> n6
  n8 --> n6
  n8 --> n7
  n9 --> n5
  n9 --> n8
  n9 --> n6
  n11 --> n10
  n12 --> n11
  n14 --> n13
  n16 --> n14
  n16 --> n15
  n16 --> n13
  n17 --> n16
  n18 --> n17
  n18 --> n13
  n18 --> n15
  n18 --> n14
  n18 --> n16
  n21 --> n20
  n22 --> n19
  n22 --> n21
  n24 --> n23
  n25 --> n22
  n25 --> n24
  n25 --> n5
  n26 --> n4
  n26 --> n9
  n26 --> n12
  n26 --> n10
  n26 --> n17
  n26 --> n16
  n26 --> n14
  n26 --> n15
  n26 --> n13
  n26 --> n18
  n26 --> n3
  n26 --> n2
  n26 --> n1
  n26 --> n0
  n26 --> n25
  n26 --> n5
  class n26 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
