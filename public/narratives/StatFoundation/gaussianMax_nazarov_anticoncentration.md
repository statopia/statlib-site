# Proof narrative — gaussianMax_nazarov_anticoncentration

Root: **gaussianMax_nazarov_anticoncentration** (theorem) `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:4488` · topic `StatFoundation`
Closure: 63 declarations across 12 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `IsCenteredGaussianVector` — structure · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:62`  _(also used by 40: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, gaussianMax_lowerTail_of_positiveCorrelation_sum, gaussianVector_max_expectation_le_sqrt_two_log, …)_
  ◆ `maxCoord` — noncomputable def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:34`  _(also used by 25: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, smoothMax_expectation_comparison_bounded, …)_
  ◆ `finiteCoordinateVector` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:25`  _(also used by 43: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreVector_l1_rowApprox_and_se_real, …)_
    ◆ `canonicalGaussianVector` — noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:408`  _(also used by 14: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, stein_standardPi_moments, stein_canonical_covariance_moments, …)_
        ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 111: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
    ◆ `standardPi` — def · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:36`  _(also used by 104: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, sum_sq_standardPi_chisq_d, …)_
        · `real_isHermitian_of_isSymm` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:187`  _(also used by 3: sampleCovariance_concentration, subgaussian_rip_tail, pca_eigvec_perturbation)_
      · `centeredGaussianVector_symmetrizedCovariance_posSemidef_aux` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:2156`  _(also used by 1: IsCenteredGaussianVector.posSemidef_symmetrizedCovariance)_
          · `star_dot_mulVec_adjoint'` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:412`
    · `canonicalGaussianVector_linearCombination` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:422`  _(also used by 3: stein_standardPi_moments, stein_canonical_covariance_moments, stein_covariance_root_identity)_
            · `standardPi_piFinSuccAbove` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:379`  _(also used by 8: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, stein_product_coordinate_mul_integrable, …)_
            · `standardReal_const_mul_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:389`  _(also used by 6: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, steinIdentity_1D_gaussianReal, …)_
          · `standardPi_projection_gaussian_one` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:397`
          · `standardPi_projection_gaussian_step` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:438`
        ★ `standardPi_projection_gaussian` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:513`  _(also used by 4: gaussian_krr_empirical_prediction_risk, gaussianVector_max_deviation_le_exp, stein_standardPi_moments, …)_
    · `canonicalGaussianVector_quadratic` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:441`
    · `canonicalGaussianVector_isCenteredGaussianVector` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:466`  _(also used by 9: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, stein_standardPi_moments, Statlib.StatFoundation.RandomVariable.Gaussian.gaussian_stein_integration_by_parts, …)_
        · `charFun_map_innerSL` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:22`  _(also used by 3: gaussian_whitening_from_projection_laws, isTight_of_charFun_tendsto_inner, cramer_wold_reverse)_
      · `map_eq_map_of_centeredGaussianVector` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:317`  _(also used by 6: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, gaussianVector_max_deviation_le_exp, gaussian_regression_residual_law, …)_
    · `centeredGaussianVector_symmetrizedCovariance_properties` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:2297`  _(also used by 1: IsCenteredGaussianVector.map_eq_canonicalGaussianVector)_
            · `charFun_linearCombination_one` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:582`
            ★ `centeredGaussian_linearImages_indep` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:706`  _(also used by 1: gaussianResidual_indep_pair)_
        ◆ `HasIntervalAntiConcentration` — def · `Statlib/StatFoundation/Vocabulary/Resampling.lean:36`  _(also used by 8: gaussianMax_density_anticoncentration_diagonal, finite_max_antiConcentration_union, kolmogorov_distance_transfer_to_quantile_coverage, …)_
        ★ `gaussianReal_interval_antiConcentration` — theorem · `Statlib/StatFoundation/Convergence/Resampling/AntiConcentration.lean:22`  _(also used by 4: gaussianMax_density_anticoncentration_diagonal, bootstrap_coverage_from_distance_and_anticonc, gaussianMax_anticoncentration_unionBound, …)_
            · `statopia_math_node_4199699171_4fee564d` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:2593`
            · `statopia_math_node_2549007082_f8a5322c` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:2929`
            · `statopia_math_node_378730772_bf9ef6ff` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3019`
            · `statopia_math_node_538507610_1d8dcbb9` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3162`
          · `statopia_math_node_4230594404_1b492660` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3245`
            · `statopia_math_node_3399840384_438eebb0` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1339`
            · `probMeasure_eq_of_charFun_eq_inner` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:114`  _(also used by 2: cramer_wold_charFun, cramer_wold_reverse)_
            · `standardPi_map_mulVec_of_orthogonal` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1541`  _(also used by 2: map_unitary_gaussian_column_normSq, resolvent_trace_eq_integral_empirical)_
            · `statopia_math_node_2888319970_b89b59a1` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1285`
            · `statopia_math_node_1996000445_a38b6884` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:984`
            · `gaussian_kernel_eq_gaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:894`  _(also used by 6: steinIdentity_1D_gaussianReal, gaussianMax_gaussKernel_mass, gaussian_kernel_exp_mul_zero_pdf, …)_
            · `statopia_math_node_1014716659_9d46a086` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:29`
            · `statopia_math_node_754496647_fa0d8931` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1075`
            · `statopia_math_node_1476627560_58401560` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1137`
            · `statopia_math_node_3204550981_ea69a423` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1713`
            · `statopia_math_node_2095994349_9dcb2508` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:70`
            · `statopia_math_node_2435083385_f33a43ed` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:151`
            · `statopia_math_node_4087509482_06f0d8a8` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:359`
            · `statopia_math_node_3339224800_846a030a` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:394`
            · `statopia_math_node_1031707176_4e1bc94d` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:434`
            · `statopia_math_node_4182489057_4843d546` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1864`
            · `statopia_math_node_701633499_feee7bce` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:1940`
            · `hasDerivAt_standardGaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:180`  _(also used by 11: max_density_independent_gaussian, mills_ratio_gaussian, steinIdentity_1D_gaussianReal, …)_
            · `statopia_math_node_3447084782_0b7c2fe1` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:458`
            · `statopia_math_node_1856637669_501c2fcb` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:547`
            · `statopia_math_node_3780787970_aaf7e7f1` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:679`
            · `statopia_math_node_1927148436_5cc2d170` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:770`
          · `statopia_math_node_1113073348_230cc1b2` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:2017`
        · `statopia_math_node_411077632_3bf2c30c` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3679`
            · `statopia_math_node_942450249_89e1322e` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3705`
          · `statopia_math_node_3086527744_099af630` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3743`
          ★ `cdf_continuous_of_noAtoms` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CdfQuantile.lean:39`  _(also used by 2: tail_probability_limit_of_gaussian_weak_convergence_drift, maxCoord_cdf_continuous_diagonal)_
        · `statopia_math_node_702285318_fadca698` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3848`
        · `statopia_math_node_2819923479_d98cc4e6` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:2393`
      · `standardPi_polyhedron_increment_le` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:3905`
    · `statopia_math_node_655384580_28682dea` — private lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:4176`
  · `gaussianVector_rectangle_increment_le` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:4222`  _(also used by 1: nazarov_interval_bridge)_
  · `measure_le_ofReal_of_measureReal_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/measure_le_ofReal_of_measureReal_le.lean:10`  _(also used by 7: offDiagCoeffVec_norm_sq_tail_le_frobenius, decoupledOffDiagQuadForm_prod_tail_le_lintegral_spectral, decoupledOffDiagQuadForm_prod_tail_le_lintegral_frobenius, …)_
★ `gaussianMax_nazarov_anticoncentration` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Nazarov.lean:4488` **← headline**

> Closure has 63 declarations — diagram omitted (cap 60).
