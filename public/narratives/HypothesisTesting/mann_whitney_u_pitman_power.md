# Proof narrative — mann_whitney_u_pitman_power

Root: **mann_whitney_u_pitman_power** (theorem) `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:10020` · topic `HypothesisTesting`
Closure: 12 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `pM` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2936`  _(also used by 3: gXloc, gYloc, mann_whitney_u_fluctuation_clt_local)_
  ◆ `mannWhitneyU` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:14`  _(also used by 18: mann_whitney_u_expectation, mann_whitney_u_expectation_general, mann_whitney_u_expectation_iid, …)_
  ◆ `sigmaM` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2945`  _(also used by 1: mann_whitney_u_fluctuation_clt_local)_
    · `mann_whitney_u_affine_aemeasurable` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2906`
  ◆ `mannWhitneyUFluctuationLocal` — noncomputable def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:2977`  _(also used by 1: mann_whitney_u_fluctuation_clt_local)_
    ★ `cdf_continuous_of_noAtoms` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CdfQuantile.lean:39`  _(also used by 2: statopia_math_node_702285318_fadca698, maxCoord_cdf_continuous_diagonal)_
    · `exists_eps_right_of_lt` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:9908`
      · `gaussianReal_Ici_tail` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:9851`
    · `tail_tendsto_fixed` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:9882`
    · `exists_eps_left_of_gt` — lemma · `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:9924`
  ★ `tail_probability_limit_of_gaussian_weak_convergence_drift` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:9942`
★ `mann_whitney_u_pitman_power` — theorem · `Statlib/HypothesisTesting/Nonparametric/MannWhitneyCLT.lean:10020` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ pM"]
  n1["◆ mannWhitneyU"]
  n2["◆ sigmaM"]
  n3["· mann_whitney_u_affine_aemeasurable"]
  n4["◆ mannWhitneyUFluctuationLocal"]
  n5["★ cdf_continuous_of_noAtoms"]
  n6["· exists_eps_right_of_lt"]
  n7["· gaussianReal_Ici_tail"]
  n8["· tail_tendsto_fixed"]
  n9["· exists_eps_left_of_gt"]
  n10["★ tail_probability_limit_of_gaussian_weak_convergence_drift"]
  n11["★ mann_whitney_u_pitman_power"]
  n3 --> n1
  n4 --> n1
  n4 --> n0
  n4 --> n2
  n4 --> n3
  n8 --> n7
  n10 --> n5
  n10 --> n6
  n10 --> n8
  n10 --> n9
  n11 --> n0
  n11 --> n4
  n11 --> n2
  n11 --> n1
  n11 --> n10
  class n11 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
