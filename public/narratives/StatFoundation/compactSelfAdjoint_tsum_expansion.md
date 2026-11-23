# Proof narrative — compactSelfAdjoint_tsum_expansion

Root: **compactSelfAdjoint_tsum_expansion** (theorem) `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1250` · topic `StatFoundation`
Closure: 30 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `CompactSelfAdjointEigendecomposition` — structure · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1072`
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
  ★ `compactSelfAdjoint_exists_eigendecomposition` — theorem · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1088`  _(also used by 1: compactPositive_spectralAxis)_
    · `compactSelfAdjoint_span_orth_eq_ker` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1175`
  · `compactSelfAdjoint_eW_orth_bot` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1203`
  · `compactSelfAdjoint_ker_orth_orth` — lemma · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1191`  _(also used by 2: positiveAxis_span_orth_eq_ker, rk024_singular_expansion)_
★ `compactSelfAdjoint_tsum_expansion` — theorem · `Statlib/StatFoundation/BasicAnalysis/CompactSelfAdjoint.lean:1250` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ CompactSelfAdjointEigendecomposition"]
  n1["◆ nonzeroSpectrum"]
  n2["◆ eigendecompIndex"]
  n3["· finite_nonzero_spectrum_eps"]
  n4["· countable_nonzeroSpectrum"]
  n5["◆ eigendecompEigenvalue"]
  n6["· eigenspace_finiteDimensional_of_isCompact"]
  n7["◆ eigendecompVector"]
  n8["· eigendecompVector_eigen"]
  n9["· eigendecompEigenvalue_ne_zero"]
  n10["· eigendecomp_orthonormal"]
  n11["◆ rayleighSet"]
  n12["· clm_norm_apply_le"]
  n13["· inner_self_abs_le_norm"]
  n14["· norm_unit_smul"]
  n15["· inner_smul_smul"]
  n16["· inner_self_abs_le_sup"]
  n17["· inner_smul_unit_self"]
  n18["· polarization_real"]
  n19["· unit_norm_apply_le_sup"]
  n20["· norm_eq_sSup_inner_self"]
  n21["· compact_selfadj_has_nontrivial_eigenvalue"]
  n22["· eigenspace_subset_span"]
  n23["· eigenvector_closure_span_eq_ker_orthogonal"]
  n24["· eigendecomp_finite_eps"]
  n25["★ compactSelfAdjoint_exists_eigendecomposition"]
  n26["· compactSelfAdjoint_span_orth_eq_ker"]
  n27["· compactSelfAdjoint_eW_orth_bot"]
  n28["· compactSelfAdjoint_ker_orth_orth"]
  n29["★ compactSelfAdjoint_tsum_expansion"]
  n2 --> n1
  n4 --> n1
  n4 --> n3
  n5 --> n2
  n7 --> n2
  n7 --> n6
  n8 --> n2
  n8 --> n7
  n8 --> n5
  n8 --> n6
  n9 --> n2
  n9 --> n5
  n10 --> n2
  n10 --> n7
  n10 --> n6
  n13 --> n12
  n16 --> n14
  n16 --> n15
  n19 --> n14
  n19 --> n17
  n19 --> n18
  n20 --> n11
  n20 --> n13
  n20 --> n16
  n20 --> n19
  n20 --> n14
  n21 --> n11
  n21 --> n13
  n21 --> n20
  n21 --> n12
  n22 --> n1
  n22 --> n7
  n22 --> n6
  n23 --> n7
  n23 --> n2
  n23 --> n5
  n23 --> n8
  n23 --> n9
  n23 --> n21
  n23 --> n1
  n23 --> n22
  n24 --> n2
  n24 --> n5
  n24 --> n3
  n25 --> n0
  n25 --> n2
  n25 --> n1
  n25 --> n4
  n25 --> n5
  n25 --> n7
  n25 --> n8
  n25 --> n9
  n25 --> n10
  n25 --> n23
  n25 --> n24
  n26 --> n0
  n27 --> n0
  n27 --> n26
  n29 --> n0
  n29 --> n25
  n29 --> n27
  n29 --> n28
  class n29 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
