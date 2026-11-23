# Proof narrative — DyckGaps.matched_return_target_eq

Root: **DyckGaps.matched_return_target_eq** (private theorem) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11583` · topic `RandomMatrix`
Closure: 14 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `IsCyclicallyClosed` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6972`  _(also used by 19: spectralAux0089, zero_defect_tree_structure, exists_injective_walk_factor, …)_
    ◆ `HasCanonicalLabeling` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6980`  _(also used by 37: spectralAux0007, spectralAux0089, zero_defect_tree_structure, …)_
      ◆ `cyclicPairMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6966`  _(also used by 15: spectralAux0089, zero_defect_tree_structure, exists_injective_walk_factor, …)_
    ◆ `HasNoSingletonEdge` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6988`  _(also used by 15: spectralAux0007, spectralAux0089, zero_defect_tree_structure, …)_
  ◆ `IsWalkPattern` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6994`  _(also used by 44: spectralAux0007, zero_defect_up_is_new, zero_defect_up_targets_injective, …)_
  ◆ `IsDiscovery` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10543`  _(also used by 36: discovery_edges_injective, tree_edge_has_discovery, return_edges_injective, …)_
  · `discoveryWord` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10897`  _(also used by 40: discoveryWord_true_iff, discoveryWord_false_iff, reduced_interval_gaps, …)_
    ▣ `DyckInterval` — private inductive · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10799`  _(also used by 5: DyckInterval.ordered, dyck_interval_closes, DyckGaps.prepend, …)_
  ▣ `DyckGaps` — private inductive · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10915`  _(also used by 8: DyckGaps.prepend, DyckGaps.ordered, DyckGaps.mem_bounds, …)_
    ◆ `walkPair` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7004`  _(also used by 40: spectralAux0054, immediate_return, spectralAux0002, …)_
    ◆ `walkTree` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7013`  _(also used by 21: spectralAux0054, immediate_return, spectralAux0002, …)_
    ◆ `walkThird` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7025`  _(also used by 2: spectralAux0002, spectralAux0105)_
  ◆ `walkExc` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7031`  _(also used by 46: immediate_return, spectralAux0002, spectralAux0105, …)_
★ `DyckGaps.matched_return_target_eq` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11583` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsCyclicallyClosed"]
  n1["◆ HasCanonicalLabeling"]
  n2["◆ cyclicPairMultiplicity"]
  n3["◆ HasNoSingletonEdge"]
  n4["◆ IsWalkPattern"]
  n5["◆ IsDiscovery"]
  n6["· discoveryWord"]
  n7["▣ DyckInterval"]
  n8["▣ DyckGaps"]
  n9["◆ walkPair"]
  n10["◆ walkTree"]
  n11["◆ walkThird"]
  n12["◆ walkExc"]
  n13["★ DyckGaps.matched_return_target_eq"]
  n3 --> n2
  n4 --> n0
  n4 --> n1
  n4 --> n3
  n6 --> n5
  n7 --> n5
  n8 --> n7
  n10 --> n9
  n11 --> n9
  n12 --> n9
  n12 --> n10
  n12 --> n11
  n13 --> n4
  n13 --> n6
  n13 --> n8
  n13 --> n12
  n13 --> n5
  class n13 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
