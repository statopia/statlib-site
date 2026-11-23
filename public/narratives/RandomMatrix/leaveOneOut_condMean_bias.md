# Proof narrative — leaveOneOut_condMean_bias

Root: **leaveOneOut_condMean_bias** (lemma) `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/CondMeanBias.lean:143` · topic `RandomMatrix`
Closure: 7 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `leaveOneOutMatrix` — noncomputable def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/CondMeanBias.lean:14`
    ◆ `leaveOneOutRow` — noncomputable def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/CondMeanBias.lean:19`
  ◆ `leaveOneOutResolventFunctional` — noncomputable def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/CondMeanBias.lean:25`
  ◆ `leaveOneOutCondMeanBiasSigma` — noncomputable def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/CondMeanBias.lean:32`
  ◆ `leaveOneOutCondMean` — noncomputable def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/CondMeanBias.lean:37`
  ★ `complex_average_bias_assembly` — private theorem · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/CondMeanBias.lean:42`
· `leaveOneOut_condMean_bias` — lemma · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/CondMeanBias.lean:143` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ leaveOneOutMatrix"]
  n1["◆ leaveOneOutRow"]
  n2["◆ leaveOneOutResolventFunctional"]
  n3["◆ leaveOneOutCondMeanBiasSigma"]
  n4["◆ leaveOneOutCondMean"]
  n5["★ complex_average_bias_assembly"]
  n6["· leaveOneOut_condMean_bias"]
  n2 --> n0
  n2 --> n1
  n3 --> n0
  n4 --> n3
  n4 --> n2
  n6 --> n2
  n6 --> n4
  n6 --> n3
  n6 --> n5
  class n6 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
