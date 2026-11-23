# Proof narrative — DyckGaps.increasing

Root: **DyckGaps.increasing** (private theorem) `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1246` · topic `RandomMatrix`
Closure: 4 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `IsDiscovery` — private def · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:838`  _(also used by 28: discovery_edges_injective, tree_edge_has_discovery, return_edges_injective, …)_
    ▣ `DyckInterval` — private inductive · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1094`  _(also used by 5: DyckInterval.ordered, dyck_interval_closes, DyckGaps.prepend, …)_
  ▣ `DyckGaps` — private inductive · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1210`  _(also used by 7: DyckGaps.prepend, DyckGaps.ordered, DyckGaps.mem_bounds, …)_
★ `DyckGaps.increasing` — private theorem · `Statlib/RandomMatrix/Wigner/FurediKomlos.lean:1246` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsDiscovery"]
  n1["▣ DyckInterval"]
  n2["▣ DyckGaps"]
  n3["★ DyckGaps.increasing"]
  n1 --> n0
  n2 --> n1
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
