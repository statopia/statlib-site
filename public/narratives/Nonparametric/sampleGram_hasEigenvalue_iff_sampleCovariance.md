# Proof narrative — sampleGram_hasEigenvalue_iff_sampleCovariance

Root: **sampleGram_hasEigenvalue_iff_sampleCovariance** (theorem) `Statlib/Nonparametric/Spectral/Embedding.lean:699` · topic `Nonparametric`
Closure: 5 declarations across 2 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `RKHSModel` — structure · `Statlib/Nonparametric/Vocabulary/RKHS.lean:16`  _(also used by 130: rkhs_eval_bound, rkhsBall_uniform_bound, rkhsBall_lipschitz, …)_
  ◆ `sampleOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:370`  _(also used by 11: gaussian_krr_empirical_prediction_risk, gaussian_krr_source_capacity_risk_rate, sampleGramOperator_apply, …)_
  ◆ `sampleGramOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:379`  _(also used by 10: gaussian_krr_empirical_prediction_risk, gaussian_krr_source_capacity_risk_rate, sampleGramOperator_apply, …)_
  ◆ `sampleCovarianceOperator` — noncomputable def · `Statlib/Nonparametric/Spectral/Embedding.lean:386`  _(also used by 1: sampleCovarianceOperator_apply)_
★ `sampleGram_hasEigenvalue_iff_sampleCovariance` — theorem · `Statlib/Nonparametric/Spectral/Embedding.lean:699` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ RKHSModel"]
  n1["◆ sampleOperator"]
  n2["◆ sampleGramOperator"]
  n3["◆ sampleCovarianceOperator"]
  n4["★ sampleGram_hasEigenvalue_iff_sampleCovariance"]
  n1 --> n0
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n3 --> n1
  n4 --> n0
  n4 --> n2
  n4 --> n3
  n4 --> n1
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
