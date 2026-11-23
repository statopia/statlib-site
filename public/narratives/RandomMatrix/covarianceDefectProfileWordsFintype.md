# Proof narrative — covarianceDefectProfileWordsFintype

Root: **covarianceDefectProfileWordsFintype** (private noncomputable instance) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14853` · topic `RandomMatrix`
Closure: 47 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `cellMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9021`  _(also used by 42: rectangular_word_moment_factorization, rectangular_word_singleton_vanishes, rectangular_word_moment_bound, …)_
      ◆ `covarianceWord` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9275`  _(also used by 68: covarianceWord_product, sampleCovariance_trace_eq_word_sum, integral_sampleCovariance_trace_eq_word_sum, …)_
    ◆ `CovarianceWordsOfDefect` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9777`  _(also used by 25: covarianceDefectEncoding, covarianceDefectProfileOf, covariance_encoding_reconstruct, …)_
        ◆ `IsCyclicallyClosed` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6972`  _(also used by 16: spectralAux0089, zero_defect_tree_structure, newEndpointBlocks_card_le_dictionary, …)_
        ◆ `cyclicPairMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6966`  _(also used by 11: spectralAux0089, zero_defect_tree_structure, injective_factor_preserves_multiplicity, …)_
        ◆ `HasNoSingletonEdge` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:6988`  _(also used by 11: spectralAux0089, zero_defect_tree_structure, occupied_pair_multiplicity_ge_two, …)_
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
    · `rawDefectBadPairCount` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13857`  _(also used by 4: RawDefectProfileWalk, covarianceDefectProfileOf, rawDefectBadPairCount_le, …)_
      ◆ `alternatingWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9382`  _(also used by 44: alternatingWalk_eq_iff, alternatingWalk_injective, covarianceTreeWalk, …)_
        ★ `alternatingWalk_even` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9389`  _(also used by 6: alternatingWalk_eq_iff, exists_covariance_indices_of_colored_closed_walk, near_covariance_row_returns_card_le, …)_
        ★ `alternatingWalk_start` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9403`  _(also used by 1: alternatingWalk_eq_iff)_
      ★ `alternatingWalk_closed` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9407`  _(also used by 3: covarianceTreeWalk, iteratedCovarianceWalk_closed, iteratedLeafCovarianceWalk_closed)_
        ◆ `alternatingStepEquiv` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9414`  _(also used by 12: covariance_encoding_step_iff, covarianceDefectEncoding_step_multiplicity, covariance_encoding_image_sum, …)_
          ★ `alternatingStepEquiv_left` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9452`  _(also used by 1: alternatingWalk_coloredEntry)_
          ★ `alternatingWalk_odd` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9397`  _(also used by 5: alternatingWalk_eq_iff, exists_covariance_indices_of_colored_closed_walk, closedPathIndices_near, …)_
          ★ `alternatingStepEquiv_right` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9456`  _(also used by 1: alternatingWalk_coloredEntry)_
        ★ `alternatingWalk_step_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9460`  _(also used by 3: covariance_encoding_step_iff, covarianceDefectEncoding_step_multiplicity, alternatingWalk_singletons_covered)_
          ★ `cell_pair_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9514`
        ★ `alternatingWalk_cellMultiplicity` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9530`  _(also used by 3: covarianceDefectEncoding_step_multiplicity, covariance_no_singletons_of_alternatingWalk, alternatingWalk_singletons_covered)_
        ★ `pairMultiplicity_comm` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9542`
      ★ `alternatingWalk_noSingleton` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9550`  _(also used by 1: covarianceTreeWalk)_
      ★ `alternatingWalk_position_colors` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9503`  _(also used by 3: covarianceTreeWalk, repairedCovarianceIndices, iteratedLeafCovarianceIndices)_
        ★ `alternatingWalk_support_image` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9580`  _(also used by 1: alternatingWalk_row_filter_card)_
      ★ `alternatingWalk_support_card` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9628`  _(also used by 2: covarianceTreeWalk, repairedCovarianceIndices_support)_
    ◆ `covarianceDefectWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9783`  _(also used by 16: covarianceDefectWalk_injective, covarianceDefectEncoding, covarianceDefectProfileOf, …)_
      ◆ `walkBadTraversals` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:12599`  _(also used by 14: walkExc_subset_badTraversals, walkBadTraversals_card_eq, newEndpointBlocks_card_le_bad_dictionary, …)_
    · `rawDefectBadTraversalCount` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:13861`  _(also used by 4: RawDefectProfileWalk, covarianceDefectProfileOf, rawDefectBadTraversalCount_le, …)_
  ◆ `CovarianceDefectProfileWords` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14848`  _(also used by 16: covarianceDefectProfileOf, covarianceDefectProfileWalk, covarianceDefectProfile_cycleRank_le_badPairCount, …)_
· `covarianceDefectProfileWordsFintype` — private noncomputable instance · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14853` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ cellMultiplicity"]
  n1["◆ covarianceWord"]
  n2["◆ CovarianceWordsOfDefect"]
  n3["◆ IsCyclicallyClosed"]
  n4["◆ cyclicPairMultiplicity"]
  n5["◆ HasNoSingletonEdge"]
  n6["◆ RawDefectWalk"]
  n7["◆ walkPair"]
  n8["◆ walkOccupiedPairs"]
  n9["◆ walkTree"]
  n10["◆ walkPairMultiplicity"]
  n11["◆ walkBadPairs"]
  n12["◆ HasCanonicalLabeling"]
  n13["◆ IsWalkPattern"]
  n14["◆ CanonicalDefectPattern"]
  n15["◆ PositionCompatibleDefectLabels"]
  n16["◆ LabeledDefectPattern"]
  n17["★ minmax_eq_iff"]
  n18["★ spectralAux0007"]
  n19["★ factor_labels_injective"]
  n20["★ canonical_walk_surjective"]
  n21["★ exists_injective_walk_factor"]
  n22["★ raw_defect_le"]
  n23["★ raw_defect_walk_factor"]
  n24["· rawDefectEncoding"]
  n25["· rawDefectBadPairCount"]
  n26["◆ alternatingWalk"]
  n27["★ alternatingWalk_even"]
  n28["★ alternatingWalk_start"]
  n29["★ alternatingWalk_closed"]
  n30["◆ alternatingStepEquiv"]
  n31["★ alternatingStepEquiv_left"]
  n32["★ alternatingWalk_odd"]
  n33["★ alternatingStepEquiv_right"]
  n34["★ alternatingWalk_step_iff"]
  n35["★ cell_pair_iff"]
  n36["★ alternatingWalk_cellMultiplicity"]
  n37["★ pairMultiplicity_comm"]
  n38["★ alternatingWalk_noSingleton"]
  n39["★ alternatingWalk_position_colors"]
  n40["★ alternatingWalk_support_image"]
  n41["★ alternatingWalk_support_card"]
  n42["◆ covarianceDefectWalk"]
  n43["◆ walkBadTraversals"]
  n44["· rawDefectBadTraversalCount"]
  n45["◆ CovarianceDefectProfileWords"]
  n46["· covarianceDefectProfileWordsFintype"]
  n2 --> n0
  n2 --> n1
  n5 --> n4
  n6 --> n3
  n6 --> n5
  n8 --> n7
  n9 --> n7
  n10 --> n7
  n11 --> n8
  n11 --> n9
  n11 --> n10
  n13 --> n3
  n13 --> n12
  n13 --> n5
  n14 --> n13
  n15 --> n14
  n16 --> n14
  n16 --> n15
  n18 --> n13
  n18 --> n12
  n18 --> n5
  n20 --> n12
  n21 --> n3
  n21 --> n5
  n21 --> n13
  n21 --> n4
  n21 --> n17
  n21 --> n18
  n21 --> n19
  n21 --> n20
  n22 --> n6
  n23 --> n6
  n23 --> n14
  n23 --> n21
  n23 --> n22
  n24 --> n6
  n24 --> n16
  n24 --> n23
  n25 --> n6
  n25 --> n11
  n25 --> n24
  n27 --> n26
  n28 --> n26
  n28 --> n27
  n29 --> n3
  n29 --> n26
  n29 --> n27
  n29 --> n28
  n31 --> n30
  n32 --> n26
  n33 --> n30
  n34 --> n26
  n34 --> n30
  n34 --> n1
  n34 --> n31
  n34 --> n27
  n34 --> n32
  n34 --> n33
  n36 --> n4
  n36 --> n26
  n36 --> n0
  n36 --> n1
  n36 --> n30
  n36 --> n34
  n36 --> n35
  n37 --> n4
  n38 --> n0
  n38 --> n1
  n38 --> n5
  n38 --> n26
  n38 --> n4
  n38 --> n30
  n38 --> n34
  n38 --> n36
  n38 --> n37
  n39 --> n26
  n40 --> n26
  n40 --> n27
  n40 --> n32
  n41 --> n26
  n41 --> n40
  n42 --> n2
  n42 --> n6
  n42 --> n26
  n42 --> n29
  n42 --> n38
  n42 --> n39
  n42 --> n41
  n43 --> n7
  n43 --> n11
  n44 --> n6
  n44 --> n43
  n44 --> n24
  n45 --> n2
  n45 --> n25
  n45 --> n42
  n45 --> n44
  n46 --> n45
  class n46 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
