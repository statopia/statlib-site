# Proof narrative — spectralEllipsoid_logEntropy_le_l2

Root: **spectralEllipsoid_logEntropy_le_l2** (lemma) `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1503` · topic `StatFoundation`
Closure: 34 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 94: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
  ◆ `spectralSubspace` — abbrev · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1775`  _(also used by 35: specBasis, hb_coe, hb_bridge, …)_
  ◆ `IsCover` — def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:75`  _(also used by 20: rkhsBall_exists_sup_cover_le_of_domainCover, rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, …)_
    ◆ `coveringNumber` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:81`  _(also used by 11: rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, rkhsBall_logEntropy_L2_le, …)_
  ◆ `logEntropy` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:85`  _(also used by 20: rkhsBall_logEntropy_L2_le, rkhsBall_logEntropyIntegral_truncated_le, rkhsBall_logEntropy_L2_le_of_range, …)_
      ◆ `Ell` — def · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:587`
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
    · `spectralEllipsoid_finite_cover_le_l2_general` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:920`  _(also used by 1: localizedEllipsoid_finite_cover_le_l2)_
  · `spectralEllipsoid_finite_cover_le_l2` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1037`  _(also used by 1: spectralEllipsoid_logEntropy_le_of_polynomial_decay_general)_
  · `logEntropy_le_log_of_isCover` — lemma · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:257`  _(also used by 5: rkhsBall_L2_logEntropy_le_of_eigenvalues, rkhsBall_L2_logEntropy_le_zero_of_tail, rkhsBall_L2_logEntropy_le_of_polynomial_decay, …)_
· `spectralEllipsoid_logEntropy_le_l2` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1503` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ CompactPositiveSpectralAxis"]
  n1["◆ spectralSubspace"]
  n2["◆ IsCover"]
  n3["◆ coveringNumber"]
  n4["◆ logEntropy"]
  n5["◆ Ell"]
  n6["· encard_le_nat_of_forall_finset_card_le"]
  n7["· packingNumber_le_nat_of_finset_bound"]
  n8["· toReal_lt_dist_of_isSeparated"]
  n9["· volume_unitBall_ne_zero"]
  n10["· volume_unitBall_ne_top"]
  n11["· ratio_add_le"]
  n12["· Ell_add_closedBall_subset"]
  n13["◆ diagLM"]
  n14["· diagLM_apply"]
  n15["· mul_div_self"]
  n16["· diagLM_image_closedBall"]
  n17["· diagLM_det"]
  n18["· volume_Ell"]
  n19["· volume_Ell_add_closedBall_le"]
  n20["· card_le_of_dist_separated"]
  n21["· packingNumber_Ell_le"]
  n22["· coveringNumber_Ell_le"]
  n23["· exists_finset_isCover_Ell"]
  n24["· comb_coord_mem"]
  n25["· comb_coord_not_mem"]
  n26["· hilbert_parseval_norm_sq"]
  n27["· hilbertBasis_finset_norm_sub_sq_eq"]
  n28["· spectralEllipsoid_tail_sq_le_general"]
  n29["· norm_frame_sub_eq_dist"]
  n30["· spectralEllipsoid_finite_cover_le_l2_general"]
  n31["· spectralEllipsoid_finite_cover_le_l2"]
  n32["· logEntropy_le_log_of_isCover"]
  n33["· spectralEllipsoid_logEntropy_le_l2"]
  n1 --> n0
  n3 --> n2
  n4 --> n3
  n7 --> n6
  n12 --> n5
  n12 --> n11
  n14 --> n13
  n16 --> n13
  n16 --> n5
  n16 --> n14
  n16 --> n15
  n17 --> n13
  n18 --> n5
  n18 --> n16
  n18 --> n17
  n19 --> n5
  n19 --> n12
  n19 --> n18
  n20 --> n5
  n20 --> n9
  n20 --> n10
  n20 --> n19
  n21 --> n5
  n21 --> n7
  n21 --> n8
  n21 --> n20
  n22 --> n3
  n22 --> n5
  n22 --> n21
  n23 --> n2
  n23 --> n5
  n23 --> n3
  n23 --> n22
  n27 --> n24
  n27 --> n25
  n27 --> n26
  n28 --> n0
  n28 --> n1
  n29 --> n0
  n29 --> n1
  n29 --> n27
  n30 --> n0
  n30 --> n1
  n30 --> n23
  n30 --> n5
  n30 --> n27
  n30 --> n28
  n30 --> n29
  n31 --> n0
  n31 --> n1
  n31 --> n30
  n32 --> n2
  n32 --> n4
  n32 --> n3
  n33 --> n0
  n33 --> n1
  n33 --> n4
  n33 --> n31
  n33 --> n2
  n33 --> n32
  class n33 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
