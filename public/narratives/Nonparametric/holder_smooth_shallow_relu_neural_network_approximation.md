# Proof narrative — holder_smooth_shallow_relu_neural_network_approximation

Root: **holder_smooth_shallow_relu_neural_network_approximation** (theorem) `Statlib/Nonparametric/Approximation/ShallowReLUApproximation.lean:272` · topic `Nonparametric`
Closure: 533 declarations across 9 files. Generated from `proof_graph.json` — no files were moved.

Reading order (foundations first, headline last):

  ◆ `fullyConnectedReLUParameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:70`  _(also used by 105: exists_fullyConnectedReLUNet_unitInterval_square_approx, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
    ◆ `FunctionClass` — abbrev · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:16`  _(also used by 22: holder_class_approximation_error_le_of_net_member, kernel_smoother_classApproximationError_le_of_holder_bias_member, kernel_smoother_classApproximationError_le_of_holder_bias_rate, …)_
    ◆ `IsHolderFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:44`  _(also used by 27: holder_net_sup_approximation_bound, holder_net_integrated_squared_error_bound, holder_class_approximation_error_le_of_net_member, …)_
    ◆ `IsHolderSmoothFunction` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:77`  _(also used by 4: holderSmoothBall_unitCube_LW2_rate_from_box_selector_general_scale_schedule, reluApprox_normalized_directional_taylor_remainder_bound, unit_cube_bspline_zero_order_holder_projection_rate_of_support_node, …)_
    ◆ `holderBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:64`  _(also used by 14: holder_ball_class_approximation_error_self_le_zero, selector_indicator_uniform_sieve_holder_approximation_bound, exists_selector_indicator_sieve_holder_approximation_bound_of_finite_net, …)_
  ◆ `holderSmoothBall` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:90`  _(also used by 97: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_depth_bound, …)_
        ◆ `bias` — noncomputable def · `Statlib/Nonparametric/Vocabulary/Estimator.lean:28`  _(also used by 69: exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, exists_fullyConnectedReLUNet_coordinate_mul_approx_on_box, …)_
      ▣ `DenseLayer` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:23`  _(also used by 10: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_product_of_depth_one_approximants_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
    ◆ `parameterCount` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:39`  _(also used by 52: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
    ▣ `FullyConnectedReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:167`  _(also used by 73: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
      ▣ `OneHiddenReLUNet` — structure · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:47`  _(also used by 6: parameterCount, toFullyConnected, unitIntervalSquareReLUHingeNet, …)_
      ◆ `relu` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:15`  _(also used by 76: squareReLUHingeInterpolant_error_le_of_mem_cell, unitIntervalSquareReLUHingeNet_realize, exists_fullyConnectedReLUNet_interval_square_approx, …)_
    ◆ `apply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:30`  _(also used by 158: dyadic_piecewise_affine_hierarchical_decomposition, unit_cube_grid_finite_measurable_cover, mixedCenteredDifference_le_of_memCubeHolder_step_13, …)_
  ◆ `realize` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:55`  _(also used by 78: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `reluNetworkClass` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:219`  _(also used by 83: reluNetworkClass_classApproximationError_le_of_pointwise_candidate, reluNetworkClass_classApproximationError_le_of_candidate_ise, reluNetworkClass_classApproximationError_le_of_exists_pointwise, …)_
  ◆ `unitCubeSet` — def · `Statlib/Nonparametric/Vocabulary/FunctionClasses.lean:52`  _(also used by 23: reluApprox_singleCoarseBlock_evaluator_from_product_local_errors, reluApprox_coarseBlock_evaluator_from_local_tent_product_gadgets, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, …)_
  ◆ `shallowReLUResolutionRate` — noncomputable def · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30698`  _(also used by 20: reluApprox_blockDeltaSum_rate_from_component_rates, reluApprox_common_block_witnesses_from_evaluator_errors_and_component_rates, reluApprox_blockwiseFineGrid_hstate_from_variable_block_witnesses, …)_
    ◆ `finiteLinearCombination` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:438`  _(also used by 42: exists_fullyConnectedReLUNet_finite_linear_combination_approx, exists_fullyConnectedReLUNet_finite_quadratic_polynomial_approx_on_box, exists_fullyConnectedReLUNet_finite_centered_monomial_polynomial_approx_on_box, …)_
          ★ `isHolderSmoothFunction_taylor_remainder_bound_on_box` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:2867`
        ★ `holderSmoothBall_taylor_remainder_bound_on_box` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:3063`  _(also used by 4: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box, finite_holderSmooth_local_table_reluNetworkClass_active_cell_error_and_domain_output_bound, …)_
        ★ `taylor_polynomial_as_finite_centered_coordinate_polynomial` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:4667`  _(also used by 6: exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box, exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box_with_size_bound, exists_fullyConnectedReLUNet_taylor_polynomial_approx_on_centered_box_with_depth_bound, …)_
      ★ `holderSmoothBall_finite_centered_coordinate_polynomial_error_on_norm_ball` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:4804`  _(also used by 8: exists_fullyConnectedReLUNet_holderSmooth_local_approx_on_centered_box_with_depth_bound, exists_reluNetworkClass_holderSmooth_local_approx_on_centered_box_with_symbolic_budget, finite_holderSmooth_local_table_reluNetworkClass_active_cell_error_bound, …)_
        · `succAbove_predAbove_zero` — private lemma · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:11646`
      · `iteratedFDeriv_perm_symm` — private lemma · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:11652`
    ★ `holderSmoothBall_taylor_coefficients_admit_uniform_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:12100`  _(also used by 1: holderSmoothBall_unitCube_taylor_coefficients_admit_uniform_bound)_
    ◆ `TaylorMultiindex` — abbrev · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:384`  _(also used by 42: reluApprox_selection_accumulator_recursion_selects_active_fine_cell, reluApprox_serial_stateBlock_hstate_from_block_errors, reluApproxWeightedTaylorSum, …)_
        ◆ `weightedTaylorDepthFactor` — abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5296`
      ◆ `reluApproxPhaseShiftedRawDepthFactor` — private abbrev · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:2282`
    ◆ `twoScalePhaseDepthFactor` — abbrev · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:3004`
      ◆ `reluApproxVectorBoxScanStateSize` — def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4458`  _(also used by 8: exists_reluApproxVectorBoxScanNet, reluApproxVectorBoxScan_then_floorAffine, reluApproxVectorBoxScan_then_floorAffine_of_unique, …)_
          ◆ `ReLUApproxTaylorPayload` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3098`  _(also used by 10: ReLUApproxTaylorScanState, reluApproxTaylorPayloadEquivFin, reluApproxTaylorPayloadPairEquivFin, …)_
          ◆ `ReLUApproxSelectedTaylorRegisters` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3468`  _(also used by 1: reluApproxFineSelection_then_TaylorDigit_exact)_
      ◆ `ReLUApproxFineAccumulator` — abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3481`  _(also used by 7: reluApproxSelectedDifferenceReadMatrix, reluApproxFineCurrentCenterIndex_exact, reluApproxCoarseFineProgram_boundaryCheck_readout_of_unique, …)_
        ◆ `ReLUApproxCoarseFineStateSize` — abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7602`  _(also used by 4: reluApproxCoarseFineProgram_boundaryCheck_readout_of_unique, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize, exists_reluApproxCoarseFineNormalizedEvaluatorNet_error_of_unique, …)_
      ◆ `reluApproxVectorBoxScanFeatureSize` — def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4462`  _(also used by 4: exists_reluApproxVectorBoxScanNet, exists_reluApproxVectorBoxScan_then_floorAffineNet, exists_reluApproxVectorBoxScan_then_parallelFloorNet, …)_
      ◆ `fineTaylorFeatureSize` — def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5938`  _(also used by 1: exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNet_exactDepth)_
        ◆ `ReLUApproxCoarseFineFeatureSize` — abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7607`
            ◆ `centeredMonomialFixedWidthBound` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:115`  _(also used by 2: exists_reluNetworkClass_centered_monomial_fixed_width_depth_rate_from_mul_gadget, exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_uniform_coeff_bound_from_mul_gadget)_
          ◆ `finiteCenteredMonomialPolynomialFixedWidthBound` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:124`  _(also used by 13: exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_from_mul_gadget, exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_uniform_coeff_bound_from_mul_gadget, finite_holderSmooth_local_table_reluNetworkClass_fixed_width_active_cell_error_and_domain_output_bound_from_mul_gadget, …)_
      ◆ `reluApproxTaylorEvaluationDegree` — def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3754`  _(also used by 2: exists_reluNetworkClass_taylorEvaluation_fixed_width_rate, exists_fullyConnectedReLUNet_taylorEvaluation_fixed_width_rate)_
        ◆ `weightedTaylorWidthBound` — abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5303`
      · `reluApproxPhaseShiftedRawWidthBound` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:2286`
      · `reluApproxPhaseShiftedFineWidthBound` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:2995`
    ◆ `twoScalePhaseWidthBound` — noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:3008`
        · `reluApproxPhaseShiftedPolynomialInputRadius` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:2225`
            ◆ `centeredMonomialFixedWidthApproxError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:94`  _(also used by 13: exists_reluNetworkClass_centered_monomial_fixed_width_depth_rate_from_mul_gadget, exists_centeredMonomialFixedWidthApproxError_unit_radius_sigma_sum_le, exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_uniform_coeff_bound_from_mul_gadget, …)_
        ◆ `finiteCenteredMonomialPolynomialFixedWidthApproxError` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:130`  _(also used by 2: exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_from_mul_gadget, exists_reluNetworkClass_taylorEvaluation_fixed_width_rate)_
            ★ `exists_centeredMonomialFixedWidthApproxError_linear_mul_error_bound` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:684`
          ★ `exists_finiteCenteredMonomialPolynomialFixedWidthApproxError_linear_mul_error_bound` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:762`  _(also used by 1: exists_reluNetworkClass_taylorEvaluation_fixed_width_rate)_
        · `reluApproxPhaseShiftedPolynomialErrorConstant` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:2231`
        ◆ `tentProductRateConstant` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:4558`  _(also used by 1: exists_reluNetworkClass_taylorInputTentWeight_fixed_width_rate)_
      · `reluApproxPhaseShiftedRawRateConstant` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:2262`
    ◆ `twoScalePhaseRateConstant` — noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:3015`
        ★ `reluApproxPhaseShiftedPolynomialErrorConstant_nonneg` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:2239`
        ★ `tentProductRateConstant_nonneg` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:4565`
      ★ `reluApproxPhaseShiftedRawRateConstant_nonneg` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:2271`
    ★ `twoScalePhaseRateConstant_nonneg` — theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:3024`
    ★ `exists_reluApprox_serpentine_fineGrid_equiv` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:33245`  _(also used by 2: exists_unitCube_twoScale_serpentine_tent_layout, exists_unitCube_canonicalTwoScale_serpentine_tent_layout)_
      ◆ `coordinateTentReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:339`  _(also used by 8: coordinateTentReLUNet_realize, exists_reluNetworkClass_axisAlignedBoxTentWeight_approx_with_size_bound, exists_reluNetworkClass_holderSmooth_axisAligned_tent_partition_approximation_on_domain_bound, …)_
    ◆ `axisAlignedBoxTentWeight` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:379`  _(also used by 43: axisAlignedBoxTentWeight_partition_pointwise_approximation_error_bound, exists_reluNetworkClass_axisAlignedBoxTentWeight_approx_with_size_bound, finite_axisAligned_tent_weighted_local_reluNetworkClass_global_error_bound, …)_
    ◆ `twoScaleShiftedCenter` — noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:236`  _(also used by 4: exists_twoScaleShiftedCenter_near, exists_reluApproxPhaseShiftedFineCell_safe, exists_reluApproxPhaseShiftedFinePathData, …)_
    ◆ `twoScaleShiftedScale` — noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:289`  _(also used by 1: reluApproxPhaseShifted_phase_robust_approximation_error)_
        ◆ `ReLUApproxTaylorEvaluationInput` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3735`  _(also used by 6: exists_reluNetworkClass_taylorEvaluation_fixed_width_rate, exists_fullyConnectedReLUNet_taylorEvaluation_fixed_width_rate, exists_reluNetworkClass_taylorInputTentWeight_fixed_width_rate, …)_
      ◆ `reluApproxTaylorEvaluationInputEquivFin` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3739`  _(also used by 3: reluApproxSelectedDifferenceReadMatrix, reluApproxSelectedDifferenceReadMatrix_exact, exists_reluNetworkClass_taylorInputTentWeight_fixed_width_rate)_
        ◆ `reluApproxTaylorEvaluationInputValue` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3746`  _(also used by 4: exists_fullyConnectedReLUNet_taylorEvaluation_fixed_width_rate, exists_reluNetworkClass_taylorInputTentWeight_fixed_width_rate, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize, …)_
      ◆ `reluApproxNormalizedTaylorEvaluationInputValue` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3872`  _(also used by 1: exists_reluApproxCoarseFineNormalizedEvaluatorNet_error_of_unique)_
      ★ `abs_twoScaleShiftedCenter_le_two` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:245`
      ◆ `reluApproxTaylorEvaluationCoord` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3757`  _(also used by 2: exists_reluNetworkClass_taylorEvaluation_fixed_width_rate, exists_fullyConnectedReLUNet_taylorEvaluation_fixed_width_rate)_
      ★ `abs_reluApproxTaylorEvaluation_sum_le` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:4234`
      ★ `reluApproxTaylorEvaluation_monomial_identity` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:4220`  _(also used by 1: exists_fullyConnectedReLUNet_taylorEvaluation_fixed_width_rate)_
        · `reluApproxPhaseShiftedCoarseLower` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:641`  _(also used by 2: exists_reluApproxPhaseShiftedCoarseFineCells_safe, exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNet_exactDepth)_
        · `reluApproxPhaseShiftedCoarseUpper` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:648`  _(also used by 2: exists_reluApproxPhaseShiftedCoarseFineCells_safe, exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNet_exactDepth)_
        · `reluApproxPhaseShiftedFineLower` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:362`  _(also used by 4: exists_reluApproxPhaseShiftedFineCell_safe, exists_reluApproxPhaseShiftedCoarseFineCells_safe, exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNet_exactDepth, …)_
        · `reluApproxPhaseShiftedFineUpper` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:368`  _(also used by 4: exists_reluApproxPhaseShiftedFineCell_safe, exists_reluApproxPhaseShiftedCoarseFineCells_safe, exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNet_exactDepth, …)_
        ◆ `reluApproxCoordinateStep` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:416`  _(also used by 2: exists_reluApproxCanonicalCommonFinePathData, exists_reluApproxPhaseShiftedFinePathData)_
            · `reluApproxFrozenCenterPath` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1086`
          ★ `exists_reluApproxFrozenCenterPathData` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1096`  _(also used by 2: exists_reluApproxCanonicalCommonFinePathData, exists_reluApproxPhaseShiftedFinePathData)_
          ★ `twoScaleShiftedCenter_fine_adjacent` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:733`  _(also used by 1: exists_reluApproxPhaseShiftedFinePathData)_
        ★ `exists_reluApproxPhaseShiftedCommonFinePathData` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:856`
        ◆ `reluApproxTaylorDirections` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:260`  _(also used by 1: reluApproxNormalizedTaylorCoefficient)_
        ◆ `reluApproxRawTaylorCoefficient` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:452`
        ◆ `reluApproxExactTaylorState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:973`
            ◆ `reluApproxTaylorExtension` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:328`
            · `reluApproxTaylorTransport` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:393`
        ◆ `reluApproxTaylorPathTransport` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:979`
        ◆ `reluApproxCorrectedAffineRecursion` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:869`
        ◆ `reluApproxTaylorResidualScale` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:531`  _(also used by 2: reluApprox_normalized_rawTaylor_residual_bound, exists_reluApprox_degreeProfiled_correction_code)_
        ◆ `reluApproxCanonicalTaylorState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:985`
          · `reluApproxCanonicalTaylorResidual` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:995`
          ◆ `ReLUApproxTaylorCorrectionCodeSpec` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:773`  _(also used by 1: exists_reluApprox_degreeProfiled_correction_code)_
          · `reluApproxCorrectedAffineCorrection` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:881`
        ★ `reluApproxTaylorResidualScale_pos` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:535`  _(also used by 2: reluApprox_normalized_rawTaylor_residual_bound, exists_reluApprox_degreeProfiled_correction_code)_
            ★ `reluApprox_correctedAffineRecursion_tracks_target` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:824`
          ★ `reluApproxCorrectedAffineRecursion_succ` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:889`
          ★ `reluApproxCorrectedAffineCorrection_rounds` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:900`
        ★ `reluApproxCorrectedAffineRecursion_tracks_target` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:934`
            ◆ `fixedDirectionalDerivative` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:16`  _(also used by 2: reluApproxDirectionalTaylorPredictor, reluApprox_normalized_directional_taylor_remainder_bound)_
            · `reluApproxDirectionalTaylorPredictorRaw` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:287`
            ★ `fixedDirectionalDerivative_eq_iteratedFDeriv` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:23`
            ★ `fixedDirectionalDerivative_contDiff` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:75`
            ◆ `fixedDirectionAppend` — def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:44`
            ★ `fixedDirectionalDerivative_comp` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:50`
            ★ `fixedDirectionalDerivative_iteratedFDeriv` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:94`
            ★ `fixedDirectionAppend_left` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:108`
            ★ `fixedDirectionAppend_right` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:120`
            ★ `fixedDirectionAppend_prod_norm` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:130`
            ★ `norm_iteratedFDeriv_fixedDirectionalDerivative_sub_le` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:150`
            ★ `fixedDirectionalDerivative_isHolderSmooth` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:181`
            ★ `fixedDirectionalDerivative_taylor_remainder_bound_on_box` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:242`  _(also used by 1: reluApprox_normalized_directional_taylor_remainder_bound)_
            ★ `reluApprox_directional_taylor_remainder_bound_raw` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:295`
            ★ `reluApproxTaylorTransport_sum` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:400`
            ★ `reluApproxTaylorExtension_left` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:338`
            ★ `reluApproxTaylorExtension_right` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:354`
            ★ `reluApproxTaylorDirections_extension` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:370`
            ★ `reluApproxCoordinateStep_eq_smul` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:420`
            ★ `iteratedFDeriv_coordinateStep` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:435`
            ★ `reluApprox_rawTaylorPredictor_eq_transport` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:457`
            ★ `reluApprox_rawTaylorTransport_residual_bound` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:498`
            ★ `isHolderSmoothFunction_contDiff` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:952`
            ★ `reluApproxTaylorResidualScale_transport_term` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:545`
            ★ `reluApproxTaylorTransport_error_le_exp` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:588`
            ★ `reluApprox_approximateTaylorTransport_residual_bound` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:674`
          ★ `reluApproxCanonicalTaylorResidual_normalized_bound` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1007`
          ★ `exists_reluApprox_bounded_correction_code` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:33046`  _(also used by 1: exists_reluApprox_degreeProfiled_correction_code)_
          ★ `reluApprox_integerCorrection_unique` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1059`
        ★ `exists_reluApproxCanonicalTaylorCorrectionCode` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1253`
        ★ `exists_reluApproxDecoderScale_for_finiteTail` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2873`
        ◆ `reluApproxFiniteBaseTail` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1310`  _(also used by 2: reluApproxFiniteBaseTail_sentinel_zero, reluApproxTaylorMachineMacroRecursionFrom_exact)_
        ◆ `reluApproxSentinelDigit` — def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2624`  _(also used by 2: reluApproxFiniteBaseTail_sentinel_zero, reluApproxTaylorMachineMacroRecursionFrom_exact)_
          ◆ `reluStepFunctionApprox` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:239`
        ◆ `truncatedFloorReLUFunction` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:244`  _(also used by 26: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, finite_twoScale_taylor_coefficient_table_gap_decoder_network_code_package, …)_
        ◆ `reluApproxTaylorTailRecursion` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2558`  _(also used by 6: reluApproxTaylorMachineDigitRecursionFrom_exact, reluApproxTaylorMachineMacroRecursionFrom_exact, reluApproxCoarseFineProgram_boundaryCheck_readout_of_unique, …)_
            ★ `reluApproxFiniteBaseTail_succ` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1315`
            ★ `reluApproxTaylorTailRecursion_eq_finiteBaseTail` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2630`
          ★ `reluApproxTaylorTailRecursion_base_eq_digit_add_tail` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2670`  _(also used by 1: reluApproxTaylorMachineMacroRecursionFrom_exact)_
            ◆ `awayFromFiniteIntegerGrid` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:249`  _(also used by 18: finite_bounded_real_table_gap_base_code, truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, …)_
          ◆ `reluVec` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:19`  _(also used by 19: exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, exists_fullyConnectedReLUNet_linear_combination_two, …)_
          ◆ `reluApply` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:34`  _(also used by 23: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
          ◆ `hiddenState` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:182`  _(also used by 27: fullyConnectedReLUNet_hiddenState_follows_prescribed_relu_layer_recursion, exists_fullyConnectedReLUNet_interval_square_approx, exists_fullyConnectedReLUNet_mul_approx_on_box, …)_
            ★ `truncatedFloorReLUFunction_reluNetworkClass_and_eq_floor_on_away_integer_grid` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:24681`  _(also used by 6: truncatedFloorReLUFunction_base_digit_decoder_exact_on_gap_code, finite_bounded_real_table_gap_decoder_network_code_package, reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, …)_
          ★ `reluApprox_recursiveBaseTail_floorDigit_exact_on_gap` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:30119`  _(also used by 5: reluApproxFloorAffineMacro_eq_of_bounded_baseTail, reluApproxFloorAffineRecursion_eq_digit_of_bounded_baseTail, reluApproxFloorAffineRecursionFrom_eq_digit_of_bounded_baseTail, …)_
        ★ `reluApproxTaylorTailRecursion_floor_exact` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2697`
        ◆ `reluApproxTaylorCoefficientRecursion` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2468`  _(also used by 6: reluApproxTaylorMachineDigitRecursionFrom_exact, reluApproxTaylorMachineMacroRecursionFrom_exact, reluApproxCoarseFineProgram_boundaryCheck_readout_of_unique, …)_
        ◆ `reluApproxTaylorCenterRecursion` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2458`  _(also used by 6: reluApproxTaylorMachineDigitRecursionFrom_exact, reluApproxTaylorMachineMacroRecursionFrom_exact, reluApproxCoarseFineProgram_boundaryCheck_readout_of_unique, …)_
        ★ `reluApproxTaylorCenterRecursion_eq_path` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2503`
        ★ `reluApproxTaylorCoefficientRecursion_eq_canonical` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2528`
        ◆ `reluApproxTaylorPayloadState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3276`  _(also used by 6: reluApproxTaylorScanStateValue_equiv_machineWithWork, reluApproxFineSelection_then_TaylorDigit_exact, reluApproxCoarseFineProgram_boundaryCheck_readout_of_unique, …)_
        ◆ `reluApproxSelectedTaylorState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3472`  _(also used by 5: reluApproxFineSelection_then_TaylorDigit_exact, reluApproxCoarseFineProgram_boundaryCheck_readout_of_unique, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize, …)_
        ★ `reluApproxPhaseShiftedPolynomialErrorConstant_bound` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:2248`
            · `reluApproxSquareNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:122`  _(also used by 1: exists_reluNetworkClass_unitInterval_square_fixed_width_exponential_depth_rate)_
            ◆ `FullyConnectedReLUNet.precomposeScalarAffine` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:317`
            · `reluApproxMulAffineCoeff` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:384`
            · `reluApproxMulSquareInput` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:390`
            ★ `reluApproxMulSquareInput_mem_unitInterval` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:397`
            · `reluApproxTent` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:13`
            · `reluApproxTentIter` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:58`
            · `reluApproxSquareApprox` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:63`
            ★ `reluApproxTent_eq_left` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:16`
            ★ `reluApproxTent_eq_right` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:24`
            ★ `reluApproxTent_mem_unitInterval` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:33`
            ★ `reluApproxTentIter_mem_unitInterval` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:69`
            ★ `reluApproxTent_square_error_identity` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:44`
            ★ `reluApproxSquareApprox_error_identity` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:77`
            ★ `reluApproxSquareApprox_error_le` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:105`  _(also used by 1: exists_reluNetworkClass_unitInterval_square_fixed_width_exponential_depth_rate)_
            ★ `FullyConnectedReLUNet.precomposeScalarAffine_input_reluApply` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:329`
            ★ `FullyConnectedReLUNet.precomposeScalarAffine_hiddenState` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:351`
            ★ `FullyConnectedReLUNet.precomposeScalarAffine_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:368`
            ★ `reluApproxSquareNet_state` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:149`
            ★ `reluApproxSquareNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:285`  _(also used by 1: exists_reluNetworkClass_unitInterval_square_fixed_width_exponential_depth_rate)_
    ★ `finite_linear_combination_reluNetworkClass_serial_fixed_width_network_witness_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:20624`
            ★ `finite_linear_combination_reluNetworkClass_serial_fixed_width_explicit_depth_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:22617`  _(also used by 9: finite_axisAligned_tent_weighted_local_reluNetworkClass_serial_fixed_width_explicit_depth_global_error_bound, finite_axisAlignedBoxIndicatorRamp_selector_reluNetworkClass_serial_fixed_width_global_error_bound, twoScale_decoded_taylor_blockwise_serial_global_error_bound, …)_
            · `reluApproxMulPolarizationCoeff` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:394`
            ★ `reluApproxMul_polarization_identity` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:425`
            ★ `exists_reluNetworkClass_mul_fixed_width_exponential_depth_rate_on_box` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:438`  _(also used by 1: exists_reluNetworkClass_mul_fixed_width_rate_on_box)_
            ★ `reluApprox_exponential_refinement_le_rate` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:529`  _(also used by 1: exists_reluNetworkClass_mul_fixed_width_rate_on_box)_
            ★ `reluApprox_quarter_pow_le_nat_rpow_neg_two` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:588`
            ★ `exists_reluNetworkClass_mul_fixed_width_rate_scaled_family` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:615`  _(also used by 1: exists_reluNetworkClass_taylorEvaluation_fixed_width_rate)_
            ★ `exists_reluNetworkClass_product_two_fixed_width_from_mul_gadget_depth_sum_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:16756`  _(also used by 3: exists_reluNetworkClass_axisAlignedBoxTentWeight_fixed_width_depth_rate_from_mul_gadget, finite_axisAligned_tent_weighted_local_products_fixed_width_depth_sum_bound, finite_axisAlignedBoxIndicatorRamp_local_products_fixed_width_depth_sum_bound)_
            ★ `exists_reluNetworkClass_centered_monomial_fixed_width_depth_rate_from_mul_gadget_explicit` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:22948`  _(also used by 1: exists_reluNetworkClass_centered_monomial_fixed_width_depth_rate_from_mul_gadget)_
            ★ `exists_fullyConnectedReLUNet_finite_linear_combination_same_depth_approx` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:6779`
            ★ `finite_linear_combination_same_depth_reluNetworkClass_approximation_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:7999`  _(also used by 1: finite_axisAligned_tent_weighted_local_reluNetworkClass_global_error_bound)_
            ★ `finite_linear_combination_reluNetworkClass_approximation_bound_from_class_members` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:8611`  _(also used by 4: exists_reluNetworkClass_holderSmooth_axisAligned_tent_partition_approximation_on_domain_bound, exists_reluNetworkClass_axisAligned_tent_partition_approximation_from_bounded_local_table_on_domain, exists_reluNetworkClass_mul_fixed_width_depth_rate_on_box, …)_
            ★ `exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_from_mul_gadget_explicit` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:23499`  _(also used by 2: exists_reluNetworkClass_finite_centered_monomial_polynomial_fixed_width_depth_rate_from_mul_gadget, exists_reluNetworkClass_taylorEvaluation_fixed_width_rate)_
            ★ `exists_reluNetworkClass_taylorEvaluation_fixed_width_rate_of_error_bound` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:4279`
            ◆ `coordinateTentReLUParameterBound` — def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:375`  _(also used by 1: exists_reluNetworkClass_axisAlignedBoxTentWeight_fixed_width_depth_rate_from_mul_gadget)_
            ◆ `coordinateTentReLUNet` — noncomputable def · `Statlib/Nonparametric/Vocabulary/NeuralNetwork.lean:346`  _(also used by 2: coordinateTentReLUNet_realize, exists_reluNetworkClass_axisAlignedBoxTentWeight_approx_with_size_bound)_
            ★ `coordinateTentReLUFunction_mem_reluNetworkClass_with_parameter_bound` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:7118`  _(also used by 1: exists_reluNetworkClass_axisAlignedBoxTentWeight_fixed_width_depth_rate_from_mul_gadget)_
            ★ `exists_reluNetworkClass_axisAlignedBoxTentWeight_fixed_width_rate` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:4579`
            · `reluApproxIdentityDenseLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1768`  _(also used by 1: reluApproxPersistentNetworkOutputAdd_exact)_
    ◆ `reluApproxPadDepth` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1804`
    ★ `reluApproxPadDepth_parameterCount` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1895`
    ★ `fullyConnectedReLUParameterCount_mono_width` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1900`
            ★ `reluApproxIdentityDenseLayer_apply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1772`
            ★ `reluApproxIdentityDenseLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1777`  _(also used by 1: reluApproxPersistentNetworkOutputAdd_exact)_
            ★ `fullyConnectedReLUNet_hiddenState_nonneg` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1790`  _(also used by 1: reluApproxPersistentNetworkOutputAdd_exact)_
            ★ `reluApproxPadDepth_hiddenState_stable` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1837`
            ★ `reluApproxPadDepth_hiddenState_original` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1823`
            ★ `reluApproxPadDepth_hiddenState_final` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1856`
    ★ `reluApproxPadDepth_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1886`
            ★ `exists_exactDepth_fullyConnectedReLUNet_of_mem_reluNetworkClass` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1918`
            ◆ `reluApproxFiniteAffineMap` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:876`  _(also used by 32: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxAffineRegisterRecursion, reluApproxSignedAffineRecursionNet_hiddenState, …)_
            ◆ `FullyConnectedReLUNet.precomposeAffine` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:884`
            ★ `FullyConnectedReLUNet.precomposeAffine_input_reluApply` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:897`
            ★ `FullyConnectedReLUNet.precomposeAffine_hiddenState` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:927`
            ★ `FullyConnectedReLUNet.precomposeAffine_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:945`
            ★ `exists_reluNetworkClass_coordinateReadTentWeight_fixed_width_rate` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:4904`  _(also used by 1: exists_reluNetworkClass_taylorInputTentWeight_fixed_width_rate)_
        ★ `axisAlignedBoxTentWeight_bounds_and_support` — theorem · `Statlib/Nonparametric/Approximation/NeuralNetworkAlgebra.lean:7140`  _(also used by 11: axisAlignedBoxTentWeight_partition_pointwise_approximation_error_bound, exists_reluNetworkClass_holderSmooth_axisAligned_tent_partition_approximation_on_domain_bound, exists_reluNetworkClass_axisAligned_tent_partition_approximation_from_bounded_local_table_on_domain, …)_
            ★ `exists_reluNetworkClass_weightedTaylorInput_fixed_width_rate` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5029`
          ★ `exists_fullyConnectedReLUNet_weightedTaylorInput_fixed_width_rate` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5231`
        ★ `exists_fullyConnectedReLUNet_weightedTaylorInput_fixed_width_rate_uniformResource` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5310`
          ▣ `ReLUApproxMacroProgram` — structure · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7450`  _(also used by 9: ReLUApproxMacroProgram.appendNetworkAdd, ReLUApproxMacroProgram.run_appendNetworkAdd, ReLUApproxMacroProgram.outputWeightAt, …)_
        ◆ `ReLUApproxCoarseFineStepCount` — abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7613`  _(also used by 2: reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_error_of_unique)_
          ◆ `reluApproxVectorBoxScanInputMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5472`  _(also used by 7: exists_reluApproxVectorBoxScanNet, reluApproxVectorBoxScan_then_floorAffine, reluApproxVectorBoxScan_then_floorAffine_of_unique, …)_
            · `reluApproxFeatureMatrixPadLeft` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5759`
            · `reluApproxFeatureMatrixPadRight` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5776`
          ◆ `reluApproxConcatFeatureSchedule` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5827`  _(also used by 8: reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, ReLUApproxMacroProgram.appendNetworkAdd, reluApproxVectorBoxScan_then_floorAffine, …)_
            · `reluApproxBoxScanCopyRows` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2551`  _(also used by 4: reluApproxBoxScanLoadFeatureMatrix, reluApproxBoxScanAccFeatureMatrix, reluApproxBoxScanLoadFeatures_exact, …)_
            · `reluApproxVectorBoxScanLoadFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4519`
            ◆ `reluApproxVectorBoxScanViolationIndex` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4997`
            ◆ `reluApproxVectorBoxScanPositiveIndex` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5002`
            ◆ `reluApproxVectorBoxScanNegativeIndex` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5007`
            ◆ `reluApproxVectorBoxScanAccFeatureMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5131`
            ◆ `reluApproxVectorBoxScanFeatureSchedule` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5503`  _(also used by 5: exists_reluApproxVectorBoxScanNet, reluApproxVectorBoxScan_then_floorAffine, reluApproxVectorBoxScan_then_floorAffine_of_unique, …)_
            ◆ `reluApproxVectorBoxScanAffineLoadFeatureMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4675`
            · `reluApproxVectorBoxScanCoordinateRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5017`
            ◆ `reluApproxVectorBoxScanAccumulatorIndex` — private def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5012`
            ◆ `reluApproxVectorBoxScanCenteredLowerArg` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5035`
            · `reluApproxFineAccumulatorEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3569`  _(also used by 1: reluApproxFineCurrentCenterIndex_exact)_
            ◆ `reluApproxFineCurrentCenterRegister` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3485`  _(also used by 1: reluApproxFineCurrentCenterIndex_exact)_
            · `reluApproxFineCurrentCenterIndex` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5520`  _(also used by 1: reluApproxFineCurrentCenterIndex_exact)_
            ◆ `reluApproxVectorBoxScanCenteredUpperArg` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5044`
            ◆ `reluApproxVectorBoxScanAccumulatorPayloadArg` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5054`
            ◆ `reluApproxFineCurrentCoefficientRegister` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3490`
            ◆ `reluApproxFineSelectionSource` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3497`
            · `reluApproxFineSelectionSourceFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5526`
            ◆ `reluApproxFineSelectionGain` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3505`
            · `reluApproxFineSelectionGainFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5534`
            · `reluApproxFineSelectionFeatureSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5593`
            ◆ `ReLUApproxTaylorMachineRegister` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2373`  _(also used by 2: reluApproxTaylorMachineMacroRecursionFrom_exact, ReLUApproxTaylorMachineWithWork)_
            ◆ `ReLUApproxFineScanWork` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3576`  _(also used by 1: reluApproxFineSelection_then_TaylorDigit_exact)_
            ◆ `ReLUApproxFineMachineState` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3678`
            · `reluApproxEquivFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2909`  _(also used by 1: exists_reluApproxVectorBoxScan_then_parallelFloorNet)_
            ◆ `ReLUApproxFineScanState` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3583`
            ◆ `reluApproxFineMachineEquivScanState` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3686`
            · `reluApproxFineAccumulatorPairEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3587`
            · `reluApproxFineScanWorkEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3595`
            · `reluApproxFineAccumulatorWorkEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3602`
            · `reluApproxFineScanStateEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3613`
          · `reluApproxFineMachineEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3711`  _(also used by 2: reluApproxSelectedDifferenceReadMatrix_exact, reluApproxFineSelection_then_TaylorDigit_exact)_
            ◆ `ReLUApproxParallelFloorFeature` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2089`  _(also used by 1: exists_reluApproxVectorBoxScan_then_parallelFloorNet)_
            ◆ `ReLUApproxFineTaylorFeature` — private abbrev · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5931`
            · `reluApproxFineTaylorFeatureEquivFin` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5945`
            · `reluApproxParallelFloorFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2093`  _(also used by 3: reluApproxParallelFloorMacroRecursionFrom, reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, exists_reluApproxVectorBoxScan_then_parallelFloorNet)_
            ◆ `reluApproxFineTaylorTailRegister` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5925`
            · `reluApproxFineTaylorFeatureSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5955`
            · `reluApproxFineRoundFeatureSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6099`
            · `reluApproxFineRoundsFeatureSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6346`
          · `reluApproxCoarseFineFeatureSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7617`  _(also used by 2: reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_error_of_unique)_
            · `reluApproxFeatureBiasPadLeft` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5765`
            · `reluApproxFeatureBiasPadRight` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5782`
          ◆ `reluApproxConcatFeatureBiasSchedule` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5835`  _(also used by 8: reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, ReLUApproxMacroProgram.appendNetworkAdd, reluApproxVectorBoxScan_then_floorAffine, …)_
            · `reluApproxVectorBoxScanLoadFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4531`
            ◆ `reluApproxVectorBoxScanFeatureBiasSchedule` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5514`  _(also used by 5: exists_reluApproxVectorBoxScanNet, reluApproxVectorBoxScan_then_floorAffine, reluApproxVectorBoxScan_then_floorAffine_of_unique, …)_
            ◆ `reluApproxVectorBoxScanAffineLoadFeatureBias` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4688`
            · `reluApproxFineSelectionFeatureBiasSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5614`
            · `reluApproxEquivFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2914`  _(also used by 1: exists_reluApproxVectorBoxScan_then_parallelFloorNet)_
            ◆ `reluApproxTruncatedFloorNet` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3134`  _(also used by 10: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailFeatureBias, reluApproxFloorTailUpdateMatrix, …)_
            · `reluApproxParallelFloorFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2102`  _(also used by 3: reluApproxParallelFloorMacroRecursionFrom, reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, exists_reluApproxVectorBoxScan_then_parallelFloorNet)_
            · `reluApproxFineTaylorFeatureBiasSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5969`
            · `reluApproxFineRoundFeatureBiasSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6112`
            · `reluApproxFineRoundsFeatureBiasSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6357`
          · `reluApproxCoarseFineFeatureBiasSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7627`  _(also used by 2: reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_error_of_unique)_
            · `reluApproxUpdateMatrixPadLeft` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5770`
            · `reluApproxUpdateMatrixPadRight` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5787`
          ◆ `reluApproxConcatUpdateSchedule` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5842`  _(also used by 9: reluApproxPersistentNetworkInstructionAddUpdateSchedule, reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, ReLUApproxMacroProgram.appendNetworkAdd, …)_
            · `reluApproxVectorBoxScanDecodeRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4485`
            ◆ `reluApproxVectorBoxScanLoadUpdateMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4806`
            · `reluApproxVectorBoxScanAccUpdateRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5164`
            ◆ `reluApproxVectorBoxScanAccUpdateMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5179`
            ◆ `reluApproxVectorBoxScanUpdateSchedule` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5527`  _(also used by 5: exists_reluApproxVectorBoxScanNet, reluApproxVectorBoxScan_then_floorAffine, reluApproxVectorBoxScan_then_floorAffine_of_unique, …)_
            · `reluApproxFineSelectionUpdateSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5625`
            · `reluApproxEquivUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2919`  _(also used by 1: exists_reluApproxVectorBoxScan_then_parallelFloorNet)_
            · `reluApproxParallelFloorUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2110`  _(also used by 3: reluApproxParallelFloorMacroRecursionFrom, reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, exists_reluApproxVectorBoxScan_then_parallelFloorNet)_
            · `reluApproxAffineMapWithPersistentWork` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5786`  _(also used by 4: reluApproxFineSelection_then_TaylorDigit_exact, reluApproxParallelFloorDigitRecursionFrom_withPersistentWork, reluApproxParallelFloorState_withPersistentWork, …)_
            · `reluApproxTaylorMachineMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2385`  _(also used by 3: reluApproxTaylorMachineDigitRecursionFrom_exact, reluApproxTaylorMachineMacroRecursionFrom_exact, reluApproxFineSelection_then_TaylorDigit_exact)_
            · `reluApproxDigitCoeffWithPersistentWork` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5800`  _(also used by 4: reluApproxFineSelection_then_TaylorDigit_exact, reluApproxParallelFloorDigitRecursionFrom_withPersistentWork, reluApproxParallelFloorState_withPersistentWork, …)_
            · `reluApproxTaylorMachineDigitCoeff` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2404`  _(also used by 3: reluApproxTaylorMachineDigitRecursionFrom_exact, reluApproxTaylorMachineMacroRecursionFrom_exact, reluApproxFineSelection_then_TaylorDigit_exact)_
            · `reluApproxFineTaylorUpdateSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5979`
            · `reluApproxFineRoundUpdateSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6123`
            · `reluApproxFineRoundsUpdateSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6366`
          · `reluApproxCoarseFineUpdateSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7639`  _(also used by 2: reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_error_of_unique)_
          ◆ `reluApproxConcatUpdateBiasSchedule` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5850`  _(also used by 9: reluApproxPersistentNetworkInstructionAddUpdateBiasSchedule, reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, ReLUApproxMacroProgram.appendNetworkAdd, …)_
            ◆ `reluApproxVectorBoxScanUpdateBiasSchedule` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5537`  _(also used by 5: exists_reluApproxVectorBoxScanNet, reluApproxVectorBoxScan_then_floorAffine, reluApproxVectorBoxScan_then_floorAffine_of_unique, …)_
            · `reluApproxFineSelectionUpdateBiasSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5639`
            · `reluApproxEquivUpdateBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2924`  _(also used by 1: exists_reluApproxVectorBoxScan_then_parallelFloorNet)_
            · `reluApproxBiasWithPersistentWork` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5794`  _(also used by 4: reluApproxFineSelection_then_TaylorDigit_exact, reluApproxParallelFloorDigitRecursionFrom_withPersistentWork, reluApproxParallelFloorState_withPersistentWork, …)_
            · `reluApproxTaylorMachineBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2396`  _(also used by 3: reluApproxTaylorMachineDigitRecursionFrom_exact, reluApproxTaylorMachineMacroRecursionFrom_exact, reluApproxFineSelection_then_TaylorDigit_exact)_
            · `reluApproxFineTaylorUpdateBiasSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6001`
            · `reluApproxFineRoundUpdateBiasSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6138`
            · `reluApproxFineRoundsUpdateBiasSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6379`
          · `reluApproxCoarseFineUpdateBiasSchedule` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7650`  _(also used by 2: reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_error_of_unique)_
        ◆ `reluApproxCoarseFineProgram` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7661`  _(also used by 2: reluApproxCoarseFineProgram_boundaryCheck_readout_of_unique, exists_reluApproxCoarseFineNormalizedEvaluatorNet_error_of_unique)_
          ◆ `reluApproxZeroTaylorMultiindex` — private def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6553`  _(also used by 1: reluApproxCoarseFineProgram_boundaryCheck_readout_of_unique)_
        ◆ `reluApproxFineSelectedUnitMassIndex` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6578`
          · `reluApproxTaylorEvaluationReadMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3784`  _(also used by 3: reluApproxSelectedDifferenceReadMatrix, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_error_of_unique)_
        ◆ `reluApproxNormalizedTaylorEvaluationReadMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3880`  _(also used by 1: exists_reluApproxCoarseFineNormalizedEvaluatorNet_error_of_unique)_
            · `reluApproxBoxViolation` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2005`  _(also used by 2: reluApproxBoxScanLoadedState, reluApproxBoxScanLoadUpdate_exact)_
            ◆ `reluApproxBoxGate` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2012`  _(also used by 2: reluApproxBoxScanAccUpdate_exact, exists_reluApproxVectorBoxScanNet)_
            · `reluApproxFineSelectedCenterStep` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3528`  _(also used by 1: reluApproxFineSelection_then_TaylorDigit_exact)_
          · `reluApproxFineSelectedCenterRecursion` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6479`  _(also used by 1: reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize)_
            · `reluApproxFineSelectedCoefficientStep` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3535`  _(also used by 1: reluApproxFineSelection_then_TaylorDigit_exact)_
          · `reluApproxFineSelectedCoefficientRecursion` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6493`  _(also used by 1: reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize)_
            ◆ `reluApproxSignedMacroRecursion` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1598`  _(also used by 12: exists_reluApproxSignedMacroBlockScheduleNet, reluApproxFloorTailMacroRecursion_eq, reluApproxTaylorCorrectionMacroRecursion_eq, …)_
            · `reluApproxSignedAffineInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:963`  _(also used by 2: reluApproxSignedAffineRecursionNet, reluApproxSignedAffineRecursionNet_hiddenState)_
            · `reluApproxSignedMacroInputLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1570`
            · `reluApproxSignedMacroFeatureLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1316`  _(also used by 1: reluApproxSignedMacroStep_exact)_
            · `reluApproxSignedMacroUpdatePosRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1362`
            · `reluApproxSignedMacroUpdateNegRow` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1367`
            · `reluApproxSignedMacroUpdateStateRows` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1372`
            · `reluApproxSignedMacroUpdateLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1378`  _(also used by 1: reluApproxSignedMacroStep_exact)_
            · `reluApproxSignedMacroRecursionNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1614`  _(also used by 6: reluApproxSignedMacroRecursionNet_depth, reluApproxSignedMacroRecursionNet_width, reluApproxSignedMacroRecursionNet_parameterCount, …)_
            · `reluApproxSignedEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:834`  _(also used by 8: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_hiddenState, reluApproxSignedAffineRecursionNet_realize, …)_
            · `reluApproxSignedWorkspaceEncode` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1284`  _(also used by 4: reluApproxSignedMacroStep_exact, reluApproxFloorTailDecoderNet_hiddenState_even, reluApproxTaylorCorrectionRecursionNet_hiddenState_even, …)_
            ★ `reluApproxSignedAffineInputLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:984`  _(also used by 1: reluApproxSignedAffineRecursionNet_hiddenState)_
            ★ `reluApproxSignedMacroInputLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1580`
            · `reluApproxFeatureWorkspace` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1289`
            ★ `reluApproxSignedEncode_sub` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:849`  _(also used by 8: reluApproxSignedAffineTransitionLayer_reluApply, reluApproxSignedAffineRecursionNet_realize, reluApproxBoxScanDecodeRow_dot_loadFeatures, …)_
            ★ `reluApprox_sum_signedEncode` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:858`  _(also used by 1: reluApproxFloorAffineMacro_exact)_
            ★ `reluApproxSignedMacroFeatureLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1464`  _(also used by 1: reluApproxSignedMacroStep_exact)_
            ★ `reluApproxSignedMacroUpdateLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1493`  _(also used by 1: reluApproxSignedMacroStep_exact)_
            ★ `reluApproxSignedMacroRecursionNet_hiddenState_even` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1654`  _(also used by 3: reluApproxFloorTailDecoderNet_hiddenState_even, reluApproxTaylorCorrectionRecursionNet_hiddenState_even, reluApproxFloorAffineRecursionNet_hiddenState_even)_
            ★ `reluApproxSignedMacroRecursionNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1728`  _(also used by 3: reluApproxFloorTailDecoderNet_realize, reluApproxTaylorCorrectionRecursionNet_realize, reluApproxFloorAffineRecursionNet_realize)_
            ★ `exists_reluApproxSignedMacroRecursionNet_exactDepth` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:1937`  _(also used by 5: exists_reluApproxSignedMacroBlockScheduleNet, exists_reluApproxFloorAffineRecursionNet_exactDepth, exists_reluApproxVectorBoxScan_then_floorAffineNet, …)_
          ★ `exists_fullyConnectedReLUNet_of_macroProgram_register` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7696`
          ◆ `reluApproxInputMatrixWithZeroSuffix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7236`  _(also used by 4: reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, ReLUApproxMacroProgram.appendNetworkAdd, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize, …)_
          ◆ `reluApproxInputBiasWithZeroSuffix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7241`  _(also used by 4: reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, ReLUApproxMacroProgram.appendNetworkAdd, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize, …)_
        ◆ `reluApproxMacroWithPersistentSuffixFeatureSize` — def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6985`  _(also used by 1: ReLUApproxMacroProgram.appendNetworkAdd)_
            · `reluApproxMacroWithPersistentSuffixFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6990`
          ◆ `reluApproxMacroScheduleWithPersistentSuffixFeatureMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7151`  _(also used by 5: reluApproxMacroRecursionFrom_withPersistentSuffix, reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, ReLUApproxMacroProgram.appendNetworkAdd, …)_
        ◆ `reluApproxPersistentWorkFeatureSize` — def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6086`  _(also used by 4: reluApproxPersistentNetworkOutputAddUpdateMatrix, reluApproxPersistentNetworkOutputAdd_exact, reluApproxPersistentNetworkInstructionAddUpdateSchedule, …)_
            · `reluApproxPersistentWorkFeatureMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6091`  _(also used by 1: reluApproxPersistentNetworkOutputAdd_exact)_
            · `reluApproxLiftWorkDenseLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6251`  _(also used by 1: reluApproxPersistentNetworkOutputAdd_exact)_
            · `reluApproxPersistentDenseScheduleLayer` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6267`
            · `reluApproxNetworkInputOfAffineRead` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6380`
          ◆ `reluApproxPersistentNetworkInstructionFeatureSchedule` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6657`  _(also used by 5: reluApproxPersistentNetworkInstructionAdd_exact, reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, ReLUApproxMacroProgram.appendNetworkAdd, …)_
            · `reluApproxMacroWithPersistentSuffixFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7002`
          ◆ `reluApproxMacroScheduleWithPersistentSuffixFeatureBias` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7160`  _(also used by 5: reluApproxMacroRecursionFrom_withPersistentSuffix, reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, ReLUApproxMacroProgram.appendNetworkAdd, …)_
            · `reluApproxPersistentWorkFeatureBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6101`  _(also used by 1: reluApproxPersistentNetworkOutputAdd_exact)_
          ◆ `reluApproxPersistentNetworkInstructionFeatureBiasSchedule` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6674`  _(also used by 5: reluApproxPersistentNetworkInstructionAdd_exact, reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, ReLUApproxMacroProgram.appendNetworkAdd, …)_
            · `reluApproxMacroWithPersistentSuffixUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7009`
          ◆ `reluApproxMacroScheduleWithPersistentSuffixUpdateMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7167`  _(also used by 5: reluApproxMacroRecursionFrom_withPersistentSuffix, reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, ReLUApproxMacroProgram.appendNetworkAdd, …)_
            · `reluApproxPersistentWorkUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6141`  _(also used by 1: reluApproxPersistentNetworkInstructionAddUpdateSchedule)_
            · `reluApproxPersistentNetworkOutputUpdateMatrix` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6458`
          ◆ `reluApproxPersistentNetworkInstructionUpdateSchedule` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6691`  _(also used by 3: reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_error_of_unique)_
            · `reluApproxMacroWithPersistentSuffixUpdateBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7022`
          ◆ `reluApproxMacroScheduleWithPersistentSuffixUpdateBias` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7175`  _(also used by 5: reluApproxMacroRecursionFrom_withPersistentSuffix, reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, ReLUApproxMacroProgram.appendNetworkAdd, …)_
            · `reluApproxPersistentNetworkOutputUpdateBias` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6472`
          ◆ `reluApproxPersistentNetworkInstructionUpdateBiasSchedule` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6705`  _(also used by 3: reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_error_of_unique)_
            ◆ `reluApproxMacroRecursionFrom` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5857`  _(also used by 4: reluApproxPersistentNetworkInstructionAdd_exact, reluApproxMacroRecursionFrom_withPersistentSuffix, reluApproxMacroRecursionFrom_floorAffine, …)_
            ★ `reluApproxMacro_padLeft_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5792`
            ★ `reluApproxMacro_padRight_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5809`
            ★ `reluApproxSignedMacroRecursion_concat` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5913`  _(also used by 5: reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, ReLUApproxMacroProgram.run_appendNetworkAdd, reluApproxVectorBoxScan_then_floorAffine, …)_
            ★ `reluApproxInputWithZeroSuffix_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7245`
            ★ `reluApproxMacroWithPersistentSuffixFeatures_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7028`
            ★ `reluApproxMacroWithPersistentSuffix_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7106`  _(also used by 1: reluApproxMacroRecursionFrom_withPersistentSuffix)_
            ★ `reluApproxSignedMacroRecursion_withPersistentZeroSuffix` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7267`  _(also used by 2: reluApproxSignedMacroRecursion_appendNetworkInstruction_realize, ReLUApproxMacroProgram.run_appendNetworkAdd)_
            ★ `reluApproxMacroRecursionFrom_concat` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6002`  _(also used by 1: reluApproxPersistentNetworkInstructionAdd_exact)_
            · `reluApproxDenseWorkRecursion` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6275`
            ★ `reluApproxPersistentWorkFeatures_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6153`  _(also used by 1: reluApproxPersistentNetworkOutputAdd_exact)_
            ★ `reluApproxPersistentWorkMacro_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6208`
            ★ `reluApproxLiftWorkDenseLayer_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6256`  _(also used by 1: reluApproxPersistentNetworkOutputAdd_exact)_
            ★ `reluApproxPersistentDenseSchedule_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6287`
            ★ `reluApproxDenseWorkRecursion_eq_hiddenState` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6334`
            ★ `reluApproxPersistentNetworkSchedule_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6358`
            ★ `reluApproxNetworkInputOfAffineRead_apply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6387`
            ★ `reluApproxNetworkInputOfAffineRead_reluApply` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6417`
            ★ `reluApproxPersistentNetworkOfAffineRead_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6429`  _(also used by 1: reluApproxPersistentNetworkInstructionAdd_exact)_
            ★ `reluApproxPersistentNetworkOutputWrite_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6479`
            ★ `reluApproxPersistentNetworkInstruction_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:6716`  _(also used by 1: reluApproxSignedMacroRecursion_appendNetworkInstruction_realize)_
            ★ `reluApproxSignedMacroRecursion_appendNetworkInstruction_state` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7304`
            ★ `ReLUApproxMacroProgram.run_appendNetwork` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7532`
            · `reluApproxTaylorMachineState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2376`  _(also used by 5: reluApproxTaylorMachineDigitRecursionFrom_exact, reluApproxTaylorMachineMacroRecursionFrom_exact, reluApproxTaylorMachineWithWorkState, …)_
            · `reluApproxFineMachineStateValue` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3720`  _(also used by 2: reluApproxSelectedDifferenceReadMatrix_exact, reluApproxFineSelection_then_TaylorDigit_exact)_
            ◆ `ReLUApproxMacroProgram.run` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7478`  _(also used by 1: ReLUApproxMacroProgram.run_appendNetworkAdd)_
            ◆ `reluApproxVectorBoxScanState` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4467`  _(also used by 7: exists_reluApproxVectorBoxScanNet, reluApproxVectorBoxScan_then_floorAffine, reluApproxVectorBoxScan_then_floorAffine_of_unique, …)_
            ◆ `reluApproxVectorBoxScanAccumulator` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5542`  _(also used by 5: exists_reluApproxVectorBoxScanNet, reluApproxVectorBoxScan_then_floorAffine, exists_reluApproxVectorBoxScan_then_floorAffineNet, …)_
            ★ `reluApproxVectorBoxScanInput_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5476`
            · `reluApproxVectorBoxScanLoadFeatures` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4541`
            ★ `reluApproxVectorBoxScanLoadFeatures_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4554`
            · `reluApproxVectorBoxScanLoadedState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4475`
            ★ `reluApproxVectorBoxScanDecodeRow_dot` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4495`
            ★ `reluApproxVectorBoxScanLoadUpdate_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4830`
            · `reluApproxVectorBoxScanAccFeatures` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5148`
            ★ `reluApproxVectorBoxScanAccFeatures_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5189`
            ★ `reluApproxVectorBoxScanDecodeRow_dot_accFeatures` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5271`
            ★ `reluApproxVectorBoxScanAccUpdateRow_dot` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5293`
            ★ `reluApproxVectorBoxScanAccUpdate_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5381`
            ★ `reluApproxVectorBoxScanRecursion_even` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5557`  _(also used by 3: exists_reluApproxVectorBoxScanNet, reluApproxVectorBoxScan_then_floorAffine, exists_reluApproxVectorBoxScan_then_parallelFloorNet)_
            ★ `reluApproxVectorBoxScanAccumulator_eq_sum` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5630`  _(also used by 2: exists_reluApproxVectorBoxScanNet, reluApproxTaylorScanState_of_unique)_
            ★ `reluApproxBoxViolation_eq_zero_on_margin` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2079`
            ★ `reluApproxBoxGate_eq_value_on_margin` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2090`
            ★ `reluApproxBoxViolation_inv_le_of_outside` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2111`
            ★ `reluApproxBoxGate_eq_zero_of_outside` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2144`
          ★ `reluApprox_sum_boxGate_eq_payload_of_unique` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2182`  _(also used by 2: exists_reluApproxBoxGateScanNet_eq_payload_of_unique, reluApproxTaylorScanState_of_unique)_
            ★ `reluApproxVectorBoxScanRecursion_eq_payload_of_unique` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5728`  _(also used by 1: reluApproxVectorBoxScan_then_floorAffine_of_unique)_
            · `reluApproxFineScanStateValue` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3620`
            ★ `reluApproxVectorBoxScanState_fineEquiv` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3630`
            ★ `reluApproxFineScanStateValue_equiv_machine` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5466`
            ★ `reluApproxVectorBoxScanState_fineMachineEquiv` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5482`
            ◆ `reluApproxMacroRecursionFromOffset` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5873`
            ★ `reluApproxMacroRecursionFrom_add_eq_offset` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5889`
            ★ `reluApproxFineRoundsOffset_eq_round` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6429`
            · `reluApproxTypedAffineMap` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1728`  _(also used by 8: reluApproxTypedMacroRecursion, reluApproxTypedMacroRecursion_reindex, reluApproxTypedMacroRecursionFrom_reindex, …)_
            · `reluApproxParallelFloorState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2154`  _(also used by 3: reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, reluApproxParallelFloorState_withZeroWork, reluApproxParallelFloorState_withPersistentWork)_
            · `reluApproxFineSelectionCycle` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5563`  _(also used by 1: reluApproxFineSelection_then_TaylorDigit_exact)_
            ★ `reluApproxFineSelectionSchedule_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5646`
            · `reluApproxFineSelectionPayload` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3511`
            · `reluApproxFineSelectionAccumulator` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3518`
            ★ `reluApproxVectorBoxScanCoordinateRow_dot` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5022`
            ★ `reluApproxVectorBoxScanCenteredLowerArg_exact` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5061`
            ★ `reluApproxVectorBoxScanCenteredUpperArg_exact` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5080`
            ★ `reluApproxVectorBoxScanAccumulatorPayloadArg_exact` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5099`
            ★ `reluApproxFineSelectionPayloadFin_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5541`
            · `reluApproxVectorBoxScanAffineLoadFeatures` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4698`
            ★ `reluApproxVectorBoxScanAffineLoadFeatures_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4717`
            ★ `reluApproxVectorBoxScanAffineLoadUpdate_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:4933`
            ★ `reluApproxVectorBoxScanAffineCycle_exact` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:5431`
            ★ `reluApproxFineSelectionCycle_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5667`
            ★ `reluApproxFineSelectionAccumulator_state` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3545`
            ★ `reluApproxFineSelectionCycle_machine_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5731`  _(also used by 1: reluApproxFineSelection_then_TaylorDigit_exact)_
            · `reluApproxTypedMacroRecursionFrom` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:1755`  _(also used by 5: reluApproxTypedMacroRecursionFrom_reindex, reluApproxParallelFloorMacroRecursionFrom, reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, …)_
            ★ `reluApproxTypedMacroRecursionFrom_equiv` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2931`  _(also used by 1: exists_reluApproxVectorBoxScan_then_parallelFloorNet)_
            ★ `reluApproxTruncatedFloorNet_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:3153`  _(also used by 4: reluApproxTruncatedFloorNet_realize_eq_floor_on_gap, reluApproxFloorTailMacro_exact, reluApproxTaylorCorrectionMacro_exact, …)_
            ★ `reluApproxParallelFloorFeature_pos` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2120`
            ★ `reluApproxParallelFloorFeature_neg` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2130`
            ★ `reluApproxParallelFloorFeature_decoder` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2140`
            ★ `reluApproxParallelFloorMacro_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2164`  _(also used by 3: reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, reluApproxParallelFloorMacroRecursionFrom_withZeroWork, reluApproxParallelFloorMacroRecursionFrom_withPersistentWork)_
            ★ `reluApproxFineTaylorFloorSchedule_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6015`
            ★ `reluApproxFineRoundSchedule_floor_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6149`
            · `reluApproxParallelFloorDigitState` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2242`  _(also used by 4: reluApproxParallelFloorDigitRecursionFrom, reluApproxParallelFloorMacroRecursionFrom_eq_digit_of_baseTail, reluApproxParallelFloorDigitState_withZeroWork, …)_
            ★ `reluApproxFineMachineStateValue_eq_sumElim` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5450`
            ★ `reluApproxParallelFloorDigitState_withPersistentWork` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5807`  _(also used by 1: reluApproxParallelFloorDigitRecursionFrom_withPersistentWork)_
            ★ `reluApproxTaylorMachineDigitState_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2415`  _(also used by 1: reluApproxTaylorMachineDigitRecursionFrom_exact)_
            ★ `reluApproxTaylorMachineDigitState_withFineRegisters_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:5839`  _(also used by 1: reluApproxFineSelection_then_TaylorDigit_exact)_
            ★ `reluApproxFineRoundSchedule_digit_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6256`
            ★ `reluApproxFineRoundsSchedule_digit_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6651`
            ★ `reluApproxCoarseScan_then_fineRounds_digit_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6783`  _(also used by 1: reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize)_
            ★ `reluApproxCoarseFineProgram_run_eq_of_unique` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7683`  _(also used by 1: reluApproxCoarseFineProgram_boundaryCheck_readout_of_unique)_
            ★ `reluApproxTaylorEvaluationReadMatrix_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3802`  _(also used by 2: reluApproxSelectedDifferenceReadMatrix_exact, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_realize)_
            ★ `reluApproxNormalizedTaylorEvaluationReadMatrix_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3891`
          ★ `reluApproxCoarseFineProgram_appendNormalizedTaylorEvaluator_run` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7982`
        ★ `exists_reluApproxCoarseFineNormalizedEvaluatorNet_exactDepth` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:8054`  _(also used by 1: exists_reluApproxCoarseFineNormalizedEvaluatorNet_error_of_unique)_
        ◆ `ReLUApproxMacroProgram.appendNetwork` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7499`
          ★ `reluApproxFineSelectedCenterRecursion_eq_sum` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6511`
          ★ `reluApproxFineSelectedCoefficientRecursion_eq_sum` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6531`  _(also used by 1: reluApproxCoarseFineProgram_boundaryCheck_readout_of_unique)_
        ★ `reluApproxFineSelectedRecursions_eq_of_unique` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6616`  _(also used by 2: exists_reluApproxCoarseFineNormalizedEvaluatorNet_error_of_unique, reluApproxCoarseScan_then_fineRounds_appendTaylorEvaluator_error_of_unique)_
        ★ `abs_normalized_taylor_coefficient_le_of_residual_profile` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:4129`
        ★ `axisAlignedBoxTentWeight_zero_center_difference` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:4211`  _(also used by 1: exists_reluNetworkClass_taylorInputTentWeight_fixed_width_rate)_
        ★ `normalized_centered_taylor_polynomial_error_of_residual_profile` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:3993`
      ★ `exists_reluApproxPhaseShifted_weightedTaylorRawNet` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:2300`
        ★ `fullyConnectedReLUNet_continuous_realize` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7399`
      ★ `fullyConnectedReLUNet_exists_abs_realize_bound_on_unitCube` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7426`
          ◆ `reluApproxBoundaryCheck` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7006`  _(also used by 2: reluApproxCoarseFineProgram_boundaryCheck_readout_of_unique, exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNet_exactDepth)_
            · `reluApproxBoxGateNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2203`
            · `reluApproxFixedBoxGateNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2376`  _(also used by 1: reluApproxFixedBoxGateNet_parameterCount)_
            ★ `reluApproxBoxGateNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2242`
            ★ `reluApproxFixedBoxGateNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2398`
            ★ `reluApproxFixedBoxGateNet_mem_reluNetworkClass` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2442`
          ★ `exists_reluApproxBoxGateScanNet` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2456`  _(also used by 1: exists_reluApproxBoxGateScanNet_eq_payload_of_unique)_
          · `reluApproxBoundaryCheckNet` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7124`
          ★ `reluApproxBoundaryCheckNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7146`
        ★ `exists_reluApproxBoundaryCheckNet` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7187`
            ★ `exists_reluApproxCoarseScan_then_fineRoundsNet_exactDepth` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6891`
            · `reluApproxFineBoundaryCheckOutputWeight` — private noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6585`  _(also used by 1: reluApproxCoarseFineProgram_boundaryCheck_readout_of_unique)_
            ★ `reluApproxTaylorTailRecursion_zero` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2568`
            ★ `reluApproxFineBoundaryCheckOutputWeight_stateValue` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6592`  _(also used by 1: reluApproxCoarseFineProgram_boundaryCheck_readout_of_unique)_
            ★ `reluApproxTaylorCoefficientRecursion_identity_one` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:2487`
            ★ `reluApproxFineSelectedUnitMass_eq_sum_boxGate` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:6560`
            ★ `one_sub_reluApproxFineSelectedUnitMass_eq_boundaryCheck` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7013`
          ★ `exists_reluApproxHierarchicalFineBoundaryCheckNet_exactDepth` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7797`
        ★ `exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNetRadius_exactDepth` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:927`  _(also used by 1: exists_reluApproxPhaseShiftedHierarchicalFineBoundaryCheckNet_exactDepth)_
        ◆ `reluApproxInputRegisterProgram` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7464`
          ◆ `reluApproxRegisterReadMatrix` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7213`  _(also used by 5: ReLUApproxMacroProgram.run_appendNetwork_registerRead_at_dst, ReLUApproxMacroProgram.run_appendNetwork_registerRead_of_ne, ReLUApproxMacroProgram.run_appendNetworkAdd_registerRead, …)_
        ◆ `reluApproxBinaryMaxNet` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7352`
        ◆ `reluApproxBoundaryClipNet` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7328`
        ◆ `reluApproxThreeBranchBoundaryClipProgram` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7385`
          ◆ `reluApproxBoundaryClip` — noncomputable def · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7212`  _(also used by 3: abs_reluApproxBoundaryClip_le, abs_reluApproxBoundaryClip_le_complement, reluApproxBoundaryClip_eq_zero)_
            ★ `reluApproxRegisterReadMatrix_exact` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7219`  _(also used by 1: ReLUApproxMacroProgram.run_appendNetworkAdd_registerRead)_
            ★ `ReLUApproxMacroProgram.run_appendNetwork_registerRead` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7625`
            ★ `reluApproxBoundaryClipNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7342`
            ★ `reluApproxInputRegisterProgram_run` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:7483`
            ★ `reluApproxBinaryMaxNet_realize` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7367`
          ★ `exists_reluApproxThreeBranchBoundaryClipProgram_output` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7424`
        ★ `exists_reluApproxThreeBranchBoundaryClipNet_exactDepth` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7576`
          ★ `reluApprox_phaseShiftedCoarseBoxes_pairwise_disjoint` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1065`
          ★ `reluApprox_phaseShiftedFineBoxes_pairwise_disjoint` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:419`
            ★ `reluApproxBoxViolation_nonneg` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2017`
            ★ `reluApproxBoxGate_nonneg_of_nonneg` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2053`
            ★ `abs_reluApproxBoxGate_le_abs` — private theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2026`
            ★ `reluApproxBoxGate_le_of_nonneg` — theorem · `Statlib/Nonparametric/Approximation/ReLUNetworkConstruction.lean:2072`
            ★ `reluApprox_sum_unitBoxGate_le_one_of_pairwise_disjoint` — private theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7063`
          ★ `reluApproxBoundaryCheck_mem_Icc_of_pairwise_disjoint` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7106`
          ★ `reluApproxPhaseShiftedFineBox_subset_coarse` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:656`  _(also used by 1: exists_reluApproxPhaseShiftedCoarseFineCells_safe)_
          ★ `reluApproxBoundaryCheck_eq_zero_of_unique` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7026`
          ★ `reluApproxBoundaryClip_eq_raw` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7310`
          ★ `abs_reluApproxBoundaryClip_le_abs` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7217`  _(also used by 1: abs_reluApproxBoundaryClip_le)_
          ★ `reluApproxPhaseShiftedTentWeight_le_selector_margin` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:491`
          ★ `reluApproxBoundaryCheck_eq_one_of_all_outside` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7045`
          ★ `abs_reluApproxBoundaryClip_le_complement_of_le` — theorem · `Statlib/Nonparametric/Approximation/ReLUStateMachine.lean:7276`
            ★ `reluApprox_phaseShiftedAllFineBoxes_pairwise_disjoint` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1132`
            ★ `reluApproxPhaseShiftedTentWeight_eq_zero_of_safe_ne` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1418`
            ★ `reluApproxPhaseShifted_weighted_sum_eq_of_safe` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1519`  _(also used by 1: reluApproxPhaseShifted_phase_robust_approximation_error)_
            ★ `reluApproxPhaseShiftedTentWeight_eq_zero_of_ne_of_nonzero` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1168`
            ★ `reluApproxPhaseShifted_phase_tent_sum_le_selector_margin` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1291`
            ★ `reluApproxPhaseShifted_phase_weighted_sum_abs_le_selector_margin` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1340`  _(also used by 1: reluApproxPhaseShifted_phase_robust_approximation_error)_
          ★ `reluApproxPhaseShifted_phase_robust_error_of_unsafe_bound` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1562`
        ★ `reluApproxPhaseShifted_twoMarginBoundaryClip_phase_error` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:1738`
      ★ `exists_reluApproxPhaseShifted_twoMarginBoundaryClipNet` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:2093`
    ★ `two_inv_grid_rpow_le_shallow_rate` — theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:2937`
    ★ `exists_two_scale_phase_network_rate` — theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:3036`
      · `reluApproxPhaseShiftedWeightedTaylorSum` — private noncomputable def · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:3479`
      ★ `reluApproxPhaseShifted_phase_family_robust_error` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:3676`
          ★ `reluApprox_coordinateTent_shifted_eq_integerTent` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:127`
            ★ `reluApprox_integerTent_sum_eq_one` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:17`
          ★ `reluApprox_integerTensorTent_sum_eq_one` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:102`
        ★ `reluApprox_phaseShiftedTent_partition` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:3298`
          ★ `reluApproxPhaseShifted_active_coord_le_inv` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:3404`
        ★ `reluApproxPhaseShifted_active_norm_le_inv` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:3460`
        ★ `partition_of_unity_weighted_function_pointwise_approximation_error_bound` — theorem · `Statlib/Nonparametric/Approximation/Sieve.lean:501`  _(also used by 6: axisAlignedBoxTentWeight_partition_pointwise_approximation_error_bound, finite_axisAligned_tent_weighted_local_reluNetworkClass_serial_fixed_width_global_error_bound, finite_axisAligned_tent_weighted_local_reluNetworkClass_serial_fixed_width_explicit_depth_global_error_bound, …)_
      ★ `reluApproxPhaseShiftedWeightedTaylorSum_error` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:3501`
    ★ `two_scale_phase_family_holder_error` — theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximationGeometry.lean:3719`
  ★ `holder_smooth_shallow_relu_neural_network_approximation_at_resolution` — private theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximation.lean:15`
★ `holder_smooth_shallow_relu_neural_network_approximation` — theorem · `Statlib/Nonparametric/Approximation/ShallowReLUApproximation.lean:272` **← headline**

> Closure has 533 declarations — diagram omitted (cap 60).
