# Proof narrative — functional_pca_reconstruction_mean_squared_error

Root: **functional_pca_reconstruction_mean_squared_error** (theorem) `Statlib/Nonparametric/FunctionalData/PCA.lean:472` · topic `Nonparametric`
Closure: 10 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ★ `functional_pca_reconstruction_mean_squared_error_step_3` — private theorem · `Statlib/Nonparametric/FunctionalData/PCA.lean:120`
        ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
        ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 226: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ★ `functional_pca_reconstruction_mean_squared_error_step_4` — private theorem · `Statlib/Nonparametric/FunctionalData/PCA.lean:174`
    ★ `functional_pca_reconstruction_mean_squared_error_step_2` — private theorem · `Statlib/Nonparametric/FunctionalData/PCA.lean:65`
  ★ `functional_pca_reconstruction_mean_squared_error_step_6` — private theorem · `Statlib/Nonparametric/FunctionalData/PCA.lean:396`
  ★ `functional_pca_reconstruction_mean_squared_error_step_5` — private theorem · `Statlib/Nonparametric/FunctionalData/PCA.lean:274`
  ★ `functional_pca_reconstruction_mean_squared_error_step_1` — private theorem · `Statlib/Nonparametric/FunctionalData/PCA.lean:10`
★ `functional_pca_reconstruction_mean_squared_error` — theorem · `Statlib/Nonparametric/FunctionalData/PCA.lean:472` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ functional_pca_reconstruction_mean_squared_error_step_3"]
  n1["◆ bias"]
  n2["▣ DenseLayer"]
  n3["◆ apply"]
  n4["★ functional_pca_reconstruction_mean_squared_error_step_4"]
  n5["★ functional_pca_reconstruction_mean_squared_error_step_2"]
  n6["★ functional_pca_reconstruction_mean_squared_error_step_6"]
  n7["★ functional_pca_reconstruction_mean_squared_error_step_5"]
  n8["★ functional_pca_reconstruction_mean_squared_error_step_1"]
  n9["★ functional_pca_reconstruction_mean_squared_error"]
  n2 --> n1
  n3 --> n2
  n3 --> n1
  n4 --> n0
  n4 --> n3
  n6 --> n0
  n6 --> n4
  n6 --> n5
  n6 --> n3
  n7 --> n0
  n7 --> n4
  n8 --> n3
  n9 --> n6
  n9 --> n7
  n9 --> n8
  class n9 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
