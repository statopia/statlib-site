# Proof narrative — DyckInterval.return_target_eq

Root: **DyckInterval.return_target_eq** (private theorem) `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1731` · topic `RandomMatrix`
Closure: 27 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `IsCyclicallyClosed` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:26`  _(also used by 1: spectralAux0089)_
    ◆ `HasCanonicalLabeling` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:34`  _(also used by 8: canonical_discovery_prefix_eq_range, canonical_discovery_label_eq_prefix_card, canonical_discovery_labels_eq_of_prefix, …)_
      ◆ `cyclicPairMultiplicity` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:20`  _(also used by 1: spectralAux0089)_
    ◆ `HasNoSingletonEdge` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:42`  _(also used by 2: spectralAux0089, spectralAux0007)_
  ◆ `IsWalkPattern` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:48`  _(also used by 25: walk_count_of_augmented_encoding, return_edge_mem_pending, return_edge_mem_pending_of_closed_discoveries, …)_
  ◆ `IsDiscovery` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:838`  _(also used by 21: discovery_edges_injective, return_edge_mem_pending, return_edge_mem_pending_of_closed_discoveries, …)_
  · `discoveryWord` — private noncomputable def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1192`  _(also used by 28: discoveryWord_true_iff, discoveryWord_false_iff, reduced_interval_gaps, …)_
  ▣ `DyckInterval` — private inductive · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1094`  _(also used by 4: DyckInterval.ordered, DyckGaps, DyckGaps.prepend, …)_
    ◆ `walkPair` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:58`  _(also used by 11: discovery_edges_injective, pendingEdges, return_edge_mem_pending, …)_
    ◆ `walkTree` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:67`  _(also used by 6: pendingEdges, return_edge_mem_pending, return_edge_mem_pending_of_closed_discoveries, …)_
    ◆ `walkThird` — private abbrev · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:79`
  ◆ `walkExc` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:85`  _(also used by 25: pendingEdges, return_edge_mem_pending, return_edge_mem_pending_of_closed_discoveries, …)_
      ★ `prior_lt_fresh` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:391`  _(also used by 2: canonical_discovery_prefix_eq_range, discovery_not_exception_of_pos)_
      ★ `nonexception_tree` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1011`
      ★ `nonexception_ne` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1017`
        ★ `pair_has_upper_endpoint` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:844`
      ★ `tree_edge_has_discovery` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:870`  _(also used by 2: return_edge_mem_pending_of_closed_discoveries, discovery_not_exception_of_pos)_
        ★ `pair_target_occurs` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:851`  _(also used by 1: discovery_edges_injective)_
      ★ `discovery_precedes_return` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:929`  _(also used by 1: return_edge_mem_pending_of_closed_discoveries)_
      ★ `spectralAux0054` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:174`  _(also used by 1: pendingEdges_isAcyclic)_
          ★ `spectralAux0002` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:434`  _(also used by 2: encodeWalk, encodeWalk_exception_endpoints_eq)_
        ★ `spectralAux0105` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:672`
      ★ `return_edges_injective` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:904`  _(also used by 3: return_edge_mem_pending, return_edge_mem_pending_of_closed_discoveries, return_trace_isPath)_
    ★ `return_after_closed_gap` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1025`
    ★ `sorted_pair_symm` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1089`
  ★ `dyck_interval_closes` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1112`  _(also used by 2: DyckGaps.closed_before_return, DyckGaps.return_sources)_
★ `DyckInterval.return_target_eq` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1731` **← headline**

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
  n8["◆ walkPair"]
  n9["◆ walkTree"]
  n10["◆ walkThird"]
  n11["◆ walkExc"]
  n12["★ prior_lt_fresh"]
  n13["★ nonexception_tree"]
  n14["★ nonexception_ne"]
  n15["★ pair_has_upper_endpoint"]
  n16["★ tree_edge_has_discovery"]
  n17["★ pair_target_occurs"]
  n18["★ discovery_precedes_return"]
  n19["★ spectralAux0054"]
  n20["★ spectralAux0002"]
  n21["★ spectralAux0105"]
  n22["★ return_edges_injective"]
  n23["★ return_after_closed_gap"]
  n24["★ sorted_pair_symm"]
  n25["★ dyck_interval_closes"]
  n26["★ DyckInterval.return_target_eq"]
  n3 --> n2
  n4 --> n0
  n4 --> n1
  n4 --> n3
  n6 --> n5
  n7 --> n5
  n9 --> n8
  n10 --> n8
  n11 --> n8
  n11 --> n9
  n11 --> n10
  n12 --> n1
  n13 --> n11
  n13 --> n8
  n13 --> n9
  n14 --> n11
  n14 --> n13
  n14 --> n8
  n15 --> n8
  n16 --> n9
  n16 --> n11
  n16 --> n8
  n16 --> n5
  n16 --> n15
  n17 --> n8
  n18 --> n5
  n18 --> n8
  n18 --> n17
  n19 --> n4
  n19 --> n9
  n19 --> n8
  n20 --> n4
  n20 --> n11
  n20 --> n8
  n20 --> n9
  n20 --> n2
  n20 --> n10
  n20 --> n19
  n21 --> n4
  n21 --> n9
  n21 --> n11
  n21 --> n8
  n21 --> n20
  n21 --> n19
  n21 --> n10
  n22 --> n4
  n22 --> n11
  n22 --> n5
  n22 --> n8
  n22 --> n9
  n22 --> n16
  n22 --> n21
  n23 --> n4
  n23 --> n11
  n23 --> n5
  n23 --> n8
  n23 --> n12
  n23 --> n14
  n23 --> n16
  n23 --> n13
  n23 --> n18
  n23 --> n22
  n23 --> n19
  n25 --> n4
  n25 --> n7
  n25 --> n11
  n25 --> n5
  n25 --> n8
  n25 --> n23
  n25 --> n24
  n26 --> n4
  n26 --> n6
  n26 --> n7
  n26 --> n11
  n26 --> n5
  n26 --> n25
  class n26 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
