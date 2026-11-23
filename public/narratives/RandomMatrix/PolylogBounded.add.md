# Proof narrative — PolylogBounded.add

Root: **PolylogBounded.add** (private theorem) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17767` · topic `RandomMatrix`
Closure: 4 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  · `polylogWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17725`  _(also used by 7: PolylogNegligible, polylogWeight_pow_div_rpow_tendsto_zero, PolylogBounded.mul, …)_
  ◆ `PolylogBounded` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17735`  _(also used by 29: PolylogBounded.const, PolylogBounded.of_tendsto, PolylogBounded.mul, …)_
  ★ `one_le_polylogWeight` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17727`  _(also used by 4: polylogWeight_pow_div_rpow_tendsto_zero, PolylogBounded.mul, PolylogNegligible.mul_bounded, …)_
★ `PolylogBounded.add` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17767` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· polylogWeight"]
  n1["◆ PolylogBounded"]
  n2["★ one_le_polylogWeight"]
  n3["★ PolylogBounded.add"]
  n1 --> n0
  n2 --> n0
  n3 --> n1
  n3 --> n2
  n3 --> n0
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
