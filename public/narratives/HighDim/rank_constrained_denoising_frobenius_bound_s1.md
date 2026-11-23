# Proof narrative — rank_constrained_denoising_frobenius_bound_s1

Root: **rank_constrained_denoising_frobenius_bound_s1** (theorem) `Statlib/HighDim/MatrixRecovery/RankConstrainedDenoising.lean:16` · topic `HighDim`
Closure: 7 declarations across 6 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `opNorm` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:13`  _(also used by 33: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, nuclearNorm_eq_iSup_opNorm_le_one, …)_
      ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 58: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
    ★ `covering_number_euclidean_ball` — theorem · `Statlib/HighDim/Geometry/CoveringNumbers.lean:48`  _(also used by 3: covering_number_sparse_ball, covering_number_ball_to_unit_l2_euclidean_cover, empirical_process_nuclear_norm_bound)_
    ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 238: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
    · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 36: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
  ★ `operator_norm_subgaussian_matrix` — theorem · `Statlib/HighDim/Concentration/OperatorNormSubgaussian.lean:26`  _(also used by 1: rank_constrained_denoising_frobenius_bound_s1K)_
★ `rank_constrained_denoising_frobenius_bound_s1` — theorem · `Statlib/HighDim/MatrixRecovery/RankConstrainedDenoising.lean:16` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ opNorm"]
  n1["◆ F"]
  n2["★ covering_number_euclidean_ball"]
  n3["◆ l2NormSq"]
  n4["· euclidean_norm_sq"]
  n5["★ operator_norm_subgaussian_matrix"]
  n6["★ rank_constrained_denoising_frobenius_bound_s1"]
  n2 --> n1
  n4 --> n3
  n5 --> n2
  n5 --> n4
  n5 --> n3
  n6 --> n0
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
