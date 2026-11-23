# Proof narrative — tendsto_stieltjesTransform_of_dense

Root: **tendsto_stieltjesTransform_of_dense** (theorem) `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1766` · topic `RandomMatrix`
Closure: 3 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `stieltjesTransform` — noncomputable def · `Statlib/RandomMatrix/Vocabulary/StieltjesTransform.lean:48`  _(also used by 29: sampleCovariance_support_47, normalizedLOO_mean_bias, row0_trace_identity, …)_
  ★ `tendsto_stieltjes_of_dense_aux` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1538`  _(also used by 1: marchenko_pastur_convergence)_
★ `tendsto_stieltjesTransform_of_dense` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPasturConvergence.lean:1766` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ stieltjesTransform"]
  n1["★ tendsto_stieltjes_of_dense_aux"]
  n2["★ tendsto_stieltjesTransform_of_dense"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
