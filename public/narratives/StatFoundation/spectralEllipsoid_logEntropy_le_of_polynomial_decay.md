# Proof narrative — spectralEllipsoid_logEntropy_le_of_polynomial_decay

Root: **spectralEllipsoid_logEntropy_le_of_polynomial_decay** (theorem) `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:2178` · topic `StatFoundation`
Closure: 60 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 77: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
  ◆ `spectralSubspace` — abbrev · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1775`  _(also used by 32: specBasis, hb_coe, hb_bridge, …)_
    ◆ `spectralEigenvalueAxis` — def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1341`  _(also used by 1: spectralEigenvalueAxis_tendsto_zero)_
  ◆ `spectralAxis` — def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1345`  _(also used by 5: rkhsBall_L2_logEntropy_le_of_polynomial_decay, rkhsBall_L2_entropyIntegral_le_of_polynomial_decay, spectralAxis_tendsto_zero, …)_
      ◆ `IsCover` — def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:75`  _(also used by 20: rkhsBall_exists_sup_cover_le_of_domainCover, rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, …)_
    ◆ `coveringNumber` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:81`  _(also used by 11: rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, rkhsBall_logEntropy_L2_le, …)_
  ◆ `logEntropy` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:85`  _(also used by 18: rkhsBall_logEntropy_L2_le, rkhsBall_logEntropyIntegral_truncated_le, rkhsBall_logEntropy_L2_le_of_range, …)_
  ◆ `spectralEllipsoidRateConstant` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1812`  _(also used by 3: rkhsBall_L2_logEntropy_le_of_polynomial_decay, rkhsBall_L2_entropyIntegral_le_of_polynomial_decay, spectralEllipsoid_entropyIntegral_le_of_polynomial_decay)_
            · `clm_norm_apply_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:51`  _(also used by 2: inner_self_abs_le_norm, compact_selfadj_has_nontrivial_eigenvalue)_
          · `eigenvalue_le_opNorm` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1349`
        · `spectralEigenvalueAxis_bddAbove` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1365`
      · `finite_setOf_lt_eigenvalue_of_axis_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1303`
      · `log_ceil_prod_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1557`
            · `head_rank_eq_ncard` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1354`
        · `spectralEigenvalueAxis_eq_of_interval` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1474`
          · `spectralAxis_sq_eq_of_head` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1374`
          · `log_one_add_le_rpow` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1443`
        · `log_factor_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1606`
          ★ `sum_rank_le_range` — theorem · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1170`
        · `sum_rank_le_range_of_card` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1431`
        · `antitone_inv_sqrt_succ` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1698`
          · `inv_sqrt_succ_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1464`
        · `sum_inv_sqrt_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1482`
      · `sum_log_factor_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1708`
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
        · `hilbertBasis_finset_norm_sub_sq_eq` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:116`  _(also used by 2: ellipsoid_head_cover_dist_le, ellipsoid_head_cover_dist_le_l2)_
          · `spectralEllipsoid_tail_sq_le_general` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1888`
          · `norm_frame_sub_eq_dist` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:876`
        · `spectralEllipsoid_finite_cover_le_l2_general` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:920`  _(also used by 1: localizedEllipsoid_finite_cover_le_l2)_
      · `spectralEllipsoid_finite_cover_le_l2` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1037`  _(also used by 1: spectralEllipsoid_logEntropy_le_l2)_
      · `logEntropy_le_log_of_isCover` — lemma · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:257`  _(also used by 5: rkhsBall_L2_logEntropy_le_of_eigenvalues, rkhsBall_L2_logEntropy_le_zero_of_tail, rkhsBall_L2_logEntropy_le_of_polynomial_decay, …)_
      · `spectralAxis_sq_exists_eq_eigenvalue` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1529`  _(also used by 1: compactPositive_spectralAxis_sorted)_
        · `spectralEigenvalueAxis_antitone` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1384`
      · `spectralAxis_antitone` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1512`  _(also used by 1: compactPositive_spectralAxis_sorted)_
        · `spectralEllipsoid_tail_sq_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1950`  _(also used by 2: ellipsoid_head_cover_dist_le, ellipsoid_head_cover_dist_le_l2)_
      · `spectralEllipsoid_singleton_cover` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1778`
    ★ `spectralEllipsoid_logEntropy_le_of_polynomial_decay_general` — theorem · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1826`  _(also used by 1: rkhsBall_L2_logEntropy_le_of_polynomial_decay)_
  ★ `spectralEllipsoid_logEntropy_le_of_polynomial_decay_const` — theorem · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:2146`  _(also used by 1: spectralEllipsoid_entropyIntegral_le_of_polynomial_decay)_
★ `spectralEllipsoid_logEntropy_le_of_polynomial_decay` — theorem · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:2178` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ CompactPositiveSpectralAxis"]
  n1["◆ spectralSubspace"]
  n2["◆ spectralEigenvalueAxis"]
  n3["◆ spectralAxis"]
  n4["◆ IsCover"]
  n5["◆ coveringNumber"]
  n6["◆ logEntropy"]
  n7["◆ spectralEllipsoidRateConstant"]
  n8["· clm_norm_apply_le"]
  n9["· eigenvalue_le_opNorm"]
  n10["· spectralEigenvalueAxis_bddAbove"]
  n11["· finite_setOf_lt_eigenvalue_of_axis_le"]
  n12["· log_ceil_prod_le"]
  n13["· head_rank_eq_ncard"]
  n14["· spectralEigenvalueAxis_eq_of_interval"]
  n15["· spectralAxis_sq_eq_of_head"]
  n16["· log_one_add_le_rpow"]
  n17["· log_factor_le"]
  n18["★ sum_rank_le_range"]
  n19["· sum_rank_le_range_of_card"]
  n20["· antitone_inv_sqrt_succ"]
  n21["· inv_sqrt_succ_le"]
  n22["· sum_inv_sqrt_le"]
  n23["· sum_log_factor_le"]
  n24["◆ Ell"]
  n25["· encard_le_nat_of_forall_finset_card_le"]
  n26["· packingNumber_le_nat_of_finset_bound"]
  n27["· toReal_lt_dist_of_isSeparated"]
  n28["· volume_unitBall_ne_zero"]
  n29["· volume_unitBall_ne_top"]
  n30["· ratio_add_le"]
  n31["· Ell_add_closedBall_subset"]
  n32["◆ diagLM"]
  n33["· diagLM_apply"]
  n34["· mul_div_self"]
  n35["· diagLM_image_closedBall"]
  n36["· diagLM_det"]
  n37["· volume_Ell"]
  n38["· volume_Ell_add_closedBall_le"]
  n39["· card_le_of_dist_separated"]
  n40["· packingNumber_Ell_le"]
  n41["· coveringNumber_Ell_le"]
  n42["· exists_finset_isCover_Ell"]
  n43["· comb_coord_mem"]
  n44["· comb_coord_not_mem"]
  n45["· hilbert_parseval_norm_sq"]
  n46["· hilbertBasis_finset_norm_sub_sq_eq"]
  n47["· spectralEllipsoid_tail_sq_le_general"]
  n48["· norm_frame_sub_eq_dist"]
  n49["· spectralEllipsoid_finite_cover_le_l2_general"]
  n50["· spectralEllipsoid_finite_cover_le_l2"]
  n51["· logEntropy_le_log_of_isCover"]
  n52["· spectralAxis_sq_exists_eq_eigenvalue"]
  n53["· spectralEigenvalueAxis_antitone"]
  n54["· spectralAxis_antitone"]
  n55["· spectralEllipsoid_tail_sq_le"]
  n56["· spectralEllipsoid_singleton_cover"]
  n57["★ spectralEllipsoid_logEntropy_le_of_polynomial_decay_general"]
  n58["★ spectralEllipsoid_logEntropy_le_of_polynomial_decay_const"]
  n59["★ spectralEllipsoid_logEntropy_le_of_polynomial_decay"]
  n1 --> n0
  n2 --> n0
  n3 --> n0
  n3 --> n2
  n5 --> n4
  n6 --> n5
  n9 --> n0
  n9 --> n8
  n10 --> n0
  n10 --> n9
  n11 --> n0
  n11 --> n2
  n11 --> n10
  n12 --> n0
  n13 --> n0
  n14 --> n0
  n14 --> n2
  n14 --> n10
  n15 --> n0
  n15 --> n3
  n15 --> n13
  n15 --> n14
  n15 --> n2
  n17 --> n0
  n17 --> n3
  n17 --> n15
  n17 --> n16
  n19 --> n18
  n22 --> n21
  n23 --> n0
  n23 --> n3
  n23 --> n17
  n23 --> n19
  n23 --> n20
  n23 --> n22
  n26 --> n25
  n31 --> n24
  n31 --> n30
  n33 --> n32
  n35 --> n32
  n35 --> n24
  n35 --> n33
  n35 --> n34
  n36 --> n32
  n37 --> n24
  n37 --> n35
  n37 --> n36
  n38 --> n24
  n38 --> n31
  n38 --> n37
  n39 --> n24
  n39 --> n28
  n39 --> n29
  n39 --> n38
  n40 --> n24
  n40 --> n26
  n40 --> n27
  n40 --> n39
  n41 --> n5
  n41 --> n24
  n41 --> n40
  n42 --> n4
  n42 --> n24
  n42 --> n5
  n42 --> n41
  n46 --> n43
  n46 --> n44
  n46 --> n45
  n47 --> n0
  n47 --> n1
  n48 --> n0
  n48 --> n1
  n48 --> n46
  n49 --> n0
  n49 --> n1
  n49 --> n42
  n49 --> n24
  n49 --> n46
  n49 --> n47
  n49 --> n48
  n50 --> n0
  n50 --> n1
  n50 --> n49
  n51 --> n4
  n51 --> n6
  n51 --> n5
  n52 --> n0
  n52 --> n3
  n52 --> n2
  n52 --> n14
  n53 --> n0
  n53 --> n2
  n53 --> n10
  n54 --> n0
  n54 --> n3
  n54 --> n53
  n55 --> n0
  n55 --> n1
  n55 --> n47
  n56 --> n0
  n56 --> n1
  n56 --> n55
  n56 --> n46
  n57 --> n0
  n57 --> n1
  n57 --> n3
  n57 --> n6
  n57 --> n7
  n57 --> n2
  n57 --> n11
  n57 --> n12
  n57 --> n23
  n57 --> n50
  n57 --> n4
  n57 --> n51
  n57 --> n52
  n57 --> n54
  n57 --> n56
  n58 --> n0
  n58 --> n1
  n58 --> n3
  n58 --> n6
  n58 --> n7
  n58 --> n57
  n59 --> n0
  n59 --> n1
  n59 --> n3
  n59 --> n6
  n59 --> n7
  n59 --> n58
  class n59 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
