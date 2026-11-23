# Proof narrative — leaveOneOut_offdiag_moment_bound

Root: **leaveOneOut_offdiag_moment_bound** (theorem) `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/OffdiagMomentBound.lean:50` · topic `RandomMatrix`
Closure: 5 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `sampleCovarianceTwoRowsDeleted` — def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/OffdiagMomentBound.lean:15`
  ◆ `resolventTwoRowsDeleted` — def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/OffdiagMomentBound.lean:24`
  ◆ `offDiagBilinearForm` — def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/OffdiagMomentBound.lean:29`  _(also used by 1: leaveOneOut_rowInnovation_bound)_
  ◆ `frobeniusNormSq` — def · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/OffdiagMomentBound.lean:34`
★ `leaveOneOut_offdiag_moment_bound` — theorem · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOut/OffdiagMomentBound.lean:50` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ sampleCovarianceTwoRowsDeleted"]
  n1["◆ resolventTwoRowsDeleted"]
  n2["◆ offDiagBilinearForm"]
  n3["◆ frobeniusNormSq"]
  n4["★ leaveOneOut_offdiag_moment_bound"]
  n1 --> n0
  n4 --> n1
  n4 --> n2
  n4 --> n3
  class n4 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
