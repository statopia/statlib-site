# Proof narrative — jointDensity_eq_explicitJointDensity

Root: **jointDensity_eq_explicitJointDensity** (theorem) `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14326` · topic `RandomMatrix`
Closure: 6 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

        ◆ `hermiteFunction` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:12`  _(also used by 45: integral_sq_det_hermiteFunction, kernelDet_nonneg_integrable_and_mass, jointDensity_properties, …)_
      ◆ `hermiteKernel` — def · `Statlib/RandomMatrix/Vocabulary/HermiteKernel.lean:16`  _(also used by 45: kernelDet_nonneg_integrable_and_mass, jointDensity_properties, integral_kernelDet_last_coordinate, …)_
    ◆ `kernelDet` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:35`  _(also used by 29: kernelDet_nonneg_integrable_and_mass, jointDensity_properties, integral_kernelDet_last_coordinate, …)_
  ◆ `jointDensity` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:38`  _(also used by 6: jointDensity_properties, eigenvalue_density_correlation_and_gap, jointDensity_nonneg, …)_
  ◆ `explicitJointDensity` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:45`  _(also used by 8: jointDensity_properties, orderedDensity_mul_arrowhead_weight, integral_interlacing_density_recursion, …)_
★ `jointDensity_eq_explicitJointDensity` — theorem · `Statlib/RandomMatrix/GaussianEdge/GUE.lean:14326` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ hermiteFunction"]
  n1["◆ hermiteKernel"]
  n2["◆ kernelDet"]
  n3["◆ jointDensity"]
  n4["◆ explicitJointDensity"]
  n5["★ jointDensity_eq_explicitJointDensity"]
  n1 --> n0
  n2 --> n1
  n3 --> n2
  n5 --> n3
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
