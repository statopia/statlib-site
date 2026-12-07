# Proof narrative — wald_mle_asymptotic_chisq_d

Root: **wald_mle_asymptotic_chisq_d** (theorem) `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:1134` · topic `HypothesisTesting`
Closure: 54 declarations across 14 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `HasCoordinatewiseAEMeasurable` — abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:33`  _(also used by 42: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_linearScore_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, …)_
  ◆ `scaledCenteredFiniteCoordinate` — abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:76`  _(also used by 35: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_linearScore_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, …)_
  ◆ `HasCoordinatewiseAEMeasurableLimit` — abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:38`  _(also used by 16: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_linearScore_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, …)_
  ◆ `finiteLinearCombination` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:29`  _(also used by 14: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, hasFiniteLinearCombinationIsBigOInProbability_of_coordinatewise_real, hasFiniteLinearCombinationIsLittleOInProbability_of_coordinatewise_real, …)_
  ◆ `HasFiniteLinearCombinationTendstoInDistribution` — abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:43`  _(also used by 19: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_linearScore_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, …)_
  ◆ `finiteCoordinateVector` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:25`  _(also used by 37: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreVector_l1_rowApprox_and_se_real, …)_
  ◆ `HasFiniteLinearCombinationTendstoInMeasureZero` — abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:52`  _(also used by 3: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, mestimator_asymptotic_normal_of_linearization, mle_asymptotically_efficient)_
  ◆ `chiSquaredMeasure` — noncomputable def · `Statlib/StatFoundation/Probability/ChiSquared.lean:22`  _(also used by 18: wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, lrt_statistic_asymptotic_chisq1, …)_
    ◆ `modelMeasureVec` — noncomputable def · `Statlib/StatFoundation/Statistics/Estimation/Vocabulary.lean:191`  _(also used by 3: unbiased_derivative_eq_cov_score_vec, matrix_cram, mle_asymptotically_efficient)_
    ◆ `densityScoreVec` — noncomputable def · `Statlib/StatFoundation/Statistics/Estimation/Vocabulary.lean:161`  _(also used by 6: fisherInformationMatrix_posSemidef, fisherInfoMatrix_quadForm, score_mean_zero_vec, …)_
    ◆ `fisherInformationMatrix` — noncomputable def · `Statlib/StatFoundation/Statistics/Estimation/Vocabulary.lean:173`  _(also used by 4: fisherInformationMatrix_posSemidef, fisherInfoMatrix_quadForm, matrix_cram, …)_
    ★ `fisherInformationMatrix_symm` — theorem · `Statlib/StatFoundation/Statistics/Estimation/MultiParameter.lean:72`  _(also used by 2: fisherInformationMatrix_posSemidef, matrix_cram)_
    ★ `tendstoInMeasure_iff_measureReal_dist` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:617`  _(also used by 6: mann_whitney_u_asymptotic_normal, mann_whitney_u_asymptotic_normal_general, mann_whitney_u_fluctuation_clt_local, …)_
            ★ `levy_forward` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:31`  _(also used by 2: mann_whitney_u_asymptotic_normal_general, charFun_eq_of_subseq)_
      · `charFun_map_innerSL` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:22`  _(also used by 2: standardPi_map_mulVec_of_orthogonal, map_eq_map_of_centeredGaussianVector)_
            · `continuous_charFun` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:39`
            · `compl_Icc_eq_abs_gt` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:15`
            ★ `isTightMeasureSet_singleton` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:113`  _(also used by 1: isTightMeasureSet_finiteRange)_
            ★ `isTight_finiteRange` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:18`  _(also used by 1: isTightMeasureSet_range_map_of_isBigOInProbability_one_real)_
            ★ `isTight_of_charFun_tendsto` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:44`  _(also used by 1: levy_continuity)_
            · `isTight_of_charFun_tendsto_inner` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:131`
            ★ `levy_forward_inner` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:61`
            · `charFun_eq_of_subseq_inner` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:99`
            · `probMeasure_eq_of_charFun_eq_inner` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:114`  _(also used by 1: standardPi_map_mulVec_of_orthogonal)_
            ★ `cramer_wold_charFun` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:261`
            ★ `cramer_wold_reverse` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:297`  _(also used by 2: cramer_wold_iff, multivariate_sample_mean_clt_identity_cov)_
            ★ `tendstoInDistribution_of_forall_inner_real` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:348`  _(also used by 1: tendstoInDistribution_iff_forall_inner_real)_
          ★ `tendstoInDistribution_toLp_of_finiteLinearCombination_real` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:409`  _(also used by 4: tendstoInDistribution_toLp_iff_finiteLinearCombination_real, standardizedPartialSumVec_tendstoInDistribution, maxCoord_standardizedPartialSum_tendsto, …)_
          ★ `tendstoInMeasure_congr_left` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:830`  _(also used by 7: inProbabilityConvergence_congr_left, tendstoInDistribution_add_of_isBigOInProbability_tendsto_zero_left, tendstoInDistribution_add_of_isBigOInProbability_tendsto_zero_right, …)_
          ★ `tendstoInDistribution_of_tendstoInMeasure_sub` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:354`  _(also used by 12: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_scoreCoordinate_and_l1_rowApprox_real, tendstoInDistribution_add_of_tendstoInMeasure_zero_left, tendstoInDistribution_add_of_tendstoInMeasure_zero_right, …)_
        ★ `tendstoInDistribution_toLp_of_finiteLinearCombination_remainder_tendstoInMeasure_real` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:454`  _(also used by 2: tendstoInDistribution_toLp_of_finiteLinearCombination_remainder_isBigOInProbability_real, tendstoInDistribution_toLp_of_finiteLinearCombination_remainder_isLittleOInProbability_real)_
      ★ `tendstoInDistribution_scaledCenteredFiniteCoordinate_of_remainder_tendstoInMeasure_real` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/AsymptoticLinear.lean:56`  _(also used by 2: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, mestimator_asymptotic_normal_of_linearization)_
    ★ `mle_asymptotic_normal_vec` — theorem · `Statlib/StatFoundation/Statistics/Estimation/MultiParameter.lean:321`
  ★ `mle_asymptotic_normal_vec_cov` — theorem · `Statlib/StatFoundation/Statistics/Estimation/MultiParameter.lean:1146`  _(also used by 1: mle_asymptotically_efficient)_
    ★ `continuous_mapping` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/MappingTheorems.lean:131`  _(also used by 7: hotelling_t2_asymptotic_chisq_d, tendstoInDistribution_lipschitz, tendstoInDistribution_continuousLinearMap, …)_
      ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 110: wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, t_statistic_asymptotic_normal, …)_
    ◆ `standardPi` — def · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:36`  _(also used by 121: wald_sample_mean_asymptotic_chisq_d, hotelling_t2_asymptotic_chisq_d, one_sample_t_test, …)_
      · `star_dot_mulVec_adjoint` — lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:824`
          · `standardPi_piFinSuccAbove` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:379`  _(also used by 7: stein_product_coordinate_mul_integrable, stein_product_tail_difference_bound, stein_product_first_coordinate_difference, …)_
            · `standardReal_const_mul_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:389`  _(also used by 7: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, steinIdentity_1D_gaussianReal, …)_
          · `standardPi_projection_gaussian_one` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:397`
          · `standardPi_projection_gaussian_step` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:438`
        ★ `standardPi_projection_gaussian` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:513`  _(also used by 10: gaussian_krr_empirical_prediction_risk, gaussianVector_max_deviation_le_exp, stein_standardPi_moments, …)_
      · `standardPi_projection_law_real` — lemma · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:171`  _(also used by 1: multivariate_sample_mean_clt_identity_cov)_
    ★ `gaussian_whitening_from_projection_laws` — theorem · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:879`
          ★ `single_square_law` — theorem · `Statlib/HypothesisTesting/Asymptotic/ChiSquareAsymptotics.lean:40`  _(also used by 2: wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1)_
        · `sum_sq_standardPi_chisq_one` — lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:91`
          · `chiSquared_isProbabilityMeasure` — lemma · `Statlib/StatFoundation/Probability/ChiSquared.lean:39`  _(also used by 10: wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, lrt_statistic_asymptotic_chisq1, …)_
          ★ `chiSquared_additivity` — theorem · `Statlib/StatFoundation/Probability/ChiSquared.lean:392`  _(also used by 3: anova_within_ss_chiSquared, chiSquared_variance_test, two_sample_pooled_variance_chiSquared)_
        · `sum_sq_standardPi_chisq_step` — lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:132`
      ★ `sum_sq_standardPi_chisq_d` — theorem · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:202`  _(also used by 2: wald_sample_mean_asymptotic_chisq_d, hotelling_t2_asymptotic_chisq_d)_
    ★ `quadratic_form_chisq_of_whitening` — theorem · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:838`
  ★ `wald_parametric_asymptotic_chisq_d` — theorem · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:1058`
★ `wald_mle_asymptotic_chisq_d` — theorem · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:1134` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ HasCoordinatewiseAEMeasurable"]
  n1["◆ scaledCenteredFiniteCoordinate"]
  n2["◆ HasCoordinatewiseAEMeasurableLimit"]
  n3["◆ finiteLinearCombination"]
  n4["◆ HasFiniteLinearCombinationTendstoInDistribution"]
  n5["◆ finiteCoordinateVector"]
  n6["◆ HasFiniteLinearCombinationTendstoInMeasureZero"]
  n7["◆ chiSquaredMeasure"]
  n8["◆ modelMeasureVec"]
  n9["◆ densityScoreVec"]
  n10["◆ fisherInformationMatrix"]
  n11["★ fisherInformationMatrix_symm"]
  n12["★ tendstoInMeasure_iff_measureReal_dist"]
  n13["★ levy_forward"]
  n14["· charFun_map_innerSL"]
  n15["· continuous_charFun"]
  n16["· compl_Icc_eq_abs_gt"]
  n17["★ isTightMeasureSet_singleton"]
  n18["★ isTight_finiteRange"]
  n19["★ isTight_of_charFun_tendsto"]
  n20["· isTight_of_charFun_tendsto_inner"]
  n21["★ levy_forward_inner"]
  n22["· charFun_eq_of_subseq_inner"]
  n23["· probMeasure_eq_of_charFun_eq_inner"]
  n24["★ cramer_wold_charFun"]
  n25["★ cramer_wold_reverse"]
  n26["★ tendstoInDistribution_of_forall_inner_real"]
  n27["★ tendstoInDistribution_toLp_of_finiteLinearCombination_real"]
  n28["★ tendstoInMeasure_congr_left"]
  n29["★ tendstoInDistribution_of_tendstoInMeasure_sub"]
  n30["★ tendstoInDistribution_toLp_of_finiteLinearCombination_remainder_tendstoInMeasure_real"]
  n31["★ tendstoInDistribution_scaledCenteredFiniteCoordinate_of_remainder_tendstoInMeasure_real"]
  n32["★ mle_asymptotic_normal_vec"]
  n33["★ mle_asymptotic_normal_vec_cov"]
  n34["★ continuous_mapping"]
  n35["◆ standardReal"]
  n36["◆ standardPi"]
  n37["· star_dot_mulVec_adjoint"]
  n38["· standardPi_piFinSuccAbove"]
  n39["· standardReal_const_mul_gaussian"]
  n40["· standardPi_projection_gaussian_one"]
  n41["· standardPi_projection_gaussian_step"]
  n42["★ standardPi_projection_gaussian"]
  n43["· standardPi_projection_law_real"]
  n44["★ gaussian_whitening_from_projection_laws"]
  n45["★ single_square_law"]
  n46["· sum_sq_standardPi_chisq_one"]
  n47["· chiSquared_isProbabilityMeasure"]
  n48["★ chiSquared_additivity"]
  n49["· sum_sq_standardPi_chisq_step"]
  n50["★ sum_sq_standardPi_chisq_d"]
  n51["★ quadratic_form_chisq_of_whitening"]
  n52["★ wald_parametric_asymptotic_chisq_d"]
  n53["★ wald_mle_asymptotic_chisq_d"]
  n4 --> n3
  n6 --> n3
  n10 --> n9
  n11 --> n10
  n18 --> n17
  n19 --> n16
  n19 --> n18
  n20 --> n19
  n20 --> n14
  n22 --> n21
  n24 --> n20
  n24 --> n22
  n24 --> n23
  n25 --> n13
  n25 --> n14
  n25 --> n15
  n25 --> n24
  n25 --> n23
  n26 --> n25
  n27 --> n0
  n27 --> n2
  n27 --> n4
  n27 --> n5
  n27 --> n26
  n27 --> n3
  n30 --> n0
  n30 --> n2
  n30 --> n4
  n30 --> n6
  n30 --> n5
  n30 --> n27
  n30 --> n3
  n30 --> n28
  n30 --> n29
  n31 --> n0
  n31 --> n1
  n31 --> n2
  n31 --> n4
  n31 --> n6
  n31 --> n5
  n31 --> n30
  n32 --> n0
  n32 --> n1
  n32 --> n2
  n32 --> n4
  n32 --> n6
  n32 --> n5
  n32 --> n31
  n33 --> n8
  n33 --> n10
  n33 --> n0
  n33 --> n1
  n33 --> n2
  n33 --> n4
  n33 --> n9
  n33 --> n3
  n33 --> n5
  n33 --> n6
  n33 --> n11
  n33 --> n12
  n33 --> n32
  n36 --> n35
  n38 --> n36
  n38 --> n35
  n39 --> n35
  n40 --> n36
  n40 --> n38
  n40 --> n35
  n40 --> n39
  n41 --> n36
  n41 --> n38
  n41 --> n35
  n41 --> n39
  n42 --> n36
  n42 --> n40
  n42 --> n41
  n43 --> n5
  n43 --> n36
  n43 --> n42
  n44 --> n3
  n44 --> n5
  n44 --> n36
  n44 --> n37
  n44 --> n43
  n44 --> n35
  n44 --> n14
  n45 --> n35
  n45 --> n7
  n46 --> n36
  n46 --> n7
  n46 --> n38
  n46 --> n35
  n46 --> n45
  n47 --> n7
  n48 --> n7
  n49 --> n36
  n49 --> n7
  n49 --> n47
  n49 --> n38
  n49 --> n35
  n49 --> n45
  n49 --> n48
  n50 --> n36
  n50 --> n7
  n50 --> n46
  n50 --> n49
  n51 --> n36
  n51 --> n7
  n51 --> n50
  n52 --> n5
  n52 --> n1
  n52 --> n3
  n52 --> n7
  n52 --> n34
  n52 --> n36
  n52 --> n44
  n52 --> n51
  n53 --> n0
  n53 --> n1
  n53 --> n2
  n53 --> n4
  n53 --> n3
  n53 --> n5
  n53 --> n6
  n53 --> n7
  n53 --> n33
  n53 --> n52
  class n53 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
