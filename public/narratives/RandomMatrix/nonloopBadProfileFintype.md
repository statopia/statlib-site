# Proof narrative — nonloopBadProfileFintype

Root: **nonloopBadProfileFintype** (private noncomputable instance) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13765` · topic `RandomMatrix`
Closure: 15 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

        ◆ `IsCyclicallyClosed` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6972`  _(also used by 19: spectralAux0089, zero_defect_tree_structure, exists_injective_walk_factor, …)_
        ◆ `HasCanonicalLabeling` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6980`  _(also used by 37: spectralAux0007, spectralAux0089, zero_defect_tree_structure, …)_
          ◆ `cyclicPairMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6966`  _(also used by 15: spectralAux0089, zero_defect_tree_structure, exists_injective_walk_factor, …)_
        ◆ `HasNoSingletonEdge` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6988`  _(also used by 15: spectralAux0007, spectralAux0089, zero_defect_tree_structure, …)_
      ◆ `IsWalkPattern` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6994`  _(also used by 44: spectralAux0007, zero_defect_up_is_new, zero_defect_up_targets_injective, …)_
        ◆ `walkPair` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7004`  _(also used by 39: walkThird, walkExc, spectralAux0054, …)_
        ◆ `walkOccupiedPairs` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12561`  _(also used by 14: walkNonTreePairs, walkTriplePairs, walkHeavyPairs, …)_
        ◆ `walkTree` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7013`  _(also used by 21: walkExc, spectralAux0054, immediate_return, …)_
        ◆ `walkPairMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12565`  _(also used by 11: walkTriplePairs, walkHeavyPairs, walkResidualVisits, …)_
      ◆ `walkBadPairs` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12589`  _(also used by 12: walkBadTraversals_card_eq, newEndpointBlocks_card_le_bad_dictionary, badTraversalEndpoints_image_card_le, …)_
      ◆ `walkBadTraversals` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12599`  _(also used by 14: walkExc_subset_badTraversals, walkBadTraversals_card_eq, newEndpointBlocks_card_le_bad_dictionary, …)_
    ◆ `BadProfileWalk` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12913`  _(also used by 8: recorded_bad_walk_unique, recordsBadWalk_exists, encodeBadProfile, …)_
    ◆ `CanonFirstStepNonloop` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13471`  _(also used by 12: canon_discovery_nonloop, canon_prior_lt_discovery, canonFirstOccurrence_discovery, …)_
  ◆ `NonloopBadProfile` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13762`  _(also used by 4: ColoredBadProfiles, nonloop_bad_profile_weight_sum_le, colored_bad_profile_card, …)_
· `nonloopBadProfileFintype` — private noncomputable instance · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13765` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsCyclicallyClosed"]
  n1["◆ HasCanonicalLabeling"]
  n2["◆ cyclicPairMultiplicity"]
  n3["◆ HasNoSingletonEdge"]
  n4["◆ IsWalkPattern"]
  n5["◆ walkPair"]
  n6["◆ walkOccupiedPairs"]
  n7["◆ walkTree"]
  n8["◆ walkPairMultiplicity"]
  n9["◆ walkBadPairs"]
  n10["◆ walkBadTraversals"]
  n11["◆ BadProfileWalk"]
  n12["◆ CanonFirstStepNonloop"]
  n13["◆ NonloopBadProfile"]
  n14["· nonloopBadProfileFintype"]
  n3 --> n2
  n4 --> n0
  n4 --> n1
  n4 --> n3
  n6 --> n5
  n7 --> n5
  n8 --> n5
  n9 --> n6
  n9 --> n7
  n9 --> n8
  n10 --> n5
  n10 --> n9
  n11 --> n4
  n11 --> n9
  n11 --> n10
  n13 --> n11
  n13 --> n12
  n14 --> n13
  class n14 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
