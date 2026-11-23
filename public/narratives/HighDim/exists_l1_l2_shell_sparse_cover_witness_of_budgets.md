# Proof narrative — exists_l1_l2_shell_sparse_cover_witness_of_budgets

Root: **exists_l1_l2_shell_sparse_cover_witness_of_budgets** (theorem) `Statlib/HighDim/Geometry/CoveringNumbers.lean:3233` · topic `HighDim`
Closure: 14 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 233: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
  ◆ `l1Norm` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:17`  _(also used by 222: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
    ◆ `IsSparse` — def · `Statlib/HighDim/Vocabulary/Sparse.lean:36`  _(also used by 47: threshold_head_quadratic_remainder_abs_from_bilinear_l2_tail, subgaussian_l1_shell_localized_centered_tail_from_sparse_approximation_cover, subgaussian_l1_shell_localized_centered_tail_from_sparse_ball_approximation_cover, …)_
    · `l1Norm_nonneg` — lemma · `Statlib/HighDim/Geometry/CoveringNumbers.lean:1168`  _(also used by 2: normalized_l1_distance_le_two_mul, normalized_sparse_euclidean_cover_to_unit_l1_cover)_
      · `sparse_head_tail_l1_l2_controls` — lemma · `Statlib/HighDim/Geometry/CoveringNumbers.lean:1175`  _(also used by 1: threshold_head_quadratic_remainder_abs_from_bilinear_l2_tail)_
    · `exists_sparse_head_tail_l1_l2_controls` — lemma · `Statlib/HighDim/Geometry/CoveringNumbers.lean:1255`  _(also used by 1: l1_lower_from_threshold_head_quadratic_remainders)_
    · `exists_support_card_eq_of_isSparse` — lemma · `Statlib/HighDim/Geometry/CoveringNumbers.lean:2174`  _(also used by 1: subgaussian_rip_tail)_
    ◆ `toEuclidean` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:109`  _(also used by 27: sampleSecondMoment_quadratic_eq_l2NormSq_div, sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, …)_
    · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 35: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
    · `l2NormSq_sub_toEuclidean_eq_norm_sq` — lemma · `Statlib/HighDim/Geometry/CoveringNumbers.lean:904`
    · `l2NormSq_add_of_pointwise_mul_eq_zero` — lemma · `Statlib/HighDim/Geometry/CoveringNumbers.lean:2208`  _(also used by 1: rip_cross_term_abs_le_half_delta_sum)_
    · `norm_normalized_sub_le_two_mul` — lemma · `Statlib/HighDim/Geometry/CoveringNumbers.lean:911`  _(also used by 1: finset_cover_to_unit_l2_euclidean_cover)_
  ★ `exists_l1_l2_shell_sparse_unit_net` — theorem · `Statlib/HighDim/Geometry/CoveringNumbers.lean:2538`
★ `exists_l1_l2_shell_sparse_cover_witness_of_budgets` — theorem · `Statlib/HighDim/Geometry/CoveringNumbers.lean:3233` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ l2NormSq"]
  n1["◆ l1Norm"]
  n2["◆ IsSparse"]
  n3["· l1Norm_nonneg"]
  n4["· sparse_head_tail_l1_l2_controls"]
  n5["· exists_sparse_head_tail_l1_l2_controls"]
  n6["· exists_support_card_eq_of_isSparse"]
  n7["◆ toEuclidean"]
  n8["· euclidean_norm_sq"]
  n9["· l2NormSq_sub_toEuclidean_eq_norm_sq"]
  n10["· l2NormSq_add_of_pointwise_mul_eq_zero"]
  n11["· norm_normalized_sub_le_two_mul"]
  n12["★ exists_l1_l2_shell_sparse_unit_net"]
  n13["★ exists_l1_l2_shell_sparse_cover_witness_of_budgets"]
  n3 --> n1
  n4 --> n1
  n4 --> n2
  n4 --> n0
  n4 --> n3
  n5 --> n1
  n5 --> n2
  n5 --> n0
  n5 --> n3
  n5 --> n4
  n6 --> n2
  n8 --> n0
  n9 --> n0
  n9 --> n7
  n9 --> n8
  n10 --> n0
  n12 --> n0
  n12 --> n1
  n12 --> n5
  n12 --> n2
  n12 --> n6
  n12 --> n7
  n12 --> n9
  n12 --> n8
  n12 --> n3
  n12 --> n10
  n12 --> n11
  n13 --> n0
  n13 --> n1
  n13 --> n12
  class n13 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
