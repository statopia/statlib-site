# Proof narrative — covarianceNonTreeWordsFintype

Root: **covarianceNonTreeWordsFintype** (private noncomputable instance) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14545` · topic `RandomMatrix`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ◆ `cellMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9021`  _(also used by 44: rectangular_word_moment_factorization, rectangular_word_singleton_vanishes, rectangular_word_moment_bound, …)_
      ◆ `covarianceWord` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9275`  _(also used by 71: covarianceWord_product, sampleCovariance_trace_eq_word_sum, integral_sampleCovariance_trace_eq_word_sum, …)_
    ◆ `IsCovarianceTreeWord` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14528`  _(also used by 5: CovarianceTreeWords, covariance_trace_tree_remainder, covariance_positive_defect_not_tree, …)_
  ◆ `CovarianceNonTreeWords` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14537`  _(also used by 2: covariance_trace_tree_remainder, covariance_non_tree_sum_eq_positive_defect_sum)_
· `covarianceNonTreeWordsFintype` — private noncomputable instance · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:14545` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ cellMultiplicity"]
  n1["◆ covarianceWord"]
  n2["◆ IsCovarianceTreeWord"]
  n3["◆ CovarianceNonTreeWords"]
  n4["· covarianceNonTreeWordsFintype"]
  n2 --> n0
  n2 --> n1
  n3 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
