# Proof narrative — hp_jensen_mul_log

Root: **hp_jensen_mul_log** (theorem) `Statlib/HighDim/MatrixAnalysis/HansenPedersenJensenMulLog.lean:1300` · topic `HighDim`
Closure: 13 declarations across 6 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

    ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 57: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
        ★ `matrix_integrable_of_entry_integrable` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:298`  _(also used by 5: matrix_integral_eq_zero_of_hasZeroMean, matrix_lieb_one_step_trace, single_exp_integral_le_quadratic_matrix, …)_
            ★ `matrix_entry_abs_le_l2_opNorm_rect` — private theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:256`
        ◆ `matrixEntryCLM` — private def · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:281`
    ★ `matrix_integral_apply_of_integrable` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:291`  _(also used by 8: matrix_integral_eq_zero_of_hasZeroMean, matrix_integral_posDef_of_ae, matrix_trace_integral_of_integrable, …)_
    ★ `matrix_log_integral_rep` — theorem · `Statlib/HighDim/MatrixAnalysis/MatrixLogIntegralRep.lean:8`  _(also used by 1: golden_thompson)_
      ★ `lieb_ruskai_conj_inv_jointly_convex` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebRuskaiConjInvJointlyConvex.lean:7`  _(also used by 2: resolvent_loewner_convex, resolvent_trace_convex)_
    ★ `matrix_integral_posSemidef_of_ae` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:316`  _(also used by 4: matrix_integral_posDef_of_ae, matrix_integral_sub_posSemidef_of_ae, matrix_laplace_one_step_of_trace_exp_add_le, …)_
    ★ `op_convex_mul_log` — theorem · `Statlib/HighDim/MatrixAnalysis/OperatorConvexMulLog.lean:14`
    ★ `real_log_matrix_isHermitian_of_posDef` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:71`  _(also used by 4: matrix_lieb_one_step_trace, quantumRelativeEntropy_eq_perspectiveInner, perspectiveInner_jointConvex, …)_
    ★ `real_matrix_exp_log_of_posDef` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:76`  _(also used by 2: matrix_lieb_one_step_trace, quantumRelativeEntropy_eq_perspectiveInner)_
  ★ `hansen_pedersen_jensen_mul_log` — theorem · `Statlib/HighDim/MatrixAnalysis/HansenPedersenJensenMulLog.lean:28`  _(also used by 1: perspectiveInner_jointConvex)_
★ `hp_jensen_mul_log` — theorem · `Statlib/HighDim/MatrixAnalysis/HansenPedersenJensenMulLog.lean:1300` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ F"]
  n1["★ matrix_integrable_of_entry_integrable"]
  n2["★ matrix_entry_abs_le_l2_opNorm_rect"]
  n3["◆ matrixEntryCLM"]
  n4["★ matrix_integral_apply_of_integrable"]
  n5["★ matrix_log_integral_rep"]
  n6["★ lieb_ruskai_conj_inv_jointly_convex"]
  n7["★ matrix_integral_posSemidef_of_ae"]
  n8["★ op_convex_mul_log"]
  n9["★ real_log_matrix_isHermitian_of_posDef"]
  n10["★ real_matrix_exp_log_of_posDef"]
  n11["★ hansen_pedersen_jensen_mul_log"]
  n12["★ hp_jensen_mul_log"]
  n3 --> n2
  n4 --> n3
  n5 --> n0
  n5 --> n1
  n5 --> n4
  n7 --> n4
  n7 --> n3
  n8 --> n5
  n8 --> n6
  n8 --> n7
  n11 --> n8
  n11 --> n9
  n11 --> n10
  n11 --> n5
  n11 --> n0
  n11 --> n4
  n11 --> n7
  n12 --> n11
  class n12 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
