# Proof narrative — DyckInterval.ordered

Root: **DyckInterval.ordered** (private theorem) `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1104` · topic `RandomMatrix`
Closure: 3 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `IsDiscovery` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:838`  _(also used by 28: discovery_edges_injective, tree_edge_has_discovery, return_edges_injective, …)_
  ▣ `DyckInterval` — private inductive · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1094`  _(also used by 5: dyck_interval_closes, DyckGaps, DyckGaps.prepend, …)_
★ `DyckInterval.ordered` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1104` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsDiscovery"]
  n1["▣ DyckInterval"]
  n2["★ DyckInterval.ordered"]
  n1 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
