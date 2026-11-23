# Proof narrative — reluApproxTaylorMachineMacroRecursionFrom_exact

Root: **reluApproxTaylorMachineMacroRecursionFrom_exact** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2759` · topic `Nonparametric`
Closure: 54 declarations across 6 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `TaylorMultiindex` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:384`  _(also used by 136: reluApprox_selection_accumulator_recursion_selects_active_fine_cell, reluApprox_serial_stateBlock_hstate_from_block_errors, reluApproxWeightedTaylorSum, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 96: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      · `reluApproxTypedAffineMap` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1728`  _(also used by 10: reluApproxTypedMacroRecursion, reluApproxTypedMacroRecursion_reindex, reluApproxTypedMacroRecursionFrom_reindex, …)_
      ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 146: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
    · `reluApproxTypedMacroRecursionFrom` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1755`  _(also used by 5: reluApproxTypedMacroRecursionFrom_reindex, reluApproxTypedMacroRecursionFrom_equiv, reluApproxParallelFloorMacroRecursionFrom_withZeroWork, …)_
      ◆ `ReLUApproxParallelFloorFeature` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2089`  _(also used by 2: exists_reluApproxVectorBoxScan_then_parallelFloorNet, ReLUApproxFineTaylorFeature)_
    · `reluApproxParallelFloorFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2093`  _(also used by 3: exists_reluApproxVectorBoxScan_then_parallelFloorNet, reluApproxFineTaylorFeatureSchedule, reluApproxFineTaylorFloorSchedule_exact)_
          ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 33: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
        ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 143: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ◆ `reluApproxTruncatedFloorNet` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3134`  _(also used by 10: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailFeatureBias, reluApproxFloorTailUpdateMatrix, …)_
    · `reluApproxParallelFloorFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2102`  _(also used by 3: exists_reluApproxVectorBoxScan_then_parallelFloorNet, reluApproxFineTaylorFeatureBiasSchedule, reluApproxFineTaylorFloorSchedule_exact)_
    · `reluApproxParallelFloorUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2110`  _(also used by 3: exists_reluApproxVectorBoxScan_then_parallelFloorNet, reluApproxFineTaylorUpdateSchedule, reluApproxFineTaylorFloorSchedule_exact)_
  · `reluApproxParallelFloorMacroRecursionFrom` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2268`  _(also used by 3: exists_reluApproxVectorBoxScan_then_parallelFloorNet, reluApproxParallelFloorMacroRecursionFrom_withZeroWork, reluApproxParallelFloorMacroRecursionFrom_withPersistentWork)_
  ◆ `ReLUApproxTaylorMachineRegister` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2373`  _(also used by 2: ReLUApproxTaylorMachineWithWork, ReLUApproxFineMachineState)_
  · `reluApproxTaylorMachineMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2385`  _(also used by 6: reluApproxTaylorMachineDigitState_withFineRegisters_exact, reluApproxFineSelection_then_TaylorDigit_exact, reluApproxFineTaylorUpdateSchedule, …)_
  · `reluApproxTaylorMachineBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2396`  _(also used by 6: reluApproxTaylorMachineDigitState_withFineRegisters_exact, reluApproxFineSelection_then_TaylorDigit_exact, reluApproxFineTaylorUpdateBiasSchedule, …)_
  · `reluApproxTaylorMachineDigitCoeff` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2404`  _(also used by 6: reluApproxTaylorMachineDigitState_withFineRegisters_exact, reluApproxFineSelection_then_TaylorDigit_exact, reluApproxFineTaylorUpdateSchedule, …)_
  · `reluApproxTaylorMachineState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2376`  _(also used by 6: reluApproxTaylorMachineWithWorkState, reluApproxTaylorMachineWithWorkState_eq_sumElim, reluApproxTaylorScanStateValue_equiv_machineWithWork, …)_
  ◆ `reluApproxFiniteBaseTail` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1310`  _(also used by 3: reluApproxFiniteBaseTail_sentinel_zero, reluApproxTaylorTailRecursion_floor_exact, exists_reluApproxPhaseShifted_weightedTaylorRawNet)_
  ◆ `reluApproxSentinelDigit` — def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2624`  _(also used by 3: reluApproxFiniteBaseTail_sentinel_zero, reluApproxTaylorTailRecursion_floor_exact, exists_reluApproxPhaseShifted_weightedTaylorRawNet)_
  ◆ `reluApproxTaylorCenterRecursion` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2458`  _(also used by 13: reluApproxTaylorCenterRecursion_eq_path, reluApproxFineRoundsSchedule_digit_exact, reluApproxCoarseScan_then_fineRounds_digit_exact, …)_
  ◆ `reluApproxTaylorCoefficientRecursion` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2468`  _(also used by 14: reluApproxTaylorCoefficientRecursion_identity_one, reluApproxTaylorCoefficientRecursion_eq_canonical, reluApproxFineRoundsSchedule_digit_exact, …)_
  ◆ `reluApproxTaylorTailRecursion` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2558`  _(also used by 14: reluApproxTaylorTailRecursion_zero, reluApproxTaylorTailRecursion_floor_exact, reluApproxFineRoundsSchedule_digit_exact, …)_
    · `reluApproxParallelFloorDigitState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2242`  _(also used by 5: reluApproxParallelFloorDigitState_withZeroWork, reluApproxParallelFloorDigitState_withPersistentWork, reluApproxTaylorMachineDigitState_withFineRegisters_exact, …)_
  · `reluApproxParallelFloorDigitRecursionFrom` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2251`  _(also used by 2: reluApproxParallelFloorDigitRecursionFrom_withZeroWork, reluApproxParallelFloorDigitRecursionFrom_withPersistentWork)_
    ★ `reluApproxTaylorMachineDigitState_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2415`  _(also used by 1: reluApproxTaylorMachineDigitState_withFineRegisters_exact)_
  ★ `reluApproxTaylorMachineDigitRecursionFrom_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2583`
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 220: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
    ★ `reluApproxFiniteBaseTail_succ` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1315`
    ★ `reluApproxTaylorTailRecursion_eq_finiteBaseTail` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2630`
  ★ `reluApproxTaylorTailRecursion_base_eq_digit_add_tail` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2670`  _(also used by 1: reluApproxTaylorTailRecursion_floor_exact)_
      ◆ `reluStepFunctionApprox` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:239`
    ◆ `truncatedFloorReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:244`  _(also used by 35: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, finite_twoScale_taylor_coefficient_table_gap_decoder_network_code_package, …)_
      ◆ `awayFromFiniteIntegerGrid` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:249`  _(also used by 18: finite_bounded_real_table_gap_base_code, truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, …)_
        ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 76: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
        ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 24: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
          ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
      ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 124: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 102: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 138: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 41: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
      ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 55: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 54: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
      ★ `truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:24681`  _(also used by 6: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, …)_
    ★ `reluApprox_recursiveBaseTail_floorDigit_exact_on_gap` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30119`  _(also used by 5: reluApproxFloorAffineMacro_eq_of_bounded_baseTail, reluApproxFloorAffineRecursion_eq_digit_of_bounded_baseTail, reluApproxFloorAffineRecursionFrom_eq_digit_of_bounded_baseTail, …)_
    · `reluApproxParallelFloorState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2154`  _(also used by 5: reluApproxParallelFloorState_withZeroWork, reluApproxFineTaylorFloorSchedule_exact, reluApproxFineRoundSchedule_floor_exact, …)_
      ★ `reluApproxTruncatedFloorNet_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3153`  _(also used by 4: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailMacro_exact, reluApproxTaylorCorrectionMacro_exact, …)_
      ★ `reluApproxParallelFloorFeature_pos` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2120`
      ★ `reluApproxParallelFloorFeature_neg` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2130`
      ★ `reluApproxParallelFloorFeature_decoder` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2140`
      ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 16: reluApprox_sum_signedEncode, reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, …)_
    ★ `reluApproxParallelFloorMacro_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2164`  _(also used by 3: reluApproxParallelFloorMacroRecursionFrom_withZeroWork, reluApproxFineTaylorFloorSchedule_exact, reluApproxParallelFloorMacroRecursionFrom_withPersistentWork)_
  ★ `reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2283`
★ `reluApproxTaylorMachineMacroRecursionFrom_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2759` **← headline**

## Dependency diagram

```mermaid
flowchart TD
  n0["◆ TaylorMultiindex"]
  n1["◆ bias"]
  n2["· reluApproxTypedAffineMap"]
  n3["◆ relu"]
  n4["· reluApproxTypedMacroRecursionFrom"]
  n5["◆ ReLUApproxParallelFloorFeature"]
  n6["· reluApproxParallelFloorFeatureMatrix"]
  n7["▣ DenseLayer"]
  n8["▣ FullyConnectedReLUNet"]
  n9["◆ reluApproxTruncatedFloorNet"]
  n10["· reluApproxParallelFloorFeatureBias"]
  n11["· reluApproxParallelFloorUpdateMatrix"]
  n12["· reluApproxParallelFloorMacroRecursionFrom"]
  n13["◆ ReLUApproxTaylorMachineRegister"]
  n14["· reluApproxTaylorMachineMatrix"]
  n15["· reluApproxTaylorMachineBias"]
  n16["· reluApproxTaylorMachineDigitCoeff"]
  n17["· reluApproxTaylorMachineState"]
  n18["◆ reluApproxFiniteBaseTail"]
  n19["◆ reluApproxSentinelDigit"]
  n20["◆ reluApproxTaylorCenterRecursion"]
  n21["◆ reluApproxTaylorCoefficientRecursion"]
  n22["◆ reluApproxTaylorTailRecursion"]
  n23["· reluApproxParallelFloorDigitState"]
  n24["· reluApproxParallelFloorDigitRecursionFrom"]
  n25["★ reluApproxTaylorMachineDigitState_exact"]
  n26["★ reluApproxTaylorMachineDigitRecursionFrom_exact"]
  n27["◆ apply"]
  n28["★ reluApproxFiniteBaseTail_succ"]
  n29["★ reluApproxTaylorTailRecursion_eq_finiteBaseTail"]
  n30["★ reluApproxTaylorTailRecursion_base_eq_digit_add_tail"]
  n31["◆ reluStepFunctionApprox"]
  n32["◆ truncatedFloorReLUFunction"]
  n33["◆ awayFromFiniteIntegerGrid"]
  n34["◆ parameterCount"]
  n35["◆ FunctionClass"]
  n36["▣ OneHiddenReLUNet"]
  n37["◆ realize"]
  n38["◆ reluNetworkClass"]
  n39["◆ fullyConnectedReLUParameterCount"]
  n40["◆ reluVec"]
  n41["◆ reluApply"]
  n42["◆ hiddenState"]
  n43["★ truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid"]
  n44["★ reluApprox_recursiveBaseTail_floorDigit_exact_on_gap"]
  n45["· reluApproxParallelFloorState"]
  n46["★ reluApproxTruncatedFloorNet_realize"]
  n47["★ reluApproxParallelFloorFeature_pos"]
  n48["★ reluApproxParallelFloorFeature_neg"]
  n49["★ reluApproxParallelFloorFeature_decoder"]
  n50["★ reluApproxSignedEncode_sub"]
  n51["★ reluApproxParallelFloorMacro_exact"]
  n52["★ reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail"]
  n53["★ reluApproxTaylorMachineMacroRecursionFrom_exact"]
  n4 --> n2
  n4 --> n3
  n6 --> n5
  n7 --> n1
  n8 --> n7
  n9 --> n8
  n9 --> n1
  n10 --> n5
  n10 --> n9
  n10 --> n1
  n11 --> n5
  n11 --> n9
  n12 --> n1
  n12 --> n4
  n12 --> n6
  n12 --> n10
  n12 --> n11
  n13 --> n0
  n14 --> n0
  n14 --> n13
  n15 --> n0
  n15 --> n13
  n16 --> n0
  n16 --> n13
  n17 --> n0
  n17 --> n13
  n21 --> n0
  n23 --> n1
  n23 --> n2
  n24 --> n1
  n24 --> n23
  n25 --> n0
  n25 --> n23
  n25 --> n14
  n25 --> n15
  n25 --> n16
  n25 --> n17
  n25 --> n2
  n26 --> n0
  n26 --> n24
  n26 --> n14
  n26 --> n15
  n26 --> n16
  n26 --> n17
  n26 --> n20
  n26 --> n21
  n26 --> n22
  n26 --> n25
  n27 --> n7
  n27 --> n1
  n28 --> n18
  n28 --> n27
  n29 --> n22
  n29 --> n18
  n29 --> n19
  n29 --> n28
  n30 --> n22
  n30 --> n18
  n30 --> n19
  n30 --> n29
  n30 --> n28
  n30 --> n27
  n31 --> n3
  n32 --> n31
  n34 --> n7
  n36 --> n7
  n37 --> n36
  n37 --> n3
  n37 --> n27
  n38 --> n34
  n38 --> n35
  n38 --> n8
  n38 --> n37
  n40 --> n3
  n41 --> n7
  n41 --> n40
  n41 --> n27
  n42 --> n8
  n42 --> n41
  n43 --> n32
  n43 --> n38
  n43 --> n39
  n43 --> n33
  n43 --> n8
  n43 --> n34
  n43 --> n37
  n43 --> n1
  n43 --> n3
  n43 --> n42
  n43 --> n41
  n43 --> n40
  n43 --> n27
  n43 --> n31
  n44 --> n33
  n44 --> n32
  n44 --> n38
  n44 --> n39
  n44 --> n43
  n44 --> n27
  n45 --> n1
  n45 --> n2
  n45 --> n32
  n46 --> n9
  n46 --> n37
  n46 --> n32
  n46 --> n3
  n46 --> n42
  n46 --> n41
  n46 --> n40
  n46 --> n27
  n46 --> n31
  n47 --> n2
  n47 --> n6
  n47 --> n10
  n48 --> n2
  n48 --> n6
  n48 --> n10
  n49 --> n2
  n49 --> n6
  n49 --> n10
  n49 --> n9
  n49 --> n1
  n50 --> n3
  n51 --> n1
  n51 --> n2
  n51 --> n11
  n51 --> n3
  n51 --> n6
  n51 --> n10
  n51 --> n45
  n51 --> n9
  n51 --> n32
  n51 --> n46
  n51 --> n37
  n51 --> n42
  n51 --> n41
  n51 --> n40
  n51 --> n27
  n51 --> n5
  n51 --> n47
  n51 --> n48
  n51 --> n49
  n51 --> n50
  n52 --> n1
  n52 --> n24
  n52 --> n12
  n52 --> n32
  n52 --> n44
  n52 --> n4
  n52 --> n6
  n52 --> n10
  n52 --> n11
  n52 --> n51
  n52 --> n45
  n52 --> n23
  n52 --> n27
  n53 --> n0
  n53 --> n12
  n53 --> n13
  n53 --> n14
  n53 --> n15
  n53 --> n16
  n53 --> n17
  n53 --> n18
  n53 --> n19
  n53 --> n20
  n53 --> n21
  n53 --> n22
  n53 --> n24
  n53 --> n26
  n53 --> n30
  n53 --> n52
  class n53 headline;
  classDef headline fill:#ffe08a,stroke:#d4a017,stroke-width:2px;
  classDef axiomNode fill:#ffd0d0,stroke:#c0392b,stroke-dasharray:4 2;
```
