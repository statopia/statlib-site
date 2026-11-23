# Proof narrative — PolylogBounded.pow

Root: **PolylogBounded.pow** (private theorem) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17795` · topic `RandomMatrix`
Closure: 4 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    · `polylogWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17725`  _(also used by 9: one_le_polylogWeight, PolylogNegligible, polylogWeight_pow_div_rpow_tendsto_zero, …)_
  ◆ `PolylogBounded` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17735`  _(also used by 28: PolylogBounded.of_tendsto, PolylogBounded.add, PolylogBounded.mul, …)_
  ★ `PolylogBounded.const` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17758`  _(also used by 14: polylogBounded_nearReturnRate, polylogNegligible_nonbacktrackingCountRatio, polylogNegligible_bernsteinMomentRate, …)_
★ `PolylogBounded.pow` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17795` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· polylogWeight"]
  n1["◆ PolylogBounded"]
  n2["★ PolylogBounded.const"]
  n3["★ PolylogBounded.pow"]
  n1 --> n0
  n2 --> n1
  n3 --> n1
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
