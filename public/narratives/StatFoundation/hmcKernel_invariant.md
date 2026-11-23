# Proof narrative — hmcKernel_invariant

Root: **hmcKernel_invariant** (theorem) `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:815` · topic `StatFoundation`
Closure: 11 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `gaussianMomentum` — private def · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:9`  _(also used by 1: hmcKernel_markov_witness)_
  ◆ `leapfrogStep` — private def · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:17`  _(also used by 1: hmcKernel_markov_witness)_
  ◆ `leapfrogFlow` — private def · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:30`  _(also used by 1: hmcKernel_markov_witness)_
  ◆ `hamiltonian` — private def · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:38`  _(also used by 1: hmcKernel_markov_witness)_
  ◆ `hmcStep` — private def · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:46`  _(also used by 1: hmcKernel_markov_witness)_
  ◆ `hmcKernel` — def · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:55`  _(also used by 2: hmcKernel_markov_witness, hmcKernel_markov)_
      ★ `hmcKernel_invariant_step_7` — private theorem · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:64`
    ★ `hmcKernel_invariant_step_8` — private theorem · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:154`
  ★ `hmcKernel_invariant_step_9` — private theorem · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:216`
  ★ `hmcKernel_invariant_step_10` — private theorem · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:314`
★ `hmcKernel_invariant` — theorem · `Statlib/StatFoundation/MarkovChain/HamiltonianMonteCarlo.lean:815` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ gaussianMomentum"]
  n1["◆ leapfrogStep"]
  n2["◆ leapfrogFlow"]
  n3["◆ hamiltonian"]
  n4["◆ hmcStep"]
  n5["◆ hmcKernel"]
  n6["★ hmcKernel_invariant_step_7"]
  n7["★ hmcKernel_invariant_step_8"]
  n8["★ hmcKernel_invariant_step_9"]
  n9["★ hmcKernel_invariant_step_10"]
  n10["★ hmcKernel_invariant"]
  n2 --> n1
  n4 --> n2
  n4 --> n3
  n5 --> n0
  n5 --> n4
  n7 --> n6
  n8 --> n0
  n8 --> n7
  n9 --> n3
  n9 --> n2
  n9 --> n1
  n10 --> n5
  n10 --> n1
  n10 --> n2
  n10 --> n4
  n10 --> n3
  n10 --> n0
  n10 --> n8
  n10 --> n9
  class n10 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
