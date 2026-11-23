# Proof narrative — _root_.ProbabilityTheory.integral_norm_sq_quadraticForm_sub_trace_le

Root: **_root_.ProbabilityTheory.integral_norm_sq_quadraticForm_sub_trace_le** (theorem) `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:1445` · topic `RandomMatrix`
Closure: 13 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

      ★ `sampleCovariance_support_8` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:787`
          ★ `sampleCovariance_support_6` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:449`
        ★ `sampleCovariance_support_7` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:673`
      ★ `sampleCovariance_support_9` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:936`
    ★ `sampleCovariance_support_10` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:1104`
    ★ `sampleCovariance_support_5` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:297`
  ★ `sampleCovariance_support_11` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:1140`
    ★ `sampleCovariance_support_13` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:1318`
      ★ `norm_real_mul_I` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:22`  _(also used by 1: sampleCovariance_support_15)_
    ★ `sampleCovariance_support_12` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:1209`
  ★ `sampleCovariance_support_14` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:1385`
  ★ `map_pair_of_indep` — private theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:23`
★ `_root_.ProbabilityTheory.integral_norm_sq_quadraticForm_sub_trace_le` — theorem · `Statlib/RandomMatrix/SampleCovariance/MarchenkoPastur.lean:1445` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ sampleCovariance_support_8"]
  n1["★ sampleCovariance_support_6"]
  n2["★ sampleCovariance_support_7"]
  n3["★ sampleCovariance_support_9"]
  n4["★ sampleCovariance_support_10"]
  n5["★ sampleCovariance_support_5"]
  n6["★ sampleCovariance_support_11"]
  n7["★ sampleCovariance_support_13"]
  n8["★ norm_real_mul_I"]
  n9["★ sampleCovariance_support_12"]
  n10["★ sampleCovariance_support_14"]
  n11["★ map_pair_of_indep"]
  n12["★ _root_.ProbabilityTheory.integral_norm_sq_quadraticForm_sub_trace_le"]
  n2 --> n1
  n3 --> n2
  n4 --> n0
  n4 --> n3
  n6 --> n4
  n6 --> n5
  n9 --> n8
  n10 --> n7
  n10 --> n9
  n12 --> n6
  n12 --> n10
  n12 --> n11
  class n12 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
