# Proof narrative — hmcKernel_markov

Root: **hmcKernel_markov** (theorem) `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:1310` · topic `StatFoundation`
Closure: 8 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `gaussianMomentum` — private def · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:9`  _(also used by 2: hmcKernel_invariant_step_9, hmcKernel_invariant)_
    ◆ `leapfrogStep` — private def · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:17`  _(also used by 2: hmcKernel_invariant_step_10, hmcKernel_invariant)_
    ◆ `leapfrogFlow` — private def · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:30`  _(also used by 2: hmcKernel_invariant_step_10, hmcKernel_invariant)_
    ◆ `hamiltonian` — private def · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:38`  _(also used by 2: hmcKernel_invariant_step_10, hmcKernel_invariant)_
    ◆ `hmcStep` — private def · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:46`  _(also used by 1: hmcKernel_invariant)_
  ◆ `hmcKernel` — def · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:55`  _(also used by 1: hmcKernel_invariant)_
  ★ `hmcKernel_markov_witness` — private theorem · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:1091`
★ `hmcKernel_markov` — theorem · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:1310` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ gaussianMomentum"]
  n1["◆ leapfrogStep"]
  n2["◆ leapfrogFlow"]
  n3["◆ hamiltonian"]
  n4["◆ hmcStep"]
  n5["◆ hmcKernel"]
  n6["★ hmcKernel_markov_witness"]
  n7["★ hmcKernel_markov"]
  n2 --> n1
  n4 --> n2
  n4 --> n3
  n5 --> n0
  n5 --> n4
  n6 --> n5
  n6 --> n0
  n6 --> n4
  n6 --> n3
  n6 --> n1
  n6 --> n2
  n7 --> n5
  n7 --> n6
  class n7 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
