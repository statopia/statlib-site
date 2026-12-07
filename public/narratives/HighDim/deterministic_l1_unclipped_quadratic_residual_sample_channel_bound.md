# Proof narrative — deterministic_l1_unclipped_quadratic_residual_sample_channel_bound

Root: **deterministic_l1_unclipped_quadratic_residual_sample_channel_bound** (theorem) `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8193` · topic `HighDim`
Closure: 20 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `l1Norm` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:17`  _(also used by 223: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
    ◆ `rademacherSign` — def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:50`  _(also used by 36: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_coord_energy_bound, …)_
  ◆ `empiricalRademacherComplexity` — noncomputable def · `Statlib/StatFoundation/Vocabulary/EmpiricalProcess.lean:56`  _(also used by 24: finite_l1_quadratic_rademacher_coord_energy_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, deterministic_l1_sample_bounded_square_rademacher_complexity_bound, …)_
    · `quadratic_residual_clipped_lipschitz` — lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8029`
        · `rademacher_contraction_with_offset` — lemma · `Statlib/StatFoundation/EmpiricalProcess/RademacherContraction.lean:19`  _(also used by 1: empirical_rademacher_contraction_coordinatewise_countable)_
      ★ `rademacher_contraction` — theorem · `Statlib/StatFoundation/EmpiricalProcess/RademacherContraction.lean:772`  _(also used by 1: localized_square_rademacher_contraction_div)_
      · `finset_range_bddAbove` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7375`
        · `abs_sup_mul_eq_sup_abs_mul` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7382`
      · `sum_sup_abs_mul_eq` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7417`
      ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 58: empiricalCovarianceGap_expectation_bounded, deterministic_l1_square_residual_decomposition_sample_channel_bound, sparse_quadratic_bound_to_l1_bound, …)_
      · `finset_sup'_univ_eq_iSup` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7469`
      · `sum_aug_sup_le_iSup_abs_sum` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7522`
      · `sum_le_sum_of_expect_le` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7447`
        · `abs_le_max_add_max` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7432`
      · `abs_sup_le_sup_add_sup_neg` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7492`
      · `iSup_abs_nonneg` — private lemma · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7483`
      · `abs_sum_mul_le_l1Norm_mul_coord_bound` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:38`  _(also used by 8: l1_linear_rademacher_complexity_bound, finite_l1_quadratic_rademacher_coord_bound, finite_l1_quadratic_rademacher_sample_envelope_entrywise_good_bound, …)_
    ★ `deterministic_l1_lipschitz_profile_rademacher_complexity_bound` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:7564`  _(also used by 1: deterministic_l1_sample_bounded_square_rademacher_complexity_bound)_
  ★ `deterministic_l1_clipped_quadratic_residual_rademacher_complexity_bound` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8156`  _(also used by 1: deterministic_l1_square_residual_decomposition_sample_channel_bound)_
★ `deterministic_l1_unclipped_quadratic_residual_sample_channel_bound` — theorem · `Statlib/HighDim/CovarianceMatrix/L1QuadraticProcess.lean:8193` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ l1Norm"]
  n1["◆ rademacherSign"]
  n2["◆ empiricalRademacherComplexity"]
  n3["· quadratic_residual_clipped_lipschitz"]
  n4["· rademacher_contraction_with_offset"]
  n5["★ rademacher_contraction"]
  n6["· finset_range_bddAbove"]
  n7["· abs_sup_mul_eq_sup_abs_mul"]
  n8["· sum_sup_abs_mul_eq"]
  n9["◆ F"]
  n10["· finset_sup'_univ_eq_iSup"]
  n11["· sum_aug_sup_le_iSup_abs_sum"]
  n12["· sum_le_sum_of_expect_le"]
  n13["· abs_le_max_add_max"]
  n14["· abs_sup_le_sup_add_sup_neg"]
  n15["· iSup_abs_nonneg"]
  n16["· abs_sum_mul_le_l1Norm_mul_coord_bound"]
  n17["★ deterministic_l1_lipschitz_profile_rademacher_complexity_bound"]
  n18["★ deterministic_l1_clipped_quadratic_residual_rademacher_complexity_bound"]
  n19["★ deterministic_l1_unclipped_quadratic_residual_sample_channel_bound"]
  n2 --> n1
  n4 --> n1
  n5 --> n1
  n5 --> n4
  n7 --> n6
  n8 --> n7
  n10 --> n6
  n11 --> n6
  n14 --> n6
  n14 --> n13
  n15 --> n6
  n16 --> n0
  n17 --> n0
  n17 --> n2
  n17 --> n5
  n17 --> n1
  n17 --> n8
  n17 --> n9
  n17 --> n10
  n17 --> n11
  n17 --> n12
  n17 --> n14
  n17 --> n6
  n17 --> n15
  n17 --> n16
  n18 --> n0
  n18 --> n2
  n18 --> n3
  n18 --> n17
  n19 --> n0
  n19 --> n2
  n19 --> n18
  class n19 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
