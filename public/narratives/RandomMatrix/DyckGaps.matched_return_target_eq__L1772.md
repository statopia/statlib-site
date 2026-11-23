# Proof narrative — DyckGaps.matched_return_target_eq

Root: **DyckGaps.matched_return_target_eq** (private theorem) `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1772` · topic `RandomMatrix`
Closure: 14 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `IsCyclicallyClosed` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:26`  _(also used by 1: spectralAux0089)_
    ◆ `HasCanonicalLabeling` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:34`  _(also used by 9: prior_lt_fresh, canonical_discovery_prefix_eq_range, canonical_discovery_label_eq_prefix_card, …)_
      ◆ `cyclicPairMultiplicity` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:20`  _(also used by 2: spectralAux0002, spectralAux0089)_
    ◆ `HasNoSingletonEdge` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:42`  _(also used by 2: spectralAux0089, spectralAux0007)_
  ◆ `IsWalkPattern` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:48`  _(also used by 31: walk_count_of_augmented_encoding, spectralAux0054, spectralAux0002, …)_
  ◆ `IsDiscovery` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:838`  _(also used by 26: discovery_edges_injective, tree_edge_has_discovery, return_edges_injective, …)_
  · `discoveryWord` — private noncomputable def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1192`  _(also used by 28: discoveryWord_true_iff, discoveryWord_false_iff, reduced_interval_gaps, …)_
    ▣ `DyckInterval` — private inductive · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1094`  _(also used by 5: DyckInterval.ordered, dyck_interval_closes, DyckGaps.prepend, …)_
  ▣ `DyckGaps` — private inductive · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1210`  _(also used by 7: DyckGaps.prepend, DyckGaps.ordered, DyckGaps.mem_bounds, …)_
    ◆ `walkPair` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:58`  _(also used by 23: spectralAux0054, spectralAux0002, spectralAux0105, …)_
    ◆ `walkTree` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:67`  _(also used by 12: spectralAux0054, spectralAux0002, spectralAux0105, …)_
    ◆ `walkThird` — private abbrev · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:79`  _(also used by 2: spectralAux0002, spectralAux0105)_
  ◆ `walkExc` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:85`  _(also used by 33: spectralAux0002, spectralAux0105, tree_edge_has_discovery, …)_
★ `DyckGaps.matched_return_target_eq` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1772` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsCyclicallyClosed"]
  n1["◆ HasCanonicalLabeling"]
  n2["◆ cyclicPairMultiplicity"]
  n3["◆ HasNoSingletonEdge"]
  n4["◆ IsWalkPattern"]
  n5["◆ IsDiscovery"]
  n6["· discoveryWord"]
  n7["▣ DyckInterval"]
  n8["▣ DyckGaps"]
  n9["◆ walkPair"]
  n10["◆ walkTree"]
  n11["◆ walkThird"]
  n12["◆ walkExc"]
  n13["★ DyckGaps.matched_return_target_eq"]
  n3 --> n2
  n4 --> n0
  n4 --> n1
  n4 --> n3
  n6 --> n5
  n7 --> n5
  n8 --> n7
  n10 --> n9
  n11 --> n9
  n12 --> n9
  n12 --> n10
  n12 --> n11
  n13 --> n4
  n13 --> n6
  n13 --> n8
  n13 --> n12
  n13 --> n5
  class n13 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
