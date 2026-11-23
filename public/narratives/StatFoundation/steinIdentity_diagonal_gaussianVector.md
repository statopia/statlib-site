# Proof narrative — steinIdentity_diagonal_gaussianVector

Root: **steinIdentity_diagonal_gaussianVector** (theorem) `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianStein.lean:266` · topic `StatFoundation`
Closure: 6 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `standardReal` — abbrev · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:33`  _(also used by 117: single_square_law, wald_statistic_asymptotic_chisq1, score_statistic_asymptotic_chisq1, …)_
    · `standardReal_const_mul_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:389`  _(also used by 8: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, stein_one_dimensional_coordinate_integrable, …)_
    · `hasDerivAt_standardGaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/Standard.lean:180`  _(also used by 11: max_density_independent_gaussian, mills_ratio_gaussian, stein_gaussian_tail_bound, …)_
    · `gaussian_kernel_eq_gaussianPDFReal` — lemma · `Statlib/StatFoundation/RandomVariable/Gaussian/LogSobolev.lean:894`  _(also used by 7: statopia_math_node_3447084782_0b7c2fe1, statopia_math_node_754496647_fa0d8931, gaussianMax_gaussKernel_mass, …)_
  ★ `steinIdentity_1D_gaussianReal` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianStein.lean:20`  _(also used by 1: slepian_diagonal_smooth_comparison)_
★ `steinIdentity_diagonal_gaussianVector` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianStein.lean:266` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ standardReal"]
  n1["· standardReal_const_mul_gaussian"]
  n2["· hasDerivAt_standardGaussianPDFReal"]
  n3["· gaussian_kernel_eq_gaussianPDFReal"]
  n4["★ steinIdentity_1D_gaussianReal"]
  n5["★ steinIdentity_diagonal_gaussianVector"]
  n1 --> n0
  n4 --> n0
  n4 --> n1
  n4 --> n2
  n4 --> n3
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
