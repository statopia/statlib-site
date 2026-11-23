# Proof narrative — balanced_factor_gram_error_le

Root: **balanced_factor_gram_error_le** (theorem) `Statlib/HighDim/MatrixAnalysis/LowRankFactorGeometry.lean:10` · topic `HighDim`
Closure: 5 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 58: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
  ◆ `frobeniusNormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:105`  _(also used by 63: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, diag_sq_sum_le_frobeniusNormSq, …)_
    ◆ `singularValues` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/SingularValueProperties.lean:22`  _(also used by 41: k3_svlog_j1_from_cordes_norm, k3_inverse_head_from_j1_on_inverses, k3_araki_heinz_svlog_full_prefix_det, …)_
  ★ `frobenius_norm_svd_relation` — theorem · `Statlib/HighDim/MatrixAnalysis/FrobeniusNormSvdRelation.lean:11`  _(also used by 5: low_rank_frobenius_error_decomposition, nuclear_norm_le_sqrt_rank_mul_frobenius, singularValues_sq_sub_le_frobeniusNorm_sq, …)_
★ `balanced_factor_gram_error_le` — theorem · `Statlib/HighDim/MatrixAnalysis/LowRankFactorGeometry.lean:10` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ F"]
  n1["◆ frobeniusNormSq"]
  n2["◆ singularValues"]
  n3["★ frobenius_norm_svd_relation"]
  n4["★ balanced_factor_gram_error_le"]
  n3 --> n2
  n4 --> n0
  n4 --> n1
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
