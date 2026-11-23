# Proof narrative — DyckGaps.mem_bounds

Root: **DyckGaps.mem_bounds** (private theorem) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10936` · topic `RandomMatrix`
Closure: 4 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `IsDiscovery` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10543`  _(also used by 38: discovery_edges_injective, tree_edge_has_discovery, return_edges_injective, …)_
    ▣ `DyckInterval` — private inductive · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10799`  _(also used by 5: DyckInterval.ordered, dyck_interval_closes, DyckGaps.prepend, …)_
  ▣ `DyckGaps` — private inductive · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10915`  _(also used by 8: DyckGaps.prepend, DyckGaps.ordered, DyckGaps.increasing, …)_
★ `DyckGaps.mem_bounds` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10936` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsDiscovery"]
  n1["▣ DyckInterval"]
  n2["▣ DyckGaps"]
  n3["★ DyckGaps.mem_bounds"]
  n1 --> n0
  n2 --> n1
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
