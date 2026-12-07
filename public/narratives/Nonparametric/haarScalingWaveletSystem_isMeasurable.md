# Proof narrative — haarScalingWaveletSystem_isMeasurable

Root: **haarScalingWaveletSystem_isMeasurable** (theorem) `Statlib/Nonparametric/Approximation/WaveletFacts.lean:32` · topic `Nonparametric`
Closure: 12 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ▣ `WaveletSystem` — structure · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:16`  _(also used by 24: wavelet_sieve_series_function_measurable_of_system, wavelet_sieve_holder_smooth_approximation_bound_of_exists_pointwise_series, wavelet_sieve_holder_smooth_approximation_bound_of_pointwise_approximation, …)_
  ◆ `IsMeasurableWaveletSystem` — def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:82`  _(also used by 15: wavelet_sieve_series_function_measurable_of_system, wavelet_sieve_holder_smooth_approximation_bound_of_pointwise_approximation, wavelet_sieve_holder_smooth_approximation_bound_of_level_rate, …)_
  ◆ `dyadicWaveletSystemOfBasis` — def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:22`  _(also used by 8: dyadic_wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate_of_projection_rate, dyadic_wavelet_high_order_holder_smooth_uniform_sieve_approximation_rate, dyadic_wavelet_holder_smooth_approximation_bound_of_projection_rate, …)_
      ◆ `haarDyadicCell1D` — def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:41`  _(also used by 2: unit_cube_holder_regression_minimax_rate, unit_cube_haar_histogram_holder_risk_le)_
          ◆ `dyadicGridEquiv` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:30`  _(also used by 2: unit_cube_holder_regression_minimax_rate, unit_cube_haar_histogram_holder_risk_le)_
        ◆ `dyadicGridIndex` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:36`  _(also used by 2: unit_cube_holder_regression_minimax_rate, unit_cube_haar_histogram_holder_risk_le)_
      ◆ `haarScalingCell` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:46`  _(also used by 3: unit_cube_holder_density_minimax_rate, unit_cube_holder_regression_minimax_rate, unit_cube_haar_histogram_holder_risk_le)_
    ◆ `haarScalingBasis` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:51`  _(also used by 6: haar_wavelet_zero_order_holder_projection_rate_of_cell_selector, haar_wavelet_zero_order_uniform_sieve_holder_approximation_rate_of_projection_error, unit_cube_holder_density_minimax_rate, …)_
  ◆ `haarScalingWaveletSystem` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Wavelet.lean:56`  _(also used by 2: haar_wavelet_zero_order_holder_projection_rate_of_cell_selector, haar_wavelet_zero_order_uniform_sieve_holder_approximation_rate_of_projection_error)_
    ★ `haarScalingCell_measurable` — theorem · `Statlib/Nonparametric/Approximation/WaveletFacts.lean:14`  _(also used by 2: unit_cube_holder_regression_minimax_rate, unit_cube_haar_histogram_holder_risk_le)_
  ★ `haarScalingBasis_measurable` — theorem · `Statlib/Nonparametric/Approximation/WaveletFacts.lean:24`  _(also used by 4: haar_wavelet_zero_order_uniform_sieve_holder_approximation_rate_of_projection_error, unit_cube_holder_density_minimax_rate, unit_cube_holder_regression_minimax_rate, …)_
★ `haarScalingWaveletSystem_isMeasurable` — theorem · `Statlib/Nonparametric/Approximation/WaveletFacts.lean:32` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ WaveletSystem"]
  n1["◆ IsMeasurableWaveletSystem"]
  n2["◆ dyadicWaveletSystemOfBasis"]
  n3["◆ haarDyadicCell1D"]
  n4["◆ dyadicGridEquiv"]
  n5["◆ dyadicGridIndex"]
  n6["◆ haarScalingCell"]
  n7["◆ haarScalingBasis"]
  n8["◆ haarScalingWaveletSystem"]
  n9["★ haarScalingCell_measurable"]
  n10["★ haarScalingBasis_measurable"]
  n11["★ haarScalingWaveletSystem_isMeasurable"]
  n1 --> n0
  n2 --> n0
  n5 --> n4
  n6 --> n3
  n6 --> n5
  n7 --> n6
  n8 --> n0
  n8 --> n2
  n8 --> n7
  n9 --> n6
  n9 --> n3
  n10 --> n7
  n10 --> n9
  n11 --> n1
  n11 --> n8
  n11 --> n2
  n11 --> n10
  class n11 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
