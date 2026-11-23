# Proof narrative — covariancePositiveDefectWordsFintype

Root: **covariancePositiveDefectWordsFintype** (private noncomputable instance) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14691` · topic `RandomMatrix`
Closure: 6 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `cellMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9021`  _(also used by 44: rectangular_word_moment_factorization, rectangular_word_singleton_vanishes, rectangular_word_moment_bound, …)_
      ◆ `covarianceWord` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9275`  _(also used by 71: covarianceWord_product, sampleCovariance_trace_eq_word_sum, integral_sampleCovariance_trace_eq_word_sum, …)_
      ◆ `covarianceWordVertices` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14677`  _(also used by 13: covariance_positive_defect_not_tree, covariance_non_tree_positive_or_singleton, covarianceWordVertices_pos, …)_
    ◆ `IsCovariancePositiveDefectWord` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14682`  _(also used by 3: covariance_positive_defect_not_tree, covariance_non_tree_positive_or_singleton, covariance_non_tree_sum_eq_positive_defect_sum)_
  ◆ `CovariancePositiveDefectWords` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14687`  _(also used by 9: covariance_non_tree_sum_eq_positive_defect_sum, covariancePositiveDefectRemainder, covariance_positive_defect_remainder_abs_le_budget, …)_
· `covariancePositiveDefectWordsFintype` — private noncomputable instance · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14691` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ cellMultiplicity"]
  n1["◆ covarianceWord"]
  n2["◆ covarianceWordVertices"]
  n3["◆ IsCovariancePositiveDefectWord"]
  n4["◆ CovariancePositiveDefectWords"]
  n5["· covariancePositiveDefectWordsFintype"]
  n3 --> n0
  n3 --> n1
  n3 --> n2
  n4 --> n3
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
