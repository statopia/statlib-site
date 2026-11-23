# Proof narrative — projected_coordinate_spread_bricks

Root: **projected_coordinate_spread_bricks** (theorem) `Statlib/HighDim/MatrixCompletion/ProjectedCoordinateSpreadBricks.lean:16` · topic `HighDim`
Closure: 18 declarations across 8 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `rowSqSum` — noncomputable def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:76`  _(also used by 3: tangent_rankone_vectorization, tangent_sampling_isometry, SubspaceIncoherent)_
  ◆ `frobeniusNorm` — def · `Statlib/HighDim/MatrixAnalysis/SvSoftThreshold.lean:26`  _(also used by 25: hard_sv_threshold_is_rank_constrained_minimizer, low_rank_frobenius_error_decomposition, nuclear_norm_le_sqrt_rank_mul_frobenius, …)_
  ◆ `projTangent` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:142`  _(also used by 8: dual_certificate_criterion, nuclear_subgradient_compact, off_tangent_residual_operator_bound, …)_
  ◆ `stdBasis` — noncomputable def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:175`  _(also used by 6: bernoulli_mask_algebra, dual_certificate_criterion, tangentVec, …)_
    ◆ `opNorm` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/NuclearNormProperties.lean:13`  _(also used by 31: fenchel_dual_nuclear_norm_prox, nuclearNorm_add_le, nuclearNorm_eq_iSup_opNorm_le_one, …)_
    ◆ `MemTangent` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:130`  _(also used by 3: nuclear_subgradient_compact, off_tangent_residual_operator_bound, tangent_sampling_isometry)_
  ◆ `frobInner` — noncomputable def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:201`  _(also used by 5: dual_certificate_criterion, nuclear_subgradient_compact, tangentRankOne, …)_
      ◆ `MemTangentOrth` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:135`
      ◆ `outerSelf` — noncomputable def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:182`  _(also used by 4: dual_certificate_criterion, rankoneVec, tangent_rankone_vectorization, …)_
      ◆ `vec` — noncomputable def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:171`  _(also used by 8: hilbertSchmidtVecOne, leftMulKronecker_mulVec_vec, rightMulKronecker_mulVec_vec, …)_
      ◆ `vecTangentProjector` — noncomputable def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:190`  _(also used by 4: dual_certificate_criterion, tangent_rankone_vectorization, tangent_sampling_isometry, …)_
      ◆ `projTangentOrth` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:147`  _(also used by 3: dual_certificate_criterion, nuclear_subgradient_compact, off_tangent_residual_operator_bound)_
      · `opNorm_eq_l2` — lemma · `Statlib/HighDim/MatrixAnalysis/WedinSinTheta.lean:2561`  _(also used by 7: fenchel_dual_nuclear_norm_prox, rectangular_singularValues_weyl_upper, opNorm_transpose_vec_le, …)_
  ★ `tangent_projection_algebra` — theorem · `Statlib/HighDim/MatrixCompletion/TangentProjection.lean:30`  _(also used by 3: off_tangent_residual_operator_bound, tangent_rankone_vectorization, tangent_sampling_isometry)_
    ◆ `l2NormSq` — noncomputable def · `Statlib/HighDim/Vocabulary/Norms.lean:13`  _(also used by 238: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
    · `euclidean_norm_sq` — lemma · `Statlib/HighDim/Vocabulary/Norms.lean:89`  _(also used by 36: matrixRowVec_norm_sq, offDiagCoeffVec_norm_sq_le_frobenius, offDiagCoeffVec_norm_sq_integral_le_frobenius, …)_
  ★ `tangent_entry_incoherence` — theorem · `Statlib/HighDim/MatrixCompletion/TangentEntryIncoherence.lean:17`  _(also used by 2: tangent_rankone_vectorization, tangent_sampling_isometry)_
★ `projected_coordinate_spread_bricks` — theorem · `Statlib/HighDim/MatrixCompletion/ProjectedCoordinateSpreadBricks.lean:16` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ rowSqSum"]
  n1["◆ frobeniusNorm"]
  n2["◆ projTangent"]
  n3["◆ stdBasis"]
  n4["◆ opNorm"]
  n5["◆ MemTangent"]
  n6["◆ frobInner"]
  n7["◆ MemTangentOrth"]
  n8["◆ outerSelf"]
  n9["◆ vec"]
  n10["◆ vecTangentProjector"]
  n11["◆ projTangentOrth"]
  n12["· opNorm_eq_l2"]
  n13["★ tangent_projection_algebra"]
  n14["◆ l2NormSq"]
  n15["· euclidean_norm_sq"]
  n16["★ tangent_entry_incoherence"]
  n17["★ projected_coordinate_spread_bricks"]
  n10 --> n8
  n10 --> n9
  n10 --> n2
  n10 --> n3
  n11 --> n2
  n12 --> n4
  n13 --> n6
  n13 --> n2
  n13 --> n5
  n13 --> n7
  n13 --> n1
  n13 --> n4
  n13 --> n10
  n13 --> n11
  n13 --> n12
  n13 --> n8
  n13 --> n9
  n13 --> n3
  n15 --> n14
  n16 --> n0
  n16 --> n2
  n16 --> n3
  n16 --> n1
  n16 --> n4
  n16 --> n5
  n16 --> n13
  n16 --> n6
  n16 --> n14
  n16 --> n15
  n17 --> n0
  n17 --> n1
  n17 --> n2
  n17 --> n3
  n17 --> n16
  n17 --> n13
  n17 --> n6
  class n17 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
