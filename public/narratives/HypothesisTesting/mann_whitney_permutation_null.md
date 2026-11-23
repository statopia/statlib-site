# Proof narrative — mann_whitney_permutation_null

Root: **mann_whitney_permutation_null** (theorem) `Statlib/HypothesisTesting/Randomization/PermutationMW.lean:59` · topic `HypothesisTesting`
Closure: 7 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `splitMWU` — noncomputable def · `Statlib/HypothesisTesting/Randomization/PermutationMW.lean:48`
  ◆ `splitSet` — def · `Statlib/HypothesisTesting/Randomization/PermutationMW.lean:41`
  ◆ `mannWhitneyU` — def · `Statlib/HypothesisTesting/Nonparametric/MannWhitney.lean:14`  _(also used by 19: mann_whitney_u_expectation, mann_whitney_u_expectation_general, mann_whitney_u_expectation_iid, …)_
  ◆ `pooledMWU` — noncomputable def · `Statlib/HypothesisTesting/Randomization/PermutationMW.lean:33`
  ◆ `permute` — def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:71`  _(also used by 12: permPValue_mem_Icc, permPValue_orbit_rank, card_permPValue_le, …)_
  ◆ `blockPermSubgroup` — def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:185`  _(also used by 1: blockPerm_fiber)_
★ `mann_whitney_permutation_null` — theorem · `Statlib/HypothesisTesting/Randomization/PermutationMW.lean:59` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ splitMWU"]
  n1["◆ splitSet"]
  n2["◆ mannWhitneyU"]
  n3["◆ pooledMWU"]
  n4["◆ permute"]
  n5["◆ blockPermSubgroup"]
  n6["★ mann_whitney_permutation_null"]
  n3 --> n2
  n6 --> n0
  n6 --> n1
  n6 --> n3
  n6 --> n4
  n6 --> n2
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
