# Proof narrative — frisch_waugh_lovell_identity

Root: **frisch_waugh_lovell_identity** (theorem) `Statlib/StatFoundation/Statistics/LinearRegression/FrischWaughLovell.lean:213` · topic `StatFoundation`
Closure: 3 declarations across 1 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  · `normal_equations_of_block_minimizer` — private lemma · `Statlib/StatFoundation/Statistics/LinearRegression/FrischWaughLovell.lean:14`
  · `residual_gram_symm_and_positive` — private lemma · `Statlib/StatFoundation/Statistics/LinearRegression/FrischWaughLovell.lean:140`
★ `frisch_waugh_lovell_identity` — theorem · `Statlib/StatFoundation/Statistics/LinearRegression/FrischWaughLovell.lean:213` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["· normal_equations_of_block_minimizer"]
  n1["· residual_gram_symm_and_positive"]
  n2["★ frisch_waugh_lovell_identity"]
  n2 --> n0
  n2 --> n1
  class n2 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
