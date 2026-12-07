# Proof narrative — stieltjesTransform_empiricalSpectralMeasure_eq_trace

Root: **stieltjesTransform_empiricalSpectralMeasure_eq_trace** (theorem) `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1743` · topic `RandomMatrix`
Closure: 10 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `stieltjesTransform` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:48`  _(also used by 29: sampleCovariance_support_47, normalizedLOO_mean_bias, row0_trace_identity, …)_
          ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
        ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
      ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
    ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 117: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
  ◆ `empiricalSpectralMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SpectralMeasure.lean:43`  _(also used by 29: spectralAux0005, spectralAux0014, exists_eigenvalue_of_esd_pos, …)_
    ★ `resolventTrace_eq_eigenvalueSum_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:535`
    ★ `normalizedDirac_stieltjes_eq_sum_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:654`
  ★ `empiricalStieltjes_eq_trace_and_isUnit_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:694`  _(also used by 2: norm_stieltjes_rowReplacement_le_aux, sampleCovariance_stieltjes_regular_aux)_
★ `stieltjesTransform_empiricalSpectralMeasure_eq_trace` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1743` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ stieltjesTransform"]
  n1["◆ upperCoordinates"]
  n2["◆ matrix"]
  n3["★ matrix_isHermitian"]
  n4["◆ eigenvalues"]
  n5["◆ empiricalSpectralMeasure"]
  n6["★ resolventTrace_eq_eigenvalueSum_aux"]
  n7["★ normalizedDirac_stieltjes_eq_sum_aux"]
  n8["★ empiricalStieltjes_eq_trace_and_isUnit_aux"]
  n9["★ stieltjesTransform_empiricalSpectralMeasure_eq_trace"]
  n2 --> n1
  n3 --> n2
  n4 --> n3
  n5 --> n4
  n6 --> n4
  n8 --> n0
  n8 --> n5
  n8 --> n4
  n8 --> n6
  n8 --> n7
  n9 --> n0
  n9 --> n5
  n9 --> n8
  class n9 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
