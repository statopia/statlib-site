# Proof narrative — PolylogNegligible.sqrt

Root: **PolylogNegligible.sqrt** (private theorem) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17848` · topic `RandomMatrix`
Closure: 4 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    · `polylogWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17725`  _(also used by 8: PolylogBounded, polylogWeight_pow_div_rpow_tendsto_zero, PolylogBounded.add, …)_
  ◆ `PolylogNegligible` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17738`  _(also used by 23: PolylogNegligible.tendsto, PolylogNegligible.bounded, PolylogNegligible.add, …)_
  ★ `one_le_polylogWeight` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17727`  _(also used by 4: polylogWeight_pow_div_rpow_tendsto_zero, PolylogBounded.add, PolylogBounded.mul, …)_
★ `PolylogNegligible.sqrt` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17848` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· polylogWeight"]
  n1["◆ PolylogNegligible"]
  n2["★ one_le_polylogWeight"]
  n3["★ PolylogNegligible.sqrt"]
  n1 --> n0
  n2 --> n0
  n3 --> n1
  n3 --> n2
  class n3 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
