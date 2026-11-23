# Proof narrative — ellipsoid_head_cover_dist_le_l2

Root: **ellipsoid_head_cover_dist_le_l2** (lemma) `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:842` · topic `StatFoundation`
Closure: 9 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 96: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
  ◆ `spectralSubspace` — abbrev · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1775`  _(also used by 37: specBasis, hb_coe, hb_bridge, …)_
    · `comb_coord_mem` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:80`
    · `comb_coord_not_mem` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:97`
    · `hilbert_parseval_norm_sq` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1720`
  · `hilbertBasis_finset_norm_sub_sq_eq` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:116`  _(also used by 4: ellipsoid_head_cover_dist_le, norm_frame_sub_eq_dist, spectralEllipsoid_finite_cover_le_l2_general, …)_
    · `spectralEllipsoid_tail_sq_le_general` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1888`  _(also used by 1: spectralEllipsoid_finite_cover_le_l2_general)_
  · `spectralEllipsoid_tail_sq_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1950`  _(also used by 2: ellipsoid_head_cover_dist_le, spectralEllipsoid_singleton_cover)_
· `ellipsoid_head_cover_dist_le_l2` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:842` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ CompactPositiveSpectralAxis"]
  n1["◆ spectralSubspace"]
  n2["· comb_coord_mem"]
  n3["· comb_coord_not_mem"]
  n4["· hilbert_parseval_norm_sq"]
  n5["· hilbertBasis_finset_norm_sub_sq_eq"]
  n6["· spectralEllipsoid_tail_sq_le_general"]
  n7["· spectralEllipsoid_tail_sq_le"]
  n8["· ellipsoid_head_cover_dist_le_l2"]
  n1 --> n0
  n5 --> n2
  n5 --> n3
  n5 --> n4
  n6 --> n0
  n6 --> n1
  n7 --> n0
  n7 --> n1
  n7 --> n6
  n8 --> n0
  n8 --> n1
  n8 --> n5
  n8 --> n7
  class n8 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
