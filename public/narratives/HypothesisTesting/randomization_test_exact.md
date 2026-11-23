# Proof narrative — randomization_test_exact

Root: **randomization_test_exact** (theorem) `Statlib/HypothesisTesting/Randomization/Validity.lean:134` · topic `HypothesisTesting`
Closure: 8 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `permute` — def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:71`  _(also used by 8: permPValue_mem_Icc, permPValue_orbit_rank, card_permPValue_le, …)_
  ◆ `IsInvariantUnder` — def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:97`  _(also used by 2: isExchangeable_subgroup_invariant, randomization_test_valid)_
  ◆ `permCountGreater` — noncomputable def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:102`
  ◆ `permCountEqual` — noncomputable def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:109`
  ◆ `permGamma` — noncomputable def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:139`
  ◆ `permTestFunction` — noncomputable def · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:167`
  ★ `permute_mul` — theorem · `Statlib/HypothesisTesting/Randomization/Vocabulary.lean:75`  _(also used by 2: permPValue_orbit_rank, card_permPValue_le)_
★ `randomization_test_exact` — theorem · `Statlib/HypothesisTesting/Randomization/Validity.lean:134` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ permute"]
  n1["◆ IsInvariantUnder"]
  n2["◆ permCountGreater"]
  n3["◆ permCountEqual"]
  n4["◆ permGamma"]
  n5["◆ permTestFunction"]
  n6["★ permute_mul"]
  n7["★ randomization_test_exact"]
  n1 --> n0
  n2 --> n0
  n3 --> n0
  n4 --> n3
  n4 --> n2
  n5 --> n2
  n5 --> n3
  n5 --> n4
  n6 --> n0
  n7 --> n1
  n7 --> n5
  n7 --> n2
  n7 --> n0
  n7 --> n3
  n7 --> n6
  n7 --> n4
  class n7 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
