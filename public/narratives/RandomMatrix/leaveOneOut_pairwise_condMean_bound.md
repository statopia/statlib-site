# Proof narrative — leaveOneOut_pairwise_condMean_bound

Root: **leaveOneOut_pairwise_condMean_bound** (theorem) `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/PairwiseCondMeanBound.lean:42` · topic `RandomMatrix`
Closure: 6 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `IsRowExchangeable` — def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/PairwiseCondMeanBound.lean:36`
    ◆ `leaveTwoOutPairwiseSigma` — noncomputable def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/PairwiseCondMeanBound.lean:21`
  ◆ `leaveTwoOutPairwiseMean` — noncomputable def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/PairwiseCondMeanBound.lean:30`
    ◆ `leaveOneOutPairwiseSigma` — noncomputable def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/PairwiseCondMeanBound.lean:17`
  ◆ `leaveOneOutPairwiseMean` — noncomputable def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/PairwiseCondMeanBound.lean:25`
★ `leaveOneOut_pairwise_condMean_bound` — theorem · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/PairwiseCondMeanBound.lean:42` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ IsRowExchangeable"]
  n1["◆ leaveTwoOutPairwiseSigma"]
  n2["◆ leaveTwoOutPairwiseMean"]
  n3["◆ leaveOneOutPairwiseSigma"]
  n4["◆ leaveOneOutPairwiseMean"]
  n5["★ leaveOneOut_pairwise_condMean_bound"]
  n2 --> n1
  n4 --> n3
  n5 --> n0
  n5 --> n2
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
