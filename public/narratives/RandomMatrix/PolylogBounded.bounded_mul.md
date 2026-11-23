# Proof narrative — PolylogBounded.bounded_mul

Root: **PolylogBounded.bounded_mul** (private theorem) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17875` · topic `RandomMatrix`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    · `polylogWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17725`  _(also used by 8: one_le_polylogWeight, polylogWeight_pow_div_rpow_tendsto_zero, PolylogBounded.add, …)_
  ◆ `PolylogBounded` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17735`  _(also used by 28: PolylogBounded.const, PolylogBounded.of_tendsto, PolylogBounded.add, …)_
  ◆ `PolylogNegligible` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17738`  _(also used by 22: PolylogNegligible.tendsto, PolylogNegligible.bounded, PolylogNegligible.add, …)_
  ★ `PolylogNegligible.bounded_mul` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17838`
★ `PolylogBounded.bounded_mul` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17875` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· polylogWeight"]
  n1["◆ PolylogBounded"]
  n2["◆ PolylogNegligible"]
  n3["★ PolylogNegligible.bounded_mul"]
  n4["★ PolylogBounded.bounded_mul"]
  n1 --> n0
  n2 --> n0
  n3 --> n1
  n3 --> n2
  n4 --> n1
  n4 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
