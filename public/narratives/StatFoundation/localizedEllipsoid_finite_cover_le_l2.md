# Proof narrative — localizedEllipsoid_finite_cover_le_l2

Root: **localizedEllipsoid_finite_cover_le_l2** (theorem) `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1131` · topic `StatFoundation`
Closure: 33 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 95: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
  ◆ `spectralSubspace` — abbrev · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1775`  _(also used by 36: specBasis, hb_coe, hb_bridge, …)_
      ◆ `IsCover` — def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:75`  _(also used by 22: rkhsBall_exists_sup_cover_le_of_domainCover, rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, …)_
    ◆ `Ell` — def · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:587`
      ◆ `coveringNumber` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:81`  _(also used by 13: rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, rkhsBall_logEntropy_L2_le, …)_
            · `encard_le_nat_of_forall_finset_card_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:564`
          · `packingNumber_le_nat_of_finset_bound` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:577`
          · `toReal_lt_dist_of_isSeparated` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:791`
            · `volume_unitBall_ne_zero` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:705`
            · `volume_unitBall_ne_top` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:710`
            · `ratio_add_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:639`
            · `Ell_add_closedBall_subset` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:652`
            ◆ `diagLM` — def · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:590`
            · `diagLM_apply` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:594`
            · `mul_div_self` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:608`
            · `diagLM_image_closedBall` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:611`
            · `diagLM_det` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:599`
            · `volume_Ell` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:629`
            · `volume_Ell_add_closedBall_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:689`
          · `card_le_of_dist_separated` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:717`
        · `packingNumber_Ell_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:800`
      · `coveringNumber_Ell_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:815`
    · `exists_finset_isCover_Ell` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:821`
      · `comb_coord_mem` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:80`
      · `comb_coord_not_mem` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:97`
      · `hilbert_parseval_norm_sq` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1720`
    · `hilbertBasis_finset_norm_sub_sq_eq` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:116`  _(also used by 3: ellipsoid_head_cover_dist_le, ellipsoid_head_cover_dist_le_l2, spectralEllipsoid_singleton_cover)_
    · `spectralEllipsoid_tail_sq_le_general` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1888`  _(also used by 1: spectralEllipsoid_tail_sq_le)_
    · `norm_frame_sub_eq_dist` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:876`
  · `spectralEllipsoid_finite_cover_le_l2_general` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:920`  _(also used by 1: spectralEllipsoid_finite_cover_le_l2)_
  · `summable_div_min_of_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1058`  _(also used by 1: localized_inner_le_spectral)_
  · `tsum_div_min_le_two` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1084`  _(also used by 1: localized_coeff_tsum_div_le_two)_
★ `localizedEllipsoid_finite_cover_le_l2` — theorem · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1131` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ CompactPositiveSpectralAxis"]
  n1["◆ spectralSubspace"]
  n2["◆ IsCover"]
  n3["◆ Ell"]
  n4["◆ coveringNumber"]
  n5["· encard_le_nat_of_forall_finset_card_le"]
  n6["· packingNumber_le_nat_of_finset_bound"]
  n7["· toReal_lt_dist_of_isSeparated"]
  n8["· volume_unitBall_ne_zero"]
  n9["· volume_unitBall_ne_top"]
  n10["· ratio_add_le"]
  n11["· Ell_add_closedBall_subset"]
  n12["◆ diagLM"]
  n13["· diagLM_apply"]
  n14["· mul_div_self"]
  n15["· diagLM_image_closedBall"]
  n16["· diagLM_det"]
  n17["· volume_Ell"]
  n18["· volume_Ell_add_closedBall_le"]
  n19["· card_le_of_dist_separated"]
  n20["· packingNumber_Ell_le"]
  n21["· coveringNumber_Ell_le"]
  n22["· exists_finset_isCover_Ell"]
  n23["· comb_coord_mem"]
  n24["· comb_coord_not_mem"]
  n25["· hilbert_parseval_norm_sq"]
  n26["· hilbertBasis_finset_norm_sub_sq_eq"]
  n27["· spectralEllipsoid_tail_sq_le_general"]
  n28["· norm_frame_sub_eq_dist"]
  n29["· spectralEllipsoid_finite_cover_le_l2_general"]
  n30["· summable_div_min_of_le"]
  n31["· tsum_div_min_le_two"]
  n32["★ localizedEllipsoid_finite_cover_le_l2"]
  n1 --> n0
  n4 --> n2
  n6 --> n5
  n11 --> n3
  n11 --> n10
  n13 --> n12
  n15 --> n12
  n15 --> n3
  n15 --> n13
  n15 --> n14
  n16 --> n12
  n17 --> n3
  n17 --> n15
  n17 --> n16
  n18 --> n3
  n18 --> n11
  n18 --> n17
  n19 --> n3
  n19 --> n8
  n19 --> n9
  n19 --> n18
  n20 --> n3
  n20 --> n6
  n20 --> n7
  n20 --> n19
  n21 --> n4
  n21 --> n3
  n21 --> n20
  n22 --> n2
  n22 --> n3
  n22 --> n4
  n22 --> n21
  n26 --> n23
  n26 --> n24
  n26 --> n25
  n27 --> n0
  n27 --> n1
  n28 --> n0
  n28 --> n1
  n28 --> n26
  n29 --> n0
  n29 --> n1
  n29 --> n22
  n29 --> n3
  n29 --> n26
  n29 --> n27
  n29 --> n28
  n31 --> n30
  n32 --> n0
  n32 --> n1
  n32 --> n29
  n32 --> n30
  n32 --> n31
  class n32 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
