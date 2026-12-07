# Proof narrative — mixedCenteredDifference_le_of_memCubeHolder

Root: **mixedCenteredDifference_le_of_memCubeHolder** (theorem) `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:5343` · topic `Nonparametric`
Closure: 39 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `MemCubeHolder` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:123`
  ◆ `mixedCenteredDifference` — noncomputable def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:137`
      ◆ `holderOmega` — private def · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:51`
    ◆ `holderWprod` — private def · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:56`
      ◆ `holderEps` — private def · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:62`
    ◆ `holderXshift` — private def · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:67`
  ◆ `mixedCenteredDiff` — private def · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:73`
      ◆ `smoothOrder` — private def · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:9`
      ◆ `unitCube` — private def · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:14`
        ◆ `multiIndexList` — private def · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:19`
      ◆ `mixedPartialWithin` — private def · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:25`
      ◆ `l2Norm` — private def · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:33`
    ◆ `MemHolderWithin` — private def · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:39`
    ★ `mixedCenteredDifference_le_of_memCubeHolder_step_12` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:79`
          ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 106: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
          ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
        ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 241: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, kernel_holder_bias_integratedSquaredError_bound, …)_
      ★ `mixedCenteredDifference_le_of_memCubeHolder_step_13` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:166`
      ◆ `holderDelta` — private def · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:336`
      ◆ `iterHolderDelta` — private def · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:344`
        ★ `mixedCenteredDifference_le_of_memCubeHolder_step_16` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:351`
      ★ `mixedCenteredDifference_le_of_memCubeHolder_step_17` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:490`
            ★ `mixedCenteredDifference_le_of_memCubeHolder_step_18` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:727`
            ★ `mixedCenteredDifference_le_of_memCubeHolder_step_19` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:800`
            ★ `mixedCenteredDifference_le_of_memCubeHolder_step_20` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:1206`
          ★ `mixedCenteredDifference_le_of_memCubeHolder_step_21` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:1472`
          ★ `mixedCenteredDifference_le_of_memCubeHolder_step_22` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:1621`
        ★ `mixedCenteredDifference_le_of_memCubeHolder_step_23` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:1724`
        ★ `mixedCenteredDifference_le_of_memCubeHolder_step_24` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:1836`
      ★ `mixedCenteredDifference_le_of_memCubeHolder_step_25` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:2040`
          ★ `mixedCenteredDifference_le_of_memCubeHolder_step_26` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:2190`
            ★ `mixedCenteredDifference_le_of_memCubeHolder_step_27` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:2321`
          ★ `mixedCenteredDifference_le_of_memCubeHolder_step_28` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:2413`
          ★ `mixedCenteredDifference_le_of_memCubeHolder_step_29` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:2636`
        ★ `mixedCenteredDifference_le_of_memCubeHolder_step_30` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:4199`
      ★ `mixedCenteredDifference_le_of_memCubeHolder_step_31` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:4636`
    ★ `mixedCenteredDifference_le_of_memCubeHolder_step_32` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:4709`
  ★ `mixedCenteredDifference_le_of_memCubeHolder_step_33` — private theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:5130`
★ `mixedCenteredDifference_le_of_memCubeHolder` — theorem · `Statlib/Nonparametric/Approximation/HolderMixedDifference.lean:5343` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ MemCubeHolder"]
  n1["◆ mixedCenteredDifference"]
  n2["◆ holderOmega"]
  n3["◆ holderWprod"]
  n4["◆ holderEps"]
  n5["◆ holderXshift"]
  n6["◆ mixedCenteredDiff"]
  n7["◆ smoothOrder"]
  n8["◆ unitCube"]
  n9["◆ multiIndexList"]
  n10["◆ mixedPartialWithin"]
  n11["◆ l2Norm"]
  n12["◆ MemHolderWithin"]
  n13["★ mixedCenteredDifference_le_of_memCubeHolder_step_12"]
  n14["◆ bias"]
  n15["▣ DenseLayer"]
  n16["◆ apply"]
  n17["★ mixedCenteredDifference_le_of_memCubeHolder_step_13"]
  n18["◆ holderDelta"]
  n19["◆ iterHolderDelta"]
  n20["★ mixedCenteredDifference_le_of_memCubeHolder_step_16"]
  n21["★ mixedCenteredDifference_le_of_memCubeHolder_step_17"]
  n22["★ mixedCenteredDifference_le_of_memCubeHolder_step_18"]
  n23["★ mixedCenteredDifference_le_of_memCubeHolder_step_19"]
  n24["★ mixedCenteredDifference_le_of_memCubeHolder_step_20"]
  n25["★ mixedCenteredDifference_le_of_memCubeHolder_step_21"]
  n26["★ mixedCenteredDifference_le_of_memCubeHolder_step_22"]
  n27["★ mixedCenteredDifference_le_of_memCubeHolder_step_23"]
  n28["★ mixedCenteredDifference_le_of_memCubeHolder_step_24"]
  n29["★ mixedCenteredDifference_le_of_memCubeHolder_step_25"]
  n30["★ mixedCenteredDifference_le_of_memCubeHolder_step_26"]
  n31["★ mixedCenteredDifference_le_of_memCubeHolder_step_27"]
  n32["★ mixedCenteredDifference_le_of_memCubeHolder_step_28"]
  n33["★ mixedCenteredDifference_le_of_memCubeHolder_step_29"]
  n34["★ mixedCenteredDifference_le_of_memCubeHolder_step_30"]
  n35["★ mixedCenteredDifference_le_of_memCubeHolder_step_31"]
  n36["★ mixedCenteredDifference_le_of_memCubeHolder_step_32"]
  n37["★ mixedCenteredDifference_le_of_memCubeHolder_step_33"]
  n38["★ mixedCenteredDifference_le_of_memCubeHolder"]
  n3 --> n2
  n5 --> n4
  n6 --> n3
  n6 --> n5
  n10 --> n9
  n10 --> n8
  n12 --> n7
  n12 --> n8
  n12 --> n10
  n12 --> n11
  n15 --> n14
  n16 --> n15
  n16 --> n14
  n17 --> n7
  n17 --> n8
  n17 --> n6
  n17 --> n16
  n19 --> n18
  n20 --> n19
  n20 --> n2
  n20 --> n4
  n20 --> n18
  n20 --> n16
  n21 --> n19
  n21 --> n2
  n21 --> n4
  n21 --> n6
  n21 --> n3
  n21 --> n5
  n21 --> n18
  n21 --> n20
  n22 --> n8
  n22 --> n16
  n23 --> n8
  n23 --> n16
  n23 --> n22
  n24 --> n8
  n24 --> n9
  n24 --> n10
  n24 --> n23
  n25 --> n8
  n25 --> n10
  n25 --> n9
  n25 --> n24
  n26 --> n12
  n26 --> n7
  n26 --> n8
  n26 --> n10
  n26 --> n25
  n27 --> n12
  n27 --> n8
  n27 --> n10
  n27 --> n17
  n27 --> n16
  n27 --> n7
  n27 --> n11
  n27 --> n26
  n28 --> n12
  n28 --> n18
  n28 --> n10
  n28 --> n17
  n28 --> n7
  n28 --> n8
  n28 --> n25
  n28 --> n27
  n29 --> n12
  n29 --> n18
  n29 --> n10
  n29 --> n8
  n29 --> n27
  n29 --> n28
  n31 --> n8
  n32 --> n8
  n32 --> n19
  n32 --> n18
  n32 --> n31
  n33 --> n8
  n33 --> n19
  n33 --> n10
  n33 --> n9
  n33 --> n32
  n33 --> n30
  n33 --> n21
  n33 --> n18
  n33 --> n16
  n34 --> n8
  n34 --> n19
  n34 --> n10
  n34 --> n9
  n34 --> n18
  n34 --> n21
  n34 --> n30
  n34 --> n32
  n34 --> n33
  n35 --> n8
  n35 --> n19
  n35 --> n10
  n35 --> n6
  n35 --> n21
  n35 --> n34
  n36 --> n12
  n36 --> n6
  n36 --> n17
  n36 --> n7
  n36 --> n8
  n36 --> n19
  n36 --> n10
  n36 --> n18
  n36 --> n21
  n36 --> n29
  n36 --> n35
  n37 --> n12
  n37 --> n6
  n37 --> n13
  n37 --> n36
  n38 --> n0
  n38 --> n1
  n38 --> n6
  n38 --> n37
  class n38 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
