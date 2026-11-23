# Proof narrative — randomization_test_valid

Root: **randomization_test_valid** (theorem) `Statlib/HypothesisTesting/Randomization/Validity.lean:29` · topic `HypothesisTesting`
Closure: 6 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `permute` — def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:71`  _(also used by 8: permPValue_mem_Icc, permPValue_orbit_rank, isExchangeable_subgroup_invariant, …)_
  ◆ `IsInvariantUnder` — def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:97`  _(also used by 2: isExchangeable_subgroup_invariant, randomization_test_exact)_
  ◆ `permPValue` — noncomputable def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:119`  _(also used by 2: permPValue_mem_Icc, permPValue_orbit_rank)_
    ★ `permute_mul` — theorem · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:75`  _(also used by 2: permPValue_orbit_rank, randomization_test_exact)_
  ★ `card_permPValue_le` — theorem · `Statlib/HypothesisTesting/Randomization/OrbitCounting.lean:92`
★ `randomization_test_valid` — theorem · `Statlib/HypothesisTesting/Randomization/Validity.lean:29` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ permute"]
  n1["◆ IsInvariantUnder"]
  n2["◆ permPValue"]
  n3["★ permute_mul"]
  n4["★ card_permPValue_le"]
  n5["★ randomization_test_valid"]
  n1 --> n0
  n2 --> n0
  n3 --> n0
  n4 --> n2
  n4 --> n0
  n4 --> n3
  n5 --> n1
  n5 --> n2
  n5 --> n0
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
