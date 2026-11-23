# Proof narrative — bernoulli_mask_algebra

Root: **bernoulli_mask_algebra** (theorem) `Statlib/HighDim/MatrixCompletion/BernoulliMaskAlgebra.lean:42` · topic `HighDim`
Closure: 7 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `frobeniusInner` — def · `Statlib/HighDim/MatrixCompletion/BernoulliMaskAlgebra.lean:30`  _(also used by 1: tangent_sampling_isometry)_
  ◆ `maskOperator` — def · `Statlib/HighDim/MatrixCompletion/BernoulliMaskAlgebra.lean:15`  _(also used by 3: sOperator, tangent_rankone_vectorization, tangent_sampling_isometry)_
  ◆ `frobeniusNormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:105`  _(also used by 63: frobenius_norm_sq_subgaussian_concentration, gaussian_quadratic_form_concentration, diag_sq_sum_le_frobeniusNormSq, …)_
  ◆ `stdBasis` — noncomputable def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:175`  _(also used by 9: dual_certificate_criterion, projected_coordinate_spread_bricks, tangent_entry_incoherence, …)_
  ◆ `maskScaled` — noncomputable def · `Statlib/HighDim/MatrixCompletion/BernoulliMaskAlgebra.lean:20`
  ◆ `maskDev` — noncomputable def · `Statlib/HighDim/MatrixCompletion/BernoulliMaskAlgebra.lean:25`
★ `bernoulli_mask_algebra` — theorem · `Statlib/HighDim/MatrixCompletion/BernoulliMaskAlgebra.lean:42` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ frobeniusInner"]
  n1["◆ maskOperator"]
  n2["◆ frobeniusNormSq"]
  n3["◆ stdBasis"]
  n4["◆ maskScaled"]
  n5["◆ maskDev"]
  n6["★ bernoulli_mask_algebra"]
  n6 --> n0
  n6 --> n1
  n6 --> n2
  n6 --> n3
  n6 --> n4
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
