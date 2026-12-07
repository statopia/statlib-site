# Proof narrative — _root_.Statlib.RandomMatrix.sampleCovariance_sce_residual_bound

Root: **_root_.Statlib.RandomMatrix.sampleCovariance_sce_residual_bound** (theorem) `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12902` · topic `RandomMatrix`
Closure: 119 declarations across 19 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `AspectRatio` — structure · `Statlib/RandomMatrix/Vocabulary/Ensemble.lean:110`  _(also used by 23: spectralAux0005, spectralAux0014, aspectRatio_posNat, …)_
    ◆ `IsIID` — def · `Statlib/StatFoundation/Vocabulary/Independence.lean:15`  _(also used by 3: ae_sampleCovariance_bulk_norm_limits, ae_tendsto_topEigenvalue, ae_tendsto_topEigenvector_overlap_sq)_
    ▣ `HasZeroMean` — structure · `Statlib/HighDim/Vocabulary/RandomMatrix.lean:62`  _(also used by 10: matrix_integral_eq_zero_of_hasZeroMean, single_exp_integral_le_quadratic_matrix, single_trace_exp_integral_le_quadratic, …)_
  ▣ `SampleCovarianceIID` — structure · `Statlib/RandomMatrix/Vocabulary/Ensemble.lean:84`  _(also used by 11: spectralAux0005, tendsto_integral_stieltjesTransform_sampleCovariance, sampleCovariance_stieltjes_concentration_aux, …)_
  ◆ `sampleCovarianceMatrix` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SampleCovariance.lean:13`  _(also used by 53: spectralAux0005, spectralAux0014, spectralAux0103, …)_
  ◆ `stieltjesTransform` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:48`  _(also used by 25: mpMeasure_stieltjesTransform_satisfies_SCE, tendsto_integral_stieltjesTransform_sampleCovariance, empiricalStieltjes_eq_trace_and_isUnit_aux, …)_
          ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
        ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
      ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
    ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 116: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
  ◆ `empiricalSpectralMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SpectralMeasure.lean:43`  _(also used by 26: spectralAux0005, spectralAux0014, exists_eigenvalue_of_esd_pos, …)_
    ◆ `leaveOneOutQuadraticForm` — def · `Statlib/RandomMatrix/SampleCovariance/ResolventEfronSteinBound.lean:35`  _(also used by 3: tendsto_integral_stieltjesTransform_sampleCovariance, marchenko_pastur_convergence, sampleCov_resolvent_efron_stein_bound)_
    ◆ `normalizedLOO` — private def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:2514`
    ◆ `rowComplementSigma` — private def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:2521`
    · `leaveOneOutResolventTrace` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:44`
    ◆ `looTrace` — private def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:2517`
    ▣ `RowsRegularity` — private structure · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:2526`
      ★ `sampleCovariance_support_16` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:1783`
    ★ `sampleCovariance_support_17` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:1885`
      · `sampleCovLeaveOneOutMatrixPsdBridge` — lemma · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOutMatrixPsd.lean:11`  _(also used by 2: sampleCovLeaveOneOutCoordinateSwapConcreteBridge, sampleCov_resolvent_efron_stein_bound)_
        ★ `leaveOneOut_resolvent_entry_bound` — theorem · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/ResolventEntryBound.lean:12`
      ★ `sampleCovariance_support_18` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:1948`
      ★ `sampleCovariance_support_19` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:2160`
    ★ `sampleCovariance_support_20` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:2218`
  ★ `sampleCovRowsRegularity` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:2557`
    ★ `stieltjesTransform_bound` — theorem · `Statlib/RandomMatrix/StieltjesTransformBound.lean:20`  _(also used by 2: tendsto_integral_stieltjesTransform_sampleCovariance, sampleCovariance_stieltjes_regular_aux)_
        · `sampleCovResolventConeBridge` — lemma · `Statlib/RandomMatrix/SampleCovariance/ResolventCone.lean:12`  _(also used by 2: sampleCovLeaveOneOutCoordinateSwapConcreteBridge, sampleCov_resolvent_efron_stein_bound)_
      ★ `loo_cone` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:2817`
    ★ `normalizedLOO_cone` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:9766`
      ★ `_root_.Complex.im_div_norm_le_norm_one_add` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:2760`
    ★ `phi_integrable_of_cone` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:2771`
      ★ `_root_.MeasureTheory.norm_integral_fraction_sub_fraction_le` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:2642`
    ★ `expected_phi_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:2786`
          ★ `sampleCovariance_support_43` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:7531`
            ★ `sampleCovariance_support_52` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:8889`
            ★ `sampleCovariance_support_53` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:9136`
          ★ `sampleCovariance_support_54` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:9343`
        ★ `sampleCovariance_support_55` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:9395`
            ★ `sampleCovariance_support_48` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:8481`
            ◆ `IsExchangeable` — def · `Statlib/StatFoundation/Vocabulary/Independence.lean:29`  _(also used by 2: split_conformal_score_miscoverage_bound_of_exchangeable_step_2, split_conformal_score_miscoverage_bound_of_exchangeable)_
            ★ `isIID_isExchangeable` — theorem · `Statlib/HypothesisTesting/Randomization/OrbitCounting.lean:213`
            ◆ `permute` — def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:71`  _(also used by 11: permPValue_mem_Icc, permPValue_orbit_rank, card_permPValue_le, …)_
            ◆ `IsInvariantUnder` — def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:97`  _(also used by 2: randomization_test_valid, randomization_test_exact)_
            ★ `isExchangeable_subgroup_invariant` — theorem · `Statlib/HypothesisTesting/Randomization/OrbitCounting.lean:279`
          ★ `sampleCovariance_support_49` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:8536`
          ★ `sampleCovariance_support_50` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:8631`
        ★ `sampleCovariance_support_51` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:8762`
      ★ `sampleCovariance_support_56` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:9578`
      ◆ `fullTrace` — private def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:9762`
        ★ `sampleCovariance_support_46` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:8257`
      ★ `sampleCovariance_support_47` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:8398`
    ★ `row0_trace_identity` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:9859`
            ★ `sampleCovariance_support_39` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:6750`
            ★ `sampleCovariance_support_35` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:6340`
            ★ `sampleCovariance_support_36` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:6430`
            ★ `sampleCovariance_support_33` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:6166`
            ★ `sampleCovariance_support_34` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:6223`
            ★ `sampleCovariance_support_37` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:6537`
            ★ `sampleCovariance_support_38` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:6625`
          ★ `sampleCovariance_support_40` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:6878`
            ★ `sampleCovariance_support_31` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:5612`
            ★ `sampleCovariance_support_32` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:6096`
            ★ `sampleCovariance_support_21` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:2867`
            ★ `sampleCovariance_support_22` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:3044`
            ★ `sampleCovariance_support_28` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:4388`
            ★ `sampleCovariance_support_29` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:4443`
            ★ `sampleCovariance_support_26` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:4043`
      ★ `sampleCovComplexNormSqIntegralDecompBridge` — theorem · `Statlib/RandomMatrix/SampleCovariance/ComplexNormSqIntegralDecomp.lean:11`  _(also used by 1: sampleCov_resolvent_efron_stein_bound)_
            ★ `sampleCovariance_support_23` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:3246`
            ★ `sampleCovariance_support_24` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:3666`
            ★ `sampleCovariance_support_25` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:3832`
            ★ `sampleCovariance_support_27` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:4214`
            ★ `sampleCovariance_support_30` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:5552`
          ★ `sampleCovariance_support_41` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:7134`
    ★ `sampleCovariance_support_42` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:7428`
      ★ `normalizedLOO_mean` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:9799`
          ★ `sampleCovariance_support_44` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:7676`
          ★ `sampleCovariance_support_45` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:7848`
        ★ `_root_.Statlib.RandomMatrix.norm_trace_resolvent_sub_rankOne_le` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:8070`
      ★ `looTrace_sub_fullTrace_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:9775`
    ★ `normalizedLOO_mean_bias` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:9813`
    · `residual` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:9898`
    ★ `residual_bound_of_local_means` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:9901`
  ★ `sampleCovSceRateOfVariance` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12831`
          ◆ `partialCovariance` — private def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12228`
          ◆ `partialResolventTrace` — private def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12232`
          ★ `partialCovariance_insert` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12248`
        ★ `partialTrace_eq_leaveOneOut` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12347`
          ★ `partialResolventTrace_measurable` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12293`
            ★ `partialCovariance_isSymm` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12237`
          ★ `partialResolventTrace_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12308`
            ★ `sampleCovariance_support_66` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:11351`
            ★ `sampleCovariance_support_67` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:11591`
            ★ `sampleCovariance_support_63` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:10814`
            ★ `sampleCovariance_support_64` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:10865`
            ★ `sampleCovariance_support_62` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:10626`
            ★ `sampleCovariance_support_65` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:11001`
            ★ `sampleCovariance_support_68` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:11694`
            ★ `sampleCovariance_support_58` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:10123`
            ★ `sampleCovariance_support_59` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:10245`
            ★ `sampleCovariance_support_60` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:10286`
            ★ `sampleCovariance_support_61` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:10549`
            ★ `condExp_reduces_mse` — theorem · `Statlib/StatFoundation/Statistics/Sufficiency/LehmannScheffe/MSE.lean:19`  _(also used by 1: lehmannScheffe_umvue)_
            ★ `sampleCovariance_support_69` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:11807`
            ★ `lintegral_toReal_eq_integral_of_nonneg` — theorem · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:63`
            ★ `sampleCovariance_support_57` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:9965`
            ★ `sampleCovariance_support_70` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:11897`
            ★ `coarseVarianceOfCopies` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12093`
          ★ `coarseVarianceIndependent` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12170`
            ★ `rankOneTraceSwap` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12069`
          ★ `partialResolventTrace_swap` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12256`
        ★ `partialTraceVariance` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12329`
      ★ `coarseLOOTraceVariance` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12366`
      ★ `sampleCovariance_support_71` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:11954`
    ★ `coarseLOOTraceVarianceIID` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12380`
      ★ `sampleCovComplexCondExpNormSqDecompBridge` — theorem · `Statlib/RandomMatrix/SampleCovariance/ComplexCondExpNormSqDecomp.lean:12`
    ★ `_root_.MeasureTheory.integral_norm_sq_sub_integral_eq_add_condExp` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12395`
  ★ `normalizedLOO_variance_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12727`
★ `_root_.Statlib.RandomMatrix.sampleCovariance_sce_residual_bound` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12902` **← headline**

> Closure has 119 declarations — diagram omitted (cap 60).
