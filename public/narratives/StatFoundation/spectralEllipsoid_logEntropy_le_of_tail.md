# Proof narrative — spectralEllipsoid_logEntropy_le_of_tail

Root: **spectralEllipsoid_logEntropy_le_of_tail** (lemma) `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:492` · topic `StatFoundation`
Closure: 18 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 94: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
  ◆ `spectralSubspace` — abbrev · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1775`  _(also used by 35: specBasis, hb_coe, hb_bridge, …)_
  ◆ `IsCover` — def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:75`  _(also used by 21: rkhsBall_exists_sup_cover_le_of_domainCover, rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, …)_
    ◆ `coveringNumber` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:81`  _(also used by 13: rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, rkhsBall_logEntropy_L2_le, …)_
  ◆ `logEntropy` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:85`  _(also used by 20: rkhsBall_logEntropy_L2_le, rkhsBall_logEntropyIntegral_truncated_le, rkhsBall_logEntropy_L2_le_of_range, …)_
      · `single_le_tsum_of_nonneg` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1735`
    · `spectralEllipsoid_coord_sq_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1865`
    · `gridSingle` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:310`
        · `comb_coord_mem` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:80`
        · `comb_coord_not_mem` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:97`
        · `hilbert_parseval_norm_sq` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1720`
      · `hilbertBasis_finset_norm_sub_sq_eq` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:116`  _(also used by 4: ellipsoid_head_cover_dist_le_l2, norm_frame_sub_eq_dist, spectralEllipsoid_finite_cover_le_l2_general, …)_
        · `spectralEllipsoid_tail_sq_le_general` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1888`  _(also used by 1: spectralEllipsoid_finite_cover_le_l2_general)_
      · `spectralEllipsoid_tail_sq_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1950`  _(also used by 2: ellipsoid_head_cover_dist_le_l2, spectralEllipsoid_singleton_cover)_
    · `ellipsoid_head_cover_dist_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:241`
  · `spectralEllipsoid_finite_cover_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:359`  _(also used by 1: rkhsBall_L2_finite_cover_le_internal)_
  · `logEntropy_le_log_of_isCover` — lemma · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:257`  _(also used by 5: rkhsBall_L2_logEntropy_le_of_eigenvalues, rkhsBall_L2_logEntropy_le_zero_of_tail, rkhsBall_L2_logEntropy_le_of_polynomial_decay, …)_
· `spectralEllipsoid_logEntropy_le_of_tail` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:492` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ CompactPositiveSpectralAxis"]
  n1["◆ spectralSubspace"]
  n2["◆ IsCover"]
  n3["◆ coveringNumber"]
  n4["◆ logEntropy"]
  n5["· single_le_tsum_of_nonneg"]
  n6["· spectralEllipsoid_coord_sq_le"]
  n7["· gridSingle"]
  n8["· comb_coord_mem"]
  n9["· comb_coord_not_mem"]
  n10["· hilbert_parseval_norm_sq"]
  n11["· hilbertBasis_finset_norm_sub_sq_eq"]
  n12["· spectralEllipsoid_tail_sq_le_general"]
  n13["· spectralEllipsoid_tail_sq_le"]
  n14["· ellipsoid_head_cover_dist_le"]
  n15["· spectralEllipsoid_finite_cover_le"]
  n16["· logEntropy_le_log_of_isCover"]
  n17["· spectralEllipsoid_logEntropy_le_of_tail"]
  n1 --> n0
  n3 --> n2
  n4 --> n3
  n6 --> n0
  n6 --> n1
  n6 --> n5
  n11 --> n8
  n11 --> n9
  n11 --> n10
  n12 --> n0
  n12 --> n1
  n13 --> n0
  n13 --> n1
  n13 --> n12
  n14 --> n0
  n14 --> n1
  n14 --> n11
  n14 --> n13
  n15 --> n0
  n15 --> n1
  n15 --> n6
  n15 --> n7
  n15 --> n14
  n16 --> n2
  n16 --> n4
  n16 --> n3
  n17 --> n0
  n17 --> n1
  n17 --> n4
  n17 --> n15
  n17 --> n2
  n17 --> n16
  class n17 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
