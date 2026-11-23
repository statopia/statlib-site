# Proof narrative — rawDefectProfileWalkFintype

Root: **rawDefectProfileWalkFintype** (private noncomputable instance) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13869` · topic `RandomMatrix`
Closure: 27 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `IsCyclicallyClosed` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6972`  _(also used by 17: spectralAux0089, zero_defect_tree_structure, alternatingWalk_closed, …)_
        ◆ `cyclicPairMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6966`  _(also used by 14: spectralAux0089, zero_defect_tree_structure, injective_factor_preserves_multiplicity, …)_
      ◆ `HasNoSingletonEdge` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6988`  _(also used by 12: spectralAux0089, zero_defect_tree_structure, alternatingWalk_noSingleton, …)_
    ◆ `RawDefectWalk` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9702`  _(also used by 7: rawDefectEncoding_reconstruct, rawDefectEncoding_labels_injective, rawDefectEncoding_position_colors, …)_
        ◆ `walkPair` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7004`  _(also used by 39: walkThird, walkExc, spectralAux0054, …)_
        ◆ `walkOccupiedPairs` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12561`  _(also used by 14: walkNonTreePairs, walkTriplePairs, walkHeavyPairs, …)_
        ◆ `walkTree` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7013`  _(also used by 21: walkExc, spectralAux0054, immediate_return, …)_
        ◆ `walkPairMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12565`  _(also used by 11: walkTriplePairs, walkHeavyPairs, walkResidualVisits, …)_
      ◆ `walkBadPairs` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12589`  _(also used by 12: walkBadTraversals_card_eq, newEndpointBlocks_card_le_bad_dictionary, badTraversalEndpoints_image_card_le, …)_
            ◆ `HasCanonicalLabeling` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6980`  _(also used by 35: spectralAux0089, zero_defect_tree_structure, tree_canonical_start_zero, …)_
            ◆ `IsWalkPattern` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6994`  _(also used by 42: zero_defect_up_is_new, zero_defect_up_targets_injective, zero_defect_up_count, …)_
          ◆ `CanonicalDefectPattern` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9709`
          ◆ `PositionCompatibleDefectLabels` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9712`  _(also used by 1: LabeledBadProfileWalk)_
        ◆ `LabeledDefectPattern` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9717`  _(also used by 1: covarianceDefectEncoding)_
            ★ `minmax_eq_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8946`
            ★ `spectralAux0007` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:7060`
            ★ `factor_labels_injective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8926`
            ★ `canonical_walk_surjective` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8918`  _(also used by 1: factor_color_counts)_
          ★ `exists_injective_walk_factor` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:8965`  _(also used by 1: raw_tree_walk_factor)_
          ★ `raw_defect_le` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9720`  _(also used by 4: covarianceDefectEncoding_normalized_budget, covarianceDefectEncoding_defect_balance, covarianceDefectProfile_cycleRank_le_badPairCount, …)_
        ★ `raw_defect_walk_factor` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9726`  _(also used by 1: rawDefectEncoding_reconstruct)_
      · `rawDefectEncoding` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9739`  _(also used by 6: rawDefectEncoding_reconstruct, rawDefectEncoding_labels_injective, rawDefectEncoding_position_colors, …)_
    · `rawDefectBadPairCount` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13857`  _(also used by 4: CovarianceDefectProfileWords, covarianceDefectProfileOf, rawDefectBadPairCount_le, …)_
      ◆ `walkBadTraversals` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12599`  _(also used by 14: walkExc_subset_badTraversals, walkBadTraversals_card_eq, newEndpointBlocks_card_le_bad_dictionary, …)_
    · `rawDefectBadTraversalCount` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13861`  _(also used by 4: CovarianceDefectProfileWords, covarianceDefectProfileOf, rawDefectBadTraversalCount_le, …)_
  ◆ `RawDefectProfileWalk` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13865`  _(also used by 15: rawDefectProfileEncoding, rawDefectProfileEncoding_reconstruct, rawDefectProfileEncoding_position_colors, …)_
· `rawDefectProfileWalkFintype` — private noncomputable instance · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13869` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsCyclicallyClosed"]
  n1["◆ cyclicPairMultiplicity"]
  n2["◆ HasNoSingletonEdge"]
  n3["◆ RawDefectWalk"]
  n4["◆ walkPair"]
  n5["◆ walkOccupiedPairs"]
  n6["◆ walkTree"]
  n7["◆ walkPairMultiplicity"]
  n8["◆ walkBadPairs"]
  n9["◆ HasCanonicalLabeling"]
  n10["◆ IsWalkPattern"]
  n11["◆ CanonicalDefectPattern"]
  n12["◆ PositionCompatibleDefectLabels"]
  n13["◆ LabeledDefectPattern"]
  n14["★ minmax_eq_iff"]
  n15["★ spectralAux0007"]
  n16["★ factor_labels_injective"]
  n17["★ canonical_walk_surjective"]
  n18["★ exists_injective_walk_factor"]
  n19["★ raw_defect_le"]
  n20["★ raw_defect_walk_factor"]
  n21["· rawDefectEncoding"]
  n22["· rawDefectBadPairCount"]
  n23["◆ walkBadTraversals"]
  n24["· rawDefectBadTraversalCount"]
  n25["◆ RawDefectProfileWalk"]
  n26["· rawDefectProfileWalkFintype"]
  n2 --> n1
  n3 --> n0
  n3 --> n2
  n5 --> n4
  n6 --> n4
  n7 --> n4
  n8 --> n5
  n8 --> n6
  n8 --> n7
  n10 --> n0
  n10 --> n9
  n10 --> n2
  n11 --> n10
  n12 --> n11
  n13 --> n11
  n13 --> n12
  n15 --> n10
  n15 --> n9
  n15 --> n2
  n17 --> n9
  n18 --> n0
  n18 --> n2
  n18 --> n10
  n18 --> n1
  n18 --> n14
  n18 --> n15
  n18 --> n16
  n18 --> n17
  n19 --> n3
  n20 --> n3
  n20 --> n11
  n20 --> n18
  n20 --> n19
  n21 --> n3
  n21 --> n13
  n21 --> n20
  n22 --> n3
  n22 --> n8
  n22 --> n21
  n23 --> n4
  n23 --> n8
  n24 --> n3
  n24 --> n23
  n24 --> n21
  n25 --> n3
  n25 --> n22
  n25 --> n24
  n26 --> n25
  class n26 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
