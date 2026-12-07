# Proof narrative — Wigner.norm_tail_le_and_ae_tendsto_norm

Root: **Wigner.norm_tail_le_and_ae_tendsto_norm** (theorem) `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:6157` · topic `RandomMatrix`
Closure: 188 declarations across 14 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ▣ `HasZeroMean` — structure · `Statlib/HighDim/Vocabulary/RandomMatrix.lean:62`  _(also used by 10: matrix_integral_eq_zero_of_hasZeroMean, single_exp_integral_le_quadratic_matrix, single_trace_exp_integral_le_quadratic, …)_
  ▣ `WignerSymmetric` — structure · `Statlib/RandomMatrix/Vocabulary/Ensemble.lean:52`  _(also used by 12: wigner_empirical_moment_converges, wigner_empirical_moment_variance_le, exists_trace_even_moment_le, …)_
  ◆ `normalizedMatrix` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:15`  _(also used by 15: matrix, matrix_isHermitian, integral_pow_empiricalMeasure_eq_trace, …)_
          ◆ `IsCyclicallyClosed` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:26`
          ◆ `HasCanonicalLabeling` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:34`
            ◆ `cyclicPairMultiplicity` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:20`
          ◆ `HasNoSingletonEdge` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:42`
      ◆ `IsWalkPattern` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:48`  _(also used by 6: return_after_closed_gap, dyck_interval_closes, DyckInterval.return_target_eq, …)_
      ◆ `AdmissibleWalk` — private abbrev · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1622`
          ★ `spectralAux0089` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2536`
        ★ `spectralAux0074` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:3214`
            ◆ `AugmentedRecord` — private abbrev · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:97`
            ★ `augmentedRecord_card` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:103`
            ★ `augmentedRecord_card_le` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:114`
          ★ `walk_count_of_augmented_encoding` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:136`
            ◆ `walkPair` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:58`  _(also used by 5: nonexception_tree, nonexception_ne, return_after_closed_gap, …)_
            ◆ `walkTree` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:67`  _(also used by 1: nonexception_tree)_
            ◆ `walkThird` — private abbrev · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:79`
            ◆ `walkExc` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:85`  _(also used by 8: nonexception_tree, nonexception_ne, return_after_closed_gap, …)_
            ★ `spectralAux0054` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:174`  _(also used by 1: return_after_closed_gap)_
            ★ `spectralAux0002` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:434`
            ◆ `IsDiscovery` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:838`  _(also used by 6: return_after_closed_gap, dyck_interval_closes, DyckInterval.transfer, …)_
            · `discoveryWord` — private noncomputable def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1192`  _(also used by 5: DyckInterval.transfer, DyckInterval.return_target_eq, DyckGaps.matched_return_target_eq, …)_
            ◆ `vertexAt` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1340`  _(also used by 1: DyckGaps.return_sources)_
            ◆ `reduceHead` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1181`
            ◆ `reduceIndices` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1188`
            ◆ `returnIndices` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1337`
            ◆ `returnTime` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1343`
            · `returnEndpoint` — private noncomputable def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1348`
            ◆ `blockStart` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1372`
            ◆ `blockStop` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1377`
          · `encodeWalk` — private noncomputable def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1625`
            ★ `blockStart_le_stop` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1394`
            ★ `blockStop_le` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1387`
            ▣ `DyckInterval` — private inductive · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1094`  _(also used by 4: DyckInterval.ordered, dyck_interval_closes, DyckInterval.transfer, …)_
            ▣ `DyckGaps` — private inductive · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1210`  _(also used by 6: DyckGaps.ordered, DyckGaps.mem_bounds, DyckGaps.increasing, …)_
            ★ `discoveryWord_true_iff` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1197`  _(also used by 1: DyckInterval.transfer)_
            ★ `discoveryWord_false_iff` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1203`  _(also used by 2: DyckInterval.transfer, DyckGaps.closed_before_return)_
            ★ `DyckGaps.prepend` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1217`
            ★ `reduced_interval_gaps` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1255`
            ◆ `prefixLabels` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1458`
            ★ `prior_lt_fresh` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:391`  _(also used by 1: return_after_closed_gap)_
            ★ `canonical_discovery_prefix_eq_range` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1462`
            ★ `canonical_discovery_label_eq_prefix_card` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1486`
            ★ `canonical_discovery_labels_eq_of_prefix` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1495`
            ★ `walk_discovery_labels_eq_of_prefix` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1519`
            ★ `block_eq_of_surviving_returns` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1810`
            ◆ `pendingEdges` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:942`
            ◆ `pairGraph` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1963`
            ◆ `indexTrace` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2132`  _(also used by 1: DyckGaps.return_sources)_
            ◆ `traceWalk` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1997`
            · `returnTrace` — private noncomputable def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2143`
            ★ `returnIndices_mem_bounds` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1356`
            · `returnStep` — private noncomputable def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2191`
            ★ `vertexAt_of_le` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1352`  _(also used by 1: DyckGaps.return_sources)_
            ★ `returnTrace_source` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2220`
            ★ `returnTrace_target` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2233`
            ★ `returnStep_isReturn` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2207`
            ★ `pair_has_upper_endpoint` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:844`
            ★ `tree_edge_has_discovery` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:870`  _(also used by 1: return_after_closed_gap)_
            ★ `pair_target_occurs` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:851`
            ★ `discovery_precedes_return` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:929`  _(also used by 1: return_after_closed_gap)_
            ★ `spectralAux0105` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:672`
            ★ `return_edges_injective` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:904`  _(also used by 1: return_after_closed_gap)_
            ★ `discovery_edges_injective` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:859`
            ★ `return_edge_mem_pending` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:948`
            ★ `return_edge_mem_pending_of_closed_discoveries` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:979`
            ★ `reduceIndices_reduced` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1301`
            ★ `reduced_return_mem_pending` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1911`
            ★ `returnTrace_adj` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2243`
            ★ `isAcyclic_of_unique_lower_neighbor` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1935`
            ★ `pairGraph_isAcyclic` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1968`
            ★ `pendingEdges_isAcyclic` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1987`
            ★ `traceWalk_edges` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2005`
            ★ `traceWalk_isTrail` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2022`
            ★ `walkPair_eq_of_edge_eq` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2044`
            ★ `return_trace_isPath` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2055`
            ★ `returnStep_injective` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2198`
            ★ `returnTrace_isPath` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2273`
            ★ `indexTrace_cons_succ` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2137`  _(also used by 1: DyckGaps.return_sources)_
            ★ `indexTrace_last` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2288`
            ★ `returnTrace_end` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2303`
            ★ `indexTrace_certificate` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2335`
            ★ `traceWalk_support` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2014`
            ★ `trace_unique_of_forest` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2029`
            ★ `mem_return_prefix` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2309`
            ★ `reduced_return_in_returnIndices` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2327`
            ★ `surviving_return_targets_eq_of_endpoint` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2353`
            ★ `pendingEdges_eq_of_prefix` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2087`
            ★ `block_eq_of_endpoint` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2400`
            ★ `block_no_exception` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1420`
            ★ `blockStart_zero` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1381`
            ★ `canonical_start_zero` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2432`
            ★ `blockStop_castSucc` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1416`
            ★ `blockStart_succ` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1411`
            ★ `blockStop_last` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1384`
            ★ `walk_eq_of_block_records` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2441`
            ★ `encodeWalk_exc_eq` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1635`
            ★ `isDiscovery_of_val_eq_zero` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1544`
            ★ `discovery_not_exception_of_pos` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1550`
            ★ `discovery_iff_of_record` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1577`
            ★ `discoveryWord_eq_of_record` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1598`
            ★ `encodeWalk_discovery_eq` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1640`
            ★ `encodeWalk_word_eq` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1674`
            ★ `ordered_endpoints_eq` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1647`
            ★ `encodeWalk_exception_endpoints_eq` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1664`
            ★ `encodeWalk_interval_endpoints_eq` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1681`
          ★ `encodeWalk_injective` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2495`
        ★ `admissible_walk_count_le` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:2506`
      ★ `canonical_walk_count_le` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:3258`
    ★ `canonical_walk_count` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:3287`  _(also used by 1: exists_trace_even_moment_le)_
        ★ `normalizedMatrix_eq_smul` — theorem · `Statlib/RandomMatrix/Wigner.lean:28`
      ★ `normalizedMatrix_ae_eq` — theorem · `Statlib/RandomMatrix/Wigner.lean:38`
    ★ `normalizedMatrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:19`  _(also used by 10: topEigenvalue_le_norm, empirical_even_moment_le_of_norm_le, ae_base_matrix_measurable_and_laws, …)_
      ★ `spectralAux0094` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:3317`
          ★ `spectralAux0007` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:3584`
        ★ `spectralAux0049` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:3961`
      ★ `spectralAux0069` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:4062`
    ★ `bounded_trace_moment_estimate` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:4243`  _(also used by 1: exists_trace_even_moment_le)_
            ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
            ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
          ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
      ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 113: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
        · `trace_pow_mul_comm` — lemma · `Statlib/HighDim/MatrixAnalysis/LiebThirring.lean:183`  _(also used by 3: sandwich_trace_pow, cfc_sqrt_sandwich_trace_pow, integer_lieb_thirring_of_diagonal_left_kernel)_
      ★ `spectralAux0100` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:5439`
    ★ `spectralAux0052` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:5507`
    ★ `spectralAux0023` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:5841`
      ◆ `empiricalSpectralMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SpectralMeasure.lean:43`  _(also used by 27: spectralAux0005, spectralAux0014, exists_eigenvalue_of_esd_pos, …)_
      ◆ `empiricalMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:26`  _(also used by 12: integral_pow_empiricalMeasure_eq_trace, wigner_empirical_moment_converges, wigner_empirical_moment_variance_le, …)_
      ◆ `semicircleDensity` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:35`  _(also used by 2: integral_inv_sub_semicircleMeasure, semicircle_even_moment_le)_
      ◆ `semicircleMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:44`  _(also used by 14: stieltjesTransform_semicircleMeasure_eq_tsum_catalan, semicircleMeasure_moment_catalan, wigner_empirical_moment_converges, …)_
      ★ `semicircleMeasure_isProbabilityMeasure` — theorem · `Statlib/RandomMatrix/MeasuresAreProbability.lean:20`  _(also used by 11: stieltjesTransform_semicircleMeasure_eq_tsum_catalan, semicircleMeasure_moment_catalan, semicircle_cauchyTransform_properties, …)_
            ◆ `spectralMoment` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:69`
          ★ `empiricalSpectralMeasure_moment_eq` — theorem · `Statlib/RandomMatrix/SpectralMoment.lean:126`  _(also used by 1: integral_pow_empiricalMeasure_eq_trace)_
          ★ `spectralMoment_eq_trace_div_n` — theorem · `Statlib/RandomMatrix/SpectralMoment.lean:22`  _(also used by 1: integral_pow_empiricalMeasure_eq_trace)_
          ★ `trace_pow_eq_closed_walk_sum` — private theorem · `Statlib/RandomMatrix/Wigner.lean:61`
          ★ `integrable_abs_walk_sum_pow` — private theorem · `Statlib/RandomMatrix/Wigner.lean:358`
      ★ `wigner_empirical_moment_properties` — private theorem · `Statlib/RandomMatrix/Wigner.lean:502`
            ◆ `catalanCk` — private def · `Statlib/RandomMatrix/SemicircleMoments.lean:16`
          ★ `catalanCk_eq_natCast` — private theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1036`  _(also used by 1: stieltjesTransform_semicircleMeasure_eq_tsum_catalan)_
            ◆ `stieltjesTransform` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:48`  _(also used by 30: sampleCovariance_support_47, normalizedLOO_mean_bias, row0_trace_identity, …)_
          ★ `semicircle_moments_aux` — private theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:23`  _(also used by 1: stieltjesTransform_semicircleMeasure_eq_tsum_catalan)_
        ★ `integral_pow_even_semicircleMeasure` — theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1046`  _(also used by 2: semicircleMeasure_moment_catalan, semicircle_even_moment_le)_
        ★ `integral_pow_odd_semicircleMeasure` — theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1051`  _(also used by 1: semicircleMeasure_moment_catalan)_
        ★ `closed_walk_vertices_le_of_no_singleton` — private theorem · `Statlib/RandomMatrix/Wigner.lean:658`
        ★ `no_singleton_walk_count_le` — private theorem · `Statlib/RandomMatrix/Wigner.lean:804`
        ★ `lower_order_walk_count_le` — private theorem · `Statlib/RandomMatrix/Wigner.lean:979`
        ★ `paired_tree_walk_expectation` — private theorem · `Statlib/RandomMatrix/Wigner.lean:1075`
            ★ `plane_tree_degree_sequences_card` — private theorem · `Statlib/RandomMatrix/Wigner.lean:1394`
            ★ `canonical_tree_walk_parent_properties` — private theorem · `Statlib/RandomMatrix/Wigner.lean:2052`
            ★ `canonical_tree_walk_first_entry` — private theorem · `Statlib/RandomMatrix/Wigner.lean:2227`
            ★ `canonical_tree_walk_entry_predecessor` — private theorem · `Statlib/RandomMatrix/Wigner.lean:2514`
            ★ `canonical_tree_walk_return_to_parent` — private theorem · `Statlib/RandomMatrix/Wigner.lean:2636`
            ★ `canonical_tree_walk_parent_step` — private theorem · `Statlib/RandomMatrix/Wigner.lean:3236`
            ★ `canonical_tree_walk_eq_of_degrees` — private theorem · `Statlib/RandomMatrix/Wigner.lean:3463`
            ★ `canonical_tree_walk_degree_injection` — private theorem · `Statlib/RandomMatrix/Wigner.lean:3884`
            ★ `ordered_tree_contour_edge_multiplicity` — private theorem · `Statlib/RandomMatrix/Wigner.lean:4145`
            ★ `exists_canonical_tree_contour` — private theorem · `Statlib/RandomMatrix/Wigner.lean:4442`
            ★ `exists_tree_walk_of_degree_sequence` — private theorem · `Statlib/RandomMatrix/Wigner.lean:5087`
            ★ `canonical_tree_walk_count_eq_degree_count` — private theorem · `Statlib/RandomMatrix/Wigner.lean:5523`
            ★ `canonical_tree_walk_count_centralBinom` — private theorem · `Statlib/RandomMatrix/Wigner.lean:5936`
            ★ `canonical_tree_walk_count_eq_degree_count_aux` — private theorem · `Statlib/RandomMatrix/Wigner.lean:6228`
            ★ `canonical_tree_walk_count` — private theorem · `Statlib/RandomMatrix/Wigner.lean:6268`
          ★ `paired_tree_walk_count_on_range` — private theorem · `Statlib/RandomMatrix/Wigner.lean:6434`
        ★ `paired_tree_walk_count` — private theorem · `Statlib/RandomMatrix/Wigner.lean:6832`
      ★ `expected_wigner_moments_tendsto_aux` — private theorem · `Statlib/RandomMatrix/Wigner.lean:7189`  _(also used by 1: wigner_empirical_moment_converges)_
          ★ `empirical_moment_variance_walk_expansion` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8020`
          ★ `integrable_walk_product` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8210`
          ★ `walk_covariance_abs_le` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8392`
          ★ `singleton_edge_walk_covariance_zero` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8572`
          ★ `disjoint_edge_walk_covariance_zero` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8725`
            ★ `shared_edge_walk_pair_vertices_le_edges` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8851`
            ★ `shared_edge_walk_pair_tree_contradiction` — private theorem · `Statlib/RandomMatrix/Wigner.lean:9323`
            ★ `shared_edge_walk_pair_vertices_le` — private theorem · `Statlib/RandomMatrix/Wigner.lean:10043`
          ★ `shared_edge_walk_pair_count_le` — private theorem · `Statlib/RandomMatrix/Wigner.lean:10208`
        ★ `wigner_moment_variance_bound_high_order` — private theorem · `Statlib/RandomMatrix/Wigner.lean:10392`
      ★ `wigner_moment_variance_uniform_aux` — private theorem · `Statlib/RandomMatrix/Wigner.lean:10767`  _(also used by 1: wigner_empirical_moment_variance_le)_
        · `meas_ge_le_ofReal_integral_div` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:26`  _(also used by 2: gaussian_quadraticForm_fourth_moment_and_tail, independent_hilbert_exponential_tail)_
      ★ `ae_moments_tendsto_of_variance_bound` — private theorem · `Statlib/RandomMatrix/Wigner.lean:11091`
      ★ `integrable_pow_wigner_empiricalMeasure` — private theorem · `Statlib/RandomMatrix/Wigner.lean:11245`
        · `measReal_ge_le_integral_div` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:10`
        · `integral_eq_lintegral_toReal_of_nonneg` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:56`  _(also used by 5: kernel_density_l1_error_concentration, integratedSquaredError_eq_norm_toLp_sub_sq, klDiv_conditional_pi_chain_step_3, …)_
        ★ `semicircle_eq_of_moments` — theorem · `Statlib/RandomMatrix/Wigner.lean:11280`
      ★ `tendsto_semicircle_of_moments` — theorem · `Statlib/RandomMatrix/Wigner.lean:11562`
    ★ `wigner_semicircle_convergence` — theorem · `Statlib/RandomMatrix/Wigner.lean:12120`  _(also used by 2: ae_tendsto_base_topEigenvalue, ae_wigner_bulk_norm_and_gaussian_norm_limits)_
    ★ `spectralAux0039` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:5935`
  ★ `furedi_komlos_bound_manual` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:6074`
★ `Wigner.norm_tail_le_and_ae_tendsto_norm` — theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:6157` **← headline**

> Closure has 188 declarations — diagram omitted (cap 60).
