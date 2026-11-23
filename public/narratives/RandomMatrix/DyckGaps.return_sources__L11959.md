# Proof narrative — DyckGaps.return_sources

Root: **DyckGaps.return_sources** (private theorem) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11959` · topic `RandomMatrix`
Closure: 32 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `IsCyclicallyClosed` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6972`  _(also used by 19: spectralAux0089, zero_defect_tree_structure, exists_injective_walk_factor, …)_
    ◆ `HasCanonicalLabeling` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6980`  _(also used by 36: spectralAux0007, spectralAux0089, zero_defect_tree_structure, …)_
      ◆ `cyclicPairMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6966`  _(also used by 14: spectralAux0089, zero_defect_tree_structure, exists_injective_walk_factor, …)_
    ◆ `HasNoSingletonEdge` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6988`  _(also used by 15: spectralAux0007, spectralAux0089, zero_defect_tree_structure, …)_
  ◆ `IsWalkPattern` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6994`  _(also used by 38: spectralAux0007, zero_defect_up_is_new, zero_defect_up_targets_injective, …)_
    ◆ `IsDiscovery` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10543`  _(also used by 32: discovery_edges_injective, return_edge_mem_pending, return_edge_mem_pending_of_closed_discoveries, …)_
    ▣ `DyckInterval` — private inductive · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10799`  _(also used by 4: DyckInterval.ordered, DyckGaps.prepend, DyckInterval.transfer, …)_
  ▣ `DyckGaps` — private inductive · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10915`  _(also used by 8: DyckGaps.prepend, DyckGaps.ordered, DyckGaps.mem_bounds, …)_
    ◆ `walkPair` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7004`  _(also used by 28: immediate_return, discovery_edges_injective, pendingEdges, …)_
    ◆ `walkTree` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7013`  _(also used by 15: immediate_return, pendingEdges, return_edge_mem_pending, …)_
    ◆ `walkThird` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7025`
  ◆ `walkExc` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7031`  _(also used by 38: immediate_return, pendingEdges, return_edge_mem_pending, …)_
  · `discoveryWord` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10897`  _(also used by 40: discoveryWord_true_iff, discoveryWord_false_iff, reduced_interval_gaps, …)_
  ◆ `vertexAt` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11045`  _(also used by 10: returnEndpoint, dyck_gaps_final_vertex, returnEndpoint_eq_of_old_endpoint, …)_
  ◆ `indexTrace` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11943`  _(also used by 5: returnTrace, returnTrace_target, indexTrace_last, …)_
      ★ `prior_lt_fresh` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10043`  _(also used by 5: immediate_return, canonical_discovery_prefix_eq_range, discovery_not_exception_of_pos, …)_
      ★ `nonexception_tree` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10716`
      ★ `nonexception_ne` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10722`
        ★ `pair_has_upper_endpoint` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10549`
      ★ `tree_edge_has_discovery` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10575`  _(also used by 2: return_edge_mem_pending_of_closed_discoveries, discovery_not_exception_of_pos)_
        ★ `pair_target_occurs` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10556`  _(also used by 1: discovery_edges_injective)_
      ★ `discovery_precedes_return` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10634`  _(also used by 1: return_edge_mem_pending_of_closed_discoveries)_
      ★ `spectralAux0054` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9826`  _(also used by 2: immediate_return, pendingEdges_isAcyclic)_
          ★ `spectralAux0002` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10139`  _(also used by 3: encodeWalk, encodeWalk_exception_endpoints_eq, encodeNearNonbacktracking_injective)_
        ★ `spectralAux0105` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10377`
      ★ `return_edges_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10609`  _(also used by 3: return_edge_mem_pending, return_edge_mem_pending_of_closed_discoveries, return_trace_isPath)_
    ★ `return_after_closed_gap` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10730`
    ★ `sorted_pair_symm` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10794`
  ★ `dyck_interval_closes` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10817`  _(also used by 3: dyck_gaps_final_vertex, DyckInterval.return_target_eq, DyckGaps.closed_before_return)_
  ★ `vertexAt_of_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11057`  _(also used by 9: dyck_gaps_final_vertex, returnEndpoint_eq_of_old_endpoint, newEndpointBlocks_endpoint_injective, …)_
  ★ `indexTrace_cons_succ` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11948`  _(also used by 1: indexTrace_last)_
★ `DyckGaps.return_sources` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11959` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsCyclicallyClosed"]
  n1["◆ HasCanonicalLabeling"]
  n2["◆ cyclicPairMultiplicity"]
  n3["◆ HasNoSingletonEdge"]
  n4["◆ IsWalkPattern"]
  n5["◆ IsDiscovery"]
  n6["▣ DyckInterval"]
  n7["▣ DyckGaps"]
  n8["◆ walkPair"]
  n9["◆ walkTree"]
  n10["◆ walkThird"]
  n11["◆ walkExc"]
  n12["· discoveryWord"]
  n13["◆ vertexAt"]
  n14["◆ indexTrace"]
  n15["★ prior_lt_fresh"]
  n16["★ nonexception_tree"]
  n17["★ nonexception_ne"]
  n18["★ pair_has_upper_endpoint"]
  n19["★ tree_edge_has_discovery"]
  n20["★ pair_target_occurs"]
  n21["★ discovery_precedes_return"]
  n22["★ spectralAux0054"]
  n23["★ spectralAux0002"]
  n24["★ spectralAux0105"]
  n25["★ return_edges_injective"]
  n26["★ return_after_closed_gap"]
  n27["★ sorted_pair_symm"]
  n28["★ dyck_interval_closes"]
  n29["★ vertexAt_of_le"]
  n30["★ indexTrace_cons_succ"]
  n31["★ DyckGaps.return_sources"]
  n3 --> n2
  n4 --> n0
  n4 --> n1
  n4 --> n3
  n6 --> n5
  n7 --> n6
  n9 --> n8
  n10 --> n8
  n11 --> n8
  n11 --> n9
  n11 --> n10
  n12 --> n5
  n14 --> n13
  n15 --> n1
  n16 --> n11
  n16 --> n8
  n16 --> n9
  n17 --> n11
  n17 --> n16
  n17 --> n8
  n18 --> n8
  n19 --> n9
  n19 --> n11
  n19 --> n8
  n19 --> n5
  n19 --> n18
  n20 --> n8
  n21 --> n5
  n21 --> n8
  n21 --> n20
  n22 --> n4
  n22 --> n9
  n22 --> n8
  n23 --> n4
  n23 --> n11
  n23 --> n8
  n23 --> n9
  n23 --> n2
  n23 --> n10
  n23 --> n22
  n24 --> n4
  n24 --> n9
  n24 --> n11
  n24 --> n8
  n24 --> n23
  n24 --> n22
  n24 --> n10
  n25 --> n4
  n25 --> n11
  n25 --> n5
  n25 --> n8
  n25 --> n9
  n25 --> n19
  n25 --> n24
  n26 --> n4
  n26 --> n11
  n26 --> n5
  n26 --> n8
  n26 --> n15
  n26 --> n17
  n26 --> n19
  n26 --> n16
  n26 --> n21
  n26 --> n25
  n26 --> n22
  n28 --> n4
  n28 --> n6
  n28 --> n11
  n28 --> n5
  n28 --> n8
  n28 --> n26
  n28 --> n27
  n29 --> n13
  n30 --> n14
  n31 --> n4
  n31 --> n7
  n31 --> n11
  n31 --> n12
  n31 --> n14
  n31 --> n13
  n31 --> n28
  n31 --> n29
  n31 --> n30
  class n31 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
