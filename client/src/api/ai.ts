import API from "./api";
import type {
  AIInsightsResponse,
  AssistantAnswer,
  BudgetRecommendation,
  CategorySuggestionResponse,
  SavingsPrediction,
} from "../types/ai";

type APIResponse<T> = { data: T };

export const getAIInsights = async () => {
  const response = await API.get<APIResponse<AIInsightsResponse>>("/ai/insights");
  return response.data.data;
};

export const askFinancialAssistant = async (question: string) => {
  const response = await API.post<APIResponse<AssistantAnswer>>("/ai/chat", {
    question,
  });
  return response.data.data;
};

export const getBudgetRecommendations = async (month: number, year: number) => {
  const response = await API.get<APIResponse<BudgetRecommendation[]>>(
    "/ai/recommendations/budgets",
    { params: { month, year } },
  );
  return response.data.data;
};

export const getSavingsPredictions = async () => {
  const response = await API.get<APIResponse<SavingsPrediction[]>>(
    "/ai/recommendations/savings",
  );
  return response.data.data;
};

export const suggestTransactionCategory = async (input: {
  description: string;
  type: "income" | "expense";
}) => {
  const response = await API.post<APIResponse<CategorySuggestionResponse>>(
    "/ai/categorize",
    input,
  );
  return response.data.data;
};
