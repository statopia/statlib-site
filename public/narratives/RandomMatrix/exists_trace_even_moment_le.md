# Proof narrative — exists_trace_even_moment_le

Root: **exists_trace_even_moment_le** (theorem) `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:6188` · topic `RandomMatrix`
Closure: 120 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ▣ `HasZeroMean` — structure · `Statlib/HighDim/Vocabulary/RandomMatrix.lean:62`  _(also used by 10: matrix_integral_eq_zero_of_hasZeroMean, single_exp_integral_le_quadratic_matrix, single_trace_exp_integral_le_quadratic, …)_
  ▣ `WignerSymmetric` — structure · `Statlib/RandomMatrix/Vocabulary/Ensemble.lean:52`  _(also used by 15: wigner_empirical_moment_converges, wigner_empirical_moment_variance_le, wigner_semicircle_convergence, …)_
  ◆ `normalizedMatrix` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:15`  _(also used by 20: empiricalMeasure, matrix, matrix_isHermitian, …)_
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
  ★ `canonical_walk_count` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:3287`  _(also used by 1: furedi_komlos_bound_manual)_
      ★ `normalizedMatrix_eq_smul` — theorem · `Statlib/RandomMatrix/Wigner.lean:28`
    ★ `normalizedMatrix_ae_eq` — theorem · `Statlib/RandomMatrix/Wigner.lean:38`
    ★ `normalizedMatrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:19`  _(also used by 15: empiricalMeasure, wigner_empirical_moment_properties, integrable_pow_wigner_empiricalMeasure, …)_
    ★ `spectralAux0094` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:3317`
        ★ `spectralAux0007` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:3584`
      ★ `spectralAux0049` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:3961`
    ★ `spectralAux0069` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:4062`
  ★ `bounded_trace_moment_estimate` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:4243`  _(also used by 1: furedi_komlos_bound_manual)_
★ `exists_trace_even_moment_le` — theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:6188` **← headline**

> Closure has 120 declarations — diagram omitted (cap 60).
