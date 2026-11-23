# Proof narrative — gaussianVector_max_expectation_le_sqrt_two_log

Root: **gaussianVector_max_expectation_le_sqrt_two_log** (lemma) `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianMaxAnticoncentration.lean:3749` · topic `StatFoundation`
Closure: 4 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `IsCenteredGaussianVector` — structure · `Statlib/StatFoundation/RandomVariable/Gaussian/Slepian.lean:62`  _(also used by 48: gaussianMax_lowerTail_of_positiveCorrelation_sum_step_4, gaussianMax_lowerTail_of_positiveCorrelation_sum, gaussianVector_max_deviation_le_exp, …)_
    · `subgaussian_mgf_eq_of_gaussian` — lemma · `Statlib/StatFoundation/RandomVariable/SubGaussian/subgaussian_mgf_eq_of_gaussian.lean:8`  _(also used by 3: empirical_process_nuclear_norm_bound, gaussianMax_standardized_expectation_bound, gaussianVector_max_deviation_le_exp)_
  · `max_expectation_le_sqrt_two_log_of_marginalStandard` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianMaxAnticoncentration.lean:3606`
· `gaussianVector_max_expectation_le_sqrt_two_log` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/GaussianMaxAnticoncentration.lean:3749` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ IsCenteredGaussianVector"]
  n1["· subgaussian_mgf_eq_of_gaussian"]
  n2["· max_expectation_le_sqrt_two_log_of_marginalStandard"]
  n3["· gaussianVector_max_expectation_le_sqrt_two_log"]
  n2 --> n1
  n3 --> n0
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
