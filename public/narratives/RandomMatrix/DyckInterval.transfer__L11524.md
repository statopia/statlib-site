# Proof narrative — DyckInterval.transfer

Root: **DyckInterval.transfer** (private theorem) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11524` · topic `RandomMatrix`
Closure: 6 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `IsDiscovery` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10543`  _(also used by 34: discovery_edges_injective, tree_edge_has_discovery, return_edges_injective, …)_
  · `discoveryWord` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10897`  _(also used by 38: reduced_interval_gaps, returnEndpoint, returnIndices_mem_bounds, …)_
  ▣ `DyckInterval` — private inductive · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10799`  _(also used by 5: DyckInterval.ordered, dyck_interval_closes, DyckGaps, …)_
  ★ `discoveryWord_true_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10902`  _(also used by 6: reduced_interval_gaps, block_eq_of_surviving_returns, canonDiscoverySteps_eq_true_bits, …)_
  ★ `discoveryWord_false_iff` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:10908`  _(also used by 5: reduced_interval_gaps, returnEndpoint_eq_of_old_endpoint, DyckGaps.closed_before_return, …)_
★ `DyckInterval.transfer` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:11524` **← headline**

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
