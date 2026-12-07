# Proof narrative — wigner_empirical_moment_variance_le

Root: **wigner_empirical_moment_variance_le** (theorem) `Statlib/RandomMatrix/Wigner.lean:12093` · topic `RandomMatrix`
Closure: 28 declarations across 8 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ▣ `HasZeroMean` — structure · `Statlib/HighDim/Vocabulary/RandomMatrix.lean:62`  _(also used by 10: matrix_integral_eq_zero_of_hasZeroMean, single_exp_integral_le_quadratic_matrix, single_trace_exp_integral_le_quadratic, …)_
  ▣ `WignerSymmetric` — structure · `Statlib/RandomMatrix/Vocabulary/Ensemble.lean:52`  _(also used by 17: normalizedMatrix_ae_eq, wigner_empirical_moment_converges, wigner_semicircle_convergence, …)_
            ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
          ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
        ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
      ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 116: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
    ◆ `empiricalSpectralMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/SpectralMeasure.lean:43`  _(also used by 29: spectralAux0005, spectralAux0014, exists_eigenvalue_of_esd_pos, …)_
    ◆ `normalizedMatrix` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:15`  _(also used by 21: matrix, matrix_isHermitian, normalizedMatrix_eq_smul, …)_
    ★ `normalizedMatrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:19`  _(also used by 14: integrable_pow_wigner_empiricalMeasure, bounded_trace_moment_estimate, spectralAux0052, …)_
  ◆ `empiricalMeasure` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/Wigner.lean:26`  _(also used by 14: integral_pow_empiricalMeasure_eq_trace, expected_wigner_moments_tendsto_aux, integrable_pow_wigner_empiricalMeasure, …)_
        ◆ `spectralMoment` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:69`
      ★ `empiricalSpectralMeasure_moment_eq` — theorem · `Statlib/RandomMatrix/SpectralMoment.lean:126`  _(also used by 1: integral_pow_empiricalMeasure_eq_trace)_
      ★ `spectralMoment_eq_trace_div_n` — theorem · `Statlib/RandomMatrix/SpectralMoment.lean:22`  _(also used by 1: integral_pow_empiricalMeasure_eq_trace)_
      ★ `trace_pow_eq_closed_walk_sum` — private theorem · `Statlib/RandomMatrix/Wigner.lean:61`
      ★ `integrable_abs_walk_sum_pow` — private theorem · `Statlib/RandomMatrix/Wigner.lean:358`
    ★ `wigner_empirical_moment_properties` — private theorem · `Statlib/RandomMatrix/Wigner.lean:502`  _(also used by 2: expected_wigner_moments_tendsto_aux, wigner_semicircle_convergence)_
      ★ `empirical_moment_variance_walk_expansion` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8020`
      ★ `integrable_walk_product` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8210`
      ★ `walk_covariance_abs_le` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8392`
      ★ `singleton_edge_walk_covariance_zero` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8572`
      ★ `disjoint_edge_walk_covariance_zero` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8725`
          ★ `shared_edge_walk_pair_vertices_le_edges` — private theorem · `Statlib/RandomMatrix/Wigner.lean:8851`
          ★ `shared_edge_walk_pair_tree_contradiction` — private theorem · `Statlib/RandomMatrix/Wigner.lean:9323`
        ★ `shared_edge_walk_pair_vertices_le` — private theorem · `Statlib/RandomMatrix/Wigner.lean:10043`
      ★ `shared_edge_walk_pair_count_le` — private theorem · `Statlib/RandomMatrix/Wigner.lean:10208`
    ★ `wigner_moment_variance_bound_high_order` — private theorem · `Statlib/RandomMatrix/Wigner.lean:10392`
  ★ `wigner_moment_variance_uniform_aux` — private theorem · `Statlib/RandomMatrix/Wigner.lean:10767`  _(also used by 1: wigner_semicircle_convergence)_
★ `wigner_empirical_moment_variance_le` — theorem · `Statlib/RandomMatrix/Wigner.lean:12093` **← headline**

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
  n10["◆ spectralMoment"]
  n11["★ empiricalSpectralMeasure_moment_eq"]
  n12["★ spectralMoment_eq_trace_div_n"]
  n13["★ trace_pow_eq_closed_walk_sum"]
  n14["★ integrable_abs_walk_sum_pow"]
  n15["★ wigner_empirical_moment_properties"]
  n16["★ empirical_moment_variance_walk_expansion"]
  n17["★ integrable_walk_product"]
  n18["★ walk_covariance_abs_le"]
  n19["★ singleton_edge_walk_covariance_zero"]
  n20["★ disjoint_edge_walk_covariance_zero"]
  n21["★ shared_edge_walk_pair_vertices_le_edges"]
  n22["★ shared_edge_walk_pair_tree_contradiction"]
  n23["★ shared_edge_walk_pair_vertices_le"]
  n24["★ shared_edge_walk_pair_count_le"]
  n25["★ wigner_moment_variance_bound_high_order"]
  n26["★ wigner_moment_variance_uniform_aux"]
  n27["★ wigner_empirical_moment_variance_le"]
  n1 --> n0
  n3 --> n2
  n4 --> n3
  n5 --> n4
  n6 --> n5
  n8 --> n7
  n9 --> n6
  n9 --> n7
  n9 --> n8
  n10 --> n5
  n11 --> n6
  n11 --> n10
  n11 --> n5
  n12 --> n10
  n12 --> n5
  n15 --> n9
  n15 --> n7
  n15 --> n11
  n15 --> n8
  n15 --> n12
  n15 --> n13
  n15 --> n14
  n16 --> n9
  n16 --> n15
  n18 --> n17
  n20 --> n17
  n23 --> n21
  n23 --> n22
  n24 --> n23
  n25 --> n9
  n25 --> n16
  n25 --> n18
  n25 --> n19
  n25 --> n17
  n25 --> n20
  n25 --> n24
  n26 --> n9
  n26 --> n15
  n26 --> n7
  n26 --> n25
  n27 --> n1
  n27 --> n9
  n27 --> n26
  class n27 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
