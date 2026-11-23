# Proof narrative — PolylogNegligible.mul_bounded

Root: **PolylogNegligible.mul_bounded** (private theorem) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17817` · topic `RandomMatrix`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  · `polylogWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17725`  _(also used by 6: polylogWeight_pow_div_rpow_tendsto_zero, PolylogBounded.add, PolylogBounded.mul, …)_
  ◆ `PolylogNegligible` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17738`  _(also used by 23: PolylogNegligible.tendsto, PolylogNegligible.bounded, PolylogNegligible.add, …)_
  ◆ `PolylogBounded` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17735`  _(also used by 29: PolylogBounded.const, PolylogBounded.of_tendsto, PolylogBounded.add, …)_
  ★ `one_le_polylogWeight` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17727`  _(also used by 4: polylogWeight_pow_div_rpow_tendsto_zero, PolylogBounded.add, PolylogBounded.mul, …)_
★ `PolylogNegligible.mul_bounded` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17817` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· polylogWeight"]
  n1["◆ PolylogNegligible"]
  n2["◆ PolylogBounded"]
  n3["★ one_le_polylogWeight"]
  n4["★ PolylogNegligible.mul_bounded"]
  n1 --> n0
  n2 --> n0
  n3 --> n0
  n4 --> n1
  n4 --> n2
  n4 --> n0
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
