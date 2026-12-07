# Proof narrative — SampleCovariance.ae_tendsto_norm_and_lowerEdgeEigenvalue

Root: **SampleCovariance.ae_tendsto_norm_and_lowerEdgeEigenvalue** (theorem) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29771` · topic `RandomMatrix`
Closure: 1395 declarations across 22 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `AspectRatio` — structure · `Statlib/RandomMatrix/Vocabulary/Ensemble.lean:110`  _(also used by 24: sampleCovariance_support_17, sampleCovariance_support_20, sampleCovariance_support_36, …)_
  ◆ `sampleCovarianceMatrix` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SampleCovariance.lean:13`  _(also used by 29: abs_lowerEdgeEigenvalue_sub_le, looTrace, sampleCovRowsRegularity, …)_
  ◆ `matrixBlock` — def · `Statlib/RandomMatrix/Vocabulary/SampleCovariance.lean:22`  _(also used by 3: ae_sampleCovariance_bulk_norm_limits, ae_tendsto_topEigenvalue, ae_tendsto_topEigenvector_overlap_sq)_
    ◆ `lowerEdgeIndex` — def · `Statlib/RandomMatrix/Vocabulary/SampleCovariance.lean:27`
  ◆ `lowerEdgeEigenvalue` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SampleCovariance.lean:31`  _(also used by 1: abs_lowerEdgeEigenvalue_sub_le)_
    ◆ `arrayBlock` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16626`
      · `standardizedArray` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16630`
      · `rowNormalize` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16635`
            ★ `spectralAux0030` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:2576`
            ★ `spectralAux0015` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:2805`
        ★ `spectralAux0062` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:5455`
          ★ `exists_slow_cutoff_rectangles` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16358`
            ★ `spectralAux0070` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:5840`
          ★ `spectralAux0091` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6192`
          ★ `slow_cutoff_cube_growth` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16440`
        ★ `exists_slow_centered_scalar` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16494`
      ★ `measurable_clip_center_scale` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16422`
          ★ `iid_clip_center_scale` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16427`
        ★ `standardized_array_iid` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16793`
          ★ `centering_error_tendsto_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16711`
          ★ `affine_normalized_difference` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16701`
            ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
            ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
            ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
      ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 101: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
            ★ `spectralAux0059` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:5364`
          ★ `normalized_constant_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16676`
        ★ `normalized_affine_error_tendsto_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16749`
      ★ `exists_matrix_reduction` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16807`
      ★ `standardized_cutoff_envelope` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16916`
            ★ `measurable_sampleCovariance_norm` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16197`
            ★ `spectralAux0075` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:5940`
          ★ `ae_covariance_norm_eventually_lt_of_square_tail` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16211`
            · `logMomentIndex` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16007`
            ★ `logMomentIndex_bounds` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16010`
            ★ `exists_logMomentIndex_decay` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16020`
            · `aspectProfileRatio` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15463`
            · `profileGeometricRatio` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15431`
            ★ `profileGeometricRatio_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15435`
            ★ `profileGeometricRatio_log_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15682`
            ★ `profileGeometricRatio_tendsto_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15729`
            ★ `aspectProfile_effectiveK_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15788`
            ★ `aspectProfile_scaled_lower` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15793`
            ★ `aspectProfileRatio_eq_profileGeometricRatio` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15776`
            ★ `aspectProfileRatio_tendsto_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15800`
            ★ `profileGeometricRatio_log_mul_tendsto_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15822`
            ★ `aspectProfileRatio_log_mul_tendsto_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15864`
            ★ `aspectProfileRatio_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15467`
            ★ `aspectProfileRatio_order_mul_tendsto_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15885`
            ★ `aspectProfileRatio_errorFactor_tendsto_one` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15909`
            ◆ `cellMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9021`
            ◆ `covarianceWord` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9275`
            ◆ `IsCovarianceTreeWord` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14528`
            ◆ `CovarianceTreeWords` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14534`  _(also used by 1: covarianceTreeWordsFintype)_
            ★ `rectangular_word_moment_factorization` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9087`
            ★ `paired_word_integral_eq_one` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14418`
            ◆ `occupiedCellCount` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9141`
            ★ `image_univ_castSucc` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14212`
            ◆ `pathCells` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14268`
            ★ `image_addCases` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14318`
            ★ `support_extend` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14227`
            ★ `path_support_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14273`
            ★ `occupiedCellCount_eq_card_image` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14310`
            ★ `covarianceWord_support_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14331`
            ◆ `excessVisitCount` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9153`
            ★ `sum_cellMultiplicity_eq_length` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9181`
            ★ `multiplicity_eq_occupied_add_excess` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9189`
            ★ `word_length_eq_twice_occupied_add_excess` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9193`
            ★ `paired_word_multiplicity` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14389`
            ★ `covarianceWord_tree_multiplicity` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14404`
            ★ `covarianceWord_tree_integral` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14433`
            ★ `covariance_tree_sum_eq_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14550`
            ◆ `IsCyclicallyClosed` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6972`
            ◆ `cyclicPairMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6966`
            ◆ `HasNoSingletonEdge` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6988`
            ◆ `RawTreeWalk` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14454`
            ◆ `alternatingWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9382`
            ★ `alternatingWalk_even` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9389`
            ★ `alternatingWalk_start` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9403`
            ★ `alternatingWalk_closed` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9407`
            ◆ `alternatingStepEquiv` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9414`
            ★ `alternatingStepEquiv_left` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9452`
            ★ `alternatingWalk_odd` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9397`
            ★ `alternatingStepEquiv_right` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9456`
            ★ `alternatingWalk_step_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9460`
            ★ `cell_pair_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9514`
            ★ `alternatingWalk_cellMultiplicity` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9530`
            ★ `pairMultiplicity_comm` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9542`
            ★ `alternatingWalk_noSingleton` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9550`
            ★ `alternatingWalk_position_colors` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9503`
            ★ `alternatingWalk_support_image` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9580`
            ★ `alternatingWalk_support_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9628`
            ◆ `covarianceTreeWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14566`
            ★ `alternatingWalk_eq_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9655`
            ★ `alternatingWalk_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9687`
            ★ `covarianceTreeWalk_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14575`
            ◆ `HasCanonicalLabeling` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6980`
            ◆ `IsWalkPattern` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6994`  _(also used by 4: DyckInterval.return_target_eq, DyckGaps.matched_return_target_eq, DyckGaps.closed_before_return, …)_
            ◆ `TreePattern` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8787`  _(also used by 1: treePatternFintype)_
            · `firstOccurrence` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13167`
            ◆ `treeVertexIsColumn` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13203`
            ◆ `TreeColorCompatible` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13294`
            ◆ `ColoredTreePatterns` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13369`
            ◆ `ColorCompatibleLabels` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13291`  _(also used by 1: colorCompatibleLabelsFintype)_
            ◆ `LabeledTreePattern` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14485`
            ★ `minmax_eq_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8946`
            ★ `spectralAux0007` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7060`
            ★ `factor_labels_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8926`
            ★ `canonical_walk_surjective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8918`
            ★ `exists_injective_walk_factor` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8965`
            ★ `firstOccurrence_spec` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13173`
            ★ `factor_preserves_tree_colors` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14461`
            ★ `raw_tree_walk_factor` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14472`
            · `rawTreeEncoding` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14488`
            ★ `rawTreeEncoding_reconstruct` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14494`
            ★ `rawTreeEncoding_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14498`
            ★ `raw_tree_walk_card_le_labeled` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14505`
            ◆ `bitUpSet` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8799`
            ◆ `treeBits` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8793`
            ◆ `evenPositions` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8796`
            ◆ `treeUpSteps` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8660`
            ★ `zero_defect_tree_structure` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8100`
            ★ `zero_defect_up_is_new` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8663`
            ★ `zero_defect_up_targets_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8676`
            ★ `tree_canonical_start_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8669`
            ★ `canonical_positive_vertex_has_up` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8688`
            ★ `zero_defect_up_count` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8729`
            ★ `treeBits_up_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8844`
            · `colorCompatibleLabelsEquiv` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13302`
            ★ `color_compatible_labels_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13352`
            · `columnVertices` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13206`
            ★ `firstOccurrence_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13178`
            ★ `firstOccurrence_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13183`
            ★ `zero_mem_columnVertices` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13210`
            ★ `firstOccurrence_up` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13189`
            ★ `columnVertices_erase_zero_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13213`
            ★ `columnVertices_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13268`
            ★ `tree_column_vertex_count` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13274`
            ★ `tree_row_vertex_count` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13281`
            ★ `tree_colored_labels_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13360`
            ★ `colored_tree_pattern_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13373`
            · `positionWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8802`
            ★ `evenPositions_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8806`
            ★ `positionWeight_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8849`
            ★ `spectralAux0089` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7437`
            ★ `treeBits_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8827`
            ★ `positionWeight_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8873`
            ★ `sum_positionWeight` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8878`
            ★ `tree_pattern_weighted_count_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8887`
            ★ `colored_tree_pattern_count_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13387`
            ★ `raw_tree_walk_count_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14509`
            ★ `covariance_tree_count_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14581`
            ★ `covariance_leading_trace_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14591`
            ◆ `covarianceWordVertices` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14677`
            ◆ `IsCovariancePositiveDefectWord` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14682`
            ◆ `CovariancePositiveDefectWords` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14687`  _(also used by 1: covariancePositiveDefectWordsFintype)_
            · `covariancePositiveDefectRemainder` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14748`
            ◆ `CovariancePositiveDefectIndex` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15213`
            ◆ `CovarianceWordsOfDefect` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9777`
            ◆ `RawDefectWalk` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9702`
            ◆ `walkPair` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7004`  _(also used by 1: DyckGaps.closed_before_return)_
            ◆ `walkOccupiedPairs` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12561`
            ◆ `walkTree` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7013`
            ◆ `walkPairMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12565`
            ◆ `walkBadPairs` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12589`
            ◆ `CanonicalDefectPattern` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9709`
            ◆ `PositionCompatibleDefectLabels` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9712`
            ◆ `LabeledDefectPattern` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9717`
            ★ `raw_defect_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9720`
            ★ `raw_defect_walk_factor` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9726`
            · `rawDefectEncoding` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9739`
            · `rawDefectBadPairCount` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13857`
            ◆ `covarianceDefectWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9783`
            ◆ `walkBadTraversals` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12599`
            · `rawDefectBadTraversalCount` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13861`
            ◆ `CovarianceDefectProfileWords` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14848`  _(also used by 1: covarianceDefectProfileWordsFintype)_
            ◆ `tripleCellCount` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9144`
            ◆ `heavyCellCount` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9147`
            ◆ `residualVisitCount` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9150`
            · `covarianceTraceWordBudget` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15353`
            ◆ `cellMomentBudget` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9025`
            ★ `cellMomentBudget_decomposition` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9156`
            ★ `word_budget_product_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9171`
            ★ `scalar_moment_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9029`
            ★ `rectangular_word_moment_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9113`
            ★ `covariance_positive_defect_remainder_abs_le_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14769`
            ★ `covarianceWordVertices_two_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15215`
            ◆ `covariancePositiveDefectIndexOf` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15226`
            ◆ `covariancePositiveDefectOf` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15234`
            ◆ `covariancePositiveDefectForget` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15243`
            ◆ `covariancePositiveDefectEquiv` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15251`
            ★ `covariance_positive_defect_sum_by_defect` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15305`
            ★ `rawDefectBadPairCount_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15275`
            ★ `rawDefectBadTraversalCount_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15281`
            ◆ `covarianceDefectProfileOf` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14856`
            · `covarianceDefectProfileEquiv` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15286`
            ★ `covariance_defect_sum_by_profile` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15317`
            ★ `covariance_positive_defect_sum_by_profile` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15329`
            ★ `covariance_positive_defect_remainder_abs_le_exact_profile_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15402`
            · `covarianceDefectEncoding` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9797`
            ◆ `walkCycleRank` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12585`
            ◆ `walkTriplePairs` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12573`
            ◆ `walkHeavyPairs` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12577`
            ◆ `walkResidualVisits` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12581`
            ★ `multiplicity_excess_decomposition` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9208`
            ★ `excessVisitCount_eq_triple_add_twice_heavy_add_residual` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9213`
            ★ `word_length_eq_multiplicity_stats` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9229`
            ★ `covarianceWord_defect_balance` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14366`
            ★ `walkPair_mem_occupied` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12603`
            ★ `rawDefectEncoding_labels_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9750`
            ★ `rawDefectEncoding_reconstruct` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9746`
            ★ `covariance_encoding_reconstruct` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14903`
            ★ `walkPair_eq_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12626`
            ★ `walkPair_endpoints_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14891`
            ★ `covariance_encoding_step_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14909`
            ★ `injective_factor_preserves_multiplicity` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8999`
            ★ `cyclicMultiplicity_comm` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14883`
            ★ `walkPairMultiplicity_eq_cyclic` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12647`
            ★ `covarianceDefectEncoding_step_multiplicity` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14959`
            ★ `covariance_encoding_image_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15002`
            ★ `covarianceDefectEncoding_multiplicity_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15044`
            ★ `covarianceDefectEncoding_tripleCellCount` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15062`
            ★ `covarianceDefectEncoding_heavyCellCount` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15071`
            ★ `covarianceDefectEncoding_residualVisitCount` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15080`
            ★ `covarianceDefectEncoding_occupiedCellCount` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15036`
            ★ `covarianceDefectEncoding_vertices` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15086`
            ★ `covarianceDefectEncoding_cycleRank` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15090`
            ★ `covarianceDefectEncoding_defect_balance` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15126`
            ◆ `walkNonTreePairs` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12569`
            ★ `canonical_walk_tree_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12379`
            ★ `walkTree_subset_occupied` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12608`
            ★ `walkNonTreePairs_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12615`
            ★ `covarianceDefectProfile_cycleRank_le_badPairCount` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15146`
            ◆ `walkNonTreePairedPairs` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12594`
            ★ `occupied_pair_multiplicity_ge_two` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12655`
            ★ `walkBadTraversals_card_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12702`
            ★ `covarianceDefectProfile_residualVisits_le_badTraversalCount` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15162`
            ★ `walk_bad_classes_disjoint` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13967`
            ★ `walkBadPairs_partition` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13954`
            ★ `walkBadPairs_card_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13986`
            ★ `covarianceDefectProfile_defect_le_twice_badPairCount_add_badTraversalCount` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15171`
            ★ `covarianceDefectProfile_badPairCount_pos` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15182`
            ◆ `compressedNonBitCard` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13041`
            ◆ `RawDefectProfileWalk` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13865`  _(also used by 1: rawDefectProfileWalkFintype)_
            · `walkNormalizedMomentBudget` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14134`
            ◆ `BadProfileWalk` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12913`  _(also used by 1: badProfileWalkFintype)_
            ◆ `LabeledBadProfileWalk` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13872`
            · `rawDefectProfileEncoding` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13876`
            · `rawProfileNormalizedBudget` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14168`
            ◆ `covarianceDefectProfileWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14862`
            ★ `covarianceWordVertices_pos` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14793`
            ★ `covarianceWord_support_card_le_of_no_singleton` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14357`
            ★ `normalized_profile_weight` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14637`
            ★ `covarianceWord_normalized_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14651`
            ★ `covariance_word_normalized_trace_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14801`
            ★ `covarianceDefectEncoding_normalized_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15097`
            ★ `covarianceDefectEncoding_normalized_trace_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15115`
            ★ `covarianceDefectWalk_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9791`
            ★ `covarianceDefectProfileWalk_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14867`
            ★ `rawProfileNormalizedBudget_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15360`
            ★ `covariance_profile_budget_sum_le_raw` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15367`
            ★ `bad_profile_scalar_penalty_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14003`
            ★ `walkNonTreePairedPairs_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12692`
            ★ `walkBadTraversals_card_le_four_bad_add_residual` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13996`
            ★ `walk_bad_profile_penalty_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14050`
            ◆ `CanonFirstStepNonloop` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13471`
            ◆ `NonloopBadProfile` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13762`  _(also used by 1: nonloopBadProfileFintype)_
            · `canonFirstOccurrence` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13431`
            ◆ `canonVertexIsColumn` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13474`
            ◆ `ColoredBadProfiles` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13768`
            ★ `position_colors_first_step_ne` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9759`
            ★ `rawDefectEncoding_position_colors` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9754`
            ★ `rawDefectEncoding_first_step_ne` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9770`
            ★ `rawDefectProfileEncoding_first_step_ne` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13893`
            ★ `rawDefectProfileEncoding_first_edge_ne` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13899`
            ★ `rawDefectProfileEncoding_nonloop` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13905`
            ★ `canonFirstOccurrence_spec` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13439`
            ★ `canon_label_compatible_of_position_colors` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13715`
            ★ `rawDefectProfileEncoding_position_colors` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13887`
            · `rawDefectProfileColoredEncoding` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13914`
            ★ `rawDefectProfileEncoding_reconstruct` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13881`
            ★ `rawDefectProfileColoredEncoding_reconstruct` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13923`
            ★ `rawDefectProfileColoredEncoding_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13929`
            ★ `raw_defect_profile_card_le_colored` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13938`
            ◆ `IsDiscovery` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10543`  _(also used by 4: DyckInterval.transfer, DyckInterval.return_target_eq, DyckGaps.matched_return_target_eq, …)_
            · `canonDiscoverySteps` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13485`
            · `canonOddDiscoverySteps` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13490`
            · `discoveryWord` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10897`  _(also used by 5: DyckInterval.transfer, DyckInterval.return_target_eq, DyckGaps.matched_return_target_eq, …)_
            · `walkDiscoveryWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13049`
            ★ `prior_lt_fresh` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10043`
            ★ `canon_discovery_nonloop` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13494`
            ★ `canon_prior_lt_discovery` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13508`
            ★ `canon_discovery_targets_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13534`
            ★ `canonFirstOccurrence_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13446`
            ★ `canonFirstOccurrence_prior_ne` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13454`
            ★ `canon_vertex_has_discovery` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13543`
            ★ `canonDiscoverySteps_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13580`
            ★ `canonOddDiscoverySteps_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13614`
            ★ `bit_weight_product_defect` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13102`
            ★ `discoveryWord_true_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10902`  _(also used by 1: DyckInterval.transfer)_
            ★ `canonDiscoverySteps_eq_true_bits` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13605`
            ★ `discoveryWord_true_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13631`
            ★ `canonOddDiscoverySteps_eq_true_bits` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13622`
            ★ `canonOddDiscoverySteps_eq_bit_sdiff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13737`
            ★ `walkDiscoveryWeight_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13751`
            · `canonColumnVertices` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13479`
            ★ `canonFirstOccurrence_start` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13463`
            ★ `canonColumnVertices_start_mem` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13639`
            ★ `canonFirstOccurrence_discovery` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13518`
            ★ `canonColumnVertices_erase_start_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13646`
            ★ `canonColumnVertices_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13684`
            ★ `canon_column_vertex_count` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13693`
            ★ `canon_row_vertex_count` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13702`
            ★ `colored_bad_profile_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13787`
            ◆ `CompressedWalkRecord` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12918`
            · `compressedRecordWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13045`
            ◆ `walkThird` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7025`
            ◆ `walkExc` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7031`  _(also used by 4: DyckInterval.return_target_eq, DyckGaps.matched_return_target_eq, DyckGaps.closed_before_return, …)_
            ◆ `blockStart` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11241`
            ◆ `vertexAt` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11045`  _(also used by 1: DyckGaps.return_sources)_
            ◆ `blockStop` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11246`
            · `newEndpointBlocks` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11441`
            ◆ `reduceHead` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10886`
            ◆ `reduceIndices` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10893`
            ◆ `returnIndices` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11042`
            ◆ `returnTime` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11048`
            · `returnEndpoint` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11053`
            · `endpointSlots` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12754`
            ◆ `RecordsBadWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12924`
            ◆ `badTraversalEndpoints` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12864`
            ★ `badTraversalEndpoints_image_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12871`
            ★ `finite_function_factor` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12845`
            ★ `recordsBadWalk_exists` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12993`
            · `encodeBadProfile` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13011`
            ★ `encodeBadProfile_spec` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13015`
            ★ `encoded_weight_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13062`
            ★ `walkExc_subset_badTraversals` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12673`
            ◆ `edgeDictionaryVertices` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11471`
            ★ `blockStop_last` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11253`
            ★ `vertexAt_of_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11057`  _(also used by 1: DyckGaps.return_sources)_
            ★ `blockStop_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11256`
            ★ `blockStop_lt_later_start` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11427`
            ★ `newEndpointBlocks_endpoint_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11449`
            ★ `edgeDictionaryVertices_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11474`
            ★ `newEndpointBlocks_card_le_dictionary` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11482`
            ★ `newEndpointBlocks_card_le_bad_dictionary` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12734`
            ★ `endpointSlots_range` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12766`
            ★ `endpointSlots_eq_imp_records_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12809`
            ★ `blockStart_le_stop` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11263`
            ▣ `DyckInterval` — private inductive · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10799`  _(also used by 3: DyckInterval.ordered, DyckInterval.transfer, DyckInterval.return_target_eq)_
            ▣ `DyckGaps` — private inductive · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10915`  _(also used by 6: DyckGaps.ordered, DyckGaps.mem_bounds, DyckGaps.increasing, …)_
            ★ `discoveryWord_false_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10908`  _(also used by 2: DyckInterval.transfer, DyckGaps.closed_before_return)_
            ★ `DyckGaps.prepend` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10922`
            ★ `reduced_interval_gaps` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10960`
            ★ `nonexception_tree` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10716`
            ★ `nonexception_ne` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10722`
            ★ `pair_has_upper_endpoint` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10549`
            ★ `tree_edge_has_discovery` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10575`
            ★ `pair_target_occurs` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10556`
            ★ `discovery_precedes_return` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10634`
            ★ `spectralAux0054` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9826`
            ★ `spectralAux0002` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10139`
            ★ `spectralAux0105` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10377`
            ★ `return_edges_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10609`
            ★ `return_after_closed_gap` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10730`
            ★ `sorted_pair_symm` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10794`
            ★ `dyck_interval_closes` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10817`  _(also used by 3: DyckInterval.return_target_eq, DyckGaps.closed_before_return, DyckGaps.return_sources)_
            ★ `dyck_gaps_final_vertex` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11354`
            ★ `reduced_all_false_of_last` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11329`
            ★ `reduceIndices_reduced` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11006`
            ★ `returnEndpoint_eq_of_old_endpoint` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11375`
            ★ `block_no_exception` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11289`
            ★ `block_end_vertices_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12245`
            ★ `sparse_block_endpoints_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12264`
            ◆ `prefixLabels` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11077`
            ★ `canonical_discovery_prefix_eq_range` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11081`
            ★ `canonical_discovery_label_eq_prefix_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11105`
            ★ `canonical_discovery_labels_eq_of_prefix` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11114`
            ★ `walk_discovery_labels_eq_of_prefix` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11138`
            ★ `block_eq_of_surviving_returns` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11621`
            ◆ `pendingEdges` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10647`
            ◆ `pairGraph` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11774`
            ◆ `indexTrace` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11943`  _(also used by 1: DyckGaps.return_sources)_
            ◆ `traceWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11808`
            · `returnTrace` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11954`
            ★ `returnIndices_mem_bounds` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11061`
            · `returnStep` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12002`
            ★ `returnTrace_source` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12031`
            ★ `returnTrace_target` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12044`
            ★ `returnStep_isReturn` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12018`
            ★ `discovery_edges_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10564`
            ★ `return_edge_mem_pending` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10653`
            ★ `return_edge_mem_pending_of_closed_discoveries` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10684`
            ★ `reduced_return_mem_pending` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11722`
            ★ `returnTrace_adj` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12054`
            ★ `isAcyclic_of_unique_lower_neighbor` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11746`
            ★ `pairGraph_isAcyclic` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11779`
            ★ `pendingEdges_isAcyclic` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11798`
            ★ `traceWalk_edges` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11816`
            ★ `traceWalk_isTrail` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11833`
            ★ `walkPair_eq_of_edge_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11855`
            ★ `return_trace_isPath` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11866`
            ★ `returnStep_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12009`
            ★ `returnTrace_isPath` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12084`
            ★ `indexTrace_cons_succ` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11948`  _(also used by 1: DyckGaps.return_sources)_
            ★ `indexTrace_last` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12099`
            ★ `returnTrace_end` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12114`
            ★ `indexTrace_certificate` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12146`
            ★ `traceWalk_support` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11825`
            ★ `trace_unique_of_forest` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11840`
            ★ `mem_return_prefix` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12120`
            ★ `reduced_return_in_returnIndices` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12138`
            ★ `surviving_return_targets_eq_of_endpoint` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12164`
            ★ `pendingEdges_eq_of_prefix` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11898`
            ★ `block_eq_of_endpoint` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12211`
            ★ `blockStart_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11250`
            ★ `blockStop_castSucc` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11285`
            ★ `blockStart_succ` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11280`
            ★ `walk_eq_of_sparse_records` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12306`
            ★ `recorded_bad_walk_unique` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12936`
            ★ `encodeBadProfile_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13020`
            ★ `position_weight_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13053`
            ★ `compressedRecordWeight_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13058`
            ★ `sum_compressedRecordWeight` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13069`
            ★ `bad_profile_discovery_weight_sum_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13083`
            ★ `nonloop_bad_profile_weight_sum_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13772`
            ★ `colored_bad_profile_weighted_count_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13800`
            ★ `colored_bad_profile_count_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13837`
            ★ `raw_defect_profile_normalized_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14148`
            ★ `raw_profile_normalized_budget_sum_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14173`
            ★ `covariance_profile_budget_sum_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15389`
            ★ `covariance_profile_budget_sum_le_aspect` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15472`
            ★ `compressedNonBitCard_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13128`
            ★ `profile_binomial_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14075`
            ★ `profile_visit_sum_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14079`
            ★ `profile_visit_kernel_le_exp` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14105`
            ★ `profile_visit_sum_le_exp` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14118`
            ★ `covariance_profile_budget_visit_sum_le_aspect` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15505`
            ★ `finite_geometric_sum_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15440`
            ★ `finite_positive_geometric_sum_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15447`
            ★ `covariance_positive_profile_budget_sum_le_geometric` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15549`
            ★ `covariance_positive_defect_remainder_abs_le_geometric` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15600`
            ◆ `CovarianceNonTreeWords` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14537`  _(also used by 1: covarianceNonTreeWordsFintype)_
            ◆ `openPathProduct` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9252`
            ★ `pow_succ_entry_eq_path_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9257`
            ★ `covarianceWord_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9280`
            ★ `sampleCovariance_trace_eq_word_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9290`
            ★ `integrable_rectangular_word` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9315`
            ★ `integral_sampleCovariance_trace_eq_word_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9331`
            ★ `covariance_trace_tree_remainder` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14609`
            ★ `covariance_positive_defect_not_tree` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14696`
            ★ `covariance_non_tree_positive_or_singleton` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14704`
            ★ `rectangular_word_singleton_vanishes` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9102`
            ★ `covariance_non_tree_sum_eq_positive_defect_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14719`
            ★ `covariance_trace_eq_tree_add_positive_defect` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14755`
            ★ `covariance_trace_moment_le_sharp_profile` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15644`
            ★ `eventually_sharp_covariance_trace_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:15942`
            ★ `integrable_sampleCovariance_trace_pow` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9354`
            ★ `sampleCovariance_norm_tail_le_trace` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16103`
          ★ `eventually_covariance_norm_polynomial_tail` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16128`
        ★ `ae_covariance_norm_eventually_lt` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16244`
      ★ `ae_standardized_covariance_upper_exclusion` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16284`
        ★ `rowNormalize_gram` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16995`
        ★ `rowNormalize_norm_sq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17002`
            ★ `transpose_opNorm` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16638`
        ★ `gram_perturbation` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16643`
            ★ `both_gram_perturbation` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16661`
          ★ `gram_errors_tendsto_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16726`
          ★ `remove_scalar_normalization` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16764`
        ★ `affine_gram_errors_tendsto_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16783`
      ★ `covariance_upper_exclusion_of_affine_reduction` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17011`
    ★ `ae_original_covariance_upper_exclusion` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17050`
  ★ `ae_bai_yin_upper_exclusion` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17126`
          · `fixedHeadClip` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17162`
          · `fixedHeadMean` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17165`
          · `fixedHeadVariance` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17168`
        · `fixedHeadSigma` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17172`
          · `fixedHeadTransform` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17447`
      · `fixedHeadArray` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17535`
            · `fixedNormalizedHead` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17175`
        ★ `fixed_head_scalar_package` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17217`
            ★ `fixedHeadTransform_reference` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17469`
            ★ `fixedHeadClip_measurable` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17183`
          ★ `fixedHeadTransform_measurable` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17457`
          ★ `fixedHeadArray_law` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17566`
          ★ `identDistrib_integral_pow_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17501`
          ★ `identDistrib_integral_abs_four_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17506`
        ★ `fixedHeadArray_moments_eventually` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17588`
        ★ `fixedHeadArray_measurable` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17547`
          ★ `iid_real_transform` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17486`
        ★ `fixedHeadArray_iid` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17556`
          ★ `identDistrib_integrable_abs_four` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17511`
            ★ `fixedNormalizedHead_measurable` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17196`
        · `fixedHeadBound` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17179`
            ★ `fixedHeadClip_abs_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17187`
            ★ `fixedNormalizedHead_abs_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17203`
          ★ `fixedNormalizedHead_memLp` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17299`
        ★ `fixedHeadArray_integrable_fourth` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17611`
        ★ `ae_array_rowNormalize_norm_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17643`
            · `polylogWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17725`  _(also used by 4: PolylogBounded.add, PolylogBounded.mul, PolylogNegligible.mul_bounded, …)_
            ◆ `PolylogBounded` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17735`  _(also used by 8: PolylogBounded.add, PolylogBounded.mul, PolylogBounded.pow, …)_
            ★ `PolylogBounded.const` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17758`  _(also used by 1: PolylogBounded.pow)_
            ◆ `PolylogNegligible` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17738`  _(also used by 9: PolylogNegligible.tendsto, PolylogNegligible.bounded, PolylogNegligible.add, …)_
            ★ `one_le_polylogWeight` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17727`  _(also used by 4: PolylogBounded.add, PolylogBounded.mul, PolylogNegligible.mul_bounded, …)_
            ★ `polylogWeight_pow_div_rpow_tendsto_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17741`
            ★ `polylogNegligible_inv_nat` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17856`
            ★ `eventually_dimension_order_prefactor_le_square` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29026`
            ★ `polylogBounded_nat_index` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17879`
            ★ `polylogBounded_logMomentOrder` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29020`
            ★ `exists_logarithmic_lower_tail_order` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29046`
            ★ `dimension_ratio_tendsto` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29008`
            · `baiYinConfPoly` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29`
            · `confMatrix` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17992`
            · `pathCovariance` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:43`
            · `pathBeta` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:48`
            ◆ `nonbacktrackingCountRatio` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19376`
            · `nearReturnRate` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23919`
            · `squareBudgetRate` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23926`
            · `bernsteinMomentRate` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25323`
            · `markedCellRate` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25516`
            · `residualInsertionRate` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27795`
            · `classifiedInsertionRate` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28005`
            · `diagonalErrorMomentRate` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25326`
            · `zeroClassifiedInsertionRate` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28130`
            · `centeredInsertionRate` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28285`
            · `renewalMomentRatio` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28494`
            ★ `PolylogBounded.of_tendsto` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17761`  _(also used by 1: PolylogNegligible.bounded)_
            ★ `polylogNegligible_inv_second_dimension` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17901`
            ★ `polylogNegligible_nonbacktrackingCountRatio` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28717`
            ★ `polylogBounded_nearReturnRate` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28706`
            ★ `polylogNegligible_squareBudgetRate` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28759`
            ★ `polylogNegligible_bernsteinMomentRate` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28735`
            ★ `polylogNegligible_markedCellRate` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28769`
            ★ `polylogNegligible_residualInsertionRate` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28782`
            ★ `polylogBounded_inverse_sqrt_aspect` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17915`
            ★ `polylogNegligible_classifiedInsertionRate` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28800`
            ★ `polylogNegligible_diagonalErrorMomentRate` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28747`
            ★ `polylogNegligible_zeroClassifiedInsertionRate` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28813`
            ★ `polylogNegligible_centeredInsertionRate` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28821`
            ★ `polylogNegligible_renewalMomentRatio` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28831`
            ★ `polylogBounded_le_geometric_eventually` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28857`
            · `insertionTracePrefactor` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27989`
            · `polynomialTraceFactor` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28920`
            ★ `polylogBounded_normalizedInsertionPrefactor` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28898`
            ★ `polylogBounded_polynomialTraceFactor` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28925`
            ★ `nearReturnRate_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23929`
            ★ `insertionTracePrefactor_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27992`
            ★ `squareBudgetRate_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23939`
            ★ `markedCellRate_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25520`
            ★ `residualInsertionRate_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27799`
            ★ `classifiedInsertionRate_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28009`
            ★ `zeroClassifiedInsertionRate_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28133`
            ★ `centeredInsertionRate_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28288`
            ★ `renewalMomentRatio_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28498`
            · `colSquareSum` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:87`
            · `nbPathIndexSet` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:59`
            · `pathWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:52`
            · `nbPathSum` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:69`
            · `pathMatrix` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:74`
            · `pathError` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:79`
            · `centeredPathError` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18015`
            · `pathRenewalOperator` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18148`
            · `freePathCoefficient` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18144`
            ◆ `StrictlyCausal` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17930`
            ★ `renewal_expansion_with_remainder` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17952`
            ★ `strictlyCausal_pow_apply_eq_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17940`
            ★ `strictlyCausal_neg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17934`
            ★ `strictlyCausal_renewal_expansion` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17970`
            ★ `pathRenewalOperator_apply` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18163`
            ★ `pathRenewalOperator_strictlyCausal` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18169`
            · `pathCorrection` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18020`
            · `nbLeadingMatrix` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18010`
            ★ `confMatrix_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17996`
            ★ `confMatrix_eq_leading_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18101`
            · `rowRepeatIndexSet` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:147`
            · `rowRepeatSum` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:161`
            · `residualMatrix` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:167`
            ★ `spectralAux0042` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:610`
            ★ `spectralAux0106` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:937`
            ★ `spectralAux0065` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:719`
            ★ `spectralAux0067` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:1113`
            ★ `spectralAux0037` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:435`
            ★ `spectralAux0055` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:1420`
            · `colReturnIndexSet` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:187`
            ★ `spectralAux0076` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:1642`
            ★ `spectralAux0012` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:1893`
            ★ `confMatrix_one` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17999`
            ★ `nbLeadingMatrix_one` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18025`
            ★ `confMatrix_succ_succ` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18003`
            ★ `nbLeadingMatrix_succ_succ` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18030`
            ★ `pathCorrection_recurrence` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18045`
            ★ `pathMatrix_eq_leading_add_correction` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18072`
            ★ `confMatrix_eq_path_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18120`
            ★ `confMatrix_eq_free_sub_renewal` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18182`
            ★ `confMatrix_eq_finite_error_expansion` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18197`
            ★ `confMatrix_trace_eq_finite_error_expansion` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18205`
            ◆ `RenewalSource` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18225`  _(also used by 1: renewalSourceFintype)_
            ◆ `renewalSourceShift` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18237`
            · `renewalSourceWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18298`
            · `renewalSourceValue` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18293`
            ★ `renewalSourceWeight_step` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18301`
            ★ `sum_renewalSource_eq_operator_power` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28350`
            ◆ `orderedInsertion` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20189`
            ◆ `renewalSourceDegree` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18241`
            ◆ `renewalSourceBridgeDegrees` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28414`
            ◆ `renewalSourceErrorDegrees` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18245`
            ◆ `IsPathNonbacktracking` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23459`
            ★ `nbPathIndexSet_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23464`
            ★ `nbPathIndexSet_zero_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24705`
            ★ `pathMatrix_zero_eq_one` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24733`
            ★ `orderedInsertion_identity_bridges` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24673`
            ★ `orderedInsertion_first_bridge` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28404`
            ★ `renewalSourceValue_eq_path_mul_errors` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28384`
            ★ `renewalSourceValue_eq_orderedInsertion` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28423`
            · `pathErrorColumnPart` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20096`
            ◆ `IsNonbacktrackingTail` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19661`
            · `nonbacktrackingTailSet` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19667`
            · `centeredRowSquareSum` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19515`
            · `rowRepeatNonreturnError` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19779`
            · `pathErrorNonreturnPart` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20101`
            · `rowRepeatColumnError` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19972`
            · `pathErrorReturnColumnPart` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20106`
            · `rowRepeatExcludedRowError` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19978`
            · `pathErrorExcludedPart` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20112`
            · `pathErrorPiece` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20118`
            ★ `finite_entry_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20124`
            · `rowRepeatReturnPart` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19787`
            ★ `rowRepeatSum_eq_prefix_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19623`
            ★ `nbPath_cons_mem_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19672`
            ★ `sum_nbPath_eq_tail_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19694`
            ★ `rowRepeatSum_eq_tail_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19724`
            ★ `pathWeight_cons` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19526`
            ★ `rowSquareSum_excluding_one` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19560`
            ★ `rowRepeat_return_contraction` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19584`
            ★ `pathWeight_change_head` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19537`
            ★ `rowSquareSum_excluding_two` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19547`
            ★ `rowRepeat_nonreturn_contraction` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19570`
            ★ `rowRepeatSum_contracted` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19741`
            ★ `pathMatrix_eq_tail_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19797`
            ★ `rowRepeatSum_eq_beta_path_add_centered` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19818`
            ★ `pathError_eq_centered_row_residual` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19832`
            ★ `sum_returnTail_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20026`
            ★ `rowRepeat_return_row_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19604`
            ★ `rowRepeatReturnPart_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20052`
            ★ `pathError_one_eq_centered_errors` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20069`
            ★ `returnTail_cons_mem_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19870`
            ★ `sum_returnTail_eq_nbPath_row_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19898`
            ★ `rowRepeatReturnPart_eq_nbPath_row_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19942`
            ★ `rowRepeat_return_row_sum_erase` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19985`
            ★ `rowRepeatReturnPart_eq_beta_path_sub_errors` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19998`
            ★ `pathError_succ_succ_eq_centered_errors` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20012`
            ★ `centeredPathError_eq_sum_pieces` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20136`
            ★ `sum_function_cons` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20180`
            ★ `orderedInsertion_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20194`
            ◆ `insertionEntryWeight` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20210`
            ★ `orderedInsertion_apply` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20243`
            ★ `orderedInsertion_trace` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20258`
            ◆ `insertionVertex` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20218`
            ★ `insertionVertex_succ` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20221`
            ★ `insertionEntryWeight_eq_prod` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20227`
            ★ `integrable_continuous_of_bounded_entries` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20358`
            ★ `integrable_pathInsertionPiece` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20392`
            ★ `integrable_centeredInsertion_trace` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28516`
            ★ `integrable_weighted_renewalSource_trace` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28533`
            ★ `integrable_renewal_operator_power_trace` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28643`
            ◆ `insertionRawDegree` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27932`
            ★ `renewalSource_degree_conservation` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18249`
            ★ `renewalSource_rawDegree_conservation` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28417`
            ★ `squareBudgetRate_mono_base` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25642`
            ★ `bernsteinMomentRate_mono_order` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25526`
            ★ `markedCellRate_mono_indices` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25647`
            ★ `residualInsertionRate_mono_indices` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27960`
            ★ `classifiedInsertionRate_mono_indices` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28460`
            ★ `diagonalErrorMomentRate_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25329`
            ★ `diagonalErrorMomentRate_mono_order` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28447`
            ★ `zeroClassifiedInsertionRate_mono_order` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28453`
            ★ `centeredInsertionRate_mono_indices` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28467`
            ▣ `ResidualPathSegment` — private inductive · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24752`  _(also used by 1: instDecidableEqResidualPathSegment)_
            ◆ `pathErrorSegment` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24828`
            ◆ `pathInsertionSegments` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25171`
            ◆ `residualSegmentLength` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24773`
            · `positiveInsertionChoices` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28027`
            ★ `residualSegmentLength_pathErrorSegment` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24834`
            ★ `pathInsertionSegments_degree` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25186`
            ★ `pathInsertionSegments_degree_bounds` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27935`
            ★ `rpow_half_nat_eq_sqrt_pow` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27970`
            ★ `sqrt_power_degree_loss` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27974`
            ★ `aspect_power_degree_loss` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27983`
            · `squareBudgetEnvelope` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23922`
            · `weightedPathKernel` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24494`
            · `kernelChainMatrix` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24516`
            · `nonreturnWordFactor` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24379`
            · `excludedRowLeafPart` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24622`
            · `residualSegmentFactor` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24778`
            · `residualAffineConstant` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25879`
            · `residualAffineSlope` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25885`
            · `residualAffineSize` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27570`
            ◆ `residualLeafClass` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25974`
            · `residualLeafPrice` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27573`
            · `residualSegmentPrice` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27684`
            · `residualSelectionCSlots` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26007`
            · `residualSelectionFSlots` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26010`
            · `residualSelectionIndicator` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26044`
            · `residualSelectionConstants` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26054`
            · `residualSelectionSlopes` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26058`
            · `residualSelectionGeometricBudget` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27509`
            ★ `nonbacktrackingCountRatio_mono_degree` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22832`
            · `affineSubsetCoefficient` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20678`
            ◆ `nearCountPrefactor` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22384`
            · `squareTraceBudget` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22638`
            · `insideMarkedTraceBudget` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22988`
            · `columnBernsteinMoment` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19453`
            · `outsideProductMoment` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19469`
            · `outsideSignedProductMoment` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19472`
            · `fullMarkedTraceBudget` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23177`
            · `affineMarkedTraceBudget` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23904`
            ◆ `NBPathChain` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23518`
            ◆ `ClosedNBPathChains` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23751`
            · `cellFluctuation` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20423`
            · `lineCells` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23135`
            · `excludedRowCells` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24397`
            · `residualAffineCells` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25890`
            ◆ `kernelSlotData` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25809`
            · `residualSlotAffineCells` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26062`
            · `columnErrorLeafPart` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24478`
            ◆ `pathChainSegmentData` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25690`
            · `pathChainWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23569`
            · `cfLeafChainWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27041`
            ◆ `kernelSlotIndex` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25802`
            · `residualSelectionC` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26028`
            · `residualSelectionF` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26032`
            ★ `kernelSlotLength_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25805`
            ★ `residualLeafClass_F_positive` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25982`
            ★ `residualSelectionF_positive` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26036`
            · `residualSelectionWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27350`
            · `residualSelectionBudget` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27401`
            · `kernelChainMultiplier` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24523`
            · `nbPathChainFintype` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23524`
            · `instFintypeNBPathChain` — private noncomputable instance · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23538`
            ★ `kernelChainMatrix_apply` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24530`
            ★ `kernelChainMatrix_trace` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24569`
            ★ `kernelChainMultiplier_eq_slot_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25826`
            · `residualLeafFactor` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25905`
            · `residualAffineFactor` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25899`
            ★ `kernelSlotData_valid` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25816`
            · `rowColumnFluctuation` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23139`
            ★ `one_sub_colSquareSum_eq_centered` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18392`
            ★ `centeredRowSquareSum_eq_centered` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19519`
            ★ `cellFluctuation_lineCells` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23151`
            ★ `residualSegmentFactor_column` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24874`
            ★ `cellFluctuation_excludedRowCells` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24404`
            ★ `nonreturnWordFactor_eq_excluded_pair` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24422`
            ★ `residualSegmentFactor_nonreturn` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24881`
            ★ `centeredRowSquareSum_eq_excluded_singleton` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24412`
            ★ `rowRepeatColumnError_eq_excluded_rows` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24439`
            ★ `rowRepeatColumnError_eq_cell_branches` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24891`
            ★ `residualSegmentFactor_eq_affine_add_leaf` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25928`
            ★ `residualSelection_affine_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27322`
            ★ `residualLeafClass_le_two` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25979`
            ★ `residualLeafFactor_class_C` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25993`
            ★ `kernelSlotData_first_column` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25838`
            ★ `residualLeafFactor_class_F` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25999`
            ★ `kernelSlotData_first_row` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25851`
            ★ `prod_equivFin` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22768`
            ★ `residualSelection_slots_disjoint` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26013`
            ◆ `IsLeafFreeResidual` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25912`
            ★ `residualLeafFactor_eq_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25957`
            ★ `residualLeafFactor_class_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25986`
            ★ `residualSelection_leaf_weight` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27254`
            ★ `residual_kernel_weight_eq_selections` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27359`
            ★ `residual_kernel_trace_eq_selections` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27451`
            ★ `residualSelection_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26022`
            ★ `residualSelectionIndicator_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26048`
            · `cfLeafAugmentedCells` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27050`
            ◆ `IteratedCovarianceLeafLabels` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26425`  _(also used by 1: iteratedCovarianceLeafLabelsFintype)_
            ◆ `selectedCovarianceCells` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21563`
            ◆ `CovarianceIndices` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21014`
            ◆ `NoImmediateReturnAway` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18846`
            ◆ `CovarianceReturnSources` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22625`  _(also used by 1: covarianceReturnSourcesFintype)_
            ◆ `pathPairDegreeCast` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23701`
            ◆ `pathConcatCols` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20758`
            ◆ `flattenNBPathChain` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23541`
            ◆ `pathChainCovarianceData` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23753`
            ◆ `closedPathIndices` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23359`
            ◆ `pathRowReturnMarks` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23394`
            ◆ `cutRowMarks` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23731`
            ◆ `pathChainCuts` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23628`
            ◆ `IsMarkedPathNonbacktracking` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23632`
            ★ `closed_columns_reconstruct` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19393`
            ★ `closedPathIndices_columns` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23363`
            ★ `closedPathIndices_near` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23397`
            ★ `closedPathIndices_near_of_cuts` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23734`
            ★ `pathPairDegreeCast_last` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23714`
            ★ `pathPairDegreeCast_first` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23710`
            ★ `pathConcatCols_right` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20773`
            ★ `pathConcatCols_last` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20784`
            ★ `flattenNBPathChain_last` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23558`
            ★ `pathConcatCols_left` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20762`
            ★ `pathConcatCols_first` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20779`
            ★ `flattenNBPathChain_first` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23548`
            ★ `pathChainCovarianceData_closed` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23757`
            ★ `pathPairDegreeCast_marked` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23718`
            ★ `pathConcat_cols_nonreturn` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23472`
            ★ `pathConcatRows_before` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23493`
            ★ `pathConcatRows_after` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23499`
            ★ `flattenNBPathChain_marked` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23638`
            · `pathChainCovarianceSource` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23763`
            ◆ `coloredEntry` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24325`
            · `decoratedPathChainWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26687`
            ★ `pathChainCuts_add_length_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25697`
            ◆ `pathChainRowIndex` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25707`
            ◆ `pathChainStartRow` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26117`
            ◆ `pathChainRowLeafAnchor` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26147`
            ◆ `pathChainMixedLeafMarks` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26788`
            ◆ `pathChainMixedLeafLabels` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26794`
            ◆ `pathChainLeftEdge` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26182`
            ★ `cfLeafAugmentedCells_affine_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27069`
            ★ `selectedCovarianceCells_left` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24603`
            ★ `pathPairDegreeCast_row` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25761`
            ★ `flattenNBPathChain_segment_row` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25721`
            ★ `pathChainCovarianceData_segment_row` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25773`
            ★ `pathChainCovarianceSource_first_row` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26126`
            ◆ `pathChainColumnIndex` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25714`
            ★ `pathPairDegreeCast_column` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25767`
            ★ `flattenNBPathChain_segment_column` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25740`
            ★ `pathChainCovarianceData_segment_column` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25781`
            ★ `pathChainCovarianceSource_columns` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26083`
            ★ `pathChainCovarianceSource_start_column` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26089`
            ★ `pathChainStartRow_val` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26121`
            ★ `pathChainCovarianceSource_first_column` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26133`
            ★ `pathChain_selected_left_cell` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26186`
            ★ `pathChain_column_leaf_entry` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26153`
            ★ `pathChain_row_leaf_entry` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26168`
            ★ `decoratedPathChainWeight_mixed_leaves` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26840`
            ★ `prod_column_leaf_parts` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26946`
            ★ `excludedRowLeafPart_eq_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24627`
            ★ `prod_excluded_leaf_parts` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26955`
            ★ `prod_mixed_leaf_parts` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26976`
            ★ `cfLeafChainWeight_affine_expansion` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27081`
            ★ `integral_cfLeafChainWeight_affine_expansion` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27120`
            ★ `excludedLeafIndicator_nonneg_le_one` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27020`
            ★ `abs_integral_cfLeafChainWeight_le_labels` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27171`
            ◆ `pathChainMixedLeafLabelsEquiv` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26807`
            ★ `exists_covariance_indices_of_colored_closed_walk` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21017`
            · `covarianceIndicesOfColoredWalk` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21067`
            ◆ `walkDegreeCast` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22101`
            ◆ `leafWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24105`
            ◆ `leafVertexEmbedding` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26207`
            ◆ `iteratedLeafAnchor` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26224`
            ◆ `iteratedLeafWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26232`
            ◆ `iteratedLeafCovarianceWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26433`
            ◆ `leafOldIndex` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24098`
            ★ `leafWalk_recover` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24118`
            ★ `leafWalk_closed` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24141`
            ★ `iteratedLeafWalk_closed` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26349`
            ★ `walkDegreeCast_closed` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22124`
            ★ `leafWalk_map` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24111`
            ★ `iteratedLeafWalk_map` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26268`
            ★ `walkDegreeCast_map` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22112`
            ★ `iteratedLeafCovarianceWalk_nat` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26439`
            ★ `iteratedLeafCovarianceWalk_closed` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26447`
            ★ `walkDegreeCast_colors` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22136`
            ★ `leafWalk_position_colors` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24156`
            ★ `leafVertexEmbedding_parity` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26216`
            ★ `iteratedLeafAnchor_parity` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26262`
            ★ `iteratedLeafWalk_position_colors` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26357`
            · `iteratedLeafCovarianceIndices` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26456`
            ◆ `stepDegreeCast` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22104`
            ◆ `leafReturnMarks` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24171`
            ◆ `leafLiftedMarks` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24174`
            ◆ `iteratedLeafMarks` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26371`
            ★ `covarianceIndicesOfColoredWalk_reconstruct` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21073`
            ★ `iteratedLeafCovarianceIndices_reconstruct` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26465`
            ★ `leafWalk_near_nonbacktracking` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24180`
            ★ `iteratedLeafWalk_near_nonbacktracking` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26379`
            ★ `walkDegreeCast_near` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22143`
            · `iteratedLeafCovarianceSource` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26489`
            ★ `leafWalk_leaf` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24128`
            ★ `leafWalk_joint_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24133`
            ★ `iteratedLeafWalk_joint_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26306`
            ★ `walkDegreeCast_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22107`
            ★ `iteratedLeafCovarianceIndices_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26471`
            ★ `iteratedLeafCovarianceSource_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26504`
            ★ `closedPathIndices_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23370`
            ★ `pathPairDegreeCast_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23705`
            ◆ `JoinedCovariancePaths` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20827`
            ◆ `concatCovariancePaths` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20831`
            ★ `concatCovariancePaths_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20835`
            ★ `flattenNBPathChain_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23588`
            ★ `pathChainCovarianceSource_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23771`
            ◆ `squareMarkedWord` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20928`
            ◆ `covarianceRetainedWord` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21628`
            ◆ `leafStepEmbedding` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24102`
            ◆ `iteratedLeafSteps` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26247`
            ◆ `iteratedLeafLiftedSteps` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26545`
            ★ `pathConcat_raw_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20789`
            ★ `pathWeight_concat` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20816`
            ★ `flattenNBPathChain_weight` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23574`
            ★ `pathPairDegreeCast_weight` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23725`
            ★ `closedPathIndices_raw_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23382`
            ★ `pathChainWeight_covariance_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23790`
            ★ `squareMarkedWord_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20946`
            ★ `covarianceRetainedWord_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21634`
            ★ `alternatingWalk_coloredEntry` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24335`
            ★ `covarianceWord_product_eq_colored_edges` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24358`
            ★ `walkDegreeCast_edge_prod` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26517`
            ★ `sum_leafStepEmbedding` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24267`
            ★ `prod_leafStepEmbedding` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24289`
            ★ `leafStepEmbedding_endpoints` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24244`
            ★ `leafReturnMarks_endpoints` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24257`
            ★ `leafWalk_edge_prod` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24296`
            ★ `leafWalk_symmetric_edge_prod` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24307`
            ◆ `iteratedLeafOldIndex` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26240`
            ★ `leafVertexEmbedding_castSucc` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26210`
            ★ `iteratedLeafAnchor_castSucc` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26254`
            ★ `iteratedLeafWalk_recover` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26279`
            ★ `iteratedLeafWalk_anchor` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26287`
            ★ `iteratedLeafWalk_symmetric_edge_prod` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26389`
            ★ `coloredEntry_symm` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24330`
            ★ `iteratedLeafCovarianceIndices_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26532`
            ★ `selectedCovarianceCells_entry` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24592`
            ★ `walkDegreeCast_step_endpoints` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26525`
            ★ `iteratedLeafWalk_endpoints` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26294`
            ★ `iteratedLeafCovarianceIndices_selected_entry` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26549`
            ★ `iteratedLeafRetainedWord_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26568`
            · `covarianceMarkedBranchMoment` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23240`
            ★ `cellFluctuation_eq_inter_add_sdiff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23068`
            ★ `full_cell_product_eq_branch_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23085`
            ★ `integrable_full_cell_branch` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23106`
            ★ `covariance_marked_integral_le_branches` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23249`
            ★ `occupied_block_indepFun_cell_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20639`
            ★ `inside_cell_word_indepFun_outside_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21684`
            ★ `selectedCovarianceCells_mem` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21643`
            ★ `covarianceRetainedWord_mem` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21649`
            ★ `integrable_entry_power` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18382`
            ★ `integral_cellFluctuation_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20443`
            ★ `integrable_cell_product_pow` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20551`
            ★ `integrable_cellFluctuation_pow` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20433`
            ★ `prod_sq_le_average_even_power` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19487`
            ★ `integral_stretched_exp_nat` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18446`
            ★ `integrableOn_stretched_exp_nat` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18467`
            ★ `even_power_tail_eq_root_tail` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18497`
            ★ `bernstein_exp_le_two_scales` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18475`
            ★ `bernstein_even_moment_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18508`
            ★ `centered_entry_square_second_moment_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18584`
            ★ `bernstein_bounded_sum_meas_abs_ge_le_two_exp` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/bernstein_bounded_sum_meas_abs_ge_le_two_exp.lean:11`  _(also used by 1: finite_iSup_abs_mean_expectation_le_of_bernstein)_
            ★ `cell_fluctuation_bernstein` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20460`
            ★ `cell_fluctuation_even_moment_bernstein` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20520`
            ★ `cell_product_second_moment_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20562`
            ★ `cell_product_integral_abs_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20594`
            ★ `cell_product_abs_integral_signed_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20621`
            · `covarianceMixedMoment` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22849`
            ★ `cell_product_word_eq_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21673`
            ★ `integrable_centered_square_product_word` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18414`
            ★ `sum_le_of_nonzero_cover` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19417`
            ★ `sum_choices_le_sum_lifts` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21721`
            ★ `occupied_covariance_choices_le_positions` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21753`
            ★ `inside_marked_cell_integral_le_positions` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22964`
            · `covarianceSquareMoment` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22632`
            · `restrictChoice` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22783`
            ★ `centered_square_product_eq_subset_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22538`
            ★ `integrable_subset_square_word` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22553`
            ★ `covarianceSquareMoment_append_subset` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22856`
            ★ `covarianceMixedMoment_eq_subset_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22881`
            ★ `covarianceMixedMoment_abs_le_subsets` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22900`
            ★ `sum_restrictChoice_eq_card_mul` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22787`
            ★ `sum_append_fixed_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22915`
            ★ `covariance_mixed_sum_le_square_subsets` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22926`
            ★ `inside_trace_normalization` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22823`
            ◆ `singletonCells` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20869`
            ◆ `MarkedCovarianceSources` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22254`  _(also used by 1: markedCovarianceSourcesFintype)_
            ★ `singleton_card_le_of_covered` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20879`
            ★ `word_length_singleton_balance` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20886`
            ★ `twice_occupied_le_length_add_singletons` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20899`
            ★ `exists_marked_source_of_singleton_cover` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22645`
            ★ `covariance_weight_sum_le_marked_sources` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22683`
            ★ `subset_square_word_moment_factorization` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22564`
            ★ `subset_square_word_vanishes_of_uncovered_singleton` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22594`
            ★ `nonzero_covariance_square_singletons_covered` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22666`
            ★ `covariance_square_sum_le_marked_sources` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22715`
            ◆ `AdmissibleWalk` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18626`
            ◆ `NearNonbacktrackingWalk` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19127`
            ◆ `NearCovarianceWords` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21969`
            ◆ `spurIndex` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18954`
            ◆ `repairWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18961`
            ◆ `spurStepEmbedding` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19035`
            ◆ `iteratedStepEmbedding` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21167`
            ◆ `iteratedRepairWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21174`
            ◆ `iteratedCovarianceWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22160`
            ★ `spurIndex_last` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18998`
            ★ `spurIndex_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18994`
            ★ `repairWalk_closed` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19004`
            ★ `iteratedRepairWalk_closed` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21231`
            ★ `iteratedRepairWalk_map` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21188`
            ★ `iteratedCovarianceWalk_nat` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22166`
            ★ `iteratedCovarianceWalk_closed` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22175`
            ★ `spurIndex_parity` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19354`
            ★ `repairWalk_position_colors` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19359`
            ★ `iteratedRepairWalk_position_colors` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21238`
            · `repairedCovarianceIndices` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22185`
            ★ `covariance_no_singletons_of_alternatingWalk` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21081`
            ◆ `spurMarks` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18964`
            ★ `sum_spurStepEmbedding` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19060`
            ★ `spurStepEmbedding_endpoints` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19038`
            ★ `spurMarks_endpoints` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19051`
            ★ `repairWalk_edge_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19082`
            ★ `repairWalk_multiplicity` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19094`
            ★ `iteratedRepairWalk_endpoints` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21213`
            ★ `iteratedRepairWalk_multiplicity` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21263`
            ★ `iteratedRepairWalk_no_singleton` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21282`
            ★ `alternatingWalk_singletons_covered` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21568`
            ★ `walkDegreeCast_no_singleton` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22130`
            ★ `repairedCovarianceIndices_reconstruct` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22194`
            ★ `repairedCovarianceIndices_no_singleton` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22224`
            ★ `walkDegreeCast_image` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22118`
            ◆ `unspurIndex` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18958`
            ★ `spurIndex_unspurIndex` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18967`
            ★ `repairWalk_recover` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18978`
            ★ `repairWalk_image` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18983`
            ★ `iteratedRepairWalk_image` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21224`
            ★ `repairedCovarianceIndices_support` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22213`
            ◆ `liftedSpurMarks` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21101`
            ◆ `iteratedSpurMarks` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21246`
            ★ `spur_turn_reconstruct` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19011`
            ★ `spur_turn_reconstruct_embedding` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21105`
            ★ `repairWalk_near_nonbacktracking` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21135`
            ★ `iteratedRepairWalk_near_nonbacktracking` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21254`
            ★ `repairedCovarianceIndices_near` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22239`
            · `repairedCovarianceWord` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22263`
            ◆ `iteratedUnspurIndex` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21181`
            ★ `iteratedRepairWalk_recover` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21198`
            ★ `iteratedRepairWalk_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21206`
            ★ `repairedCovarianceIndices_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22201`
            ★ `repairedCovarianceWord_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22275`
            · `covarianceNearPattern` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21974`
            ★ `covarianceNearPattern_label_compatible` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21996`
            ★ `covarianceNearPattern_reconstruct` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21990`
            ★ `near_covariance_fiber_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22005`
            ★ `alternatingWalk_row_filter_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19262`
            ★ `factor_color_counts` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19286`
            ★ `factor_color_label_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19335`
            ★ `near_normalized_color_label_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21900`
            · `covarianceRowReturns` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21777`
            ★ `near_covariance_row_returns_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21783`
            ★ `near_covariance_two_cells_per_row` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21818`
            ★ `near_covariance_row_support_le_half` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21880`
            ★ `near_covariance_normalized_label_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21937`
            ★ `near_covariance_fiber_normalized_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22030`
            ★ `near_covariance_normalized_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22059`
            ★ `marked_covariance_sources_normalized_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22283`
            ★ `marked_covariance_weight_sum_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22348`
            ★ `near_nonbacktracking_zero_length_count_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21521`
            ◆ `NoBitDescentAway` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21317`
            ◆ `MarkedBitWord` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21386`
            ◆ `ZeroDefectPattern` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8748`
            ◆ `zeroDefectUpBits` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8751`
            · `nearMarks` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19131`
            ★ `zero_defect_up_successor_away` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21469`
            ★ `zero_defect_bits_no_descent_away` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21491`
            ★ `nearMarks_spec` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19134`
            · `markedTreeBits` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21504`
            ★ `zero_defect_up_bits_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8754`
            ★ `markedTreeBits_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21509`
            ◆ `MarkedBitRecord` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21396`
            · `bitMarks` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21390`
            ◆ `exceptionRank` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18803`
            · `markedBitCut` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21347`
            · `encodeMarkedBits` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21399`
            ★ `exceptionRank_le_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18806`
            ★ `exceptionRank_eq_no_exception_between` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18809`
            ★ `bit_true_of_same_rank` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21320`
            ★ `bit_true_iff_cut_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21354`
            ★ `bitMarks_spec` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21393`
            ★ `encodeMarkedBits_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21403`
            ★ `marked_bit_word_count_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21436`
            ★ `marked_bit_word_count_polynomial` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21448`
            ★ `near_nonbacktracking_tree_count_polynomial` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21516`
            ◆ `NearCutRecord` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19137`
            ◆ `AugmentedRecord` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18612`
            · `encodeWalk` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18629`
            · `discoveryCut` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18826`
            · `encodeNearNonbacktracking` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19144`
            ★ `isDiscovery_of_val_eq_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11163`
            ★ `discovery_not_exception_of_pos` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11169`
            ★ `discovery_iff_of_record` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11196`
            ★ `discoveryWord_eq_of_record` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11217`
            ★ `immediate_return` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10061`
            ★ `near_nonbacktracking_discovery_successor` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18851`
            ★ `near_nonbacktracking_discovery_of_same_rank` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18867`
            ★ `near_discovery_iff_cut_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18904`
            ★ `canonical_start_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18717`
            ★ `walk_eq_of_block_records` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18726`
            ★ `encodeWalk_exc_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18639`
            ★ `encodeWalk_discovery_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18644`
            ★ `encodeWalk_word_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18678`
            ★ `ordered_endpoints_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18651`
            ★ `encodeWalk_exception_endpoints_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18668`
            ★ `encodeWalk_interval_endpoints_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18685`
            ★ `encodeWalk_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18780`
            ★ `encodeNearNonbacktracking_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19153`
            ★ `nearCutRecord_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19211`
            ★ `near_nonbacktracking_walk_count_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19221`
            ★ `near_nonbacktracking_walk_count_polynomial` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19240`
            ★ `near_nonbacktracking_walk_count_all_defects` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21531`
            ★ `near_penalized_count_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22387`
            ★ `marked_covariance_weight_geometric_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22415`
            ★ `centered_covariance_marks_le_twice_repaired_defect` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20905`
            ★ `marked_covariance_source_defect_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22313`
            ★ `marked_covariance_source_marks_le_twice_defect` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22321`
            ★ `finite_geometric_tail_sum_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22398`
            ★ `marked_covariance_weight_all_defect_sum_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22437`
            ★ `cellMultiplicity_append` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20932`
            ★ `cellMultiplicity_squareMarkedWord` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20939`
            ★ `squareMarkedWord_no_singleton` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20963`
            ★ `bounded_power_integral_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18324`
            ★ `bounded_word_integral_le_excess` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18350`
            ★ `occupiedCellCount_le_squareMarkedWord` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20953`
            ★ `square_marked_covariance_word_integral_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20976`
            ★ `marked_covariance_source_square_moment_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22330`
            ★ `marked_covariance_square_all_defect_sum_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22475`
            ★ `covariance_square_all_marks_defect_sum_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22498`
            ★ `covariance_square_trace_sum_le_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22726`
            ★ `inside_marked_cell_trace_sum_le_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22992`
            ★ `outsideProductMoment_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19475`
            ★ `outsideSignedProductMoment_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19480`
            ★ `mixed_marked_cell_trace_sum_le_inside` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23181`
            ★ `covariance_marked_branch_trace_sum_le_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23266`
            ★ `full_marked_cell_trace_sum_le_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23306`
            ★ `full_marked_trace_sum_le_of_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23816`
            ★ `path_chain_leaf_retained_sum_le_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26597`
            ★ `prod_affine_eq_subset_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20682`
            ★ `integrable_subset_cell_weight` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20696`
            ★ `affine_cell_weight_integral_eq_subset_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20708`
            ★ `affine_cell_weight_abs_integral_le_subsets` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20729`
            ★ `path_chain_affine_leaf_retained_sum_le_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26720`
            ★ `path_chain_mixed_affine_leaf_sum_le_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26884`
            ★ `excludedRowCells_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24400`
            ★ `cfLeafAugmentedCells_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27058`
            ★ `cf_leaf_product_affine_sum_le_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27202`
            ★ `lineCells_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23144`
            ★ `residualAffineCells_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25916`
            ★ `residualSlotAffineCells_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:26068`
            ★ `residualSelection_sum_abs_integral_le_budget` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27418`
            ★ `residual_kernel_trace_abs_integral_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27460`
            ★ `sum_abs_affine_coefficient_mul_pow` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25474`
            ★ `sum_abs_affine_coefficient_le_geometric` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25486`
            ★ `squareBudgetEnvelope_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23933`
            ★ `ceil_half_pow_le_sqrt_pow` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23957`
            ★ `nearCountPrefactor_mono_degree` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23944`
            ★ `nearCountPrefactor_return_rate` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23949`
            ★ `squareTraceBudget_le_geometric` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:23968`
            ★ `insideMarkedTraceBudget_le_geometric` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25556`
            ★ `columnBernsteinMoment_le_geometric` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25349`
            ★ `bernsteinMomentRate_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25338`
            ★ `outsideSignedProductMoment_le_geometric` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25532`
            ★ `fullMarkedTraceBudget_le_geometric` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25582`
            ★ `affineMarkedTraceBudget_le_geometric` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25617`
            ★ `residualSelectionBudget_le_geometric` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27519`
            ★ `residual_kernel_trace_abs_integral_le_geometric` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27540`
            · `residualSelectionCoefficient` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27576`
            ★ `squareBudgetEnvelope_shift_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25655`
            ★ `residualSelectionGeometricBudget_le_uniform_coefficient` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27698`
            ★ `residualSelection_leaf_price` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27592`
            ★ `residualSelection_affine_size_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27637`
            ★ `residualSelectionCoefficient_eq_subset` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27655`
            ★ `sum_residualSelectionCoefficient` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27663`
            ★ `sum_residualSelectionGeometricBudget_le_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27746`
            ★ `residual_kernel_trace_abs_integral_le_product` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27765`
            ★ `pathInsertionSegments_length` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25177`
            ★ `residualSegmentPrice_plain` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27807`
            ★ `pathBeta_sub_inv_abs_le_one` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25378`
            ★ `residualSegmentPrice_error_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27812`
            ★ `pathErrorSegment_not_plain` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27859`
            ★ `residualAffineSize_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27582`
            ★ `residualLeafPrice_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27587`
            ★ `residualSegmentPrice_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27690`
            ★ `pathInsertionSegments_price_product_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27865`
            ★ `weightedPathKernel_one` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24511`
            · `residualSegmentMatrix` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24790`
            ★ `weightedPathKernel_start` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24499`
            ★ `rowRepeatNonreturnError_eq_nbPath_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:19805`
            ★ `rowRepeatExcludedRowError_eq_leaf_parts` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24635`
            ★ `residualSegmentMatrix_eq_kernel` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24799`
            ★ `pathErrorPiece_eq_segment` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24841`
            ★ `pathInsertionSegments_matrix` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25199`
            ★ `pathInsertionPiece_trace_abs_integral_le_geometric_rate` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27888`
            ★ `two_squareBudgetEnvelope_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:27998`
            ★ `positive_pathInsertionPiece_trace_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28031`
            ★ `positive_category_trace_sum_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28075`
            · `zeroInsertionChoices` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28126`
            · `zeroErrorValue` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25064`
            ◆ `zeroPathErrorKind` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25231`
            ★ `zero_degree_insertion_parameters` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25248`
            ★ `pathErrorPiece_zero_degree` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25234`
            ★ `zero_degree_insertion_matrix` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25270`
            ★ `zero_degree_no_error_trace` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25286`
            · `returnColumnEvenMoment` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24972`
            · `diagonalErrorEvenMoment` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25070`
            ★ `orderedInsertion_diagonal` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24651`
            ★ `trace_diagonal_insertions` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24666`
            ★ `trace_identity_diagonal_insertions` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24680`
            ★ `product_integral_abs_le_of_even_moments` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24058`
            ★ `columnBernsteinMoment_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24977`
            ★ `returnColumnEvenMoment_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24982`
            ★ `diagonalErrorEvenMoment_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25073`
            ★ `even_power_average_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24029`
            ★ `three_sum_even_power_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24038`
            ★ `columnErrorLeafPart_even_moment_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24918`
            ★ `rowRepeatColumnError_even_moment_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:24991`
            ★ `zeroErrorValue_even_moment_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25084`
            ★ `zeroError_product_integral_abs_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25106`
            ★ `zeroError_diagonal_trace_integral_abs_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25131`
            ★ `zero_degree_pathInsertion_trace_integral_abs_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25294`
            ★ `diagonalErrorEvenMoment_le_geometric` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25391`
            ★ `zero_degree_pathInsertion_geometric_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25447`
            ★ `sqrt_power_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28138`
            ★ `diagonalErrorMomentRate_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:25343`
            ★ `zero_pathInsertionPiece_raw_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28144`
            ★ `zero_pathInsertionPiece_trace_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28171`
            ★ `zero_category_trace_sum_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28206`
            ★ `integral_centeredInsertion_eq_piece_integrals` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28251`
            ★ `insertionChoices_partition_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28272`
            ★ `centeredInsertion_trace_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28295`
            ★ `shift_weight_spectral_loss` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28475`
            ★ `renewalSource_spectral_loss` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28486`
            ★ `abs_renewalSourceWeight` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18308`
            ★ `weighted_renewalSource_trace_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28546`
            ★ `renewalSource_card_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18267`
            ★ `renewal_operator_power_trace_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28591`
            ★ `confMatrix_trace_moment_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28655`
            ★ `eventually_confMatrix_trace_geometric` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:28941`
            ★ `polylogNegligible_inv_dimension` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17890`
            · `confTraceFloor` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29084`
            ★ `integrable_sampleCovariance_trace_polynomial` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16072`
            ★ `spectralAux0093` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:5226`
            ★ `confPoly_trace_shift_eq_sum` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29098`
            ★ `spectralAux0018` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:3662`
            ★ `spectralAux0088` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:4599`
            ★ `spectralAux0032` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:4999`
            ★ `confPoly_even_lower_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29087`
            ★ `confPoly_trace_shift_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29108`
            ★ `confPoly_trace_detects_lower_outlier` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29118`
            ★ `sampleCovariance_lower_tail_le_confTrace` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29142`
            ★ `sampleCovariance_lower_tail_le_geometric_of_confTrace_bound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29177`
            ★ `eventually_bounded_covariance_lower_polynomial_tail` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29236`
            ★ `ae_eventually_notMem_of_inverse_square_tail` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29313`
            ★ `ae_bounded_covariance_lower_exclusion_fixed_eps` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29339`
          ★ `ae_bounded_covariance_lower_exclusion` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29370`
            ★ `lower_edge_inverse_aspect_identity` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29449`
            ★ `spectralAux0060` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:3872`
            ★ `spectralAux0092` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:4012`
            ★ `spectralAux0104` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:4132`
            ★ `spectralAux0103` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:4247`
            ★ `spectralAux0025` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:4362`
            ★ `spectralAux0082` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6127`
            ★ `spectralAux0097` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6630`
            ★ `lowerEdge_transpose` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29417`
          ★ `ae_bounded_covariance_lower_exclusion_large_aspect` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29456`
        ★ `ae_bounded_covariance_lower_exclusion_of_aspect_ne_one` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29505`
        ★ `nat_self_ratio_tendsto_one` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29536`
        ★ `finite_array_iid` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17492`
        ★ `one_le_fixedHeadBound` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17200`
          ★ `fixedHeadTransform_abs_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17475`
        ★ `fixedHeadArray_abs_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17584`
      ★ `exists_fixedHeadArray_lower_norm_bounds` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29543`
        · `fixedTailTransform` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17451`
      · `fixedTailArray` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17539`
          · `fixedCenteredTail` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17276`
        · `fixedTailVariance` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17279`
      · `fixedTailSigma` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17282`
          · `fixedNormalizedTailTransform` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17454`
        · `fixedNormalizedTailArray` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17543`
          · `fixedNormalizedTail` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17285`
        ★ `fixedNormalizedTailArray_reference` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17580`
            ★ `memLp_four_of_integrable_abs_four` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17288`
            ★ `fixedHeadClip_memLp` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17294`
          ★ `fixedCenteredTail_mean_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17318`
        ★ `fixedNormalizedTail_mean_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17419`
            ★ `fixedTailVariance_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17310`
          ★ `fixedTailSigma_sq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17314`
        ★ `fixedNormalizedTail_second_one` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17426`
            ★ `fixedCenteredTail_memLp_four` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17304`
          ★ `fixedNormalizedTail_memLp_four` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17406`
        ★ `fixedNormalizedTail_integrable_fourth` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17414`
            ★ `fixedTailTransform_measurable` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17461`
          ★ `fixedNormalizedTailTransform_measurable` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17465`
        ★ `fixedNormalizedTailArray_measurable` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17551`
        ★ `fixedNormalizedTailArray_iid` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17561`
        ★ `fixedTailArray_scale` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17661`
          ★ `identDistrib_ae_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17516`
            ★ `fixedTailTransform_reference` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17472`
          ★ `fixedTailArray_law` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17573`
          ★ `fixedCenteredTail_ae_zero_of_sigma_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17378`
        ★ `fixedTailArray_ae_zero_of_sigma_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17618`
      ★ `ae_fixedTailArray_rowNormalize_norm_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17669`
        · `fixedThresholdRowError` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29596`
        · `fixedThresholdGramError` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29600`
            ★ `fixedTail_square_identity` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17328`
          ★ `fixedTailVariance_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17338`
        ★ `fixed_tail_variance_sigma_tendsto_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17364`
      ★ `fixedThresholdGramError_tendsto_zero` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29610`
        ★ `fixedThresholdRowError_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29604`
          ★ `fixed_threshold_array_decomposition` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29624`
        ★ `fixed_threshold_normalized_difference` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29632`
      ★ `fixed_threshold_gram_distance_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29643`
            ◆ `sortedEigenvalues` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:11`  _(also used by 22: fischer_inequality, rectangular_singularValues_weyl_upper, sortedEigenvalues_le_of_add_posSemidef, …)_
            ◆ `eigenSubspaceLe` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:16`  _(also used by 13: rectangular_singularValues_weyl_upper, sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality, …)_
            ◆ `eigenSubspaceGt` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:23`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
            · `finrank_eigenSubspaceLe` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:435`  _(also used by 5: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality, orthogonal_eigen_family_card_le, …)_
            · `sortedEigenvalues_mono` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:41`  _(also used by 4: wedin_sin_theta, sortedEigenvalues_zero_le_eigenvalue, eigenvalue_le_sortedEigenvalues_last, …)_
            · `sortedEigenvalues_lt_card_le_sorted` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:70`
            · `sortedEigenvalues_lt_card_eigen_le_sorted` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:79`  _(also used by 3: rectangular_singularValues_weyl_upper, sortedEigenvalues_le_of_add_posSemidef, wedin_sin_theta)_
            · `finrank_eigenSubspaceGt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:479`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
            · `card_sorted_le_eq_card_eigen_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:106`
            · `card_eigen_le_of_sorted_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:128`  _(also used by 2: rectangular_singularValues_weyl_upper, wedin_sin_theta)_
            · `card_eigen_gt_ge_of_sorted_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:148`  _(also used by 1: sortedEigenvalues_le_of_add_posSemidef)_
            · `exists_ne_zero_mem_inf_of_finrank_lt_add` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:830`  _(also used by 1: sortedEigenvalues_le_of_add_posSemidef)_
            · `toEuclideanLin_eigenvectorBasis` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:201`  _(also used by 3: eigenvalues_lt_neg_singularValue_card_le, wedin_sin_theta, norm_weighted_resolvent_le)_
            · `toEuclideanLin_sum_repr` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:208`  _(also used by 2: eigenvector_mem_eigenSubspaceLe, toEuclideanLin_sub_smul_eq_sum_eigen_sub)_
            · `hermitian_rayleigh_eq_sum_eigen` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:226`  _(also used by 1: topEigenvalue_nonneg_and_rayleigh_bound)_
            · `orthonormalBasis_norm_sq_eq_sum_repr_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:259`  _(also used by 5: col_energy_eq_off_energy, off_target_energy_eq_one_sub_single_coeff_sq, gaussian_krr_empirical_prediction_risk, …)_
            · `hermitian_rayleigh_le_of_support_eigen_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:415`
            · `eigenSubspaceLe_coeff_zero_of_lt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:448`  _(also used by 1: proj_coeff_zero_of_mem)_
            · `eigenSubspaceLe_rayleigh_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:470`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
            · `abs_rayleigh_le_l2_opNorm` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:162`  _(also used by 6: abs_quadratic_le_opNorm_mul_norm_sq, sortedEigenvalues_zero_le_rayleigh, rayleigh_le_sortedEigenvalues_last, …)_
            · `inner_self_op_le_l2_opNorm_mul_norm_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:187`  _(also used by 3: posDef_sub_of_topEigenvalue_lt, norm_weighted_resolvent_le, norm_resolvent_le_inv_gap)_
            · `hermitian_rayleigh_gt_of_support_eigen_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:514`
            · `eigenSubspaceGt_coeff_zero_of_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:492`
            · `eigenSubspaceGt_rayleigh_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:563`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
            · `weyl_sorted_upper` — lemma · `Statlib/HighDim/SpectralPerturbation/Weyl.lean:112`
          ★ `weyl_sorted` — theorem · `Statlib/HighDim/SpectralPerturbation/Weyl.lean:176`  _(also used by 4: rectangular_singularValues_weyl_upper, wedin_sin_theta, exists_perturbed_unit_eigenvector_near, …)_
        ★ `sorted_eigenvalue_perturbation` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:16668`
      ★ `lowerEdge_perturbation` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29426`  _(also used by 1: abs_lowerEdgeEigenvalue_sub_le)_
    ★ `ae_original_covariance_lower_exclusion` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29686`
  ★ `ae_bai_yin_lower_exclusion` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29729`
      ◆ `empiricalSpectralMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SpectralMeasure.lean:43`  _(also used by 18: sampleCovariance_support_47, normalizedLOO_mean_bias, row0_trace_identity, …)_
        ◆ `mpLowerEdge` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:56`  _(also used by 17: mpSqrtBranchAsymptotic, mpMeasure_cdf_holder_half_step_26, mpMeasure_cdf_holder_half_step_29, …)_
        ◆ `mpUpperEdge` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:62`  _(also used by 21: mpSqrtBranchAsymptotic, mpMeasure_cdf_holder_half_step_29, mpMeasure_cdf_holder_half_step_31, …)_
          ◆ `mpDensity` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:71`  _(also used by 5: mpMeasure_compl_Icc_eq_zero, integral_mp_continuous_density, integral_mpMeasure_eq_atom_add_density, …)_
        ◆ `mpMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:89`  _(also used by 19: mpMeasure_exists_compact_support, mpMeasure_cdf_holder_half_step_24, mpMeasure_cdf_holder_half_step_27, …)_
        ★ `mpMeasure_isProbabilityMeasure` — theorem · `Statlib/RandomMatrix/MeasuresAreProbability.lean:138`  _(also used by 5: mpMeasure_cdf_holder_half_step_28, mpMeasure_stieltjes_stability, integral_mpMeasure_eq_atom_add_density, …)_
          ◆ `IsIID` — def · `Statlib/StatFoundation/Vocabulary/Independence.lean:15`  _(also used by 4: isIID_isExchangeable, ae_sampleCovariance_bulk_norm_limits, ae_tendsto_topEigenvalue, …)_
          ▣ `HasZeroMean` — structure · `Statlib/HighDim/Vocabulary/RandomMatrix.lean:62`  _(also used by 10: matrix_integral_eq_zero_of_hasZeroMean, single_exp_integral_le_quadratic_matrix, single_trace_exp_integral_le_quadratic, …)_
        ▣ `SampleCovarianceIID` — structure · `Statlib/RandomMatrix/Vocabulary/Ensemble.lean:84`  _(also used by 19: sampleCovariance_support_17, sampleCovariance_support_20, sampleCovariance_support_36, …)_
          ◆ `stieltjesTransform` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:48`  _(also used by 15: sampleCovariance_support_47, normalizedLOO_mean_bias, row0_trace_identity, …)_
            ★ `stieltjesTransform_bound` — theorem · `Statlib/RandomMatrix/StieltjesTransformBound.lean:20`  _(also used by 1: sampleCovSceRateOfVariance)_
            ★ `resolventTrace_eq_eigenvalueSum_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:535`
            ★ `normalizedDirac_stieltjes_eq_sum_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:654`
            ★ `empiricalStieltjes_eq_trace_and_isUnit_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:694`  _(also used by 1: stieltjesTransform_empiricalSpectralMeasure_eq_trace)_
          ★ `sampleCovariance_stieltjes_regular_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:782`
          ◆ `leaveOneOutQuadraticForm` — def · `Statlib/RandomMatrix/SampleCovariance/ResolventEfronSteinBound.lean:35`  _(also used by 9: normalizedLOO, sampleCovRowsRegularity, sampleCovariance_support_40, …)_
            ◆ `mpSelfConsistentEquation` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:103`  _(also used by 1: mpMeasure_stieltjes_stability)_
        ◆ `mpDensity` — private def · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturRegularity.lean:338`  _(also used by 12: mpMeasure_cdf_holder_half_step_24, mpMeasure_cdf_holder_half_step_25, mpMeasure_cdf_holder_half_step_26, …)_
            ★ `tan_half_angle_integral` — theorem · `Statlib/RandomMatrix/MPSceLemmas.lean:1616`
            ★ `rationalIntegral_quadratic` — theorem · `Statlib/RandomMatrix/MPSceLemmas.lean:933`
            ★ `lowerHalfPlane_branch` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12957`
            ★ `mpIntegral_branch` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:12986`
            ★ `mpIntegral_eval` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:13001`
            ★ `mpClosedForm_satisfies_SCE` — theorem · `Statlib/RandomMatrix/MPSceLemmas.lean:1580`
            ★ `mpMeasure_stieltjesTransform_satisfies_SCE` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:13032`  _(also used by 1: mpMeasure_stieltjes_stability)_
            ★ `mpSCE_unique_root` — theorem · `Statlib/RandomMatrix/MPSceLemmas.lean:519`
          ★ `tendsto_integral_stieltjesTransform_sampleCovariance` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:14183`
            ★ `psd_complexification_quadraticForm_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:143`
            ★ `norm_quadraticResolvent_fraction_le_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:217`
            ★ `measurable_deletedRow_resolvent_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:19`
            ★ `integrable_condExp_residual_sq_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:120`
          ★ `leaveOneOut_ratio_regular_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:348`
            ★ `iIndepFun_rows_of_entries_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:452`
            ★ `norm_stieltjes_rowReplacement_le_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:726`  _(also used by 1: norm_stieltjesTransform_rankOne_sub_rankOne_le)_
            ★ `mcdiarmid_meas_ge_le_exp` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/mcdiarmid_meas_ge_le_exp.lean:9`  _(also used by 3: empirical_process_bounded_difference, rademacher_generalization_bound, finite_class_one_sided_deviation_tail_from_good_empirical_signed_rademacher_profile)_
            ★ `sampleCovariance_stieltjesTransform_concentration` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:929`
            ★ `sampleCovariance_stieltjes_concentration_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1272`
            ★ `sampleCovariance_stieltjes_tail_regular_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1300`
          ★ `sampleCovariance_stieltjes_tail_summable_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1348`
            ★ `ae_eventually_notMem_of_finite_sum_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1453`
          ★ `ae_tendsto_centered_countable_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1465`
          ★ `tendsto_stieltjes_of_dense_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1538`  _(also used by 1: tendsto_stieltjesTransform_of_dense)_
          ★ `mpMeasure_compact_interval_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1688`  _(also used by 1: mpMeasure_exists_compact_support)_
            ★ `stieltjesTransform_tightness` — theorem · `Statlib/RandomMatrix/StieltjesAnalysis.lean:1555`
            ★ `stieltjesTransform_inversion_weak` — theorem · `Statlib/RandomMatrix/StieltjesAnalysis.lean:939`
            ★ `stieltjesTransform_injective` — theorem · `Statlib/RandomMatrix/StieltjesAnalysis.lean:2223`
          ★ `stieltjesTransform_continuity_compact` — theorem · `Statlib/RandomMatrix/StieltjesAnalysis.lean:3240`
        ★ `marchenko_pastur_convergence` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1784`  _(also used by 1: ae_sampleCovariance_bulk_norm_limits)_
      ★ `spectralAux0005` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:259`
      ★ `aspectRatio_posNat` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6798`
      ★ `spectralAux0041` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:2295`
      ★ `exists_eigenvalue_of_esd_pos` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6776`
    ★ `ae_norm_eventually_ge` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6837`
      ★ `spectralAux0014` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:2434`
        ★ `spectralAux0027` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:4548`
      ★ `lowerEdge_le_of_positive_eigenvalue` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6737`
    ★ `ae_lowerEdge_eventually_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6818`
    ★ `lowerEdge_nonneg` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6721`
  ★ `ae_bai_yin_of_exclusion` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6902`
★ `SampleCovariance.ae_tendsto_norm_and_lowerEdgeEigenvalue` — theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:29771` **← headline**

> Closure has 1395 declarations — diagram omitted (cap 60).
