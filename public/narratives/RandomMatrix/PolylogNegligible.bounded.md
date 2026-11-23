# Proof narrative — PolylogNegligible.bounded

Root: **PolylogNegligible.bounded** (private theorem) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17809` · topic `RandomMatrix`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    · `polylogWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17725`  _(also used by 8: one_le_polylogWeight, polylogWeight_pow_div_rpow_tendsto_zero, PolylogBounded.add, …)_
  ◆ `PolylogNegligible` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17738`  _(also used by 23: PolylogNegligible.tendsto, PolylogNegligible.add, PolylogNegligible.mul_bounded, …)_
  ◆ `PolylogBounded` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17735`  _(also used by 28: PolylogBounded.const, PolylogBounded.add, PolylogBounded.mul, …)_
  ★ `PolylogBounded.of_tendsto` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17761`  _(also used by 6: polylogNegligible_inv_dimension, polylogNegligible_inv_second_dimension, polylogBounded_inverse_sqrt_aspect, …)_
★ `PolylogNegligible.bounded` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17809` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· polylogWeight"]
  n1["◆ PolylogNegligible"]
  n2["◆ PolylogBounded"]
  n3["★ PolylogBounded.of_tendsto"]
  n4["★ PolylogNegligible.bounded"]
  n1 --> n0
  n2 --> n0
  n3 --> n2
  n4 --> n1
  n4 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
