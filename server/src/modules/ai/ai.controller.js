import { AIConfigurationError, AIProviderError } from "./ai.errors.js";
import {
  askFinancialAssistant,
  getAIInsights,
  getBudgetRecommendations,
  getSavingsPredictions,
  suggestTransactionCategory,
} from "./ai.service.js";

const handleAIRequest = async (res, operation) => {
  try {
    const data = await operation();
    return res.status(200).json({ data });
  } catch (error) {
    if (error instanceof AIConfigurationError || error instanceof AIProviderError) {
      return res.status(error.statusCode).json({
        message: error.message,
        code: error.code,
      });
    }

    console.error("AI request failed", { errorName: error?.name || "Error" });
    return res.status(500).json({
      message: "Unable to process this AI request right now.",
      code: "AI_REQUEST_FAILED",
    });
  }
};

export const getInsights = (req, res) =>
  handleAIRequest(res, () => getAIInsights(req.user.userId));

export const postChat = (req, res) =>
  handleAIRequest(res, () =>
    askFinancialAssistant(req.user.userId, req.validatedBody.question),
  );

export const getBudgetRecommendationsController = (req, res) =>
  handleAIRequest(res, () =>
    getBudgetRecommendations(
      req.user.userId,
      req.validatedQuery.month,
      req.validatedQuery.year,
    ),
  );

export const getSavingsPredictionsController = (req, res) =>
  handleAIRequest(res, () => getSavingsPredictions(req.user.userId));

export const postCategorySuggestion = (req, res) =>
  handleAIRequest(res, () =>
    suggestTransactionCategory(
      req.user.userId,
      req.validatedBody.description,
      req.validatedBody.type,
    ),
  );
