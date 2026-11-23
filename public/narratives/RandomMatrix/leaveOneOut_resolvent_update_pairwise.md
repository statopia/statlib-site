# Proof narrative — leaveOneOut_resolvent_update_pairwise

Root: **leaveOneOut_resolvent_update_pairwise** (lemma) `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/ResolventUpdatePairwise.lean:39` · topic `RandomMatrix`
Closure: 6 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `rowUpdateResolventPreimage` — def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/ResolventUpdatePairwise.lean:20`
  ◆ `rowUpdateSampleCov` — def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/ResolventUpdatePairwise.lean:11`
  ◆ `rowUpdateRowReplaced` — def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/ResolventUpdatePairwise.lean:15`
  ◆ `rowUpdateQuadForm` — def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/ResolventUpdatePairwise.lean:29`
  ◆ `rowUpdateResolvent` — def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/ResolventUpdatePairwise.lean:25`
· `leaveOneOut_resolvent_update_pairwise` — lemma · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/ResolventUpdatePairwise.lean:39` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ rowUpdateResolventPreimage"]
  n1["◆ rowUpdateSampleCov"]
  n2["◆ rowUpdateRowReplaced"]
  n3["◆ rowUpdateQuadForm"]
  n4["◆ rowUpdateResolvent"]
  n5["· leaveOneOut_resolvent_update_pairwise"]
  n4 --> n0
  n5 --> n0
  n5 --> n1
  n5 --> n2
  n5 --> n3
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
