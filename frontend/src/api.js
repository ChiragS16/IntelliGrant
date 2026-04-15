import { API_URL } from "./config";

/**
 * Evaluate a single PDF proposal.
 *
 * @param {File} file - The PDF file to evaluate.
 * @param {Object} [options] - Optional weights and use case.
 * @param {Object} [options.weights] - { novelty, feasibility, methodology, domain } each 0-100.
 * @param {string} [options.useCase] - Domain use-case hint.
 * @returns {Promise<Object>} Evaluation result with scores, decision, etc.
 */
export async function evaluateProposal(file, options = {}) {
  const formData = new FormData();
  formData.append("file", file);

  if (options.weights) {
    const w = options.weights;
    formData.append("w_novelty",     (w.novelty / 100).toFixed(2));
    formData.append("w_feasibility", (w.feasibility / 100).toFixed(2));
    formData.append("w_methodology", (w.methodology / 100).toFixed(2));
    formData.append("w_domain",      (w.domain / 100).toFixed(2));
  }
  if (options.useCase) {
    formData.append("use_case", options.useCase);
  }

  const response = await fetch(`${API_URL}/evaluate`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "Unknown error");
    throw new Error(
      `Evaluation failed (${response.status}): ${errorText}`
    );
  }

  return response.json();
}

/**
 * Rank multiple PDF proposals against each other.
 *
 * @param {File[]} files - Array of PDF files to rank.
 * @param {Object} [options] - Optional weights and use case.
 * @param {Object} [options.weights] - { novelty, feasibility, methodology, domain } each 0-100.
 * @param {string} [options.useCase] - Domain use-case hint.
 * @returns {Promise<Object>} Ranking result with ordered proposals.
 */
export async function rankProposals(files, options = {}) {
  const formData = new FormData();
  files.forEach((file) => formData.append("files", file));

  if (options.weights) {
    const w = options.weights;
    formData.append("w_novelty",     (w.novelty / 100).toFixed(2));
    formData.append("w_feasibility", (w.feasibility / 100).toFixed(2));
    formData.append("w_methodology", (w.methodology / 100).toFixed(2));
    formData.append("w_domain",      (w.domain / 100).toFixed(2));
  }
  if (options.useCase) {
    formData.append("use_case", options.useCase);
  }

  const response = await fetch(`${API_URL}/rank`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "Unknown error");
    throw new Error(
      `Ranking failed (${response.status}): ${errorText}`
    );
  }

  return response.json();
}
