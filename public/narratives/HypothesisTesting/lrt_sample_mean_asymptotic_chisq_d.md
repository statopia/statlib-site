# Proof narrative — lrt_sample_mean_asymptotic_chisq_d

Root: **lrt_sample_mean_asymptotic_chisq_d** (theorem) `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:686` · topic `HypothesisTesting`
Closure: 71 declarations across 14 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `logLikelihoodRatio` — noncomputable def · `Statlib/HypothesisTesting/Vocabulary.lean:235`  _(also used by 2: lrtStatistic_aemeasurable, lrt_statistic_asymptotic_chisq1)_
    ◆ `gaussianLogLikelihood` — noncomputable def · `Statlib/HypothesisTesting/Asymptotic/Vocabulary.lean:25`  _(also used by 2: lrtStatistic_aemeasurable, lrt_statistic_asymptotic_chisq1)_
  ◆ `gaussianLogLikelihoodVec` — noncomputable def · `Statlib/HypothesisTesting/Asymptotic/Vocabulary.lean:66`
    ◆ `sampleMean` — def · `Statlib/HypothesisTesting/NormalTheory/VarianceTest.lean:15`  _(also used by 31: mle_asymptotic_normal, wald_statistic_asymptotic_chisq1, score_sample_mean_asymptotic_chisq_d, …)_
  ◆ `sampleMeanVec` — noncomputable def · `Statlib/HypothesisTesting/Asymptotic/Vocabulary.lean:52`  _(also used by 7: score_sample_mean_asymptotic_chisq_d, wald_confidence_ellipsoid_of_critical_value, sample_covariance_consistent, …)_
      · `sq_sum_decomposition` — private lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:433`
      · `lrt_wald_pointwise_j` — private lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:484`
  · `lrtStatistic_pointwise_wald` — private lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:540`
  · `lrtStatisticVec_aemeasurable` — lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:659`
  ◆ `chiSquaredMeasure` — noncomputable def · `Statlib/StatFoundation/Probability/ChiSquared.lean:22`  _(also used by 19: wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, lrt_statistic_asymptotic_chisq1, …)_
  · `chiSquared_isProbabilityMeasure` — lemma · `Statlib/StatFoundation/Probability/ChiSquared.lean:39`  _(also used by 8: wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, lrt_statistic_asymptotic_chisq1, …)_
  · `waldStatistic_aemeasurable` — lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:245`  _(also used by 2: score_sample_mean_asymptotic_chisq_d, wald_confidence_ellipsoid_of_critical_value)_
    ◆ `finiteCoordinateVector` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:25`  _(also used by 41: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreVector_l1_rowApprox_and_se_real, …)_
    · `wald_stat_pointwise_j` — private lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:219`
    ◆ `identity_sample_mean_clt_seq` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:425`  _(also used by 1: whitened_sample_mean_clt_general_cov)_
        ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 110: wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, gaussian_whitening_from_projection_laws, …)_
    ◆ `standardPi` — def · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:36`  _(also used by 121: quadratic_form_chisq_of_whitening, gaussian_whitening_from_projection_laws, wald_parametric_asymptotic_chisq_d, …)_
    ◆ `identity_sample_mean_clt_limit` — noncomputable def · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:413`  _(also used by 2: hotelling_t2_asymptotic_chisq_d, whitened_sample_mean_clt_general_cov)_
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
    ★ `multivariate_sample_mean_clt_identity_cov` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/Multivariate.lean:437`  _(also used by 1: whitened_sample_mean_clt_general_cov)_
        ★ `single_square_law` — theorem · `Statlib/HypothesisTesting/Asymptotic/ChiSquareAsymptotics.lean:40`  _(also used by 2: wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1)_
      · `sum_sq_standardPi_chisq_one` — lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:91`
        ★ `chiSquared_additivity` — theorem · `Statlib/StatFoundation/Probability/ChiSquared.lean:392`  _(also used by 3: anova_within_ss_chiSquared, chiSquared_variance_test, two_sample_pooled_variance_chiSquared)_
      · `sum_sq_standardPi_chisq_step` — lemma · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:132`
    ★ `sum_sq_standardPi_chisq_d` — theorem · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:202`  _(also used by 2: quadratic_form_chisq_of_whitening, hotelling_t2_asymptotic_chisq_d)_
  ★ `wald_sample_mean_asymptotic_chisq_d` — theorem · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:260`  _(also used by 2: score_sample_mean_asymptotic_chisq_d, wald_confidence_ellipsoid_of_critical_value)_
★ `lrt_sample_mean_asymptotic_chisq_d` — theorem · `Statlib/HypothesisTesting/Asymptotic/MultivariateChiSquareAsymptotics.lean:686` **← headline**

> Closure has 71 declarations — diagram omitted (cap 60).
