# Proof narrative — compact_positive_tikhonov_source_condition_bound

Root: **compact_positive_tikhonov_source_condition_bound** (theorem) `Statlib/StatFoundation/BasicAnalysis/SpectralSourceCondition.lean:12` · topic `StatFoundation`
Closure: 57 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `CompactPositiveSpectralAxis` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1123`  _(also used by 91: rkhsEmbedding_eigenvector_inner, rkhsSingularVector, rkhsEmbedding_eigenvector_norm_sq, …)_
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
  ★ `compactPositive_spectralAxis` — theorem · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1140`  _(also used by 3: rkhsEmbedding_singular_system, kernelIntegral_nonzero_spectrum_eq_covariance, rkhs_norm_eq_spectral_tsum)_
  · `bessel_summable` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2075`
    · `orthonormal_orthogonalFamily` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1986`
  · `summable_smul_orthonormal` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2000`
  · `norm_sq_tsum_orthonormal` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2014`
  ◆ `spectralSubspace` — abbrev · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1775`  _(also used by 33: specBasis, hb_coe, hb_bridge, …)_
  ◆ `spectralProjection` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2038`
    ◆ `spectralHilbertBasis` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1781`  _(also used by 8: specBasis, hb_coe, spectralSubspace_inner_hilbertBasis_eq_singular_inner, …)_
    · `spectralHilbertBasis_coe` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1834`  _(also used by 1: spectralSubspace_inner_hilbertBasis_eq_singular_inner)_
  · `spectralProjection_hasSum` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2042`
  ★ `regularized_positive_operator_inverse_stability` — theorem · `Statlib/StatFoundation/BasicAnalysis/RegularizedInverse.lean:11`  _(also used by 2: bounded_random_design_ridge_population_risk, rkhs_covariance_regularized_whitening_moments)_
  ◆ `spectralDamping` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2104`  _(also used by 1: spectralDamping_hasSum)_
    ◆ `spectralRegularizedSolution` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2080`  _(also used by 1: spectralRegularizedSolution_hasSum)_
    · `spectralRegularizedSolution_summable` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2084`  _(also used by 1: spectralRegularizedSolution_hasSum)_
  ★ `spectralRegularizedSolution_normalEquation` — theorem · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2149`
  · `spectralRegularizedSolution_T_eq_damping` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2134`
  ◆ `spectralKernelComponent` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2053`
    ◆ `spectralBiasSeries` — noncomputable def · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2178`
    · `spectralBiasSeries_sq_summable` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2183`
        · `spectralBiasSeries_summable` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2198`
      · `spectralBiasSeries_mem_spectralSubspace` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2205`
  · `spectralKernelComponent_mem_orthogonal` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2064`
    · `spectralBiasSeries_inner_kernelComponent` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2214`
          · `spectralDamping_summable` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2108`  _(also used by 1: spectralDamping_hasSum)_
        · `spectralDamping_add_biasSeries` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2221`
      · `spectralDamping_eq_projection_sub_biasSeries` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2234`
    · `spectralDamping_sub_eq_neg` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2239`
  ★ `spectralDamping_bias_identity` — theorem · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2249`
  · `spectralProjection_add_kernelComponent` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:2058`
★ `compact_positive_tikhonov_source_condition_bound` — theorem · `Statlib/StatFoundation/BasicAnalysis/SpectralSourceCondition.lean:12` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ CompactPositiveSpectralAxis"]
  n1["▣ CompactSelfAdjointEigendecomposition"]
  n2["◆ nonzeroSpectrum"]
  n3["◆ eigendecompIndex"]
  n4["· finite_nonzero_spectrum_eps"]
  n5["· countable_nonzeroSpectrum"]
  n6["◆ eigendecompEigenvalue"]
  n7["· eigenspace_finiteDimensional_of_isCompact"]
  n8["◆ eigendecompVector"]
  n9["· eigendecompVector_eigen"]
  n10["· eigendecompEigenvalue_ne_zero"]
  n11["· eigendecomp_orthonormal"]
  n12["◆ rayleighSet"]
  n13["· clm_norm_apply_le"]
  n14["· inner_self_abs_le_norm"]
  n15["· norm_unit_smul"]
  n16["· inner_smul_smul"]
  n17["· inner_self_abs_le_sup"]
  n18["· inner_smul_unit_self"]
  n19["· polarization_real"]
  n20["· unit_norm_apply_le_sup"]
  n21["· norm_eq_sSup_inner_self"]
  n22["· compact_selfadj_has_nontrivial_eigenvalue"]
  n23["· eigenspace_subset_span"]
  n24["· eigenvector_closure_span_eq_ker_orthogonal"]
  n25["· eigendecomp_finite_eps"]
  n26["★ compactSelfAdjoint_exists_eigendecomposition"]
  n27["★ compactPositive_spectralAxis"]
  n28["· bessel_summable"]
  n29["· orthonormal_orthogonalFamily"]
  n30["· summable_smul_orthonormal"]
  n31["· norm_sq_tsum_orthonormal"]
  n32["◆ spectralSubspace"]
  n33["◆ spectralProjection"]
  n34["◆ spectralHilbertBasis"]
  n35["· spectralHilbertBasis_coe"]
  n36["· spectralProjection_hasSum"]
  n37["★ regularized_positive_operator_inverse_stability"]
  n38["◆ spectralDamping"]
  n39["◆ spectralRegularizedSolution"]
  n40["· spectralRegularizedSolution_summable"]
  n41["★ spectralRegularizedSolution_normalEquation"]
  n42["· spectralRegularizedSolution_T_eq_damping"]
  n43["◆ spectralKernelComponent"]
  n44["◆ spectralBiasSeries"]
  n45["· spectralBiasSeries_sq_summable"]
  n46["· spectralBiasSeries_summable"]
  n47["· spectralBiasSeries_mem_spectralSubspace"]
  n48["· spectralKernelComponent_mem_orthogonal"]
  n49["· spectralBiasSeries_inner_kernelComponent"]
  n50["· spectralDamping_summable"]
  n51["· spectralDamping_add_biasSeries"]
  n52["· spectralDamping_eq_projection_sub_biasSeries"]
  n53["· spectralDamping_sub_eq_neg"]
  n54["★ spectralDamping_bias_identity"]
  n55["· spectralProjection_add_kernelComponent"]
  n56["★ compact_positive_tikhonov_source_condition_bound"]
  n3 --> n2
  n5 --> n2
  n5 --> n4
  n6 --> n3
  n8 --> n3
  n8 --> n7
  n9 --> n3
  n9 --> n8
  n9 --> n6
  n9 --> n7
  n10 --> n3
  n10 --> n6
  n11 --> n3
  n11 --> n8
  n11 --> n7
  n14 --> n13
  n17 --> n15
  n17 --> n16
  n20 --> n15
  n20 --> n18
  n20 --> n19
  n21 --> n12
  n21 --> n14
  n21 --> n17
  n21 --> n20
  n21 --> n15
  n22 --> n12
  n22 --> n14
  n22 --> n21
  n22 --> n13
  n23 --> n2
  n23 --> n8
  n23 --> n7
  n24 --> n8
  n24 --> n3
  n24 --> n6
  n24 --> n9
  n24 --> n10
  n24 --> n22
  n24 --> n2
  n24 --> n23
  n25 --> n3
  n25 --> n6
  n25 --> n4
  n26 --> n1
  n26 --> n3
  n26 --> n2
  n26 --> n5
  n26 --> n6
  n26 --> n8
  n26 --> n9
  n26 --> n10
  n26 --> n11
  n26 --> n24
  n26 --> n25
  n27 --> n0
  n27 --> n26
  n30 --> n29
  n31 --> n29
  n31 --> n30
  n32 --> n0
  n33 --> n0
  n33 --> n32
  n34 --> n0
  n34 --> n32
  n35 --> n0
  n35 --> n34
  n35 --> n32
  n36 --> n33
  n36 --> n32
  n36 --> n34
  n36 --> n35
  n38 --> n0
  n39 --> n0
  n40 --> n30
  n40 --> n28
  n41 --> n39
  n41 --> n33
  n41 --> n40
  n41 --> n36
  n42 --> n39
  n42 --> n38
  n42 --> n40
  n43 --> n0
  n43 --> n33
  n44 --> n0
  n45 --> n28
  n46 --> n30
  n46 --> n45
  n47 --> n44
  n47 --> n32
  n47 --> n46
  n48 --> n43
  n48 --> n32
  n48 --> n33
  n49 --> n44
  n49 --> n43
  n49 --> n32
  n49 --> n47
  n49 --> n48
  n50 --> n30
  n50 --> n28
  n51 --> n38
  n51 --> n44
  n51 --> n33
  n51 --> n50
  n51 --> n46
  n51 --> n36
  n52 --> n38
  n52 --> n33
  n52 --> n44
  n52 --> n51
  n53 --> n38
  n53 --> n44
  n53 --> n43
  n53 --> n52
  n54 --> n38
  n54 --> n43
  n54 --> n49
  n54 --> n44
  n54 --> n31
  n54 --> n45
  n54 --> n53
  n55 --> n33
  n55 --> n43
  n56 --> n0
  n56 --> n27
  n56 --> n28
  n56 --> n30
  n56 --> n31
  n56 --> n32
  n56 --> n33
  n56 --> n36
  n56 --> n37
  n56 --> n38
  n56 --> n41
  n56 --> n42
  n56 --> n54
  n56 --> n43
  n56 --> n48
  n56 --> n55
  class n56 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
