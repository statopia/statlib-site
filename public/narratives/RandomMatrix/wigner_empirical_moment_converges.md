# Proof narrative — wigner_empirical_moment_converges

Root: **wigner_empirical_moment_converges** (theorem) `Statlib/RandomMatrix/Wigner.lean:12068` · topic `RandomMatrix`
Closure: 48 declarations across 11 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ▣ `HasZeroMean` — structure · `Statlib/HighDim/Vocabulary/RandomMatrix.lean:62`  _(also used by 10: matrix_integral_eq_zero_of_hasZeroMean, single_exp_integral_le_quadratic_matrix, single_trace_exp_integral_le_quadratic, …)_
  ▣ `WignerSymmetric` — structure · `Statlib/RandomMatrix/Vocabulary/Ensemble.lean:52`  _(also used by 17: normalizedMatrix_ae_eq, wigner_empirical_moment_variance_le, wigner_semicircle_convergence, …)_
            ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
          ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
        ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
      ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 116: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
    ◆ `empiricalSpectralMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SpectralMeasure.lean:43`  _(also used by 29: spectralAux0005, spectralAux0014, exists_eigenvalue_of_esd_pos, …)_
    ◆ `normalizedMatrix` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:15`  _(also used by 22: matrix, matrix_isHermitian, normalizedMatrix_eq_smul, …)_
    ★ `normalizedMatrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:19`  _(also used by 14: integrable_pow_wigner_empiricalMeasure, bounded_trace_moment_estimate, spectralAux0052, …)_
  ◆ `empiricalMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:26`  _(also used by 16: integral_pow_empiricalMeasure_eq_trace, empirical_moment_variance_walk_expansion, wigner_moment_variance_bound_high_order, …)_
    ◆ `semicircleDensity` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:35`  _(also used by 4: semicircle_eq_of_moments, spectralAux0039, integral_inv_sub_semicircleMeasure, …)_
  ◆ `semicircleMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Distributions.lean:44`  _(also used by 17: stieltjesTransform_semicircleMeasure_eq_tsum_catalan, semicircleMeasure_moment_catalan, semicircle_eq_of_moments, …)_
        ◆ `spectralMoment` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:69`
      ★ `empiricalSpectralMeasure_moment_eq` — theorem · `Statlib/RandomMatrix/SpectralMoment.lean:126`  _(also used by 1: integral_pow_empiricalMeasure_eq_trace)_
      ★ `spectralMoment_eq_trace_div_n` — theorem · `Statlib/RandomMatrix/SpectralMoment.lean:22`  _(also used by 1: integral_pow_empiricalMeasure_eq_trace)_
      ★ `trace_pow_eq_closed_walk_sum` — private theorem · `Statlib/RandomMatrix/Wigner.lean:61`
      ★ `integrable_abs_walk_sum_pow` — private theorem · `Statlib/RandomMatrix/Wigner.lean:358`
    ★ `wigner_empirical_moment_properties` — private theorem · `Statlib/RandomMatrix/Wigner.lean:502`  _(also used by 3: empirical_moment_variance_walk_expansion, wigner_moment_variance_uniform_aux, wigner_semicircle_convergence)_
        ◆ `catalanCk` — private def · `Statlib/RandomMatrix/SemicircleMoments.lean:16`
      ★ `catalanCk_eq_natCast` — private theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1036`  _(also used by 1: stieltjesTransform_semicircleMeasure_eq_tsum_catalan)_
        ◆ `stieltjesTransform` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:48`  _(also used by 30: sampleCovariance_support_47, normalizedLOO_mean_bias, row0_trace_identity, …)_
    ★ `semicircleMeasure_isProbabilityMeasure` — theorem · `Statlib/RandomMatrix/MeasuresAreProbability.lean:20`  _(also used by 15: stieltjesTransform_semicircleMeasure_eq_tsum_catalan, semicircleMeasure_moment_catalan, semicircle_eq_of_moments, …)_
      ★ `semicircle_moments_aux` — private theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:23`  _(also used by 1: stieltjesTransform_semicircleMeasure_eq_tsum_catalan)_
    ★ `integral_pow_even_semicircleMeasure` — theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1046`  _(also used by 3: semicircleMeasure_moment_catalan, semicircle_eq_of_moments, semicircle_even_moment_le)_
    ★ `integral_pow_odd_semicircleMeasure` — theorem · `Statlib/RandomMatrix/SemicircleMoments.lean:1051`  _(also used by 1: semicircleMeasure_moment_catalan)_
    ★ `closed_walk_vertices_le_of_no_singleton` — private theorem · `Statlib/RandomMatrix/Wigner.lean:658`
    ★ `no_singleton_walk_count_le` — private theorem · `Statlib/RandomMatrix/Wigner.lean:804`
    ★ `lower_order_walk_count_le` — private theorem · `Statlib/RandomMatrix/Wigner.lean:979`
    ★ `paired_tree_walk_expectation` — private theorem · `Statlib/RandomMatrix/Wigner.lean:1075`
          ★ `plane_tree_degree_sequences_card` — private theorem · `Statlib/RandomMatrix/Wigner.lean:1394`
            ★ `canonical_tree_walk_parent_properties` — private theorem · `Statlib/RandomMatrix/Wigner.lean:2052`
            ★ `canonical_tree_walk_first_entry` — private theorem · `Statlib/RandomMatrix/Wigner.lean:2227`
            ★ `canonical_tree_walk_entry_predecessor` — private theorem · `Statlib/RandomMatrix/Wigner.lean:2514`
            ★ `canonical_tree_walk_return_to_parent` — private theorem · `Statlib/RandomMatrix/Wigner.lean:2636`
            ★ `canonical_tree_walk_parent_step` — private theorem · `Statlib/RandomMatrix/Wigner.lean:3236`
            ★ `canonical_tree_walk_eq_of_degrees` — private theorem · `Statlib/RandomMatrix/Wigner.lean:3463`
            ★ `canonical_tree_walk_degree_injection` — private theorem · `Statlib/RandomMatrix/Wigner.lean:3884`
            ★ `ordered_tree_contour_edge_multiplicity` — private theorem · `Statlib/RandomMatrix/Wigner.lean:4145`
            ★ `exists_canonical_tree_contour` — private theorem · `Statlib/RandomMatrix/Wigner.lean:4442`
            ★ `exists_tree_walk_of_degree_sequence` — private theorem · `Statlib/RandomMatrix/Wigner.lean:5087`
            ★ `canonical_tree_walk_count_eq_degree_count` — private theorem · `Statlib/RandomMatrix/Wigner.lean:5523`
            ★ `canonical_tree_walk_count_centralBinom` — private theorem · `Statlib/RandomMatrix/Wigner.lean:5936`
          ★ `canonical_tree_walk_count_eq_degree_count_aux` — private theorem · `Statlib/RandomMatrix/Wigner.lean:6228`
        ★ `canonical_tree_walk_count` — private theorem · `Statlib/RandomMatrix/Wigner.lean:6268`
      ★ `paired_tree_walk_count_on_range` — private theorem · `Statlib/RandomMatrix/Wigner.lean:6434`
    ★ `paired_tree_walk_count` — private theorem · `Statlib/RandomMatrix/Wigner.lean:6832`
  ★ `expected_wigner_moments_tendsto_aux` — private theorem · `Statlib/RandomMatrix/Wigner.lean:7189`  _(also used by 1: wigner_semicircle_convergence)_
★ `wigner_empirical_moment_converges` — theorem · `Statlib/RandomMatrix/Wigner.lean:12068` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ HasZeroMean"]
  n1["▣ WignerSymmetric"]
  n2["◆ upperCoordinates"]
  n3["◆ matrix"]
  n4["★ matrix_isHermitian"]
  n5["◆ eigenvalues"]
  n6["◆ empiricalSpectralMeasure"]
  n7["◆ normalizedMatrix"]
  n8["★ normalizedMatrix_isHermitian"]
  n9["◆ empiricalMeasure"]
  n10["◆ semicircleDensity"]
  n11["◆ semicircleMeasure"]
  n12["◆ spectralMoment"]
  n13["★ empiricalSpectralMeasure_moment_eq"]
  n14["★ spectralMoment_eq_trace_div_n"]
  n15["★ trace_pow_eq_closed_walk_sum"]
  n16["★ integrable_abs_walk_sum_pow"]
  n17["★ wigner_empirical_moment_properties"]
  n18["◆ catalanCk"]
  n19["★ catalanCk_eq_natCast"]
  n20["◆ stieltjesTransform"]
  n21["★ semicircleMeasure_isProbabilityMeasure"]
  n22["★ semicircle_moments_aux"]
  n23["★ integral_pow_even_semicircleMeasure"]
  n24["★ integral_pow_odd_semicircleMeasure"]
  n25["★ closed_walk_vertices_le_of_no_singleton"]
  n26["★ no_singleton_walk_count_le"]
  n27["★ lower_order_walk_count_le"]
  n28["★ paired_tree_walk_expectation"]
  n29["★ plane_tree_degree_sequences_card"]
  n30["★ canonical_tree_walk_parent_properties"]
  n31["★ canonical_tree_walk_first_entry"]
  n32["★ canonical_tree_walk_entry_predecessor"]
  n33["★ canonical_tree_walk_return_to_parent"]
  n34["★ canonical_tree_walk_parent_step"]
  n35["★ canonical_tree_walk_eq_of_degrees"]
  n36["★ canonical_tree_walk_degree_injection"]
  n37["★ ordered_tree_contour_edge_multiplicity"]
  n38["★ exists_canonical_tree_contour"]
  n39["★ exists_tree_walk_of_degree_sequence"]
  n40["★ canonical_tree_walk_count_eq_degree_count"]
  n41["★ canonical_tree_walk_count_centralBinom"]
  n42["★ canonical_tree_walk_count_eq_degree_count_aux"]
  n43["★ canonical_tree_walk_count"]
  n44["★ paired_tree_walk_count_on_range"]
  n45["★ paired_tree_walk_count"]
  n46["★ expected_wigner_moments_tendsto_aux"]
  n47["★ wigner_empirical_moment_converges"]
  n1 --> n0
  n3 --> n2
  n4 --> n3
  n5 --> n4
  n6 --> n5
  n8 --> n7
  n9 --> n6
  n9 --> n7
  n9 --> n8
  n11 --> n10
  n12 --> n5
  n13 --> n6
  n13 --> n12
  n13 --> n5
  n14 --> n12
  n14 --> n5
  n17 --> n9
  n17 --> n7
  n17 --> n13
  n17 --> n8
  n17 --> n14
  n17 --> n15
  n17 --> n16
  n19 --> n18
  n21 --> n11
  n21 --> n10
  n22 --> n11
  n22 --> n18
  n22 --> n20
  n22 --> n21
  n22 --> n10
  n23 --> n11
  n23 --> n19
  n23 --> n22
  n24 --> n11
  n24 --> n22
  n26 --> n25
  n31 --> n30
  n32 --> n30
  n32 --> n31
  n34 --> n32
  n34 --> n33
  n35 --> n34
  n36 --> n35
  n38 --> n37
  n39 --> n38
  n40 --> n36
  n40 --> n39
  n41 --> n29
  n41 --> n40
  n42 --> n41
  n42 --> n29
  n43 --> n42
  n43 --> n29
  n44 --> n43
  n45 --> n44
  n46 --> n9
  n46 --> n11
  n46 --> n17
  n46 --> n23
  n46 --> n24
  n46 --> n21
  n46 --> n26
  n46 --> n27
  n46 --> n25
  n46 --> n28
  n46 --> n45
  n47 --> n1
  n47 --> n9
  n47 --> n11
  n47 --> n46
  class n47 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
