# Proof narrative — rkhs_norm_eq_spectral_tsum

Root: **rkhs_norm_eq_spectral_tsum** (theorem) `Statlib/Nonparametric/Spectral/Embedding.lean:3622` · topic `Nonparametric`
Closure: 51 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 123: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
      ◆ `rkhsMemLp` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:26`  _(also used by 7: spectral_kernel_projection_ae, rkhsEmbedding_adjoint_apply, rkhsEmbedding_injective_of_fullSupport, …)_
        ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
        ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
  ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 244: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ◆ `rkhsLinearMap` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:41`  _(also used by 2: rkhsEmbedding_norm_le, kernelIntegralOperator_apply_ae)_
    · `rkhsLinearMap_bound` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:71`  _(also used by 1: rkhsEmbedding_norm_le)_
  ◆ `rkhsEmbedding` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:103`  _(also used by 55: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, rkhsEmbedding_norm_le, …)_
  ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 94: rkhsEmbedding_eigenvector_inner, rkhsEmbedding_eigenvector_norm_sq, rkhsEmbedding_eigenvector_norm, …)_
  ◆ `rkhsCovarianceOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:244`  _(also used by 34: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, localized_prediction_rademacher_le_spectrum, …)_
  ◆ `rkhsSingularVector` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:2140`  _(also used by 18: spectral_projection_mem_localized_class, rkhsSingularVector_norm, rkhsEmbedding_adjoint_singular, …)_
      ▣ `CompactSelfAdjointEigendecomposition` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1072`  _(also used by 3: compactSelfAdjoint_span_orth_eq_ker, compactSelfAdjoint_eW_orth_bot, compactSelfAdjoint_tsum_expansion)_
      ◆ `nonzeroSpectrum` — def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:675`
      ◆ `eigendecompIndex` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:703`
        · `finite_nonzero_spectrum_eps` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:569`
      · `countable_nonzeroSpectrum` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:680`
      ◆ `eigendecompEigenvalue` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:709`
        · `eigenspace_finiteDimensional_of_isCompact` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:509`
      ◆ `eigendecompVector` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:714`
      · `eigendecompVector_eigen` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:723`
      · `eigendecompEigenvalue_ne_zero` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:739`
      · `eigendecomp_orthonormal` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:745`
          ◆ `rayleighSet` — def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:121`
          · `clm_norm_apply_le` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:51`  _(also used by 1: eigenvalue_le_opNorm)_
          · `inner_self_abs_le_norm` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:69`
            · `norm_unit_smul` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:106`  _(also used by 2: ae_gaussianDirection_unit, overlap_sq_mem_Icc_secants)_
            · `inner_smul_smul` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:78`
            · `inner_self_abs_le_sup` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:125`
            · `inner_smul_unit_self` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:99`
            · `polarization_real` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:86`
            · `unit_norm_apply_le_sup` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:162`
          · `norm_eq_sSup_inner_self` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:208`
        · `compact_selfadj_has_nontrivial_eigenvalue` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:290`
        · `eigenspace_subset_span` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:866`
      · `eigenvector_closure_span_eq_ker_orthogonal` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:905`
      · `eigendecomp_finite_eps` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:797`
    ★ `compactSelfAdjoint_exists_eigendecomposition` — theorem · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1088`  _(also used by 1: compactSelfAdjoint_tsum_expansion)_
  ★ `compactPositive_spectralAxis` — theorem · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1140`  _(also used by 3: rkhsEmbedding_singular_system, kernelIntegral_nonzero_spectrum_eq_covariance, compact_positive_tikhonov_source_condition_bound)_
    ★ `rkhsEmbedding_isCompact_of_continuous_representer` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:1910`  _(also used by 1: kernelIntegralOperator_isCompact)_
  ★ `rkhsCovarianceOperator_isCompact` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:2059`  _(also used by 2: rkhsEmbedding_singular_system, rkhs_covariance_regularized_whitening_moments)_
  ★ `rkhsCovarianceOperator_isPositive` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:266`  _(also used by 2: rkhsEmbedding_singular_system, rkhs_covariance_regularized_whitening_moments)_
      · `compactSelfAdjoint_ker_orth_orth` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1191`  _(also used by 2: rk024_singular_expansion, compactSelfAdjoint_tsum_expansion)_
    · `positiveAxis_span_orth_eq_ker` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3307`  _(also used by 4: spectral_kernel_projection_ae, rkhsCovarianceSingularVector_span_orth_eq_ker, rk024_singular_expansion, …)_
      · `rkhsEmbedding_inner_eq_covariance` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2107`  _(also used by 6: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, rkhsEmbedding_eigenvector_inner, …)_
    · `rkhsEmbedding_ker_bot` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3526`
  · `rkhsCovarianceOperator_posAxis_span_orth_bot` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3557`  _(also used by 1: rkhsCovarianceOperator_spectralHilbertBasis)_
    · `rkhsEmbedding_singular_inner_cov` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3585`  _(also used by 2: spectral_projection_mem_localized_class, mercer_cross_integral)_
    · `C_inv_sqrt_mul` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3520`
  · `rkhsEmbedding_singular_inner` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3600`  _(also used by 2: spectral_projection_mem_localized_class, rkhsEmbedding_ball_image_eq_spectralEllipsoid)_
  · `hilbert_parseval_norm_sq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3573`  _(also used by 3: spectral_projection_mem_localized_class, localized_prediction_rademacher_le_spectrum, rkhsBall_L2_finite_cover_le_singleton_of_tail)_
★ `rkhs_norm_eq_spectral_tsum` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:3622` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ RKHSModel"]
  n1["◆ rkhsMemLp"]
  n2["◆ bias"]
  n3["▣ DenseLayer"]
  n4["◆ apply"]
  n5["◆ rkhsLinearMap"]
  n6["· rkhsLinearMap_bound"]
  n7["◆ rkhsEmbedding"]
  n8["▣ CompactPositiveSpectralAxis"]
  n9["◆ rkhsCovarianceOperator"]
  n10["◆ rkhsSingularVector"]
  n11["▣ CompactSelfAdjointEigendecomposition"]
  n12["◆ nonzeroSpectrum"]
  n13["◆ eigendecompIndex"]
  n14["· finite_nonzero_spectrum_eps"]
  n15["· countable_nonzeroSpectrum"]
  n16["◆ eigendecompEigenvalue"]
  n17["· eigenspace_finiteDimensional_of_isCompact"]
  n18["◆ eigendecompVector"]
  n19["· eigendecompVector_eigen"]
  n20["· eigendecompEigenvalue_ne_zero"]
  n21["· eigendecomp_orthonormal"]
  n22["◆ rayleighSet"]
  n23["· clm_norm_apply_le"]
  n24["· inner_self_abs_le_norm"]
  n25["· norm_unit_smul"]
  n26["· inner_smul_smul"]
  n27["· inner_self_abs_le_sup"]
  n28["· inner_smul_unit_self"]
  n29["· polarization_real"]
  n30["· unit_norm_apply_le_sup"]
  n31["· norm_eq_sSup_inner_self"]
  n32["· compact_selfadj_has_nontrivial_eigenvalue"]
  n33["· eigenspace_subset_span"]
  n34["· eigenvector_closure_span_eq_ker_orthogonal"]
  n35["· eigendecomp_finite_eps"]
  n36["★ compactSelfAdjoint_exists_eigendecomposition"]
  n37["★ compactPositive_spectralAxis"]
  n38["★ rkhsEmbedding_isCompact_of_continuous_representer"]
  n39["★ rkhsCovarianceOperator_isCompact"]
  n40["★ rkhsCovarianceOperator_isPositive"]
  n41["· compactSelfAdjoint_ker_orth_orth"]
  n42["· positiveAxis_span_orth_eq_ker"]
  n43["· rkhsEmbedding_inner_eq_covariance"]
  n44["· rkhsEmbedding_ker_bot"]
  n45["· rkhsCovarianceOperator_posAxis_span_orth_bot"]
  n46["· rkhsEmbedding_singular_inner_cov"]
  n47["· C_inv_sqrt_mul"]
  n48["· rkhsEmbedding_singular_inner"]
  n49["· hilbert_parseval_norm_sq"]
  n50["★ rkhs_norm_eq_spectral_tsum"]
  n1 --> n0
  n3 --> n2
  n4 --> n3
  n4 --> n2
  n5 --> n0
  n5 --> n1
  n5 --> n4
  n6 --> n0
  n6 --> n5
  n6 --> n1
  n7 --> n0
  n7 --> n5
  n7 --> n6
  n9 --> n0
  n9 --> n7
  n10 --> n0
  n10 --> n8
  n10 --> n9
  n10 --> n7
  n13 --> n12
  n15 --> n12
  n15 --> n14
  n16 --> n13
  n18 --> n13
  n18 --> n17
  n19 --> n13
  n19 --> n18
  n19 --> n16
  n19 --> n17
  n20 --> n13
  n20 --> n16
  n21 --> n13
  n21 --> n18
  n21 --> n17
  n24 --> n23
  n27 --> n25
  n27 --> n26
  n30 --> n25
  n30 --> n28
  n30 --> n29
  n31 --> n22
  n31 --> n24
  n31 --> n27
  n31 --> n30
  n31 --> n25
  n32 --> n22
  n32 --> n24
  n32 --> n31
  n32 --> n23
  n33 --> n12
  n33 --> n18
  n33 --> n17
  n34 --> n18
  n34 --> n13
  n34 --> n16
  n34 --> n19
  n34 --> n20
  n34 --> n32
  n34 --> n12
  n34 --> n33
  n35 --> n13
  n35 --> n16
  n35 --> n14
  n36 --> n11
  n36 --> n13
  n36 --> n12
  n36 --> n15
  n36 --> n16
  n36 --> n18
  n36 --> n19
  n36 --> n20
  n36 --> n21
  n36 --> n34
  n36 --> n35
  n37 --> n8
  n37 --> n36
  n38 --> n0
  n38 --> n7
  n38 --> n1
  n38 --> n5
  n39 --> n0
  n39 --> n9
  n39 --> n38
  n39 --> n7
  n40 --> n0
  n40 --> n9
  n40 --> n7
  n42 --> n8
  n42 --> n41
  n43 --> n0
  n43 --> n7
  n43 --> n9
  n44 --> n7
  n44 --> n9
  n44 --> n43
  n45 --> n7
  n45 --> n8
  n45 --> n9
  n45 --> n42
  n45 --> n44
  n46 --> n8
  n46 --> n9
  n46 --> n7
  n46 --> n43
  n48 --> n8
  n48 --> n9
  n48 --> n7
  n48 --> n10
  n48 --> n46
  n48 --> n47
  n49 --> n4
  n50 --> n0
  n50 --> n7
  n50 --> n8
  n50 --> n9
  n50 --> n10
  n50 --> n37
  n50 --> n39
  n50 --> n40
  n50 --> n45
  n50 --> n4
  n50 --> n48
  n50 --> n49
  class n50 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
