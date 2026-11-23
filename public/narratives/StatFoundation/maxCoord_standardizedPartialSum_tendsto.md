# Proof narrative — maxCoord_standardizedPartialSum_tendsto

Root: **maxCoord_standardizedPartialSum_tendsto** (theorem) `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MaxType.lean:241` · topic `StatFoundation`
Closure: 25 declarations across 7 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `HasCoordinatewiseAEMeasurable` — abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:33`  _(also used by 46: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_linearScore_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, …)_
  ◆ `HasCoordinatewiseAEMeasurableLimit` — abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:38`  _(also used by 20: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_linearScore_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, …)_
    ◆ `finiteLinearCombination` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:29`  _(also used by 20: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, gaussian_whitening_from_projection_laws, wald_parametric_asymptotic_chisq_d, …)_
  ◆ `HasFiniteLinearCombinationTendstoInDistribution` — abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:43`  _(also used by 23: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_linearScore_l1_rowApprox_and_se_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, …)_
  ◆ `maxCoord` — noncomputable def · `Statlib/StatFoundation/Vocabulary/MaxType.lean:34`  _(also used by 23: gaussianMax_deviation_diagonal, gaussianMax_density_anticoncentration_diagonal, gaussianMax_nazarov_anticoncentration, …)_
  ◆ `finiteCoordinateVector` — noncomputable abbrev · `Statlib/StatFoundation/Vocabulary/FiniteCoordinate.lean:25`  _(also used by 44: tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_linearScore_and_l1_rowApprox_real, tendstoInDistribution_debiasedLasso_scaledCenteredFiniteCoordinate_of_scoreVector_and_l1_rowApprox_real, tendstoInDistribution_studentizedDebiasedLasso_coordinate_of_scoreVector_l1_rowApprox_and_se_real, …)_
        ★ `levy_forward` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:31`  _(also used by 2: mann_whitney_u_asymptotic_normal_general, charFun_eq_of_subseq)_
        · `charFun_map_innerSL` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:22`  _(also used by 3: gaussian_whitening_from_projection_laws, standardPi_map_mulVec_of_orthogonal, map_eq_map_of_centeredGaussianVector)_
        · `continuous_charFun` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:39`
            · `compl_Icc_eq_abs_gt` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:15`
            ★ `isTightMeasureSet_singleton` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:113`  _(also used by 1: isTightMeasureSet_finiteRange)_
            ★ `isTight_finiteRange` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/Tightness.lean:18`  _(also used by 1: isTightMeasureSet_range_map_of_isBigOInProbability_one_real)_
            ★ `isTight_of_charFun_tendsto` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/LevyContinuity.lean:44`  _(also used by 1: levy_continuity)_
          · `isTight_of_charFun_tendsto_inner` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:131`
            ★ `levy_forward_inner` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:61`
          · `charFun_eq_of_subseq_inner` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:99`
        · `probMeasure_eq_of_charFun_eq_inner` — lemma · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:114`  _(also used by 1: standardPi_map_mulVec_of_orthogonal)_
        ★ `cramer_wold_charFun` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:261`
      ★ `cramer_wold_reverse` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:297`  _(also used by 2: cramer_wold_iff, multivariate_sample_mean_clt_identity_cov)_
    ★ `tendstoInDistribution_of_forall_inner_real` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:348`  _(also used by 1: tendstoInDistribution_iff_forall_inner_real)_
  ★ `tendstoInDistribution_toLp_of_finiteLinearCombination_real` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/CramerWold.lean:409`  _(also used by 4: tendstoInDistribution_toLp_iff_finiteLinearCombination_real, tendstoInDistribution_toLp_of_finiteLinearCombination_remainder_tendstoInMeasure_real, standardizedPartialSumVec_tendstoInDistribution, …)_
    ★ `maxCoord_lipschitz` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MaxType.lean:45`  _(also used by 2: gaussianMax_deviation_diagonal, maxCoord_lipschitz_ineq)_
    ★ `continuous_mapping` — theorem · `Statlib/StatFoundation/Convergence/AnalysisTools/MappingTheorems.lean:131`  _(also used by 7: wald_parametric_asymptotic_chisq_d, hotelling_t2_asymptotic_chisq_d, tendstoInDistribution_lipschitz, …)_
  ★ `tendstoInDistribution_maxCoord_of_tendstoInDistribution` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MaxType.lean:192`
★ `maxCoord_standardizedPartialSum_tendsto` — theorem · `Statlib/StatFoundation/Convergence/CentralLimitTheorem/MaxType.lean:241` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ HasCoordinatewiseAEMeasurable"]
  n1["◆ HasCoordinatewiseAEMeasurableLimit"]
  n2["◆ finiteLinearCombination"]
  n3["◆ HasFiniteLinearCombinationTendstoInDistribution"]
  n4["◆ maxCoord"]
  n5["◆ finiteCoordinateVector"]
  n6["★ levy_forward"]
  n7["· charFun_map_innerSL"]
  n8["· continuous_charFun"]
  n9["· compl_Icc_eq_abs_gt"]
  n10["★ isTightMeasureSet_singleton"]
  n11["★ isTight_finiteRange"]
  n12["★ isTight_of_charFun_tendsto"]
  n13["· isTight_of_charFun_tendsto_inner"]
  n14["★ levy_forward_inner"]
  n15["· charFun_eq_of_subseq_inner"]
  n16["· probMeasure_eq_of_charFun_eq_inner"]
  n17["★ cramer_wold_charFun"]
  n18["★ cramer_wold_reverse"]
  n19["★ tendstoInDistribution_of_forall_inner_real"]
  n20["★ tendstoInDistribution_toLp_of_finiteLinearCombination_real"]
  n21["★ maxCoord_lipschitz"]
  n22["★ continuous_mapping"]
  n23["★ tendstoInDistribution_maxCoord_of_tendstoInDistribution"]
  n24["★ maxCoord_standardizedPartialSum_tendsto"]
  n3 --> n2
  n11 --> n10
  n12 --> n9
  n12 --> n11
  n13 --> n12
  n13 --> n7
  n15 --> n14
  n17 --> n13
  n17 --> n15
  n17 --> n16
  n18 --> n6
  n18 --> n7
  n18 --> n8
  n18 --> n17
  n18 --> n16
  n19 --> n18
  n20 --> n0
  n20 --> n1
  n20 --> n3
  n20 --> n5
  n20 --> n19
  n20 --> n2
  n21 --> n4
  n23 --> n4
  n23 --> n21
  n23 --> n22
  n24 --> n0
  n24 --> n1
  n24 --> n3
  n24 --> n4
  n24 --> n5
  n24 --> n20
  n24 --> n23
  class n24 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
