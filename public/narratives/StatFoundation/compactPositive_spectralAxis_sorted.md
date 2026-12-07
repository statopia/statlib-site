# Proof narrative — compactPositive_spectralAxis_sorted

Root: **compactPositive_spectralAxis_sorted** (theorem) `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1583` · topic `StatFoundation`
Closure: 13 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 90: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
    ◆ `spectralEigenvalueAxis` — def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1341`  _(also used by 3: finite_setOf_lt_eigenvalue_of_axis_le, spectralAxis_sq_eq_of_head, spectralEllipsoid_logEntropy_le_of_polynomial_decay_general)_
  ◆ `spectralAxis` — def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1345`  _(also used by 9: rkhsBall_L2_logEntropy_le_of_polynomial_decay, rkhsBall_L2_entropyIntegral_le_of_polynomial_decay, spectralAxis_sq_eq_of_head, …)_
          · `clm_norm_apply_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:51`  _(also used by 2: inner_self_abs_le_norm, compact_selfadj_has_nontrivial_eigenvalue)_
        · `eigenvalue_le_opNorm` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1349`
      · `spectralEigenvalueAxis_bddAbove` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1365`  _(also used by 1: finite_setOf_lt_eigenvalue_of_axis_le)_
    · `spectralEigenvalueAxis_antitone` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1384`
  · `spectralAxis_antitone` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1512`  _(also used by 1: spectralEllipsoid_logEntropy_le_of_polynomial_decay_general)_
    · `spectralEigenvalueAxis_tendsto_zero` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1423`
  · `spectralAxis_tendsto_zero` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1519`
    · `spectralEigenvalueAxis_eq_of_interval` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1474`  _(also used by 1: spectralAxis_sq_eq_of_head)_
  · `spectralAxis_sq_exists_eq_eigenvalue` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1529`  _(also used by 1: spectralEllipsoid_logEntropy_le_of_polynomial_decay_general)_
★ `compactPositive_spectralAxis_sorted` — theorem · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1583` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ CompactPositiveSpectralAxis"]
  n1["◆ spectralEigenvalueAxis"]
  n2["◆ spectralAxis"]
  n3["· clm_norm_apply_le"]
  n4["· eigenvalue_le_opNorm"]
  n5["· spectralEigenvalueAxis_bddAbove"]
  n6["· spectralEigenvalueAxis_antitone"]
  n7["· spectralAxis_antitone"]
  n8["· spectralEigenvalueAxis_tendsto_zero"]
  n9["· spectralAxis_tendsto_zero"]
  n10["· spectralEigenvalueAxis_eq_of_interval"]
  n11["· spectralAxis_sq_exists_eq_eigenvalue"]
  n12["★ compactPositive_spectralAxis_sorted"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n4 --> n0
  n4 --> n3
  n5 --> n0
  n5 --> n4
  n6 --> n0
  n6 --> n1
  n6 --> n5
  n7 --> n0
  n7 --> n2
  n7 --> n6
  n8 --> n0
  n8 --> n1
  n9 --> n0
  n9 --> n2
  n9 --> n8
  n10 --> n0
  n10 --> n1
  n10 --> n5
  n11 --> n0
  n11 --> n2
  n11 --> n1
  n11 --> n10
  n12 --> n0
  n12 --> n2
  n12 --> n7
  n12 --> n9
  n12 --> n11
  class n12 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
