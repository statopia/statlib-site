# Proof narrative — PolylogNegligible.tendsto

Root: **PolylogNegligible.tendsto** (private theorem) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17806` · topic `RandomMatrix`
Closure: 3 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    · `polylogWeight` — private noncomputable def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17725`  _(also used by 9: one_le_polylogWeight, PolylogBounded, polylogWeight_pow_div_rpow_tendsto_zero, …)_
  ◆ `PolylogNegligible` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17738`  _(also used by 23: PolylogNegligible.bounded, PolylogNegligible.add, PolylogNegligible.mul_bounded, …)_
★ `PolylogNegligible.tendsto` — private theorem · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:17806` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· polylogWeight"]
  n1["◆ PolylogNegligible"]
  n2["★ PolylogNegligible.tendsto"]
  n1 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
