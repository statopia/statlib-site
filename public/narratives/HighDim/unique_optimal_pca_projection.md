# Proof narrative — unique_optimal_pca_projection

Root: **unique_optimal_pca_projection** (theorem) `Statlib/HighDim/SpectralPerturbation/PCAProjection.lean:538` · topic `HighDim`
Closure: 9 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ★ `unique_optimal_pca_projection_step_1` — private theorem · `Statlib/HighDim/SpectralPerturbation/PCAProjection.lean:10`
    ★ `unique_optimal_pca_projection_step_2` — private theorem · `Statlib/HighDim/SpectralPerturbation/PCAProjection.lean:51`
  ★ `unique_optimal_pca_projection_step_3` — private theorem · `Statlib/HighDim/SpectralPerturbation/PCAProjection.lean:80`
  ★ `unique_optimal_pca_projection_step_6` — private theorem · `Statlib/HighDim/SpectralPerturbation/PCAProjection.lean:423`
  ★ `unique_optimal_pca_projection_step_5` — private theorem · `Statlib/HighDim/SpectralPerturbation/PCAProjection.lean:300`
      ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 58: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
    ★ `unique_optimal_pca_projection_step_4` — private theorem · `Statlib/HighDim/SpectralPerturbation/PCAProjection.lean:119`
  ★ `unique_optimal_pca_projection_step_7` — private theorem · `Statlib/HighDim/SpectralPerturbation/PCAProjection.lean:471`
★ `unique_optimal_pca_projection` — theorem · `Statlib/HighDim/SpectralPerturbation/PCAProjection.lean:538` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ unique_optimal_pca_projection_step_1"]
  n1["★ unique_optimal_pca_projection_step_2"]
  n2["★ unique_optimal_pca_projection_step_3"]
  n3["★ unique_optimal_pca_projection_step_6"]
  n4["★ unique_optimal_pca_projection_step_5"]
  n5["◆ F"]
  n6["★ unique_optimal_pca_projection_step_4"]
  n7["★ unique_optimal_pca_projection_step_7"]
  n8["★ unique_optimal_pca_projection"]
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n6 --> n5
  n7 --> n0
  n7 --> n6
  n8 --> n2
  n8 --> n3
  n8 --> n4
  n8 --> n7
  class n8 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
