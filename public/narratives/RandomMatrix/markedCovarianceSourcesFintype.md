# Proof narrative — markedCovarianceSourcesFintype

Root: **markedCovarianceSourcesFintype** (private noncomputable instance) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22309` · topic `RandomMatrix`
Closure: 10 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `CovarianceIndices` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21014`  _(also used by 50: exists_covariance_indices_of_colored_closed_walk, covarianceIndicesOfColoredWalk, covariance_no_singletons_of_alternatingWalk, …)_
    ◆ `NoImmediateReturnAway` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18846`  _(also used by 21: near_nonbacktracking_discovery_successor, near_nonbacktracking_discovery_of_same_rank, near_discovery_iff_cut_le, …)_
    ◆ `alternatingWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9382`  _(also used by 54: alternatingWalk_even, alternatingWalk_odd, alternatingWalk_start, …)_
      ◆ `cellMultiplicity` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9021`  _(also used by 44: rectangular_word_moment_factorization, rectangular_word_singleton_vanishes, rectangular_word_moment_bound, …)_
    ◆ `singletonCells` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:20869`  _(also used by 11: singleton_card_le_of_covered, word_length_singleton_balance, twice_occupied_le_length_add_singletons, …)_
    ◆ `covarianceWord` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9275`  _(also used by 70: covarianceWord_product, sampleCovariance_trace_eq_word_sum, integral_sampleCovariance_trace_eq_word_sum, …)_
      ◆ `alternatingStepEquiv` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9414`  _(also used by 16: alternatingStepEquiv_left, alternatingStepEquiv_right, alternatingWalk_step_iff, …)_
    ◆ `selectedCovarianceCells` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21563`  _(also used by 25: alternatingWalk_singletons_covered, covarianceRetainedWord, covarianceRetainedWord_product, …)_
  ◆ `MarkedCovarianceSources` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22254`  _(also used by 14: repairedCovarianceWord, marked_covariance_sources_normalized_card_le, marked_covariance_source_defect_le, …)_
· `markedCovarianceSourcesFintype` — private noncomputable instance · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22309` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ CovarianceIndices"]
  n1["◆ NoImmediateReturnAway"]
  n2["◆ alternatingWalk"]
  n3["◆ cellMultiplicity"]
  n4["◆ singletonCells"]
  n5["◆ covarianceWord"]
  n6["◆ alternatingStepEquiv"]
  n7["◆ selectedCovarianceCells"]
  n8["◆ MarkedCovarianceSources"]
  n9["· markedCovarianceSourcesFintype"]
  n4 --> n3
  n7 --> n5
  n7 --> n6
  n8 --> n0
  n8 --> n1
  n8 --> n2
  n8 --> n4
  n8 --> n5
  n8 --> n7
  n9 --> n8
  class n9 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
