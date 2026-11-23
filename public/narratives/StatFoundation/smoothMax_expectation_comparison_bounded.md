# Proof narrative — smoothMax_expectation_comparison_bounded

Root: **smoothMax_expectation_comparison_bounded** (theorem) `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothComparison.lean:977` · topic `StatFoundation`
Closure: 10 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `smoothMax` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:37`  _(also used by 25: expSmoothMaxDiff, smoothMax_contDiff_gradient, interpolation_pointwise_derivative, …)_
    ◆ `softmaxWeight` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:42`  _(also used by 9: smoothMax_contDiff_gradient, smoothMax_test_linear_growth, interpolation_integral_derivative, …)_
    ★ `smoothMax_gradient_eq_softmax` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:173`  _(also used by 6: smoothMax_contDiff_gradient, smoothMax_test_linear_growth, smoothMax_hessian_bounds, …)_
  ★ `one_step_smooth_lindeberg_bound_bounded` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothComparison.lean:36`
  ◆ `maxCoord` — noncomputable def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:34`  _(also used by 22: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, gaussianMax_nazarov_anticoncentration, …)_
  ★ `smoothMax_bounds_max_log_card` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:75`  _(also used by 5: interpolation_expectation_differentiable, smoothMax_approximation_expectation, independent_coupling_transport, …)_
    ★ `maxCoord_lipschitz` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MaxType.lean:45`  _(also used by 2: gaussianMax_deviation_diagonal, tendstoInDistribution_maxCoord_of_tendstoInDistribution)_
  ★ `maxCoord_lipschitz_ineq` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MaxType.lean:112`
  ★ `smoothMax_def_measurable_continuous` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:46`  _(also used by 8: interpolation_integral_derivative, interpolation_expectation_differentiable, smoothMax_approximation_expectation, …)_
★ `smoothMax_expectation_comparison_bounded` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothComparison.lean:977` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ smoothMax"]
  n1["◆ softmaxWeight"]
  n2["★ smoothMax_gradient_eq_softmax"]
  n3["★ one_step_smooth_lindeberg_bound_bounded"]
  n4["◆ maxCoord"]
  n5["★ smoothMax_bounds_max_log_card"]
  n6["★ maxCoord_lipschitz"]
  n7["★ maxCoord_lipschitz_ineq"]
  n8["★ smoothMax_def_measurable_continuous"]
  n9["★ smoothMax_expectation_comparison_bounded"]
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n3 --> n1
  n3 --> n2
  n5 --> n4
  n5 --> n0
  n6 --> n4
  n7 --> n4
  n7 --> n6
  n8 --> n0
  n9 --> n0
  n9 --> n3
  n9 --> n4
  n9 --> n5
  n9 --> n7
  n9 --> n8
  class n9 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
