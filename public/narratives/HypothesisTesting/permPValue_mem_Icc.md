# Proof narrative — permPValue_mem_Icc

Root: **permPValue_mem_Icc** (theorem) `Statlib/HypothesisTesting/Randomization/OrbitCounting.lean:36` · topic `HypothesisTesting`
Closure: 3 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `permute` — def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:71`  _(also used by 11: permPValue_orbit_rank, card_permPValue_le, isExchangeable_subgroup_invariant, …)_
  ◆ `permPValue` — noncomputable def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:119`  _(also used by 3: permPValue_orbit_rank, card_permPValue_le, randomization_test_valid)_
★ `permPValue_mem_Icc` — theorem · `Statlib/HypothesisTesting/Randomization/OrbitCounting.lean:36` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ permute"]
  n1["◆ permPValue"]
  n2["★ permPValue_mem_Icc"]
  n1 --> n0
  n2 --> n1
  n2 --> n0
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
