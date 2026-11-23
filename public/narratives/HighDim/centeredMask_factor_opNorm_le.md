# Proof narrative — centeredMask_factor_opNorm_le

Root: **centeredMask_factor_opNorm_le** (theorem) `Statlib/HighDim/MatrixCompletion/CenteredMaskBounds.lean:53` · topic `HighDim`
Closure: 9 declarations across 3 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `opNorm` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:13`  _(also used by 33: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, nuclearNorm_eq_iSup_opNorm_le_one, …)_
  ◆ `specNorm` — private def · `Statlib/HighDim/MatrixCompletion/CenteredMaskBounds.lean:10`
  ◆ `Wmask` — private def · `Statlib/HighDim/MatrixCompletion/CenteredMaskBounds.lean:17`
  ◆ `Tmask` — private def · `Statlib/HighDim/MatrixCompletion/CenteredMaskBounds.lean:24`
  ◆ `rowNorm` — private def · `Statlib/HighDim/MatrixCompletion/CenteredMaskBounds.lean:32`
  ◆ `toEuclidean` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:109`  _(also used by 28: sampleSecondMoment_quadratic_eq_l2NormSq_div, sampleSecondMoment_unit_direction_lower_tail_double_sum, subgaussian_l1_shell_localized_centered_quadratic_deviation_tail_from_signed_profile_algebraic_inputs, …)_
  ◆ `frobInner` — private def · `Statlib/HighDim/MatrixCompletion/CenteredMaskBounds.lean:39`
  ◆ `frobNorm` — private def · `Statlib/HighDim/MatrixCompletion/CenteredMaskBounds.lean:46`
★ `centeredMask_factor_opNorm_le` — theorem · `Statlib/HighDim/MatrixCompletion/CenteredMaskBounds.lean:53` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ opNorm"]
  n1["◆ specNorm"]
  n2["◆ Wmask"]
  n3["◆ Tmask"]
  n4["◆ rowNorm"]
  n5["◆ toEuclidean"]
  n6["◆ frobInner"]
  n7["◆ frobNorm"]
  n8["★ centeredMask_factor_opNorm_le"]
  n3 --> n2
  n8 --> n0
  n8 --> n1
  n8 --> n2
  n8 --> n3
  n8 --> n4
  n8 --> n5
  n8 --> n6
  n8 --> n7
  class n8 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
