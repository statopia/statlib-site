# Proof narrative — PolylogBounded.mul

Root: **PolylogBounded.mul** (private theorem) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17782` · topic `RandomMatrix`
Closure: 4 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  · `polylogWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17725`  _(also used by 7: PolylogNegligible, polylogWeight_pow_div_rpow_tendsto_zero, PolylogBounded.add, …)_
  ◆ `PolylogBounded` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17735`  _(also used by 29: PolylogBounded.const, PolylogBounded.of_tendsto, PolylogBounded.add, …)_
  ★ `one_le_polylogWeight` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17727`  _(also used by 4: polylogWeight_pow_div_rpow_tendsto_zero, PolylogBounded.add, PolylogNegligible.mul_bounded, …)_
★ `PolylogBounded.mul` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17782` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· polylogWeight"]
  n1["◆ PolylogBounded"]
  n2["★ one_le_polylogWeight"]
  n3["★ PolylogBounded.mul"]
  n1 --> n0
  n2 --> n0
  n3 --> n1
  n3 --> n0
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
