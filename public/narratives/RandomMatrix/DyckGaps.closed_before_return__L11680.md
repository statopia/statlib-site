# Proof narrative — DyckGaps.closed_before_return

Root: **DyckGaps.closed_before_return** (private theorem) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11680` · topic `RandomMatrix`
Closure: 29 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `IsCyclicallyClosed` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6972`  _(also used by 19: spectralAux0089, zero_defect_tree_structure, exists_injective_walk_factor, …)_
    ◆ `HasCanonicalLabeling` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6980`  _(also used by 36: spectralAux0007, spectralAux0089, zero_defect_tree_structure, …)_
      ◆ `cyclicPairMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6966`  _(also used by 14: spectralAux0089, zero_defect_tree_structure, exists_injective_walk_factor, …)_
    ◆ `HasNoSingletonEdge` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6988`  _(also used by 15: spectralAux0007, spectralAux0089, zero_defect_tree_structure, …)_
  ◆ `IsWalkPattern` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6994`  _(also used by 38: spectralAux0007, zero_defect_up_is_new, zero_defect_up_targets_injective, …)_
  ◆ `IsDiscovery` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10543`  _(also used by 30: discovery_edges_injective, return_edge_mem_pending, return_edge_mem_pending_of_closed_discoveries, …)_
    ▣ `DyckInterval` — private inductive · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10799`  _(also used by 4: DyckInterval.ordered, DyckGaps.prepend, DyckInterval.transfer, …)_
  ▣ `DyckGaps` — private inductive · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10915`  _(also used by 8: DyckGaps.prepend, DyckGaps.ordered, DyckGaps.mem_bounds, …)_
  ◆ `walkPair` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7004`  _(also used by 27: immediate_return, discovery_edges_injective, pendingEdges, …)_
    ◆ `walkTree` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7013`  _(also used by 15: immediate_return, pendingEdges, return_edge_mem_pending, …)_
    ◆ `walkThird` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7025`
  ◆ `walkExc` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7031`  _(also used by 38: immediate_return, pendingEdges, return_edge_mem_pending, …)_
  · `discoveryWord` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10897`  _(also used by 39: discoveryWord_true_iff, reduced_interval_gaps, returnEndpoint, …)_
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
  ★ `dyck_interval_closes` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10817`  _(also used by 3: dyck_gaps_final_vertex, DyckInterval.return_target_eq, DyckGaps.return_sources)_
  ★ `discoveryWord_false_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10908`  _(also used by 5: reduced_interval_gaps, returnEndpoint_eq_of_old_endpoint, DyckInterval.transfer, …)_
★ `DyckGaps.closed_before_return` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11680` **← headline**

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
  n13["★ prior_lt_fresh"]
  n14["★ nonexception_tree"]
  n15["★ nonexception_ne"]
  n16["★ pair_has_upper_endpoint"]
  n17["★ tree_edge_has_discovery"]
  n18["★ pair_target_occurs"]
  n19["★ discovery_precedes_return"]
  n20["★ spectralAux0054"]
  n21["★ spectralAux0002"]
  n22["★ spectralAux0105"]
  n23["★ return_edges_injective"]
  n24["★ return_after_closed_gap"]
  n25["★ sorted_pair_symm"]
  n26["★ dyck_interval_closes"]
  n27["★ discoveryWord_false_iff"]
  n28["★ DyckGaps.closed_before_return"]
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
  n13 --> n1
  n14 --> n11
  n14 --> n8
  n14 --> n9
  n15 --> n11
  n15 --> n14
  n15 --> n8
  n16 --> n8
  n17 --> n9
  n17 --> n11
  n17 --> n8
  n17 --> n5
  n17 --> n16
  n18 --> n8
  n19 --> n5
  n19 --> n8
  n19 --> n18
  n20 --> n4
  n20 --> n9
  n20 --> n8
  n21 --> n4
  n21 --> n11
  n21 --> n8
  n21 --> n9
  n21 --> n2
  n21 --> n10
  n21 --> n20
  n22 --> n4
  n22 --> n9
  n22 --> n11
  n22 --> n8
  n22 --> n21
  n22 --> n20
  n22 --> n10
  n23 --> n4
  n23 --> n11
  n23 --> n5
  n23 --> n8
  n23 --> n9
  n23 --> n17
  n23 --> n22
  n24 --> n4
  n24 --> n11
  n24 --> n5
  n24 --> n8
  n24 --> n13
  n24 --> n15
  n24 --> n17
  n24 --> n14
  n24 --> n19
  n24 --> n23
  n24 --> n20
  n26 --> n4
  n26 --> n6
  n26 --> n11
  n26 --> n5
  n26 --> n8
  n26 --> n24
  n26 --> n25
  n27 --> n12
  n27 --> n5
  n28 --> n4
  n28 --> n7
  n28 --> n11
  n28 --> n12
  n28 --> n5
  n28 --> n8
  n28 --> n26
  n28 --> n27
  class n28 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
