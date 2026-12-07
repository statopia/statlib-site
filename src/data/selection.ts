import { topics, type TheoremEntry } from "./theorems";

export type SelectedResult = TheoremEntry & { topic: string; topicId: string };

const homeLean = [
  "lindeberg_feller_central_limit_theorem",
  "gaussian_lipschitz_concentration",
  "matrix_rip_recovery_bound",
  "subgaussian_random_design_lasso_oracle",
  "SampleCovariance.ae_tendsto_norm_and_lowerEdgeEigenvalue",
  "exists_reluNetworkClass_holderSmoothBall_unitCube_uniform_architecture",
];

const libraryLeanByTopic: Record<string, string[]> = {
  statistics: ["lehmannScheffe_umvue", "frisch_waugh_lovell_identity"],
  "information-theory": ["klDiv_conditional_pi_chain"],
  "markov-chain": ["hmcKernel_invariant"],
  "uniform-integrability": [
    "inLpConvergence_one_of_inProbabilityConvergence_of_isUniformIntegrable",
  ],
  "empirical-processes": ["rademacher_generalization_bound"],
  "matrix-analysis": ["trace_exp_add_log_concave"],
  "hd-concentration": ["matrix_bernstein", "gaussianMax_kolmogorov_comparison"],
  covariance: ["marchenko_pastur_convergence", "empirical_covariance_operator_bernstein"],
  "hd-regression": [
    "tendsto_measure_debiasedLasso_standardWaldCI_coverage_iidScoreSum_real",
    "lasso_infinity_norm_error_bound",
  ],
  spectral: [
    "gue_largest_eigenvalue_tracy_widom_limit",
    "gue_spectral_norm_tracy_widom_calibration",
  ],
  "nonparametric-approximation": [
    "unit_cube_bspline_high_order_holder_smooth_uniform_sieve_approximation_rate",
  ],
  "nonparametric-estimation": [
    "kernel_density_l1_error_concentration",
    "exists_nonexpansive_density_projection",
  ],
  "nonparametric-minimax": [
    "unit_cube_holder_density_minimax_rate",
    "unit_cube_holder_regression_minimax_rate",
  ],
  "kernel-learning": [
    "gaussian_krr_source_capacity_risk_rate",
    "bounded_random_design_ridge_population_risk",
  ],
  "functional-data": ["hilbert_mean_empirical_bernstein_confidence_ball"],
  "kernel-testing": ["universal_kernel_mmd_strong_consistency"],
};

const catalog = new Map<string, SelectedResult>();
for (const topic of topics) {
  for (const theorem of topic.theorems) {
    if (!theorem.lean) continue;
    if (catalog.has(theorem.lean)) throw new Error(`Duplicate catalog Lean ID: ${theorem.lean}`);
    catalog.set(theorem.lean, { ...theorem, topic: topic.title, topicId: topic.id });
  }
}

const selected = new Set<string>();
function resolve(lean: string, topicId?: string): SelectedResult {
  if (selected.has(lean)) throw new Error(`Result selected twice: ${lean}`);
  const result = catalog.get(lean);
  if (!result || result.status !== "proved" || !result.latex ||
      (topicId && result.topicId !== topicId)) {
    throw new Error(`Invalid selected result: ${lean}`);
  }
  selected.add(lean);
  return result;
}

export const homeResults = homeLean.map((lean) => resolve(lean));
export const libraryResultsByTopic = new Map(
  Object.entries(libraryLeanByTopic).map(([topicId, leans]) => {
    if (!topics.some((topic) => topic.id === topicId)) throw new Error(`Unknown topic: ${topicId}`);
    return [topicId, leans.map((lean) => resolve(lean, topicId))] as const;
  }),
);
