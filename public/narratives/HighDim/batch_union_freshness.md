# Proof narrative — batch_union_freshness

Root: **batch_union_freshness** (theorem) `Statlib/HighDim/MatrixCompletion/BatchUnionFreshness.lean:78` · topic `HighDim`
Closure: 6 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `BatchBernoulliCoupling` — structure · `Statlib/HighDim/MatrixCompletion/BatchUnionFreshness.lean:24`
  ◆ `unionEntry` — noncomputable def · `Statlib/HighDim/MatrixCompletion/BatchUnionFreshness.lean:42`
  ◆ `batchSigma` — noncomputable def · `Statlib/HighDim/MatrixCompletion/BatchUnionFreshness.lean:53`
  ◆ `pastSigma` — noncomputable def · `Statlib/HighDim/MatrixCompletion/BatchUnionFreshness.lean:59`
  ◆ `batchElement` — def · `Statlib/HighDim/MatrixCompletion/BatchUnionFreshness.lean:48`
★ `batch_union_freshness` — theorem · `Statlib/HighDim/MatrixCompletion/BatchUnionFreshness.lean:78` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ BatchBernoulliCoupling"]
  n1["◆ unionEntry"]
  n2["◆ batchSigma"]
  n3["◆ pastSigma"]
  n4["◆ batchElement"]
  n5["★ batch_union_freshness"]
  n3 --> n2
  n5 --> n0
  n5 --> n1
  n5 --> n2
  n5 --> n3
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
