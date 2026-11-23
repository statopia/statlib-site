# Proof narrative — trace_exp_add_log_simpleFunc_jensen_posDef

Root: **trace_exp_add_log_simpleFunc_jensen_posDef** (theorem) `Statlib/HighDim/MatrixAnalysis/LiebTraceConcavity.lean:198` · topic `HighDim`
Closure: 45 declarations across 12 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

        ★ `matrix_posDef_weighted_add` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebTraceConcavity.lean:43`
      ★ `matrix_posDef_cone_convex` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebTraceConcavity.lean:59`
        ★ `posDef_convex_combo` — private theorem · `Statlib/HighDim/MatrixAnalysis/LiebTraceConcavity.lean:27`
        ◆ `quantumRelativeEntropy` — noncomputable def · `Statlib/HighDim/Vocabulary/Quantum.lean:17`
          ★ `real_log_matrix_isHermitian_of_posDef` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:71`  _(also used by 1: matrix_lieb_one_step_trace)_
            ★ `hermitian_exp_posSemidef` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:56`  _(also used by 3: matrix_exp_integrable_of_trace_integrable, matrix_laplace_one_step_of_trace_exp_add_le, golden_thompson)_
          ★ `hermitian_exp_posDef` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:65`  _(also used by 4: matrix_exp_integral_posDef, matrix_lieb_pair_trace_posDef, matrix_lieb_one_step_trace, …)_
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
            ◆ `F` — def · `Statlib/HighDim/Vocabulary/MatrixCompletion.lean:59`  _(also used by 57: empiricalCovarianceGap_expectation_bounded, deterministic_l1_lipschitz_profile_rademacher_complexity_bound, deterministic_l1_square_residual_decomposition_sample_channel_bound, …)_
            ★ `matrix_integrable_of_entry_integrable` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:298`  _(also used by 5: matrix_integral_eq_zero_of_hasZeroMean, matrix_lieb_one_step_trace, single_exp_integral_le_quadratic_matrix, …)_
            ★ `matrix_entry_abs_le_l2_opNorm_rect` — private theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:256`
            ◆ `matrixEntryCLM` — private def · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:281`
            ★ `matrix_integral_apply_of_integrable` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:291`  _(also used by 8: matrix_integral_eq_zero_of_hasZeroMean, matrix_integral_posDef_of_ae, matrix_trace_integral_of_integrable, …)_
            ★ `matrix_log_integral_rep` — theorem · `Statlib/HighDim/MatrixAnalysis/MatrixLogIntegralRep.lean:8`  _(also used by 1: golden_thompson)_
            ★ `lieb_ruskai_conj_inv_jointly_convex` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebRuskaiConjInvJointlyConvex.lean:7`  _(also used by 2: resolvent_loewner_convex, resolvent_trace_convex)_
            ★ `matrix_integral_posSemidef_of_ae` — theorem · `Statlib/HighDim/MatrixAnalysis/TraceExp.lean:316`  _(also used by 4: matrix_integral_posDef_of_ae, matrix_integral_sub_posSemidef_of_ae, matrix_laplace_one_step_of_trace_exp_add_le, …)_
            ★ `op_convex_mul_log` — theorem · `Statlib/HighDim/MatrixAnalysis/OperatorConvexMulLog.lean:14`
            ★ `hansen_pedersen_jensen_mul_log` — theorem · `Statlib/HighDim/MatrixAnalysis/HansenPedersenJensenMulLog.lean:28`  _(also used by 1: hp_jensen_mul_log)_
            · `perspectiveInner_jointConvex` — lemma · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:388`
          ★ `quantumRelativeEntropy_jointConvex` — theorem · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:990`
        ★ `relative_entropy_joint_convex` — theorem · `Statlib/HighDim/MatrixAnalysis/RelativeEntropyJointConvex.lean:1053`
      ★ `trace_exp_add_log_concave_two_point` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebTraceConcavity.lean:75`  _(also used by 1: golden_thompson)_
    ★ `trace_exp_add_log_concave` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebTraceConcavity.lean:143`  _(also used by 1: trace_exp_add_log_jensen_integral_posDef)_
  ★ `trace_exp_add_log_finset_jensen_posDef` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebTraceConcavity.lean:165`
★ `trace_exp_add_log_simpleFunc_jensen_posDef` — theorem · `Statlib/HighDim/MatrixAnalysis/LiebTraceConcavity.lean:198` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["★ matrix_posDef_weighted_add"]
  n1["★ matrix_posDef_cone_convex"]
  n2["★ posDef_convex_combo"]
  n3["◆ quantumRelativeEntropy"]
  n4["★ real_log_matrix_isHermitian_of_posDef"]
  n5["★ hermitian_exp_posSemidef"]
  n6["★ hermitian_exp_posDef"]
  n7["· add_hermitian"]
  n8["★ klein_trace_exp_variational_lb"]
  n9["★ trace_exp_variational_formula"]
  n10["◆ perspectiveInner"]
  n11["◆ leftMulKronecker"]
  n12["◆ rightMulKronecker"]
  n13["◆ vec"]
  n14["◆ hilbertSchmidtVecOne"]
  n15["· leftMulKronecker_posDef"]
  n16["· rightMulKronecker_posDef"]
  n17["· leftMulKronecker_comm_rightMulKronecker"]
  n18["★ real_matrix_exp_log_of_posDef"]
  n19["· leftMulKronecker_mulVec_vec"]
  n20["· rightMulKronecker_mulVec_vec"]
  n21["· quantumRelativeEntropy_eq_perspectiveInner"]
  n22["· leftMulKronecker_add"]
  n23["· leftMulKronecker_smul"]
  n24["· leftMulKronecker_convex"]
  n25["· rightMulKronecker_add"]
  n26["· rightMulKronecker_smul"]
  n27["· rightMulKronecker_convex"]
  n28["◆ F"]
  n29["★ matrix_integrable_of_entry_integrable"]
  n30["★ matrix_entry_abs_le_l2_opNorm_rect"]
  n31["◆ matrixEntryCLM"]
  n32["★ matrix_integral_apply_of_integrable"]
  n33["★ matrix_log_integral_rep"]
  n34["★ lieb_ruskai_conj_inv_jointly_convex"]
  n35["★ matrix_integral_posSemidef_of_ae"]
  n36["★ op_convex_mul_log"]
  n37["★ hansen_pedersen_jensen_mul_log"]
  n38["· perspectiveInner_jointConvex"]
  n39["★ quantumRelativeEntropy_jointConvex"]
  n40["★ relative_entropy_joint_convex"]
  n41["★ trace_exp_add_log_concave_two_point"]
  n42["★ trace_exp_add_log_concave"]
  n43["★ trace_exp_add_log_finset_jensen_posDef"]
  n44["★ trace_exp_add_log_simpleFunc_jensen_posDef"]
  n1 --> n0
  n6 --> n5
  n8 --> n6
  n9 --> n3
  n9 --> n4
  n9 --> n6
  n9 --> n7
  n9 --> n8
  n14 --> n13
  n15 --> n11
  n16 --> n12
  n17 --> n11
  n17 --> n12
  n19 --> n11
  n19 --> n13
  n20 --> n12
  n20 --> n13
  n21 --> n3
  n21 --> n10
  n21 --> n11
  n21 --> n12
  n21 --> n14
  n21 --> n15
  n21 --> n16
  n21 --> n17
  n21 --> n4
  n21 --> n18
  n21 --> n13
  n21 --> n19
  n21 --> n20
  n22 --> n11
  n23 --> n11
  n24 --> n11
  n24 --> n22
  n24 --> n23
  n25 --> n12
  n26 --> n12
  n27 --> n12
  n27 --> n25
  n27 --> n26
  n31 --> n30
  n32 --> n31
  n33 --> n28
  n33 --> n29
  n33 --> n32
  n35 --> n32
  n35 --> n31
  n36 --> n33
  n36 --> n34
  n36 --> n35
  n37 --> n36
  n37 --> n4
  n37 --> n18
  n37 --> n33
  n37 --> n28
  n37 --> n32
  n37 --> n35
  n38 --> n10
  n38 --> n11
  n38 --> n12
  n38 --> n14
  n38 --> n15
  n38 --> n16
  n38 --> n24
  n38 --> n27
  n38 --> n17
  n38 --> n4
  n38 --> n37
  n39 --> n3
  n39 --> n10
  n39 --> n11
  n39 --> n12
  n39 --> n14
  n39 --> n21
  n39 --> n38
  n40 --> n3
  n40 --> n39
  n41 --> n2
  n41 --> n9
  n41 --> n3
  n41 --> n40
  n42 --> n1
  n42 --> n41
  n43 --> n42
  n44 --> n43
  class n44 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
