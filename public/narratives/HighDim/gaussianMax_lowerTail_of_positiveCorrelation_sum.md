# Proof narrative — gaussianMax_lowerTail_of_positiveCorrelation_sum

Root: **gaussianMax_lowerTail_of_positiveCorrelation_sum** (theorem) `Statlib/HighDim/Concentration/GaussianMaxLowerTail.lean:408` · topic `HighDim`
Closure: 298 declarations across 8 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `IsCenteredGaussianVector` — structure · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:62`  _(also used by 16: gaussianVector_max_expectation_le_sqrt_two_log, gaussianVector_max_deviation_le_exp, stein_standardPi_moments, …)_
  ★ `gaussianMax_lowerTail_of_positiveCorrelation_sum_step_1` — private theorem · `Statlib/HighDim/Concentration/GaussianMaxLowerTail.lean:10`
    ★ `gaussianMax_lowerTail_of_positiveCorrelation_sum_step_2` — private theorem · `Statlib/HighDim/Concentration/GaussianMaxLowerTail.lean:157`
  ★ `gaussianMax_lowerTail_of_positiveCorrelation_sum_step_3` — private theorem · `Statlib/HighDim/Concentration/GaussianMaxLowerTail.lean:197`
  ◆ `standardGaussianCDF` — noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:47`
  ◆ `slepianCorrectionFactor` — noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:52`
    ◆ `canonicalGaussianVector` — noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:408`  _(also used by 10: stein_standardPi_moments, stein_canonical_covariance_moments, stein_transport_covariance_and_partials, …)_
        ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 102: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
      ◆ `standardPi` — def · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:36`  _(also used by 74: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, sum_sq_standardPi_chisq_d, …)_
        · `star_dot_mulVec_adjoint'` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:412`
      · `canonicalGaussianVector_linearCombination` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:422`  _(also used by 4: stein_standardPi_moments, stein_canonical_covariance_moments, stein_covariance_root_identity, …)_
          · `standardPi_piFinSuccAbove` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:379`  _(also used by 9: sum_sq_standardPi_chisq_one, sum_sq_standardPi_chisq_step, stein_product_coordinate_mul_integrable, …)_
          · `standardReal_const_mul_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:389`  _(also used by 7: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, steinIdentity_1D_gaussianReal, …)_
        · `standardPi_projection_gaussian_one` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:397`
        · `standardPi_projection_gaussian_step` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:438`
      ★ `standardPi_projection_gaussian` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:513`  _(also used by 10: gaussian_krr_empirical_prediction_risk, gaussianVector_max_deviation_le_exp, stein_standardPi_moments, …)_
      · `canonicalGaussianVector_quadratic` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:441`  _(also used by 1: gaussianVector_rectangle_increment_le)_
    · `canonicalGaussianVector_isCenteredGaussianVector` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:466`  _(also used by 6: stein_standardPi_moments, Statlib.StatFoundation.RandomVariable.Gaussian.gaussian_stein_integration_by_parts, centeredGaussianVector_symmetrizedCovariance_properties, …)_
            ◆ `finiteCoordinateVector` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:25`  _(also used by 45: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreVector_l1_rowApprox_and_se_real, …)_
            · `charFun_map_innerSL` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:22`  _(also used by 4: gaussian_whitening_from_projection_laws, isTight_of_charFun_tendsto_inner, cramer_wold_reverse, …)_
    · `map_eq_map_of_centeredGaussianVector` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:317`  _(also used by 3: gaussianVector_max_deviation_le_exp, centeredGaussianVector_symmetrizedCovariance_properties, gaussian_regression_residual_law)_
            · `map_eq_canonicalGaussianVector` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:529`  _(also used by 2: Statlib.StatFoundation.RandomVariable.Gaussian.gaussian_stein_integration_by_parts, IsCenteredGaussianVector.map_eq_canonicalGaussianVector)_
          · `orthant_measure_eq_canonicalGaussianVector` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:544`
            · `cfcSqrt_mul_transpose_self` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3719`
            · `softLowerOrthant` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2027`
          · `gaussianSmartPath` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1298`
            · `softLowerExpectation` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2783`
            · `softLowerExpectation_zero` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3114`
            · `softLowerExpectation_one` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3134`
            · `softLowerRate` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2030`
            · `softLowerDD` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2038`
            · `softLowerRate_nonneg` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2055`
            · `softLowerOrthant_pos` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2043`
            · `softLowerOrthant_nonneg` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2047`
            · `softLowerDD_mixed_nonneg` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2070`
            · `gaussianSmartPath_deriv_formula_of_parts` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1419`
            · `softLowerD` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2034`
            · `softLowerOrthant_measurable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2079`
            · `softLowerOrthant_le_one` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2050`
            · `softLowerD_measurable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2060`
            · `matrixMulVecCLM` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2451`
            · `integrable_id_standardPi` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:199`  _(also used by 3: stein_product_integrability, standardPi_logSobolev_smooth_finiteFisher_coord, integrable_lipschitz_standardPi)_
            · `softLower_component_mul_soft_le_one` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2201`
            · `abs_softLowerD_le` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2258`
            · `softLower_gradient_bound` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2789`
            · `softLowerOrthant_differentiable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2129`
            · `gaussianSmartPath_hasDerivAt` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2542`
            · `softLowerOrthant_hasDerivAt_line` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2084`
            · `softLowerOrthant_lineDeriv` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2123`
            · `softLowerOrthant_fderiv_apply` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2134`
            · `softLower_smartPath_hasDerivAt` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2568`
            · `softLowerExpectation_hasDerivAt` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2808`
            · `standardPi_prod_coord_fst_integrable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2649`
            · `softLowerD_mul_coord_fst_integrable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2665`
            · `standardPi_prod_coord_snd_integrable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2657`
            · `softLowerD_mul_coord_snd_integrable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2679`
            · `softLowerExpectation_deriv_expanded` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2959`
            · `lineDeriv_eq_deriv_coord` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:358`
            · `lipschitz_insertNth` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:382`
            · `lipschitz_memLp_gaussianReal` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:86`
            · `hasDerivAt_standardGaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:180`  _(also used by 11: max_density_independent_gaussian, mills_ratio_gaussian, steinIdentity_1D_gaussianReal, …)_
            · `integrable_id_mul_mul_pdf_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:98`
            · `integrable_mul_pdf_of_memLp_standard` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:86`  _(also used by 1: mills_ratio_gaussian)_
            · `standard_stein_identity` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:25`  _(also used by 4: centered_gaussian_square_moments, integral_hermite_eval_eq_zero, integral_hermite_eval_mul_succ, …)_
            · `steklov_hasDerivAt` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:63`
            · `forward_diff_tendsto` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:107`
            · `backward_diff_tendsto` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:120`
            · `symm_diff_quotient_tendsto` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:132`
            · `steklov_sub_norm_le` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:143`
            · `steklov_tendsto_pointwise` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:178`
            · `standard_stein_identity_of_lipschitz` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:205`
            · `update_insertNth_eq` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:373`
            · `integrable_sq_coord` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:396`
            · `pi_norm_sq_le_sum_sq` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:406`
            · `integrable_norm_sq_standardPi` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:418`
            · `standardPi_integration_by_parts_coord` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Stein.lean:432`  _(also used by 2: stein_standardPi_moments, gaussianMollifier_fderiv_tendsto_ae_of_lipschitz)_
            · `standardPi_prod_integration_by_parts_fst` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1148`
            · `gaussianSmartPath_parts_fst` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1304`
            · `softLowerD_differentiable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2293`
            · `softLowerD_hasDerivAt_line` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2141`
            · `softLowerD_lineDeriv` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2195`
            · `sq_le_two_mul_exp` — lemma · `Statlib/StatFoundation/RandomVariable/SubGaussian/sq_le_two_mul_exp.lean:10`  _(also used by 2: standardPi_logSobolev_smooth_finiteFisher_coord, subexp_mgf_le_of_sq_subgaussian_explicit)_
            · `softLower_two_components_mul_soft_le_two` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2224`
            · `abs_softLowerDD_le` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2267`
            · `softLowerD_lipschitz` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2298`
            · `gaussianSmartPath_fst_lipschitz` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2460`
            · `softLowerD_smartPath_fst_lipschitz` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2490`
            · `gaussianSmartPath_update_fst` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2514`
            · `softLowerD_smartPath_line_fst` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2585`
            · `softLowerDD_measurable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2065`
            · `softLowerDD_smartPath_integrable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2635`
            · `softLowerD_line_fst_integrable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2693`
            · `softLower_smartPath_parts_fst` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2743`
            · `standardPi_prod_integration_by_parts_snd` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1165`
            · `gaussianSmartPath_parts_snd` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1360`
            · `gaussianSmartPath_snd_lipschitz` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2475`
            · `softLowerD_smartPath_snd_lipschitz` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2502`
            · `gaussianSmartPath_update_snd` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2528`
            · `softLowerD_smartPath_line_snd` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2610`
            · `softLowerD_line_snd_integrable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2718`
            · `softLower_smartPath_parts_snd` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2763`
            · `softLowerExpectation_deriv_formula` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3033`
            · `gaussianSmartPath_deriv_nonneg_of_formula` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1512`
            · `softLowerExpectation_continuous` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3049`
            · `softLowerExpectation_mono_covariance` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3077`
            · `softLower_integral_mono_covariance` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3154`
            · `softLowerOrthant_tendsto_one_of_forall_lt` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3235`
            · `softLowerOrthant_tendsto_zero_of_exists_gt` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3253`
            · `softLowerOrthant_tendsto_indicator_of_no_boundary` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3279`
            · `lowerOrthant_measurableSet` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3298`
            · `softLower_integral_tendsto_lowerOrthant` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3307`
            · `centeredGaussian_coordinate_map_eq_standard` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3349`
            · `centeredGaussian_coordinate_boundary_zero` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3361`
          · `canonicalGaussianVector_lowerOrthant_mono_toReal` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3728`
        ★ `centeredGaussian_lowerOrthant_mono_toReal` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3782`
      · `positivePartMatrix_diag` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4142`
        · `positivePartMatrix_dominates` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4158`
        · `expPi2` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4002`
      · `slepian_first_comparison` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4175`
          · `covarianceRoot` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5434`
          · `interpolatedLowerOrthant` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6068`
            · `correctionBarrier` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4768`
          · `logCorrection` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4771`
            · `pairCorrectionRate` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5765`
          · `correctionRateSum` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6284`
          ◆ `clip` — def · `Statlib/StatFoundation/Statistics/Sufficiency/Basu.lean:18`  _(also used by 4: clip_measurable, clip_bounded, clip_eq, …)_
          · `interpolatedCovariance` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5438`
            · `identity_canonicalGaussianVector` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:960`
            · `smartPath_linearCombination` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5236`
            · `gramMatrix_quadratic` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5268`
            · `smartPath_quadratic` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5295`
            · `identityMatrix_quadratic` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5289`
            ★ `gaussianSmartPath_isCenteredGaussianVector` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5344`
            · `covarianceRoot_transpose` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5442`
            · `covarianceRoot_gram` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5448`
          ★ `interpolation_isCenteredGaussianVector` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5500`
            · `interpolatedCovariance_posSemidef` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5480`
            · `interpolatedCovariance_apply` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5454`
            · `interpolatedCovariance_diag` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5464`
            · `interpolatedSoftExpectation_tendsto_hard` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6141`
            · `derivativeBound` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6073`
            · `derivativeBound_nonneg` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6078`
            · `interpolatedSoftDerivative` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5532`
            · `softLowerDD_symm` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5522`
            · `half_sum_symmetric_offdiag` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:80`
            · `interpolatedSoftDerivative_eq_deriv` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5541`
            · `interpolatedSoftDerivative_nonneg` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5607`
            · `interpolatedCovariance_nonneg` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5471`
            · `interpolatedCovariance_offdiag` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5459`
            · `interpolatedCovariance_offdiag_lt_one` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5488`
            · `gaussianRegressionAlpha` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:992`
            · `gaussianRegressionBeta` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:996`
            · `gaussianResidualMatrix` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1000`
            · `gumbelBoundaryParam` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3817`
            · `gumbelBoundaryParamPi2` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4012`
            · `otherIndices` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4235`
            · `gumbelSoftStep` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4214`
            · `softOtherCoordinates` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4238`
            · `regressionReconstruction` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4265`
            · `bivariateGaussianPDF` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3175`
            · `fixedBoundaryIntegrand` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4347`
            · `gaussianPairMatrix` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:987`
            · `charFun_linearCombination_one` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:582`
            ★ `centeredGaussian_linearImages_indep` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:706`  _(also used by 1: statopia_math_node_4199699171_4fee564d)_
            · `gaussianResidualMatrix_mulVec` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1013`
            · `gaussianResidual_pair_crossCov_zero` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1037`
            ★ `gaussianResidual_indep_pair` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1108`
            · `correlationCholesky` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1842`
            · `gaussianPair_covariance_eq_cholesky_covariance` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1857`
            · `standardPDFPi2` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3397`
            · `standardPi_two_eq_withDensity` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3400`
            · `correlationCholeskyCLM` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3435`
            · `correlationCholesky_mulVec` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1848`
            · `correlationCholeskyCLM_injective` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3455`
            · `correlationCholeskyCLM_surjective` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3476`
            · `correlationCholeskyCLM_image_univ` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3493`
            · `correlationCholesky_det` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3442`
            · `correlationCholeskyCLM_det` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3447`
            · `correlationCholesky_jacobian_mul_pdf` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3501`
            · `bivariateGaussian_lintegral_change_variables` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3545`
            · `correlationCholesky_map_standardPi` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3600`
            ★ `gaussianPair_map_eq_bivariateDensity` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3638`
            · `gaussianRegression_selected_coefficients` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4296`
            · `gaussianResidual_selected_zero` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4320`
            · `regressionReconstruction_measurable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4289`
            · `gaussianPairMatrix_mulVec` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1007`
            · `regressionReconstruction_residual_pair` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4271`
            · `gumbelBoundaryKernel` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3811`
            · `gumbelBoundaryPDFPi2` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4032`
            · `gumbelBoundaryPDFPi2_measurable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4036`
            · `gumbelBoundaryMeasure` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3967`
            · `gumbelBoundaryPi2` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4029`
            · `gumbelBoundaryKernel_nonneg` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3820`
            · `gumbelBoundaryPi2_eq_withDensity` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4041`
            · `gumbelExpTransform` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3814`
            · `gumbelExpTransform_hasDerivAt` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3862`
            · `gumbelBoundaryParam_transform` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3830`
            · `gumbelExpTransform_injective` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3846`
            · `gumbelExpTransform_pos` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3825`
            · `gumbelExpTransform_param` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3837`
            · `gumbelExpTransform_image_univ` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3852`
            · `gumbelBoundaryKernel_lintegral_change` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3880`
            · `exponentialPDF_one_of_pos` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3924`
            · `lintegral_expMeasure_one_param` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3930`
            · `gumbelBoundaryKernel_as_expMeasure` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3958`
            · `gumbelBoundaryMeasure_eq_map_expMeasure` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3970`
            · `gumbelBoundaryPi2_eq_map_expPi2` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4088`
            · `gumbelBoundaryParamPi2_measurable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4016`
            ★ `gumbelBoundaryPDFPi2_lintegral_as_expPi2` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4104`
            · `regressionReconstruction_selected` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4333`
            · `softLowerOrthant_eq_prod_step` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4228`
            · `softLowerDD_eq_boundaryKernel_mul_other` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4242`
            · `fixedBoundaryIntegrand_measurable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4356`
            ★ `softLowerDD_lintegral_eq_fixed_boundary` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4368`
            · `gumbelSoftStep_pos` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4217`
            · `gumbelSoftStep_nonneg` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4221`
            · `gumbelSoftStep_le_one` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4224`
            · `softOtherCoordinates_le_one` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4283`
            · `bivariateGaussianPDF_le_normalizer` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4590`
            ★ `softLowerDD_lintegral_le_normalizer` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5161`
            · `pair_weighted_soft_le_normalizer` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5918`
            · `path_normalizer_le_final` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6089`
            · `interpolatedSoftDerivative_le_bound` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6121`
            · `interpolatedSoftExpectation_lipschitzOn` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6165`
          ★ `interpolatedLowerOrthant_continuousOn` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6228`
            · `one_sub_two_div_pi_mul_arcsin_pos` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4778`
            · `pairCorrectionRate_continuousOn` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6303`
          · `correctionRateSum_continuousOn` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6331`
            · `interpolatedSoftDerivative_measurable` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6252`
            · `pairCorrectionRate_nonneg` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5772`
          · `correctionRateSum_nonneg` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6289`
            · `limsup_finset_sum_real` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5620`
            · `gumbelBoundaryParam_tendsto` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3869`
            · `gumbelBoundaryParamPi2_tendsto` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4021`
            · `regressionReconstruction_boundary_tendsto` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4624`
            · `bivariateGaussianPDF_continuous_pair` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4584`
            · `bivariateGaussianPDF_boundary_tendsto` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4643`
            · `gumbelSoftStep_tendsto_zero_of_tendsto_gt` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4608`
            · `softOtherCoordinates_le_factor_of_mem` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4653`
            ★ `fixedBoundaryIntegrand_limsup_le` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4666`
            · `gaussianRegression_sum_nonneg` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4969`
            · `boundary_event_subset_residual` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4984`
            ★ `softLowerDD_lintegral_limsup_le_boundary` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5000`
            · `pair_soft_limsup_le_boundary` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5648`
            · `bivariateGaussianPDF_nonneg` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3180`
            · `pair_soft_real_limsup_le_boundary` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5685`
            · `residualPairConeOpen` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1872`
            · `residualPairCone` — private noncomputable def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1201`
            · `residualPairConeOpen_subset` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2340`
            · `measurableSet_lowerOrthant` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1192`
            · `measurableSet_residualPairCone` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1204`
            ★ `residual_cone_product_le` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1217`
            · `residual_openCone_product_le` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2347`
            · `measurableSet_residualPairConeOpen` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1875`
            ◆ `negativeCorrelationWedge` — private def · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1728`
            · `measurableSet_negativeCorrelationWedge` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1820`
            · `standardReal_prod_apply_toReal_eq_integral` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1548`
            · `cos_neg_iff_of_mem_Ioo_neg_pi_pi` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1693`
            · `sin_neg_iff_of_neg_three_half_pi_lt_of_neg` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1711`
            · `negativeCorrelationWedge_eq_polar_sector` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1731`
            · `standardGaussianPDF_polar_product` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1609`
            · `integral_Ioi_mul_exp_neg_sq_half` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1587`
            · `standardGaussian_open_sector_integral` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1644`
            · `standardReal_prod_negativeCorrelationWedge_toReal` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1828`
            ★ `gaussianPair_openCone_probability` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:1886`
            · `openCone_probability_toReal` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2377`
            · `pi_sub_two_arcsin_pos` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2391`
            ★ `residual_probability_toReal_le` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:2398`
            · `bivariateGaussianPDF_diag` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3185`
            · `bivariateGaussianPDF_diag_le_final_exponent` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:3199`
            · `pair_weighted_soft_limsup_le_rate` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5796`
            · `correctionBarrier_hasDerivAt` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4854`
            · `logCorrection_hasDerivAt` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4918`
            · `logCorrection_deriv` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4937`
            ★ `interpolatedSoftDerivative_limsup_le` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:5966`
          · `correctionRateSum_eq_deriv` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6345`
            · `limsup_integral_le_of_nonneg_of_bound` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6366`
          ★ `interpolatedLowerOrthant_integral_inequality` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6458`
          · `differential_comparison_exp` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4522`
            · `correctionBarrier_continuousOn` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4816`
          · `logCorrection_continuousOn` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4887`
            · `correctionBarrier_differentiableOn` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4831`
          · `logCorrection_differentiableOn` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4903`
        ★ `interpolatedLowerOrthant_le_exp_logFactor` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6612`
        · `interpolatedLowerOrthant_one_eq` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6746`
            · `standardPi_lowerOrthant_toReal` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:939`
          · `canonicalGaussianVector_one_lowerOrthant_toReal` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:967`
        · `interpolatedLowerOrthant_zero_eq` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6722`
          · `correctionBarrier_zero` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4795`
        · `logCorrection_zero` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4803`
          · `correctionBarrier_one` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4798`
        · `logCorrection_one` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4808`
      ★ `lowerOrthant_upper_bound` — private theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6769`
      · `positivePartMatrix_nonneg` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4150`
      · `positivePartMatrix_offdiag_lt_one` — private lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:4166`
    ★ `slepian_lowerOrthant_bounds` — theorem · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:6803`
  ★ `gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4` — private theorem · `Statlib/HighDim/Concentration/GaussianMaxLowerTail.lean:325`
★ `gaussianMax_lowerTail_of_positiveCorrelation_sum` — theorem · `Statlib/HighDim/Concentration/GaussianMaxLowerTail.lean:408` **← headline**

> Closure has 298 declarations — diagram omitted (cap 60).
