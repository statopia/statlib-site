# Proof narrative — treePatternFintype

Root: **treePatternFintype** (private noncomputable instance) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8790` · topic `RandomMatrix`
Closure: 7 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `IsCyclicallyClosed` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6972`  _(also used by 19: spectralAux0089, zero_defect_tree_structure, exists_injective_walk_factor, …)_
      ◆ `HasCanonicalLabeling` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6980`  _(also used by 37: spectralAux0007, spectralAux0089, zero_defect_tree_structure, …)_
        ◆ `cyclicPairMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6966`  _(also used by 15: spectralAux0089, zero_defect_tree_structure, exists_injective_walk_factor, …)_
      ◆ `HasNoSingletonEdge` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6988`  _(also used by 15: spectralAux0007, spectralAux0089, zero_defect_tree_structure, …)_
    ◆ `IsWalkPattern` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6994`  _(also used by 44: spectralAux0007, zero_defect_up_is_new, zero_defect_up_targets_injective, …)_
  ◆ `TreePattern` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8787`  _(also used by 23: treeBits, treeBits_up_card, tree_pattern_weighted_count_le, …)_
· `treePatternFintype` — private noncomputable instance · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8790` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsCyclicallyClosed"]
  n1["◆ HasCanonicalLabeling"]
  n2["◆ cyclicPairMultiplicity"]
  n3["◆ HasNoSingletonEdge"]
  n4["◆ IsWalkPattern"]
  n5["◆ TreePattern"]
  n6["· treePatternFintype"]
  n3 --> n2
  n4 --> n0
  n4 --> n1
  n4 --> n3
  n5 --> n4
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
