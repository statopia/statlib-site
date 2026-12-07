# Proof narrative — hotelling_t2_asymptotic_chisq_d

Root: **hotelling_t2_asymptotic_chisq_d** (theorem) `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:1915` · topic `HypothesisTesting`
Closure: 96 declarations across 22 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `sampleMean` — def · `Statlib/HypothesisTesting/NormalTheory/VarianceTest.lean:15`  _(also used by 32: mle_asymptotic_normal, wald_statistic_asymptotic_chisq1, waldStatistic_aemeasurable, …)_
  ◆ `sampleMeanVec` — noncomputable def · `Statlib/HypothesisTesting/Asymptotic/Vocabulary.lean:52`  _(also used by 7: waldStatistic_aemeasurable, wald_sample_mean_asymptotic_chisq_d, score_sample_mean_asymptotic_chisq_d, …)_
  ◆ `sampleCovarianceVec` — noncomputable def · `Statlib/HypothesisTesting/Asymptotic/Vocabulary.lean:82`
  · `hotellingT2Statistic_aemeasurable` — lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:1852`
  ◆ `chiSquaredMeasure` — noncomputable def · `Statlib/StatFoundation/Probability/ChiSquared.lean:22`  _(also used by 20: wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, lrt_statistic_asymptotic_chisq1, …)_
  · `chiSquared_isProbabilityMeasure` — lemma · `Statlib/StatFoundation/Probability/ChiSquared.lean:39`  _(also used by 9: wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, lrt_statistic_asymptotic_chisq1, …)_
  ◆ `finiteCoordinateVector` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:25`  _(also used by 39: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreVector_l1_rowApprox_and_se_real, …)_
  ◆ `whitened_sample_mean_clt_seq` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:491`
      ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 110: wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, gaussian_whitening_from_projection_laws, …)_
  ◆ `standardPi` — def · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:36`  _(also used by 121: wald_sample_mean_asymptotic_chisq_d, quadratic_form_chisq_of_whitening, gaussian_whitening_from_projection_laws, …)_
  ◆ `identity_sample_mean_clt_limit` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:413`  _(also used by 1: wald_sample_mean_asymptotic_chisq_d)_
    ◆ `identity_sample_mean_clt_seq` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:425`  _(also used by 1: wald_sample_mean_asymptotic_chisq_d)_
        ★ `levy_forward` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:31`  _(also used by 1: mann_whitney_u_asymptotic_normal_general)_
        · `charFun_map_innerSL` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:22`  _(also used by 3: gaussian_whitening_from_projection_laws, standardPi_map_mulVec_of_orthogonal, map_eq_map_of_centeredGaussianVector)_
        · `continuous_charFun` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:39`
            · `compl_Icc_eq_abs_gt` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:15`
            ★ `isTightMeasureSet_singleton` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:113`  _(also used by 1: isTightMeasureSet_finiteRange)_
            ★ `isTight_finiteRange` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:18`  _(also used by 1: isTightMeasureSet_range_map_of_isBigOInProbability_one_real)_
            ★ `isTight_of_charFun_tendsto` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:44`
          · `isTight_of_charFun_tendsto_inner` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:131`
            ★ `levy_forward_inner` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:61`
          · `charFun_eq_of_subseq_inner` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:99`
        · `probMeasure_eq_of_charFun_eq_inner` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:114`  _(also used by 1: standardPi_map_mulVec_of_orthogonal)_
        ★ `cramer_wold_charFun` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:261`
      ★ `cramer_wold_reverse` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:297`  _(also used by 2: cramer_wold_iff, tendstoInDistribution_of_forall_inner_real)_
        ◆ `projection_clt_seq` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:204`
        ◆ `projection_clt_limit` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:199`
        · `measurable_proj` — lemma · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:45`  _(also used by 1: multivariate_central_limit_theorem)_
        · `iIndepFun_proj` — lemma · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:57`  _(also used by 1: multivariate_central_limit_theorem)_
        · `identDistrib_proj` — lemma · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:75`  _(also used by 1: multivariate_central_limit_theorem)_
        ◆ `standardizedSum` — abbrev · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/IID.lean:21`  _(also used by 19: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_iid_scoreSum_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_iid_scoreSum_l1_rowApprox_and_se_real, tendsto_measure_studentizedDebiasedLasso_coordinate_coverageEvent_of_iid_scoreSum_l1_rowApprox_and_se_real, …)_
        · `measurable_standardizedSum` — lemma · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/IID.lean:24`  _(also used by 11: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_iid_scoreSum_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_iid_scoreSum_l1_rowApprox_and_se_real, mle_asymptotic_normal, …)_
            · `lyapunov_third_moment` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:563`
            · `charfun_sum_indep` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:282`
            · `charfun_iid_sum_eq_prod` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:323`
            · `charFun_gaussianReal_standard` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:272`  _(also used by 2: mann_whitney_u_asymptotic_normal_general, lindeberg_feller_central_limit_theorem)_
            · `norm_ofReal_mul_I` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:16`  _(also used by 1: norm_cexp_sub_quadratic_le_third)_
            · `norm_cexp_sub_quadratic_le` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:22`  _(also used by 2: norm_cexp_sub_quadratic_le_sq, charfun_error_le_j)_
            · `charfun_taylor_third_moment` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:86`
            · `norm_prod_sub_prod_le_sum` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:187`
            · `charfun_prod_vs_pow_bound` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:419`
            · `complex_pow_approx_exp_decay` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:350`
            · `complex_pow_approx_exp` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:401`
            · `charfun_arith_aux` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:486`
            · `charfun_final_arithmetic` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:510`
          · `charfun_normalized_sum_bound` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CharacteristicFunction.lean:612`
            · `charFun_eq_of_subseq` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:168`
        · `probMeasure_eq_of_charFun_eq` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:180`  _(also used by 11: t_statistic_asymptotic_normal, z_statistic_asymptotic_normal, mann_whitney_u_asymptotic_normal, …)_
          ★ `levy_continuity` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:223`  _(also used by 3: lindeberg_feller_central_limit_theorem, martingale_triangular_array_clt_from_conditional_lindeberg_profile_real, asymptotic_normality_of_sample_variance_step_6)_
        ★ `iid_central_limit_theorem` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/IID.lean:43`  _(also used by 10: tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_iid_scoreSum_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_iid_scoreSum_l1_rowApprox_and_se_real, mle_asymptotic_normal, …)_
        · `standardReal_const_mul_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:389`  _(also used by 6: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, steinIdentity_1D_gaussianReal, …)_
      · `identity_covariance_projection_clt_real` — lemma · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:217`
      · `standardPi_piFinSuccAbove` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:379`  _(also used by 7: stein_product_coordinate_mul_integrable, stein_product_tail_difference_bound, stein_product_first_coordinate_difference, …)_
          · `standardPi_projection_gaussian_one` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:397`
          · `standardPi_projection_gaussian_step` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:438`
        ★ `standardPi_projection_gaussian` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:513`  _(also used by 10: gaussian_krr_empirical_prediction_risk, gaussianVector_max_deviation_le_exp, stein_standardPi_moments, …)_
      · `standardPi_projection_law_real` — lemma · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:171`  _(also used by 1: gaussian_whitening_from_projection_laws)_
    ★ `multivariate_sample_mean_clt_identity_cov` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:437`  _(also used by 1: wald_sample_mean_asymptotic_chisq_d)_
  ★ `whitened_sample_mean_clt_general_cov` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:507`
  ★ `continuous_mapping` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/MappingTheorems.lean:131`  _(also used by 7: wald_parametric_asymptotic_chisq_d, tendstoInDistribution_lipschitz, tendstoInDistribution_continuousLinearMap, …)_
      ★ `single_square_law` — theorem · `Statlib/HypothesisTesting/Asymptotic/ChiSquareAsymptotics.lean:40`  _(also used by 2: wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1)_
    · `sum_sq_standardPi_chisq_one` — lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:91`
      ★ `chiSquared_additivity` — theorem · `Statlib/StatFoundation/Probability/ChiSquared.lean:392`  _(also used by 3: anova_within_ss_chiSquared, chiSquared_variance_test, two_sample_pooled_variance_chiSquared)_
    · `sum_sq_standardPi_chisq_step` — lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:132`
  ★ `sum_sq_standardPi_chisq_d` — theorem · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:202`  _(also used by 2: wald_sample_mean_asymptotic_chisq_d, quadratic_form_chisq_of_whitening)_
      · `integrable_sq_of_memLp_two` — private lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:1205`
      · `integrable_sq_sub_const_of_memLp_two` — private lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:1217`
      ◆ `sampleAverage` — noncomputable def · `Statlib/StatFoundation/Convergence/LawOfLargeNumbers/UniformStrongLaw.lean:20`  _(also used by 5: t_statistic_asymptotic_normal, t_test_consistent, continuous_sampleAverage, …)_
      ◆ `populationMean` — noncomputable def · `Statlib/StatFoundation/Convergence/LawOfLargeNumbers/UniformStrongLaw.lean:24`  _(also used by 4: t_test_consistent, strong_law_sampleAverage_finset_ae, continuous_populationMean, …)_
        · `integrable_U_comp_X` — lemma · `Statlib/StatFoundation/Convergence/LawOfLargeNumbers/UniformStrongLaw.lean:29`
      · `strong_law_sampleAverage_pointwise` — lemma · `Statlib/StatFoundation/Convergence/LawOfLargeNumbers/UniformStrongLaw.lean:58`  _(also used by 2: t_test_consistent, strong_law_sampleAverage_finset_ae)_
      · `covariance_id_fin` — private lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:1243`
      · `sum_fin_range` — private lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:1236`
    ★ `sample_covariance_consistent` — theorem · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:1298`
  ★ `sample_covariance_inv_slutsky` — theorem · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:1684`
      ◆ `InProbabilityTailEvent` — def · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:46`  _(also used by 7: t_test_consistent, CompleteConvergence, inProbabilityConvergence_of_tendstoInMeasure, …)_
    ◆ `InProbabilityConvergence` — def · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:61`  _(also used by 70: t_test_consistent, tendstoInMeasure_of_inProbabilityConvergence, inProbabilityConvergence_of_tendstoInMeasure, …)_
    ◆ `IsLittleOInProbability` — def · `Statlib/StatFoundation/Vocabulary/StochasticOrder.lean:58`  _(also used by 44: isLittleOInProbability_smul_rate, isLittleOInProbability_mul_rate, isLittleOInProbability_const_smul, …)_
      ★ `inProbabilityConvergence_neg` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/StochasticOrder/ConvergenceBridges.lean:201`  _(also used by 1: z_estimator_linearization_from_mvt)_
      ★ `inProbabilityConvergence_add` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/StochasticOrder/ConvergenceBridges.lean:218`  _(also used by 1: z_estimator_linearization_from_mvt)_
    ★ `inProbabilityConvergence_sub` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/StochasticOrder/ConvergenceBridges.lean:284`  _(also used by 3: inProbabilityConvergence_sub_of_isBigOInProbability_tendsto_zero_left, inProbabilityConvergence_sub_of_isBigOInProbability_tendsto_zero_right, z_estimator_linearization_from_mvt)_
      ★ `tendstoInMeasure_iff_dist` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:574`  _(also used by 6: tendstoInMeasure_of_inProbabilityConvergence, tendstoInMeasure_lipschitz, tendstoInMeasure_inv_of_ne_zero, …)_
        ★ `tendstoInMeasure_iff_norm` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/ConvergenceModes.lean:584`  _(also used by 1: z_estimator_linearization_from_mvt)_
      ★ `isLittleOInProbability_one_iff_tendstoInMeasure_zero` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/StochasticOrder/Basic.lean:201`  _(also used by 5: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredCoordinate_of_scoreCoordinate_and_l1_rowApprox_real, isLittleOInProbability_implies_inProbabilityConvergence_zero, …)_
    ★ `isLittleOInProbability_one_of_inProbabilityConvergence_zero` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/StochasticOrder/ConvergenceBridges.lean:82`  _(also used by 5: isLittleOInProbability_one_iff_inProbabilityConvergence_zero, inProbabilityConvergence_add_of_inProbabilityConvergence_zero_left, inProbabilityConvergence_add_of_inProbabilityConvergence_zero_right, …)_
  ★ `isLittleOInProbability_one_sub_of_inProbabilityConvergence` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/StochasticOrder/ConvergenceBridges.lean:298`  _(also used by 1: inProbabilityConvergence_iff_isLittleOInProbability_sub)_
      ★ `isTightMeasureSet_of_isCompact_closure` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:122`
    ★ `isTightMeasureSet_range_toMeasure_of_tendsto_probabilityMeasure` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:502`
  ★ `isTightMeasureSet_range_law_of_tendstoInDistribution` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:521`
  ★ `tendsto_measure_norm_gt_of_isTightMeasureSet` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:156`
    ◆ `IsBigOInProbability` — def · `Statlib/StatFoundation/Vocabulary/StochasticOrder.lean:48`  _(also used by 55: isBigOInProbability_add, isBigOInProbability_smul_rate, isBigOInProbability_mul_rate, …)_
  ★ `isBigOInProbability_mul_isLittleOInProbability` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/StochasticOrder/AlgebraProductMixedOBigLittle.lean:10`  _(also used by 1: isLittleOInProbability_mul_of_inProbabilityConvergence_zero_right)_
    · `isLittleOInProbability_zero` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/StochasticOrder/Basic.lean:33`
    ★ `isLittleOInProbability_add` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/StochasticOrder/AlgebraAddLittle.lean:13`
  ★ `isLittleOInProbability_finset_sum` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/StochasticOrder/AlgebraFiniteSum.lean:34`  _(also used by 1: hasFiniteLinearCombinationIsLittleOInProbability_of_coordinatewise_real)_
★ `hotelling_t2_asymptotic_chisq_d` — theorem · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:1915` **← headline**

> Closure has 96 declarations — diagram omitted (cap 60).
