# Proof narrative — integrable_jointDensity

Root: **integrable_jointDensity** (theorem) `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14319` · topic `RandomMatrix`
Closure: 5 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

        ◆ `hermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:12`  _(also used by 45: integral_sq_det_hermiteFunction, kernelDet_nonneg_integrable_and_mass, jointDensity_properties, …)_
      ◆ `hermiteKernel` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:16`  _(also used by 45: kernelDet_nonneg_integrable_and_mass, jointDensity_properties, integral_kernelDet_last_coordinate, …)_
    ◆ `kernelDet` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:35`  _(also used by 29: kernelDet_nonneg_integrable_and_mass, jointDensity_properties, integral_kernelDet_last_coordinate, …)_
  ◆ `jointDensity` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:38`  _(also used by 6: jointDensity_properties, eigenvalue_density_correlation_and_gap, jointDensity_nonneg, …)_
★ `integrable_jointDensity` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14319` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ hermiteFunction"]
  n1["◆ hermiteKernel"]
  n2["◆ kernelDet"]
  n3["◆ jointDensity"]
  n4["★ integrable_jointDensity"]
  n1 --> n0
  n2 --> n1
  n3 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
