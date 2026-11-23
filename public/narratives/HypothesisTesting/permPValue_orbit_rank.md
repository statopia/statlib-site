# Proof narrative — permPValue_orbit_rank

Root: **permPValue_orbit_rank** (theorem) `Statlib/HypothesisTesting/Randomization/OrbitCounting.lean:56` · topic `HypothesisTesting`
Closure: 4 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `permute` — def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:71`  _(also used by 10: permPValue_mem_Icc, card_permPValue_le, isExchangeable_subgroup_invariant, …)_
  ◆ `permPValue` — noncomputable def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:119`  _(also used by 3: permPValue_mem_Icc, card_permPValue_le, randomization_test_valid)_
  ★ `permute_mul` — theorem · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:75`  _(also used by 2: card_permPValue_le, randomization_test_exact)_
★ `permPValue_orbit_rank` — theorem · `Statlib/HypothesisTesting/Randomization/OrbitCounting.lean:56` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ permute"]
  n1["◆ permPValue"]
  n2["★ permute_mul"]
  n3["★ permPValue_orbit_rank"]
  n1 --> n0
  n2 --> n0
  n3 --> n1
  n3 --> n0
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
