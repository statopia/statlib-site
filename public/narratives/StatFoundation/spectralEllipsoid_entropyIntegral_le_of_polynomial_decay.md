# Proof narrative — spectralEllipsoid_entropyIntegral_le_of_polynomial_decay

Root: **spectralEllipsoid_entropyIntegral_le_of_polynomial_decay** (theorem) `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:2274` · topic `StatFoundation`
Closure: 63 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 76: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
  ◆ `spectralSubspace` — abbrev · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1775`  _(also used by 31: specBasis, hb_coe, hb_bridge, …)_
    ◆ `spectralEigenvalueAxis` — def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1341`  _(also used by 1: spectralEigenvalueAxis_tendsto_zero)_
  ◆ `spectralAxis` — def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1345`  _(also used by 5: rkhsBall_L2_logEntropy_le_of_polynomial_decay, rkhsBall_L2_entropyIntegral_le_of_polynomial_decay, spectralAxis_tendsto_zero, …)_
      ◆ `IsCover` — def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:75`  _(also used by 20: rkhsBall_exists_sup_cover_le_of_domainCover, rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, …)_
    ◆ `coveringNumber` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:81`  _(also used by 11: rkhsBall_coveringNumber_le_of_domainCover, rkhsBall_coveringNumber_le_of_L2_internal, rkhsBall_logEntropy_L2_le, …)_
  ◆ `logEntropy` — noncomputable def · `Statlib/StatFoundation/Vocabulary/CoveringNumbers.lean:85`  _(also used by 17: rkhsBall_logEntropy_L2_le, rkhsBall_logEntropyIntegral_truncated_le, rkhsBall_logEntropy_L2_le_of_range, …)_
  ◆ `spectralEllipsoidRateConstant` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:1812`  _(also used by 3: rkhsBall_L2_logEntropy_le_of_polynomial_decay, rkhsBall_L2_entropyIntegral_le_of_polynomial_decay, spectralEllipsoid_logEntropy_le_of_polynomial_decay)_
    · `sqrt_mul_rpow_two_div` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:2205`
    · `div_rpow_eq_mul_rpow_neg` — lemma · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:2212`
  ★ `entropyIntegral_le_of_rate` — theorem · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:2219`  _(also used by 1: rkhsBall_L2_entropyIntegral_le_of_polynomial_decay)_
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
  ★ `spectralEllipsoid_logEntropy_le_of_polynomial_decay_const` — theorem · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:2146`  _(also used by 1: spectralEllipsoid_logEntropy_le_of_polynomial_decay)_
★ `spectralEllipsoid_entropyIntegral_le_of_polynomial_decay` — theorem · `Statlib/StatFoundation/BasicAnalysis/SpectralEntropy.lean:2274` **← headline**

> Closure has 63 declarations — diagram omitted (cap 60).
