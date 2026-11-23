# Proof narrative — golden_thompson

Root: **golden_thompson** (theorem) `Statlib/HighDim/MatrixAnalysis/GoldenThompson.lean:1018` · topic `HighDim`
Closure: 41 declarations across 13 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ★ `hermitian_exp_posSemidef` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:56`  _(also used by 2: matrix_exp_integrable_of_trace_integrable, matrix_laplace_one_step_of_trace_exp_add_le)_
  ★ `hermitian_exp_posDef` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:65`  _(also used by 3: matrix_exp_integral_posDef, matrix_lieb_pair_trace_posDef, matrix_lieb_one_step_trace)_
  ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 56: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
    ★ `matrix_integrable_of_entry_integrable` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:298`  _(also used by 5: matrix_integral_eq_zero_of_hasZeroMean, matrix_lieb_one_step_trace, single_exp_integral_le_quadratic_matrix, …)_
        ★ `matrix_entry_abs_le_l2_opNorm_rect` — private theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:256`
      ◆ `matrixEntryCLM` — private def · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:281`
    ★ `matrix_integral_apply_of_integrable` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:291`  _(also used by 8: matrix_integral_eq_zero_of_hasZeroMean, matrix_integral_posDef_of_ae, matrix_trace_integral_of_integrable, …)_
  ★ `matrix_log_integral_rep` — theorem · `Statlib/HighDim/MatrixAnalysis/MatrixLogIntegralRep.lean:8`
    ★ `posDef_convex_combo` — private theorem · `Statlib/HighDim/MatrixAnalysis/LiebTraceConcavity.lean:27`
    ◆ `quantumRelativeEntropy` — noncomputable def · `Statlib/HighDim/Vocabulary/Quantum.lean:17`
      ★ `real_log_matrix_isHermitian_of_posDef` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:71`  _(also used by 1: matrix_lieb_one_step_trace)_
      · `add_hermitian` — lemma · `Statlib/HighDim/SpectralPerturbation/Eigenvalues.lean:582`  _(also used by 1: exists_perturbed_unit_eigenvector_near)_
      ★ `klein_trace_exp_variational_lb` — theorem · `Statlib/HighDim/MatrixAnalysis/KleinTraceExpVariationalLb.lean:9`
    ★ `trace_exp_variational_formula` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExpVariationalFormula.lean:13`
        ◆ `perspectiveInner` — noncomputable def · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:101`
        ◆ `leftMulKronecker` — def · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:16`
        ◆ `rightMulKronecker` — def · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:22`
          ◆ `vec` — noncomputable def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:171`  _(also used by 6: dual_certificate_criterion, tangent_projection_algebra, tangentVec, …)_
        ◆ `hilbertSchmidtVecOne` — def · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:27`
          · `leftMulKronecker_posDef` — lemma · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:66`
          · `rightMulKronecker_posDef` — lemma · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:70`
          · `leftMulKronecker_comm_rightMulKronecker` — lemma · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:77`
          ★ `real_matrix_exp_log_of_posDef` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:76`  _(also used by 1: matrix_lieb_one_step_trace)_
          · `leftMulKronecker_mulVec_vec` — lemma · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:30`
          · `rightMulKronecker_mulVec_vec` — lemma · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:35`
        · `quantumRelativeEntropy_eq_perspectiveInner` — lemma · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:115`
            · `leftMulKronecker_add` — lemma · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:40`
            · `leftMulKronecker_smul` — lemma · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:44`
          · `leftMulKronecker_convex` — lemma · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:56`
            · `rightMulKronecker_add` — lemma · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:48`
            · `rightMulKronecker_smul` — lemma · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:52`
          · `rightMulKronecker_convex` — lemma · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:61`
            ★ `lieb_ruskai_conj_inv_jointly_convex` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebRuskaiConjInvJointlyConvex.lean:7`  _(also used by 2: resolvent_loewner_convex, resolvent_trace_convex)_
            ★ `matrix_integral_posSemidef_of_ae` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:316`  _(also used by 4: matrix_integral_posDef_of_ae, matrix_integral_sub_posSemidef_of_ae, matrix_laplace_one_step_of_trace_exp_add_le, …)_
            ★ `op_convex_mul_log` — theorem · `Statlib/HighDim/MatrixAnalysis/OperatorConvexMulLog.lean:14`
          ★ `hansen_pedersen_jensen_mul_log` — theorem · `Statlib/HighDim/MatrixAnalysis/HansenPedersenJensenMulLog.lean:28`  _(also used by 1: hp_jensen_mul_log)_
        · `perspectiveInner_jointConvex` — lemma · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:388`
      ★ `quantumRelativeEntropy_jointConvex` — theorem · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:990`
    ★ `relative_entropy_joint_convex` — theorem · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:1053`
  ★ `trace_exp_add_log_concave_two_point` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebTraceConcavity.lean:75`  _(also used by 1: trace_exp_add_log_concave)_
★ `golden_thompson` — theorem · `Statlib/HighDim/MatrixAnalysis/GoldenThompson.lean:1018` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ hermitian_exp_posSemidef"]
  n1["★ hermitian_exp_posDef"]
  n2["◆ F"]
  n3["★ matrix_integrable_of_entry_integrable"]
  n4["★ matrix_entry_abs_le_l2_opNorm_rect"]
  n5["◆ matrixEntryCLM"]
  n6["★ matrix_integral_apply_of_integrable"]
  n7["★ matrix_log_integral_rep"]
  n8["★ posDef_convex_combo"]
  n9["◆ quantumRelativeEntropy"]
  n10["★ real_log_matrix_isHermitian_of_posDef"]
  n11["· add_hermitian"]
  n12["★ klein_trace_exp_variational_lb"]
  n13["★ trace_exp_variational_formula"]
  n14["◆ perspectiveInner"]
  n15["◆ leftMulKronecker"]
  n16["◆ rightMulKronecker"]
  n17["◆ vec"]
  n18["◆ hilbertSchmidtVecOne"]
  n19["· leftMulKronecker_posDef"]
  n20["· rightMulKronecker_posDef"]
  n21["· leftMulKronecker_comm_rightMulKronecker"]
  n22["★ real_matrix_exp_log_of_posDef"]
  n23["· leftMulKronecker_mulVec_vec"]
  n24["· rightMulKronecker_mulVec_vec"]
  n25["· quantumRelativeEntropy_eq_perspectiveInner"]
  n26["· leftMulKronecker_add"]
  n27["· leftMulKronecker_smul"]
  n28["· leftMulKronecker_convex"]
  n29["· rightMulKronecker_add"]
  n30["· rightMulKronecker_smul"]
  n31["· rightMulKronecker_convex"]
  n32["★ lieb_ruskai_conj_inv_jointly_convex"]
  n33["★ matrix_integral_posSemidef_of_ae"]
  n34["★ op_convex_mul_log"]
  n35["★ hansen_pedersen_jensen_mul_log"]
  n36["· perspectiveInner_jointConvex"]
  n37["★ quantumRelativeEntropy_jointConvex"]
  n38["★ relative_entropy_joint_convex"]
  n39["★ trace_exp_add_log_concave_two_point"]
  n40["★ golden_thompson"]
  n1 --> n0
  n5 --> n4
  n6 --> n5
  n7 --> n2
  n7 --> n3
  n7 --> n6
  n12 --> n1
  n13 --> n9
  n13 --> n10
  n13 --> n1
  n13 --> n11
  n13 --> n12
  n18 --> n17
  n19 --> n15
  n20 --> n16
  n21 --> n15
  n21 --> n16
  n23 --> n15
  n23 --> n17
  n24 --> n16
  n24 --> n17
  n25 --> n9
  n25 --> n14
  n25 --> n15
  n25 --> n16
  n25 --> n18
  n25 --> n19
  n25 --> n20
  n25 --> n21
  n25 --> n10
  n25 --> n22
  n25 --> n17
  n25 --> n23
  n25 --> n24
  n26 --> n15
  n27 --> n15
  n28 --> n15
  n28 --> n26
  n28 --> n27
  n29 --> n16
  n30 --> n16
  n31 --> n16
  n31 --> n29
  n31 --> n30
  n33 --> n6
  n33 --> n5
  n34 --> n7
  n34 --> n32
  n34 --> n33
  n35 --> n34
  n35 --> n10
  n35 --> n22
  n35 --> n7
  n35 --> n2
  n35 --> n6
  n35 --> n33
  n36 --> n14
  n36 --> n15
  n36 --> n16
  n36 --> n18
  n36 --> n19
  n36 --> n20
  n36 --> n28
  n36 --> n31
  n36 --> n21
  n36 --> n10
  n36 --> n35
  n37 --> n9
  n37 --> n14
  n37 --> n15
  n37 --> n16
  n37 --> n18
  n37 --> n25
  n37 --> n36
  n38 --> n9
  n38 --> n37
  n39 --> n8
  n39 --> n13
  n39 --> n9
  n39 --> n38
  n40 --> n1
  n40 --> n0
  n40 --> n7
  n40 --> n2
  n40 --> n39
  class n40 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
