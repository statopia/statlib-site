# Proof narrative — reluApproxFineSelection_then_TaylorDigit_exact

Root: **reluApproxFineSelection_then_TaylorDigit_exact** (private theorem) `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5880` · topic `Nonparametric`
Closure: 96 declarations across 4 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `TaylorMultiindex` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:384`  _(also used by 126: reluApprox_selection_accumulator_recursion_selects_active_fine_cell, reluApprox_serial_stateBlock_hstate_from_block_errors, reluApproxWeightedTaylorSum, …)_
    ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 103: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
    · `reluApproxTypedAffineMap` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1728`  _(also used by 15: reluApproxTypedMacroRecursion, reluApproxTypedMacroRecursionFrom, reluApproxTypedMacroRecursion_reindex, …)_
  · `reluApproxParallelFloorDigitState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2242`  _(also used by 4: reluApproxParallelFloorDigitRecursionFrom, reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, reluApproxParallelFloorDigitState_withZeroWork, …)_
  · `reluApproxAffineMapWithPersistentWork` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5786`  _(also used by 7: reluApproxFineTaylorUpdateSchedule, reluApproxFineTaylorFloorSchedule_exact, reluApproxFineRoundSchedule_floor_exact, …)_
  ◆ `ReLUApproxSelectedTaylorRegisters` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3468`  _(also used by 5: reluApproxFineTaylorUpdateSchedule, reluApproxFineTaylorUpdateBiasSchedule, reluApproxFineTaylorFloorSchedule_exact, …)_
    ◆ `ReLUApproxTaylorPayload` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3098`  _(also used by 10: ReLUApproxTaylorScanState, reluApproxTaylorPayloadEquivFin, reluApproxTaylorPayloadPairEquivFin, …)_
    ◆ `ReLUApproxFineAccumulator` — abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3481`  _(also used by 51: reluApproxTaylorEvaluationReadMatrix, reluApproxTaylorEvaluationReadMatrix_exact, reluApproxNormalizedTaylorEvaluationReadMatrix, …)_
  ◆ `ReLUApproxFineScanWork` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3576`  _(also used by 5: reluApproxFineTaylorUpdateSchedule, reluApproxFineTaylorUpdateBiasSchedule, reluApproxFineTaylorFloorSchedule_exact, …)_
    ◆ `ReLUApproxTaylorMachineRegister` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2373`  _(also used by 2: reluApproxTaylorMachineMacroRecursionFrom_exact, ReLUApproxTaylorMachineWithWork)_
  · `reluApproxTaylorMachineMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2385`  _(also used by 6: reluApproxTaylorMachineDigitRecursionFrom_exact, reluApproxTaylorMachineMacroRecursionFrom_exact, reluApproxFineTaylorUpdateSchedule, …)_
  · `reluApproxBiasWithPersistentWork` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5794`  _(also used by 7: reluApproxFineTaylorUpdateBiasSchedule, reluApproxFineTaylorFloorSchedule_exact, reluApproxFineRoundSchedule_floor_exact, …)_
  · `reluApproxTaylorMachineBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2396`  _(also used by 6: reluApproxTaylorMachineDigitRecursionFrom_exact, reluApproxTaylorMachineMacroRecursionFrom_exact, reluApproxFineTaylorUpdateBiasSchedule, …)_
  · `reluApproxDigitCoeffWithPersistentWork` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5800`  _(also used by 7: reluApproxFineTaylorUpdateSchedule, reluApproxFineTaylorFloorSchedule_exact, reluApproxFineRoundSchedule_floor_exact, …)_
  · `reluApproxTaylorMachineDigitCoeff` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2404`  _(also used by 6: reluApproxTaylorMachineDigitRecursionFrom_exact, reluApproxTaylorMachineMacroRecursionFrom_exact, reluApproxFineTaylorUpdateSchedule, …)_
    ◆ `reluApproxVectorBoxScanStateSize` — def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4458`  _(also used by 42: reluApproxVectorBoxScanLoadFeatureMatrix, reluApproxVectorBoxScanLoadFeatureBias, reluApproxVectorBoxScanLoadFeatures_exact, …)_
    · `reluApproxFineAccumulatorEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3569`  _(also used by 9: reluApproxVectorBoxScanState_fineMachineEquiv, reluApproxFineCurrentCenterIndex_exact, reluApproxFineSelectionSchedule_exact, …)_
      ◆ `reluApproxFineCurrentCenterRegister` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3485`  _(also used by 1: reluApproxFineCurrentCenterIndex_exact)_
    · `reluApproxFineCurrentCenterIndex` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5520`  _(also used by 2: reluApproxFineCurrentCenterIndex_exact, reluApproxFineSelectionFeatureSchedule)_
      ◆ `reluApproxFineCurrentCoefficientRegister` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3490`
      ◆ `reluApproxFineSelectionSource` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3497`
    · `reluApproxFineSelectionSourceFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5526`  _(also used by 1: reluApproxFineSelectionFeatureSchedule)_
      ◆ `reluApproxFineSelectionGain` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3505`
    · `reluApproxFineSelectionGainFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5534`  _(also used by 1: reluApproxFineSelectionFeatureSchedule)_
      · `reluApproxVectorBoxScanCoordinateRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5017`
      ◆ `reluApproxVectorBoxScanAccumulatorIndex` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5012`
    ◆ `reluApproxVectorBoxScanCenteredLowerArg` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5035`  _(also used by 1: reluApproxFineSelectionFeatureSchedule)_
    ◆ `reluApproxVectorBoxScanCenteredUpperArg` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5044`  _(also used by 1: reluApproxFineSelectionFeatureSchedule)_
    ◆ `reluApproxVectorBoxScanAccumulatorPayloadArg` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5054`  _(also used by 1: reluApproxFineSelectionFeatureSchedule)_
    ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 66: FullyConnectedReLUNet.precomposeAffine_input_reluApply, FullyConnectedReLUNet.precomposeAffine_hiddenState, FullyConnectedReLUNet.precomposeAffine_realize, …)_
      ◆ `reluApproxVectorBoxScanFeatureSize` — def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4462`  _(also used by 25: reluApproxVectorBoxScanLoadFeatureMatrix, reluApproxVectorBoxScanLoadFeatureBias, reluApproxVectorBoxScanFeatureSchedule, …)_
      · `reluApproxVectorBoxScanDecodeRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4485`
      · `reluApproxVectorBoxScanAccUpdateRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5164`
    ◆ `reluApproxVectorBoxScanAccUpdateMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5179`  _(also used by 3: reluApproxVectorBoxScanUpdateSchedule, reluApproxVectorBoxScanRecursion_even, reluApproxFineSelectionUpdateSchedule)_
    ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 139: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
      ◆ `reluApproxVectorBoxScanViolationIndex` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4997`
      · `reluApproxBoxScanCopyRows` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2551`  _(also used by 6: reluApproxBoxScanLoadFeatureMatrix, reluApproxBoxScanAccFeatureMatrix, reluApproxBoxScanLoadFeatures_exact, …)_
      ◆ `reluApproxVectorBoxScanPositiveIndex` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5002`
      ◆ `reluApproxVectorBoxScanNegativeIndex` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5007`
    ◆ `reluApproxVectorBoxScanAccFeatureMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5131`  _(also used by 3: reluApproxVectorBoxScanFeatureSchedule, reluApproxVectorBoxScanRecursion_even, reluApproxFineSelectionFeatureSchedule)_
    ◆ `reluApproxVectorBoxScanLoadUpdateMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4806`  _(also used by 3: reluApproxVectorBoxScanUpdateSchedule, reluApproxVectorBoxScanRecursion_even, reluApproxFineSelectionUpdateSchedule)_
    ◆ `reluApproxVectorBoxScanAffineLoadFeatureMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4675`  _(also used by 1: reluApproxFineSelectionFeatureSchedule)_
    ◆ `reluApproxVectorBoxScanAffineLoadFeatureBias` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4688`  _(also used by 1: reluApproxFineSelectionFeatureBiasSchedule)_
    ◆ `reluApproxVectorBoxScanState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4467`  _(also used by 16: reluApproxVectorBoxScanInput_exact, reluApproxVectorBoxScanRecursion_even, exists_reluApproxVectorBoxScanNet, …)_
  · `reluApproxFineSelectionCycle` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5563`  _(also used by 2: reluApproxFineSelectionSchedule_exact, reluApproxFineRoundSchedule_floor_exact)_
  ◆ `reluApproxTaylorPayloadState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3276`  _(also used by 17: reluApproxTaylorScanStateValue_equiv_machineWithWork, reluApproxVectorBoxScanState_fineMachineEquiv, reluApproxFineRoundSchedule_floor_exact, …)_
  ◆ `reluApproxSelectedTaylorState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3472`  _(also used by 18: reluApproxTaylorEvaluationReadMatrix_exact, reluApproxVectorBoxScanState_fineMachineEquiv, reluApproxFineRoundSchedule_floor_exact, …)_
    ◆ `ReLUApproxFineMachineState` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3678`  _(also used by 6: reluApproxFineTaylorTailRegister, ReLUApproxFineTaylorFeature, reluApproxFineTaylorFeatureSchedule, …)_
      ◆ `ReLUApproxFineScanState` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3583`
    ◆ `reluApproxFineMachineEquivScanState` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3686`  _(also used by 1: reluApproxVectorBoxScanState_fineMachineEquiv)_
          · `reluApproxFineAccumulatorPairEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3587`
        · `reluApproxFineScanWorkEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3595`
      · `reluApproxFineAccumulatorWorkEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3602`
    · `reluApproxFineScanStateEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3613`
  · `reluApproxFineMachineEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3711`  _(also used by 18: reluApproxTaylorEvaluationReadMatrix, reluApproxTaylorEvaluationReadMatrix_exact, reluApproxNormalizedTaylorEvaluationReadMatrix_exact, …)_
    · `reluApproxTaylorMachineState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2376`  _(also used by 6: reluApproxTaylorMachineDigitRecursionFrom_exact, reluApproxTaylorMachineMacroRecursionFrom_exact, reluApproxTaylorMachineWithWorkState, …)_
  · `reluApproxFineMachineStateValue` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3720`  _(also used by 11: reluApproxTaylorEvaluationReadMatrix_exact, reluApproxNormalizedTaylorEvaluationReadMatrix_exact, reluApproxSelectedDifferenceReadMatrix_exact, …)_
      · `reluApproxBoxViolation` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2005`  _(also used by 9: reluApproxBoxViolation_nonneg, abs_reluApproxBoxGate_le_abs, reluApproxBoxGate_nonneg_of_nonneg, …)_
    ◆ `reluApproxBoxGate` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2012`  _(also used by 21: abs_reluApproxBoxGate_le_abs, reluApproxBoxGate_nonneg_of_nonneg, reluApproxBoxGate_le_of_nonneg, …)_
  · `reluApproxFineSelectedCenterStep` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3528`  _(also used by 5: reluApproxFineRoundSchedule_floor_exact, reluApproxFineRoundSchedule_digit_exact, reluApproxFineSelectedCenterRecursion, …)_
  · `reluApproxFineSelectedCoefficientStep` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3535`  _(also used by 5: reluApproxFineRoundSchedule_floor_exact, reluApproxFineRoundSchedule_digit_exact, reluApproxFineSelectedCoefficientRecursion, …)_
      · `reluApproxFineSelectionPayload` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3511`
    · `reluApproxFineSelectionAccumulator` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3518`
        ★ `reluApproxVectorBoxScanCoordinateRow_dot` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5022`
      ★ `reluApproxVectorBoxScanCenteredLowerArg_exact` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5061`
      ★ `reluApproxVectorBoxScanCenteredUpperArg_exact` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5080`
          ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 37: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
        ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 224: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
      ★ `reluApproxVectorBoxScanAccumulatorPayloadArg_exact` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5099`
      ★ `reluApproxFineSelectionPayloadFin_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5541`
            · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 14: reluApprox_sum_signedEncode, reluApproxSignedAffineInputLayer_reluApply, reluApproxSignedAffineTransitionLayer_reluApply, …)_
          · `reluApproxVectorBoxScanAffineLoadFeatures` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4698`
        ★ `reluApproxVectorBoxScanAffineLoadFeatures_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4717`
          · `reluApproxVectorBoxScanLoadedState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4475`
          · `reluApproxVectorBoxScanLoadFeatures` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4541`  _(also used by 1: reluApproxVectorBoxScanLoadFeatures_exact)_
            ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 15: reluApprox_sum_signedEncode, reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, …)_
            ★ `reluApproxVectorBoxScanDecodeRow_dot` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4495`
          ★ `reluApproxVectorBoxScanLoadUpdate_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4830`  _(also used by 1: reluApproxVectorBoxScanRecursion_even)_
        ★ `reluApproxVectorBoxScanAffineLoadUpdate_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4933`
          · `reluApproxVectorBoxScanAccFeatures` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5148`
        ★ `reluApproxVectorBoxScanAccFeatures_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5189`  _(also used by 1: reluApproxVectorBoxScanRecursion_even)_
          ★ `reluApproxVectorBoxScanDecodeRow_dot_accFeatures` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5271`
          ★ `reluApproxVectorBoxScanAccUpdateRow_dot` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5293`
        ★ `reluApproxVectorBoxScanAccUpdate_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5381`  _(also used by 1: reluApproxVectorBoxScanRecursion_even)_
      ★ `reluApproxVectorBoxScanAffineCycle_exact` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5431`
    ★ `reluApproxFineSelectionCycle_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5667`
    · `reluApproxFineScanStateValue` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3620`  _(also used by 1: reluApproxVectorBoxScanState_fineMachineEquiv)_
    ★ `reluApproxVectorBoxScanState_fineEquiv` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3630`  _(also used by 1: reluApproxVectorBoxScanState_fineMachineEquiv)_
    ★ `reluApproxFineSelectionAccumulator_state` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3545`
    ★ `reluApproxFineScanStateValue_equiv_machine` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5466`  _(also used by 1: reluApproxVectorBoxScanState_fineMachineEquiv)_
  ★ `reluApproxFineSelectionCycle_machine_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5731`  _(also used by 1: reluApproxFineRoundSchedule_floor_exact)_
    ★ `reluApproxFineMachineStateValue_eq_sumElim` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5450`
    ★ `reluApproxParallelFloorDigitState_withPersistentWork` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5807`  _(also used by 1: reluApproxParallelFloorDigitRecursionFrom_withPersistentWork)_
    ★ `reluApproxTaylorMachineDigitState_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2415`  _(also used by 1: reluApproxTaylorMachineDigitRecursionFrom_exact)_
  ★ `reluApproxTaylorMachineDigitState_withFineRegisters_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5839`  _(also used by 1: reluApproxFineRoundSchedule_digit_exact)_
★ `reluApproxFineSelection_then_TaylorDigit_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5880` **← headline**

> Closure has 96 declarations — diagram omitted (cap 60).
