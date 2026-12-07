# Proof narrative — empirical_and_semicircle_support

Root: **empirical_and_semicircle_support** (private theorem) `Statlib/RandomMatrix/Wigner/Spiked.lean:2860` · topic `RandomMatrix`
Closure: 26 declarations across 11 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `normalizedMatrix` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:15`  _(also used by 20: matrix, matrix_isHermitian, normalizedMatrix_eq_smul, …)_
            ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
          ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
        ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
    ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 115: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
    ◆ `empiricalSpectralMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SpectralMeasure.lean:43`  _(also used by 28: spectralAux0005, spectralAux0014, exists_eigenvalue_of_esd_pos, …)_
    ★ `normalizedMatrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:19`  _(also used by 14: wigner_empirical_moment_properties, integrable_pow_wigner_empiricalMeasure, bounded_trace_moment_estimate, …)_
  ◆ `empiricalMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:26`  _(also used by 16: wigner_empirical_moment_properties, expected_wigner_moments_tendsto_aux, empirical_moment_variance_walk_expansion, …)_
    ◆ `semicircleDensity` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:35`  _(also used by 3: semicircle_eq_of_moments, spectralAux0039, integral_inv_sub_semicircleMeasure)_
  ◆ `semicircleMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:44`  _(also used by 18: integral_pow_odd_semicircleMeasure, stieltjesTransform_semicircleMeasure_eq_tsum_catalan, semicircleMeasure_moment_catalan, …)_
        ◆ `spectralMoment` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:69`
      ★ `empiricalSpectralMeasure_moment_eq` — theorem · `Statlib/RandomMatrix/SpectralMoment.lean:126`  _(also used by 1: wigner_empirical_moment_properties)_
      ★ `spectralMoment_eq_trace_div_n` — theorem · `Statlib/RandomMatrix/SpectralMoment.lean:22`  _(also used by 1: wigner_empirical_moment_properties)_
    ★ `integral_pow_empiricalMeasure_eq_trace` — theorem · `Statlib/RandomMatrix/Wigner.lean:47`
      · `hermitian_norm_eq_diagonal_eigenvalues` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:42`
      · `pi_real_norm_eq_sup_abs` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:62`
    · `hermitian_norm_eq_sup_abs_eigenvalues` — lemma · `Statlib/HighDim/CovarianceMatrix/SampleCovariance.lean:72`  _(also used by 9: hermitian_norm_le_two_net_sup, matrix_norm_le_of_spectrum_eq, k3_cordes_one_third_posdef_product, …)_
  ★ `empirical_even_moment_le_of_norm_le` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:2305`
  ★ `semicircleMeasure_isProbabilityMeasure` — theorem · `Statlib/RandomMatrix/MeasuresAreProbability.lean:20`  _(also used by 14: stieltjesTransform_semicircleMeasure_eq_tsum_catalan, semicircleMeasure_moment_catalan, expected_wigner_moments_tendsto_aux, …)_
        ◆ `catalanCk` — private def · `Statlib/RandomMatrix/SemicircleMoments.lean:16`
      ★ `catalanCk_eq_natCast` — private theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1036`  _(also used by 1: stieltjesTransform_semicircleMeasure_eq_tsum_catalan)_
        ◆ `stieltjesTransform` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:48`  _(also used by 30: sampleCovariance_support_47, normalizedLOO_mean_bias, row0_trace_identity, …)_
      ★ `semicircle_moments_aux` — private theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:23`  _(also used by 2: integral_pow_odd_semicircleMeasure, stieltjesTransform_semicircleMeasure_eq_tsum_catalan)_
    ★ `integral_pow_even_semicircleMeasure` — theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1046`  _(also used by 3: semicircleMeasure_moment_catalan, expected_wigner_moments_tendsto_aux, semicircle_eq_of_moments)_
  ★ `semicircle_even_moment_le` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:2557`
★ `empirical_and_semicircle_support` — private theorem · `Statlib/RandomMatrix/Wigner/Spiked.lean:2860` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ normalizedMatrix"]
  n1["◆ upperCoordinates"]
  n2["◆ matrix"]
  n3["★ matrix_isHermitian"]
  n4["◆ eigenvalues"]
  n5["◆ empiricalSpectralMeasure"]
  n6["★ normalizedMatrix_isHermitian"]
  n7["◆ empiricalMeasure"]
  n8["◆ semicircleDensity"]
  n9["◆ semicircleMeasure"]
  n10["◆ spectralMoment"]
  n11["★ empiricalSpectralMeasure_moment_eq"]
  n12["★ spectralMoment_eq_trace_div_n"]
  n13["★ integral_pow_empiricalMeasure_eq_trace"]
  n14["· hermitian_norm_eq_diagonal_eigenvalues"]
  n15["· pi_real_norm_eq_sup_abs"]
  n16["· hermitian_norm_eq_sup_abs_eigenvalues"]
  n17["★ empirical_even_moment_le_of_norm_le"]
  n18["★ semicircleMeasure_isProbabilityMeasure"]
  n19["◆ catalanCk"]
  n20["★ catalanCk_eq_natCast"]
  n21["◆ stieltjesTransform"]
  n22["★ semicircle_moments_aux"]
  n23["★ integral_pow_even_semicircleMeasure"]
  n24["★ semicircle_even_moment_le"]
  n25["★ empirical_and_semicircle_support"]
  n2 --> n1
  n3 --> n2
  n4 --> n3
  n5 --> n4
  n6 --> n0
  n7 --> n5
  n7 --> n0
  n7 --> n6
  n9 --> n8
  n10 --> n4
  n11 --> n5
  n11 --> n10
  n11 --> n4
  n12 --> n10
  n12 --> n4
  n13 --> n7
  n13 --> n0
  n13 --> n11
  n13 --> n12
  n16 --> n14
  n16 --> n15
  n17 --> n0
  n17 --> n7
  n17 --> n6
  n17 --> n13
  n17 --> n4
  n17 --> n5
  n17 --> n16
  n18 --> n9
  n18 --> n8
  n20 --> n19
  n22 --> n9
  n22 --> n19
  n22 --> n21
  n22 --> n18
  n22 --> n8
  n23 --> n9
  n23 --> n20
  n23 --> n22
  n24 --> n9
  n24 --> n18
  n24 --> n23
  n24 --> n8
  n25 --> n0
  n25 --> n7
  n25 --> n9
  n25 --> n17
  n25 --> n18
  n25 --> n24
  class n25 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
