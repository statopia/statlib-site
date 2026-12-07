# Proof narrative — rkhsEmbedding_singular_system

Root: **rkhsEmbedding_singular_system** (theorem) `Statlib/Nonparametric/Spectral/Embedding.lean:3057` · topic `Nonparametric`
Closure: 55 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 112: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
  ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 88: integral_eval_eigenvector_sq_eq, integral_eval_eigenvector_sq_comp_eq, lintegral_eval_eigenvector_sq_comp_eq, …)_
      ◆ `rkhsMemLp` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:26`  _(also used by 7: spectral_kernel_projection_ae, rkhsEmbedding_adjoint_apply, rkhsEmbedding_injective_of_fullSupport, …)_
          ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
          ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
        ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 246: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
      ◆ `rkhsLinearMap` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:41`  _(also used by 2: rkhsEmbedding_norm_le, kernelIntegralOperator_apply_ae)_
      · `rkhsLinearMap_bound` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:71`  _(also used by 1: rkhsEmbedding_norm_le)_
  ◆ `rkhsEmbedding` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:103`  _(also used by 50: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, rkhsEmbedding_norm_le, …)_
  ◆ `rkhsCovarianceOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:244`  _(also used by 28: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, localized_prediction_rademacher_le_spectrum, …)_
  ◆ `rkhsSingularVector` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:2140`  _(also used by 12: spectral_projection_mem_localized_class, rkhsEmbedding_singular_inner, rkhs_norm_eq_spectral_tsum, …)_
  ◆ `kernelIntegralOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:254`  _(also used by 32: kernelIntegralOperator_isPositive, kernelIntegralOperator_apply_ae, kernelIntegralOperator_isCompact, …)_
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
  ★ `compactPositive_spectralAxis` — theorem · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1140`  _(also used by 3: kernelIntegral_nonzero_spectrum_eq_covariance, rkhs_norm_eq_spectral_tsum, compact_positive_tikhonov_source_condition_bound)_
    ★ `rkhsEmbedding_isCompact_of_continuous_representer` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:1910`  _(also used by 1: kernelIntegralOperator_isCompact)_
  ★ `rkhsCovarianceOperator_isCompact` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:2059`  _(also used by 2: rkhs_norm_eq_spectral_tsum, rkhs_covariance_regularized_whitening_moments)_
  ★ `rkhsCovarianceOperator_isPositive` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:266`  _(also used by 2: rkhs_norm_eq_spectral_tsum, rkhs_covariance_regularized_whitening_moments)_
        · `rkhsEmbedding_inner_eq_covariance` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2107`  _(also used by 6: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, rkhsEmbedding_ker_bot, …)_
        · `rkhsEmbedding_eigenvector_norm_sq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2151`  _(also used by 4: covariance_eigenvalues_summable_trace_le, spectral_projection_mem_localized_class, integral_eval_eigenvector_sq_eq, …)_
  · `rkhsEmbedding_eigenvector_norm` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2177`
    · `rkhsSingularVector_norm` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2901`
      · `rkhsSingularVector_inner` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2991`
      · `rkhsEmbedding_eigenvector_inner` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2120`
    · `rkhsSingularVector_pairwise` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3017`
  · `rkhsSingularVector_orthonormal` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3041`  _(also used by 2: spectral_projection_mem_localized_class, rkhsEmbedding_ball_image_eq_spectralEllipsoid)_
    · `rkhsEmbedding_adjoint_singular` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2920`
    · `inv_sqrt_mul` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2101`
  · `kernelIntegralOperator_singular_eq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2957`
  · `rkhsEmbedding_image_singular` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:2943`  _(also used by 2: rk024_singular_expansion, rkhsEmbedding_ball_image_eq_spectralEllipsoid)_
★ `rkhsEmbedding_singular_system` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:3057` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ RKHSModel"]
  n1["▣ CompactPositiveSpectralAxis"]
  n2["◆ rkhsMemLp"]
  n3["◆ bias"]
  n4["▣ DenseLayer"]
  n5["◆ apply"]
  n6["◆ rkhsLinearMap"]
  n7["· rkhsLinearMap_bound"]
  n8["◆ rkhsEmbedding"]
  n9["◆ rkhsCovarianceOperator"]
  n10["◆ rkhsSingularVector"]
  n11["◆ kernelIntegralOperator"]
  n12["▣ CompactSelfAdjointEigendecomposition"]
  n13["◆ nonzeroSpectrum"]
  n14["◆ eigendecompIndex"]
  n15["· finite_nonzero_spectrum_eps"]
  n16["· countable_nonzeroSpectrum"]
  n17["◆ eigendecompEigenvalue"]
  n18["· eigenspace_finiteDimensional_of_isCompact"]
  n19["◆ eigendecompVector"]
  n20["· eigendecompVector_eigen"]
  n21["· eigendecompEigenvalue_ne_zero"]
  n22["· eigendecomp_orthonormal"]
  n23["◆ rayleighSet"]
  n24["· clm_norm_apply_le"]
  n25["· inner_self_abs_le_norm"]
  n26["· norm_unit_smul"]
  n27["· inner_smul_smul"]
  n28["· inner_self_abs_le_sup"]
  n29["· inner_smul_unit_self"]
  n30["· polarization_real"]
  n31["· unit_norm_apply_le_sup"]
  n32["· norm_eq_sSup_inner_self"]
  n33["· compact_selfadj_has_nontrivial_eigenvalue"]
  n34["· eigenspace_subset_span"]
  n35["· eigenvector_closure_span_eq_ker_orthogonal"]
  n36["· eigendecomp_finite_eps"]
  n37["★ compactSelfAdjoint_exists_eigendecomposition"]
  n38["★ compactPositive_spectralAxis"]
  n39["★ rkhsEmbedding_isCompact_of_continuous_representer"]
  n40["★ rkhsCovarianceOperator_isCompact"]
  n41["★ rkhsCovarianceOperator_isPositive"]
  n42["· rkhsEmbedding_inner_eq_covariance"]
  n43["· rkhsEmbedding_eigenvector_norm_sq"]
  n44["· rkhsEmbedding_eigenvector_norm"]
  n45["· rkhsSingularVector_norm"]
  n46["· rkhsSingularVector_inner"]
  n47["· rkhsEmbedding_eigenvector_inner"]
  n48["· rkhsSingularVector_pairwise"]
  n49["· rkhsSingularVector_orthonormal"]
  n50["· rkhsEmbedding_adjoint_singular"]
  n51["· inv_sqrt_mul"]
  n52["· kernelIntegralOperator_singular_eq"]
  n53["· rkhsEmbedding_image_singular"]
  n54["★ rkhsEmbedding_singular_system"]
  n2 --> n0
  n4 --> n3
  n5 --> n4
  n5 --> n3
  n6 --> n0
  n6 --> n2
  n6 --> n5
  n7 --> n0
  n7 --> n6
  n7 --> n2
  n8 --> n0
  n8 --> n6
  n8 --> n7
  n9 --> n0
  n9 --> n8
  n10 --> n0
  n10 --> n1
  n10 --> n9
  n10 --> n8
  n11 --> n0
  n11 --> n8
  n14 --> n13
  n16 --> n13
  n16 --> n15
  n17 --> n14
  n19 --> n14
  n19 --> n18
  n20 --> n14
  n20 --> n19
  n20 --> n17
  n20 --> n18
  n21 --> n14
  n21 --> n17
  n22 --> n14
  n22 --> n19
  n22 --> n18
  n25 --> n24
  n28 --> n26
  n28 --> n27
  n31 --> n26
  n31 --> n29
  n31 --> n30
  n32 --> n23
  n32 --> n25
  n32 --> n28
  n32 --> n31
  n32 --> n26
  n33 --> n23
  n33 --> n25
  n33 --> n32
  n33 --> n24
  n34 --> n13
  n34 --> n19
  n34 --> n18
  n35 --> n19
  n35 --> n14
  n35 --> n17
  n35 --> n20
  n35 --> n21
  n35 --> n33
  n35 --> n13
  n35 --> n34
  n36 --> n14
  n36 --> n17
  n36 --> n15
  n37 --> n12
  n37 --> n14
  n37 --> n13
  n37 --> n16
  n37 --> n17
  n37 --> n19
  n37 --> n20
  n37 --> n21
  n37 --> n22
  n37 --> n35
  n37 --> n36
  n38 --> n1
  n38 --> n37
  n39 --> n0
  n39 --> n8
  n39 --> n2
  n39 --> n6
  n40 --> n0
  n40 --> n9
  n40 --> n39
  n40 --> n8
  n41 --> n0
  n41 --> n9
  n41 --> n8
  n42 --> n0
  n42 --> n8
  n42 --> n9
  n43 --> n0
  n43 --> n1
  n43 --> n9
  n43 --> n8
  n43 --> n42
  n44 --> n0
  n44 --> n1
  n44 --> n9
  n44 --> n8
  n44 --> n43
  n45 --> n0
  n45 --> n1
  n45 --> n9
  n45 --> n10
  n45 --> n44
  n46 --> n0
  n46 --> n1
  n46 --> n9
  n46 --> n10
  n46 --> n8
  n47 --> n0
  n47 --> n1
  n47 --> n9
  n47 --> n8
  n47 --> n42
  n48 --> n0
  n48 --> n1
  n48 --> n9
  n48 --> n10
  n48 --> n8
  n48 --> n46
  n48 --> n47
  n49 --> n0
  n49 --> n1
  n49 --> n9
  n49 --> n10
  n49 --> n45
  n49 --> n48
  n50 --> n0
  n50 --> n1
  n50 --> n9
  n50 --> n8
  n50 --> n10
  n52 --> n0
  n52 --> n1
  n52 --> n9
  n52 --> n11
  n52 --> n10
  n52 --> n8
  n52 --> n50
  n52 --> n51
  n53 --> n0
  n53 --> n1
  n53 --> n9
  n53 --> n8
  n53 --> n10
  n54 --> n0
  n54 --> n1
  n54 --> n9
  n54 --> n10
  n54 --> n11
  n54 --> n8
  n54 --> n38
  n54 --> n40
  n54 --> n41
  n54 --> n49
  n54 --> n52
  n54 --> n53
  n54 --> n44
  class n54 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
