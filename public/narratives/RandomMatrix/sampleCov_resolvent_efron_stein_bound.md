# Proof narrative — sampleCov_resolvent_efron_stein_bound

Root: **sampleCov_resolvent_efron_stein_bound** (theorem) `Statlib/RandomMatrix/SampleCovariance/ResolventEfronSteinBound.lean:47` · topic `RandomMatrix`
Closure: 34 declarations across 17 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ▣ `AspectRatio` — structure · `Statlib/RandomMatrix/Vocabulary/Ensemble.lean:110`  _(also used by 32: spectralAux0005, spectralAux0014, aspectRatio_posNat, …)_
    ◆ `IsIID` — def · `Statlib/StatFoundation/Vocabulary/Independence.lean:15`  _(also used by 4: isIID_isExchangeable, ae_sampleCovariance_bulk_norm_limits, ae_tendsto_topEigenvalue, …)_
    ▣ `HasZeroMean` — structure · `Statlib/HighDim/Vocabulary/RandomMatrix.lean:62`  _(also used by 10: matrix_integral_eq_zero_of_hasZeroMean, single_exp_integral_le_quadratic_matrix, single_trace_exp_integral_le_quadratic, …)_
  ▣ `SampleCovarianceIID` — structure · `Statlib/RandomMatrix/Vocabulary/Ensemble.lean:84`  _(also used by 21: spectralAux0005, sampleCovariance_support_17, sampleCovariance_support_20, …)_
  ◆ `leaveOneOutQuadraticForm` — def · `Statlib/RandomMatrix/SampleCovariance/ResolventEfronSteinBound.lean:35`  _(also used by 10: normalizedLOO, sampleCovRowsRegularity, sampleCovariance_support_40, …)_
  ★ `sampleCovComplexNormSqIntegralDecompBridge` — theorem · `Statlib/RandomMatrix/SampleCovariance/ComplexNormSqIntegralDecomp.lean:11`  _(also used by 2: sampleCovariance_support_27, _root_.MeasureTheory.integral_norm_sq_sub_integral_eq_add_condExp)_
        ◆ `upperCoordinates` — private def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:17`  _(also used by 3: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, block_diagonalized_charpoly)_
      ◆ `matrix` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:24`  _(also used by 15: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
    ★ `matrix_isHermitian` — theorem · `Statlib/RandomMatrix/Vocabulary/GUE.lean:28`  _(also used by 7: eigenvalues_measurable_and_antitone, exists_discriminant_polynomial, exists_unitary_diagonalization, …)_
  ◆ `eigenvalues` — def · `Statlib/RandomMatrix/Vocabulary/GUE.lean:32`  _(also used by 118: trace_pow_eq_sum_of_charpoly_factorization, realification_charpoly, realification_eigenvalues_double, …)_
      · `variance_condExp_telescope` — lemma · `Statlib/StatFoundation/Concentration/MomentType/efron_stein_inequality.lean:232`
          · `setIntegral_indep_const` — private lemma · `Statlib/StatFoundation/Concentration/MomentType/efron_stein_inequality.lean:39`
        · `setIntegral_inter_indep` — private lemma · `Statlib/StatFoundation/Concentration/MomentType/efron_stein_inequality.lean:54`
      · `condExp_comm_indep` — private lemma · `Statlib/StatFoundation/Concentration/MomentType/efron_stein_inequality.lean:70`
      · `cross_eq_condExp_sq` — private lemma · `Statlib/StatFoundation/Concentration/MomentType/efron_stein_inequality.lean:194`
      · `resample_algebra` — private lemma · `Statlib/StatFoundation/Concentration/MomentType/efron_stein_inequality.lean:155`
      · `cond_jensen_sq` — private lemma · `Statlib/StatFoundation/Concentration/MomentType/efron_stein_inequality.lean:12`
    ★ `efron_stein_inequality` — theorem · `Statlib/StatFoundation/Concentration/MomentType/efron_stein_inequality.lean:254`
  ★ `sampleCovIndependentEnvRowScalarConditionalESBridge` — theorem · `Statlib/RandomMatrix/SampleCovariance/IndependentEnvRowScalarConditionalES.lean:16`
  · `sampleCovLeaveOneOutMatrixPsdBridge` — lemma · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOutMatrixPsd.lean:11`  _(also used by 6: sampleCovariance_support_20, loo_cone, sampleCovariance_support_22, …)_
  · `sampleCovResolventConeBridge` — lemma · `Statlib/RandomMatrix/SampleCovariance/ResolventCone.lean:12`  _(also used by 1: loo_cone)_
    ★ `looGram_updateRow_sub_outer_eq` — theorem · `Statlib/RandomMatrix/SampleCovariance/ResidualSwap.lean:17`  _(also used by 1: looQuadratic_updateRow_eq)_
  ★ `looQuadratic_updateRow_env_smul_eq` — theorem · `Statlib/RandomMatrix/SampleCovariance/ResidualSwap.lean:111`
    · `resolvent_matrix_measurable` — private lemma · `Statlib/RandomMatrix/SampleCovariance/ResidualSwapSumMoment.lean:98`
    · `meas_matrix_inv_entry` — private lemma · `Statlib/RandomMatrix/SampleCovariance/ResidualSwapSumMoment.lean:20`  _(also used by 1: measurable_matrix_inv_of_measurable)_
      · `measurable_dot_mulVec` — private lemma · `Statlib/RandomMatrix/SampleCovariance/ResidualSwapSumMoment.lean:162`
    · `measurable_phi_readout` — private lemma · `Statlib/RandomMatrix/SampleCovariance/ResidualSwapSumMoment.lean:202`
          ★ `sampleCovCoordinateSwapPolarRewriteBridge` — theorem · `Statlib/RandomMatrix/SampleCovariance/CoordinateSwapPolarRewrite.lean:9`
        ★ `sampleCovLeaveOneOutCoordinateSwapConcreteBridge` — theorem · `Statlib/RandomMatrix/SampleCovariance/LeaveOneOutCoordinateSwap.lean:11`
      ★ `sampleCovLOOCoordinateSwapSquaredConcreteBridge` — theorem · `Statlib/RandomMatrix/SampleCovariance/LOOCoordinateSwapSquared.lean:9`
    ★ `sampleCovResidualSwapPointwiseFromLOOBridge` — theorem · `Statlib/RandomMatrix/SampleCovariance/ResidualSwapPointwise.lean:13`
    ★ `sampleCovResidualSwapCoordFactorSumBridge` — theorem · `Statlib/RandomMatrix/SampleCovariance/ResidualSwapCoordFactorSum.lean:19`
  ★ `sampleCovResidualSwapSumMomentConcreteBridge` — theorem · `Statlib/RandomMatrix/SampleCovariance/ResidualSwapSumMoment.lean:267`
★ `sampleCov_resolvent_efron_stein_bound` — theorem · `Statlib/RandomMatrix/SampleCovariance/ResolventEfronSteinBound.lean:47` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["▣ AspectRatio"]
  n1["◆ IsIID"]
  n2["▣ HasZeroMean"]
  n3["▣ SampleCovarianceIID"]
  n4["◆ leaveOneOutQuadraticForm"]
  n5["★ sampleCovComplexNormSqIntegralDecompBridge"]
  n6["◆ upperCoordinates"]
  n7["◆ matrix"]
  n8["★ matrix_isHermitian"]
  n9["◆ eigenvalues"]
  n10["· variance_condExp_telescope"]
  n11["· setIntegral_indep_const"]
  n12["· setIntegral_inter_indep"]
  n13["· condExp_comm_indep"]
  n14["· cross_eq_condExp_sq"]
  n15["· resample_algebra"]
  n16["· cond_jensen_sq"]
  n17["★ efron_stein_inequality"]
  n18["★ sampleCovIndependentEnvRowScalarConditionalESBridge"]
  n19["· sampleCovLeaveOneOutMatrixPsdBridge"]
  n20["· sampleCovResolventConeBridge"]
  n21["★ looGram_updateRow_sub_outer_eq"]
  n22["★ looQuadratic_updateRow_env_smul_eq"]
  n23["· resolvent_matrix_measurable"]
  n24["· meas_matrix_inv_entry"]
  n25["· measurable_dot_mulVec"]
  n26["· measurable_phi_readout"]
  n27["★ sampleCovCoordinateSwapPolarRewriteBridge"]
  n28["★ sampleCovLeaveOneOutCoordinateSwapConcreteBridge"]
  n29["★ sampleCovLOOCoordinateSwapSquaredConcreteBridge"]
  n30["★ sampleCovResidualSwapPointwiseFromLOOBridge"]
  n31["★ sampleCovResidualSwapCoordFactorSumBridge"]
  n32["★ sampleCovResidualSwapSumMomentConcreteBridge"]
  n33["★ sampleCov_resolvent_efron_stein_bound"]
  n3 --> n1
  n3 --> n2
  n4 --> n0
  n4 --> n3
  n7 --> n6
  n8 --> n7
  n9 --> n8
  n12 --> n11
  n13 --> n12
  n17 --> n10
  n17 --> n13
  n17 --> n14
  n17 --> n15
  n17 --> n16
  n18 --> n17
  n20 --> n9
  n22 --> n21
  n26 --> n25
  n28 --> n19
  n28 --> n20
  n28 --> n27
  n29 --> n28
  n30 --> n0
  n30 --> n3
  n30 --> n29
  n31 --> n0
  n31 --> n3
  n32 --> n0
  n32 --> n3
  n32 --> n23
  n32 --> n24
  n32 --> n26
  n32 --> n30
  n32 --> n31
  n33 --> n0
  n33 --> n3
  n33 --> n4
  n33 --> n5
  n33 --> n9
  n33 --> n18
  n33 --> n19
  n33 --> n20
  n33 --> n22
  n33 --> n32
  class n33 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
