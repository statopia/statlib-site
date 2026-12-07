# Proof narrative — kernelIntegral_nonzero_spectrum_eq_covariance

Root: **kernelIntegral_nonzero_spectrum_eq_covariance** (theorem) `Statlib/Nonparametric/Spectral/Embedding.lean:3458` · topic `Nonparametric`
Closure: 59 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 124: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
  ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 87: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
      ◆ `rkhsMemLp` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:26`  _(also used by 7: spectral_kernel_projection_ae, rkhsEmbedding_adjoint_apply, rkhsEmbedding_injective_of_fullSupport, …)_
          ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
          ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
        ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 245: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
      ◆ `rkhsLinearMap` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:41`  _(also used by 2: rkhsEmbedding_norm_le, kernelIntegralOperator_apply_ae)_
      · `rkhsLinearMap_bound` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:71`  _(also used by 1: rkhsEmbedding_norm_le)_
  ◆ `rkhsEmbedding` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:103`  _(also used by 52: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, rkhsEmbedding_norm_le, …)_
  ◆ `kernelIntegralOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:254`  _(also used by 18: kernelIntegralOperator_apply_ae, kernelIntegralOperator_singular_eq, rkhsEmbedding_singular_system, …)_
  ◆ `rkhsCovarianceOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:244`  _(also used by 38: spectral_projection_mem_localized_class, spectral_kernel_projection_ae, localized_prediction_rademacher_le_spectrum, …)_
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
  ★ `compactPositive_spectralAxis` — theorem · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1140`  _(also used by 3: rkhsEmbedding_singular_system, rkhs_norm_eq_spectral_tsum, compact_positive_tikhonov_source_condition_bound)_
    ★ `rkhsEmbedding_isCompact_of_continuous_representer` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:1910`  _(also used by 1: rkhsCovarianceOperator_isCompact)_
  ★ `kernelIntegralOperator_isCompact` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:2076`
  ★ `kernelIntegralOperator_isPositive` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:278`
  ◆ `rkhsCovarianceSingularVector` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:3105`  _(also used by 2: rkhsCovarianceSingularVector_ne_zero, rkhsSingularVector_covarianceAxis)_
    · `rkhsCovarianceSingularVector_eigen` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3112`
            · `rkhsCovarianceSingularVector_adjoint_inner` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3178`
        · `rkhsCovarianceSingularVector_inner` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3198`
  · `E_inv_sqrt_mul` — private lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3099`
        · `rkhsCovarianceSingularVector_norm_sq` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3224`
      · `rkhsCovarianceSingularVector_norm` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3250`
      · `rkhsCovarianceSingularVector_pairwise` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3263`
    · `rkhsCovarianceSingularVector_orthonormal` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3280`
      · `mem_orthogonal_range_iff_generators` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3287`  _(also used by 1: spectral_kernel_projection_ae)_
      · `rkhsCovarianceSingularVector_inner_embedding` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3318`
        · `compactSelfAdjoint_ker_orth_orth` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1191`  _(also used by 2: rk024_singular_expansion, compactSelfAdjoint_tsum_expansion)_
      · `positiveAxis_span_orth_eq_ker` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3307`  _(also used by 4: spectral_kernel_projection_ae, rkhsCovarianceOperator_posAxis_span_orth_bot, rk024_singular_expansion, …)_
        · `adjoint_zero_iff_integral_zero` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3329`  _(also used by 1: rkhsEmbedding_range_subset_integral_ker_orth)_
      · `rkhsEmbedding_mem_ker_integral_iff` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3362`
    · `rkhsCovarianceSingularVector_span_orth_eq_ker` — lemma · `Statlib/Nonparametric/Spectral/Embedding.lean:3393`
  ◆ `rkhsCovarianceAxis` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:3436`  _(also used by 5: rkhsSingularVector_covarianceAxis, spectralSubspace_inner_hilbertBasis_eq_singular_inner, rkhsBall_L2_finite_cover_le_internal, …)_
★ `kernelIntegral_nonzero_spectrum_eq_covariance` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:3458` **← headline**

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
  n9["◆ kernelIntegralOperator"]
  n10["◆ rkhsCovarianceOperator"]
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
  n39["★ kernelIntegralOperator_isCompact"]
  n40["★ kernelIntegralOperator_isPositive"]
  n41["◆ rkhsCovarianceSingularVector"]
  n42["· rkhsCovarianceSingularVector_eigen"]
  n43["· rkhsCovarianceSingularVector_adjoint_inner"]
  n44["· rkhsCovarianceSingularVector_inner"]
  n45["· E_inv_sqrt_mul"]
  n46["· rkhsCovarianceSingularVector_norm_sq"]
  n47["· rkhsCovarianceSingularVector_norm"]
  n48["· rkhsCovarianceSingularVector_pairwise"]
  n49["· rkhsCovarianceSingularVector_orthonormal"]
  n50["· mem_orthogonal_range_iff_generators"]
  n51["· rkhsCovarianceSingularVector_inner_embedding"]
  n52["· compactSelfAdjoint_ker_orth_orth"]
  n53["· positiveAxis_span_orth_eq_ker"]
  n54["· adjoint_zero_iff_integral_zero"]
  n55["· rkhsEmbedding_mem_ker_integral_iff"]
  n56["· rkhsCovarianceSingularVector_span_orth_eq_ker"]
  n57["◆ rkhsCovarianceAxis"]
  n58["★ kernelIntegral_nonzero_spectrum_eq_covariance"]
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
  n10 --> n8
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
  n37 --> n1
  n37 --> n36
  n38 --> n0
  n38 --> n8
  n38 --> n2
  n38 --> n6
  n39 --> n0
  n39 --> n9
  n39 --> n8
  n39 --> n38
  n40 --> n0
  n40 --> n9
  n40 --> n8
  n41 --> n1
  n41 --> n9
  n41 --> n8
  n42 --> n1
  n42 --> n9
  n42 --> n10
  n42 --> n41
  n42 --> n8
  n43 --> n1
  n43 --> n9
  n43 --> n8
  n44 --> n1
  n44 --> n9
  n44 --> n41
  n44 --> n8
  n44 --> n43
  n46 --> n1
  n46 --> n9
  n46 --> n41
  n46 --> n44
  n46 --> n45
  n47 --> n1
  n47 --> n9
  n47 --> n41
  n47 --> n46
  n48 --> n1
  n48 --> n9
  n48 --> n41
  n48 --> n44
  n49 --> n1
  n49 --> n9
  n49 --> n41
  n49 --> n47
  n49 --> n48
  n51 --> n1
  n51 --> n9
  n51 --> n41
  n51 --> n8
  n53 --> n1
  n53 --> n52
  n54 --> n8
  n54 --> n9
  n55 --> n10
  n55 --> n8
  n55 --> n9
  n55 --> n5
  n55 --> n54
  n56 --> n1
  n56 --> n9
  n56 --> n41
  n56 --> n10
  n56 --> n8
  n56 --> n50
  n56 --> n51
  n56 --> n53
  n56 --> n55
  n57 --> n1
  n57 --> n9
  n57 --> n10
  n57 --> n41
  n57 --> n42
  n57 --> n49
  n57 --> n56
  n58 --> n0
  n58 --> n1
  n58 --> n9
  n58 --> n10
  n58 --> n8
  n58 --> n37
  n58 --> n39
  n58 --> n40
  n58 --> n57
  n58 --> n41
  n58 --> n45
  class n58 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
