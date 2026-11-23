# Proof narrative — covarianceReturnSourcesFintype

Root: **covarianceReturnSourcesFintype** (private noncomputable instance) `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22629` · topic `RandomMatrix`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `CovarianceIndices` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:21014`  _(also used by 50: exists_covariance_indices_of_colored_closed_walk, covarianceIndicesOfColoredWalk, covariance_no_singletons_of_alternatingWalk, …)_
    ◆ `NoImmediateReturnAway` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:18846`  _(also used by 21: near_nonbacktracking_discovery_successor, near_nonbacktracking_discovery_of_same_rank, near_discovery_iff_cut_le, …)_
    ◆ `alternatingWalk` — private def · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:9382`  _(also used by 54: alternatingWalk_even, alternatingWalk_odd, alternatingWalk_start, …)_
  ◆ `CovarianceReturnSources` — private abbrev · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22625`  _(also used by 12: exists_marked_source_of_singleton_cover, covariance_weight_sum_le_marked_sources, covariance_square_sum_le_marked_sources, …)_
· `covarianceReturnSourcesFintype` — private noncomputable instance · `Statlib/RandomMatrix/SampleCovariance/BaiYin.lean:22629` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ CovarianceIndices"]
  n1["◆ NoImmediateReturnAway"]
  n2["◆ alternatingWalk"]
  n3["◆ CovarianceReturnSources"]
  n4["· covarianceReturnSourcesFintype"]
  n3 --> n0
  n3 --> n1
  n3 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
