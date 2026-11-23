# Proof narrative — gramResolvent_hasDerivAt

Root: **gramResolvent_hasDerivAt** (theorem) `Statlib/RandomMatrix/SampleCovariance/GramResolvent.lean:72` · topic `RandomMatrix`
Closure: 6 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `gramPencil` — private def · `Statlib/RandomMatrix/SampleCovariance/GramResolvent.lean:8`
    ★ `gramResolvent_hasDerivAt_step_2` — private theorem · `Statlib/RandomMatrix/SampleCovariance/GramResolvent.lean:15`
  ★ `gramResolvent_hasDerivAt_step_3` — private theorem · `Statlib/RandomMatrix/SampleCovariance/GramResolvent.lean:32`
    ★ `gramResolvent_hasDerivAt_step_4` — private theorem · `Statlib/RandomMatrix/SampleCovariance/GramResolvent.lean:42`
  ★ `gramResolvent_hasDerivAt_step_5` — private theorem · `Statlib/RandomMatrix/SampleCovariance/GramResolvent.lean:58`
★ `gramResolvent_hasDerivAt` — theorem · `Statlib/RandomMatrix/SampleCovariance/GramResolvent.lean:72` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ gramPencil"]
  n1["★ gramResolvent_hasDerivAt_step_2"]
  n2["★ gramResolvent_hasDerivAt_step_3"]
  n3["★ gramResolvent_hasDerivAt_step_4"]
  n4["★ gramResolvent_hasDerivAt_step_5"]
  n5["★ gramResolvent_hasDerivAt"]
  n2 --> n0
  n2 --> n1
  n4 --> n3
  n5 --> n0
  n5 --> n2
  n5 --> n4
  class n5 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
