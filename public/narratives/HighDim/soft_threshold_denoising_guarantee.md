# Proof narrative — soft_threshold_denoising_guarantee

Root: **soft_threshold_denoising_guarantee** (theorem) `Statlib/HighDim/MatrixRecovery/SoftThresholdDenoisingGuarantee.lean:13` · topic `HighDim`
Closure: 67 declarations across 18 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `opNorm` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:13`  _(also used by 25: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, svSoftThreshold_eq_prox_nuclearNorm, …)_
  ▣ `SVD` — structure · `Statlib/HighDim/Vocabulary/SVD.lean:37`  _(also used by 40: svdPosU, svdPosV, fenchel_dual_nuclear_norm_prox, …)_
  ★ `svd_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:20`  _(also used by 9: sorted_svd_exists, nuclearNorm_add_le, nuclearNorm_eq_svd_singularValue_sum, …)_
  ◆ `soft` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:22`  _(also used by 1: svSoftThreshold_eq_prox_nuclearNorm)_
  ◆ `svSoftThreshold` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:31`  _(also used by 3: fenchel_dual_nuclear_norm_prox, svSoftThreshold_eq_prox_nuclearNorm, svSoftThreshold_frobenius_non_expansive)_
  ◆ `frobeniusNorm` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:26`  _(also used by 26: hard_sv_threshold_is_rank_constrained_minimizer, low_rank_frobenius_error_decomposition, rank_one_sin_theta_vec_dist, …)_
    ◆ `singularValues` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:108`  _(also used by 2: fenchel_dual_nuclear_norm_prox, leftSingularVectors)_
  ◆ `nuclearNorm` — noncomputable def · `Statlib/HighDim/Vocabulary/SVD.lean:151`  _(also used by 18: nuclearNormSubdifferential, fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, …)_
  · `opNorm_nonneg` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2569`  _(also used by 9: column_alpha_bound, wedin_sin_theta, dual_certificate_criterion, …)_
    · `opNorm_eq_l2` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2561`  _(also used by 6: fenchel_dual_nuclear_norm_prox, opNorm_transpose_vec_le, nuclear_subgradient_compact, …)_
  · `opNorm_transpose` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2848`  _(also used by 2: column_beta_bound, rank_r_spectral_initialization)_
  ◆ `traceInner` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:18`  _(also used by 12: nuclearNormSubdifferential, fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, …)_
      ◆ `singularValue` — def · `Statlib/HighDim/Vocabulary/SVD.lean:79`  _(also used by 30: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, nuclearNorm_eq_svd_singularValue_sum, …)_
    ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 234: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
      · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 34: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
      ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 58: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
    ◆ `singularValues` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:22`  _(also used by 32: k3_svlog_j1_from_cordes_norm, k3_inverse_head_from_j1_on_inverses, k3_araki_heinz_svlog_full_prefix_det, …)_
    ★ `svd_singular_values_unique` — theorem · `Statlib/HighDim/MatrixAnalysis/SVDFoundation.lean:663`  _(also used by 10: fenchel_dual_nuclear_norm_prox, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
  ★ `nuclearNorm_nonneg` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:22`  _(also used by 7: fenchel_dual_nuclear_norm_prox, svSoftThreshold_eq_prox_nuclearNorm, svSoftThreshold_frobenius_non_expansive, …)_
    ★ `nuclearNorm_eq_iSup_opNorm_le_one` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:1269`  _(also used by 6: fenchel_dual_nuclear_norm_prox, svSoftThreshold_eq_prox_nuclearNorm, svSoftThreshold_frobenius_non_expansive, …)_
  ★ `trace_dual_nuclear_op` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:2847`  _(also used by 8: fenchel_dual_nuclear_norm_prox, svSoftThreshold_eq_prox_nuclearNorm, svSoftThreshold_frobenius_non_expansive, …)_
  ◆ `frobeniusNormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:105`  _(also used by 63: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, diag_sq_sum_le_frobeniusNormSq, …)_
    ★ `svd_sorted_exists` — theorem · `Statlib/HighDim/MatrixAnalysis/SvdSortedExists.lean:13`  _(also used by 4: fenchel_dual_nuclear_norm_prox, weyl_product_inequality, caiZhang_quadratic_polarization, …)_
    · `singularValues_eq_vocabulary` — lemma · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:30`  _(also used by 9: ky_fan_singular_values_product, sv_diag_singularValues, low_rank_frobenius_error_decomposition, …)_
  ★ `rank_svSoftThreshold_le_of_tail_singularValues_le` — theorem · `Statlib/HighDim/MatrixAnalysis/SoftThresholdDenoisingHelpers.lean:613`
      ◆ `sortedEigenvalues` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:11`  _(also used by 21: fischer_inequality, sortedEigenvalues_le_of_add_posSemidef, hermitian_trace_exp_mono_of_sub_posSemidef, …)_
      ◆ `eigenSubspaceLe` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:16`  _(also used by 10: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality, proj_coeff_zero_of_mem, …)_
          ◆ `eigenSubspaceGt` — noncomputable def · `Statlib/HighDim/Vocabulary/Spectral.lean:23`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
        · `finrank_eigenSubspaceLe` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:435`  _(also used by 4: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality, finrank_eigenSubspaceLe_eq_r, …)_
            · `sortedEigenvalues_mono` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:41`  _(also used by 4: wedin_sin_theta, sortedEigenvalues_zero_le_eigenvalue, eigenvalue_le_sortedEigenvalues_last, …)_
            · `sortedEigenvalues_lt_card_le_sorted` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:70`
      · `sortedEigenvalues_lt_card_eigen_le_sorted` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:79`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, wedin_sin_theta)_
          · `finrank_eigenSubspaceGt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:479`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
            · `card_sorted_le_eq_card_eigen_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:106`
      · `card_eigen_le_of_sorted_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:128`  _(also used by 1: wedin_sin_theta)_
          · `card_eigen_gt_ge_of_sorted_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:148`  _(also used by 1: sortedEigenvalues_le_of_add_posSemidef)_
          · `exists_ne_zero_mem_inf_of_finrank_lt_add` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:830`  _(also used by 1: sortedEigenvalues_le_of_add_posSemidef)_
        · `toEuclideanLin_eigenvectorBasis` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:201`  _(also used by 2: wedin_sin_theta, norm_weighted_resolvent_le)_
        · `toEuclideanLin_sum_repr` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:208`  _(also used by 1: toEuclideanLin_sub_smul_eq_sum_eigen_sub)_
            · `hermitian_rayleigh_eq_sum_eigen` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:226`  _(also used by 1: topEigenvalue_nonneg_and_rayleigh_bound)_
            · `orthonormalBasis_norm_sq_eq_sum_repr_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:259`  _(also used by 5: col_energy_eq_off_energy, off_target_energy_eq_one_sub_single_coeff_sq, gaussian_krr_empirical_prediction_risk, …)_
            · `hermitian_rayleigh_le_of_support_eigen_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:415`
            · `eigenSubspaceLe_coeff_zero_of_lt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:448`  _(also used by 1: proj_coeff_zero_of_mem)_
          · `eigenSubspaceLe_rayleigh_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:470`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
            · `abs_rayleigh_le_l2_opNorm` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:162`  _(also used by 6: abs_quadratic_le_opNorm_mul_norm_sq, sortedEigenvalues_zero_le_rayleigh, rayleigh_le_sortedEigenvalues_last, …)_
          · `inner_self_op_le_l2_opNorm_mul_norm_sq` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:187`  _(also used by 3: posDef_sub_of_topEigenvalue_lt, norm_weighted_resolvent_le, norm_resolvent_le_inv_gap)_
            · `hermitian_rayleigh_gt_of_support_eigen_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:514`
            · `eigenSubspaceGt_coeff_zero_of_le` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:492`
          · `eigenSubspaceGt_rayleigh_gt` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:563`  _(also used by 2: sortedEigenvalues_le_of_add_posSemidef, von_neumann_trace_inequality)_
        · `weyl_sorted_upper` — lemma · `Statlib/HighDim/SpectralPerturbation/Weyl.lean:112`
      ★ `weyl_sorted` — theorem · `Statlib/HighDim/SpectralPerturbation/Weyl.lean:176`  _(also used by 4: wedin_sin_theta, exists_perturbed_unit_eigenvector_near, real_eigenvalues_weyl_bound, …)_
      · `eigenvalues_lt_neg_singularValue_card_le` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:167`  _(also used by 1: wedin_sin_theta)_
    ★ `singular_value_properties` — theorem · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:39`  _(also used by 10: k3_svlog_j1_from_cordes_norm, ky_fan_singular_values_product, sv_diag_singularValues, …)_
        · `matrix_eigen_iff_toEuclideanLin` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:596`  _(also used by 1: exists_eigenvalue_eq_of_matrix_eigenvector)_
      · `eigenvector_mem_eigenSubspaceLe` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:47`  _(also used by 1: wedin_sin_theta)_
      · `orthogonal_eigen_family_card_le` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:114`  _(also used by 1: wedin_sin_theta)_
    · `euclidean_norm_eq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:95`  _(also used by 7: covering_number_sparse_ball, log_covering_number_sparse, extendByEquiv_norm, …)_
      · `opNorm_vec_le` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2551`  _(also used by 9: fenchel_dual_nuclear_norm_prox, opNorm_transpose_vec_le, column_alpha_bound, …)_
    ★ `rectangular_singularValues_weyl_upper` — theorem · `Statlib/HighDim/MatrixAnalysis/SoftThresholdDenoisingHelpers.lean:14`
  ★ `singularValues_tail_le_of_rank_add_opNorm_le` — theorem · `Statlib/HighDim/MatrixAnalysis/SoftThresholdDenoisingHelpers.lean:586`
    ◆ `IsSparse` — def · `Statlib/HighDim/Vocabulary/Sparse.lean:36`  _(also used by 49: threshold_head_quadratic_remainder_abs_from_bilinear_l2_tail, subgaussian_l1_shell_localized_centered_tail_from_sparse_approximation_cover, subgaussian_l1_shell_localized_centered_tail_from_sparse_ball_approximation_cover, …)_
    ◆ `l1Norm` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:17`  _(also used by 225: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
    ◆ `toEuclidean` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:109`  _(also used by 28: sampleSecondMoment_quadratic_eq_l2NormSq_div, sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, …)_
    · `sparse_l1Norm_of_euclidean_le_sqrt_s_mul_norm` — lemma · `Statlib/HighDim/Geometry/CoveringNumbers.lean:819`  _(also used by 2: sparse_euclidean_cover_to_l1_cover, normalized_sparse_euclidean_cover_to_unit_l1_cover)_
    ★ `frobenius_norm_svd_relation` — theorem · `Statlib/HighDim/MatrixAnalysis/FrobeniusNormSvdRelation.lean:11`  _(also used by 5: balanced_factor_gram_error_le, low_rank_frobenius_error_decomposition, singularValues_sq_sub_le_frobeniusNorm_sq, …)_
  ★ `nuclear_norm_le_sqrt_rank_mul_frobenius` — theorem · `Statlib/HighDim/MatrixAnalysis/NuclearNormLeSqrtRank.lean:14`  _(also used by 4: nuclear_subgradient_compact, nuclearNorm_le_sqrt_two_mul_rank_mul_frobenius_of_rank_le, rank_constrained_denoising_frobenius_bound_s2, …)_
★ `soft_threshold_denoising_guarantee` — theorem · `Statlib/HighDim/MatrixRecovery/SoftThresholdDenoisingGuarantee.lean:13` **← headline**

> Closure has 67 declarations — diagram omitted (cap 60).
