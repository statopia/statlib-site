# Proof narrative — DyckInterval.transfer

Root: **DyckInterval.transfer** (private theorem) `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1713` · topic `RandomMatrix`
Closure: 6 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `IsDiscovery` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:838`  _(also used by 24: discovery_edges_injective, tree_edge_has_discovery, return_edges_injective, …)_
  · `discoveryWord` — private noncomputable def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1192`  _(also used by 26: reduced_interval_gaps, returnEndpoint, returnIndices_mem_bounds, …)_
  ▣ `DyckInterval` — private inductive · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1094`  _(also used by 5: DyckInterval.ordered, dyck_interval_closes, DyckGaps, …)_
  ★ `discoveryWord_true_iff` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1197`  _(also used by 3: reduced_interval_gaps, encodeWalk_discovery_eq, block_eq_of_surviving_returns)_
  ★ `discoveryWord_false_iff` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1203`  _(also used by 4: reduced_interval_gaps, DyckGaps.closed_before_return, returnStep_isReturn, …)_
★ `DyckInterval.transfer` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1713` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsDiscovery"]
  n1["· discoveryWord"]
  n2["▣ DyckInterval"]
  n3["★ discoveryWord_true_iff"]
  n4["★ discoveryWord_false_iff"]
  n5["★ DyckInterval.transfer"]
  n1 --> n0
  n2 --> n0
  n3 --> n1
  n3 --> n0
  n4 --> n1
  n4 --> n0
  n5 --> n1
  n5 --> n2
  n5 --> n0
  n5 --> n3
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
