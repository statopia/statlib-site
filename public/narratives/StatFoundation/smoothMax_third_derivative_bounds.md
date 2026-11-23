# Proof narrative — smoothMax_third_derivative_bounds

Root: **smoothMax_third_derivative_bounds** (theorem) `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:599` · topic `StatFoundation`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `smoothMax` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:37`  _(also used by 28: expSmoothMaxDiff, smoothMax_contDiff_gradient, interpolation_pointwise_derivative, …)_
  ◆ `softmaxWeight` — noncomputable def · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:42`  _(also used by 8: smoothMax_contDiff_gradient, smoothMax_test_linear_growth, interpolation_integral_derivative, …)_
  ★ `smoothMax_gradient_eq_softmax` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:173`  _(also used by 6: smoothMax_contDiff_gradient, smoothMax_test_linear_growth, one_step_smooth_lindeberg_bound_bounded, …)_
  ★ `softmax_weights_sum_nonneg` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:146`  _(also used by 6: smoothMax_test_linear_growth, interpolation_integral_derivative, interpolation_derivative_integrable, …)_
★ `smoothMax_third_derivative_bounds` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/SmoothMax.lean:599` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ smoothMax"]
  n1["◆ softmaxWeight"]
  n2["★ smoothMax_gradient_eq_softmax"]
  n3["★ softmax_weights_sum_nonneg"]
  n4["★ smoothMax_third_derivative_bounds"]
  n2 --> n0
  n2 --> n1
  n3 --> n1
  n4 --> n0
  n4 --> n1
  n4 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
