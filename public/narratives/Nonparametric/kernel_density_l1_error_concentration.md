# Proof narrative — kernel_density_l1_error_concentration

Root: **kernel_density_l1_error_concentration** (theorem) `Statlib/Nonparametric/DensityEstimation/Kernel.lean:2185` · topic `Nonparametric`
Closure: 15 declarations across 5 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  · `integral_eq_lintegral_toReal_of_nonneg` — lemma · `Statlib/StatFoundation/BasicAnalysis/ENNRealBridge.lean:56`  _(also used by 4: integratedSquaredError_eq_norm_toLp_sub_sq, tendsto_semicircle_of_moments, klDiv_conditional_pi_chain_step_3, …)_
        ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
        ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 227: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ★ `kernel_density_concentration_step_6` — private theorem · `Statlib/Nonparametric/DensityEstimation/Kernel.lean:1643`
  ★ `kernel_density_concentration_step_7` — private theorem · `Statlib/Nonparametric/DensityEstimation/Kernel.lean:1759`
  ★ `kernel_density_concentration_step_2` — private theorem · `Statlib/Nonparametric/DensityEstimation/Kernel.lean:834`
        ★ `kernel_density_concentration_step_1` — private theorem · `Statlib/Nonparametric/DensityEstimation/Kernel.lean:444`
          ★ `kernel_density_concentration_step_3` — private theorem · `Statlib/Nonparametric/DensityEstimation/Kernel.lean:899`
        ★ `kernel_density_concentration_step_4` — private theorem · `Statlib/Nonparametric/DensityEstimation/Kernel.lean:1090`
      ★ `kernel_density_concentration_step_5` — private theorem · `Statlib/Nonparametric/DensityEstimation/Kernel.lean:1365`
    ★ `kernel_density_concentration_step_8` — private theorem · `Statlib/Nonparametric/DensityEstimation/Kernel.lean:1934`
  ★ `kernel_density_concentration_step_9` — private theorem · `Statlib/Nonparametric/DensityEstimation/Kernel.lean:2093`
  ★ `azuma_sum_meas_ge_le_exp` — theorem · `Statlib/StatFoundation/Concentration/ExponentialType/azuma_sum_meas_ge_le_exp.lean:9`
★ `kernel_density_l1_error_concentration` — theorem · `Statlib/Nonparametric/DensityEstimation/Kernel.lean:2185` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· integral_eq_lintegral_toReal_of_nonneg"]
  n1["◆ bias"]
  n2["▣ DenseLayer"]
  n3["◆ apply"]
  n4["★ kernel_density_concentration_step_6"]
  n5["★ kernel_density_concentration_step_7"]
  n6["★ kernel_density_concentration_step_2"]
  n7["★ kernel_density_concentration_step_1"]
  n8["★ kernel_density_concentration_step_3"]
  n9["★ kernel_density_concentration_step_4"]
  n10["★ kernel_density_concentration_step_5"]
  n11["★ kernel_density_concentration_step_8"]
  n12["★ kernel_density_concentration_step_9"]
  n13["★ azuma_sum_meas_ge_le_exp"]
  n14["★ kernel_density_l1_error_concentration"]
  n2 --> n1
  n3 --> n2
  n3 --> n1
  n4 --> n3
  n5 --> n4
  n5 --> n3
  n9 --> n8
  n10 --> n7
  n10 --> n9
  n11 --> n10
  n12 --> n11
  n14 --> n0
  n14 --> n5
  n14 --> n6
  n14 --> n12
  n14 --> n13
  class n14 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
