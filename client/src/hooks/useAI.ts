import { useMutation, useQuery } from "@tanstack/react-query";
import {
  askFinancialAssistant,
  getAIInsights,
  getBudgetRecommendations,
  getSavingsPredictions,
  suggestTransactionCategory,
} from "../api/ai";

export const useAIInsights = () =>
  useQuery({
    queryKey: ["ai", "insights"],
    queryFn: getAIInsights,
    retry: false,
    staleTime: 1000 * 60 * 5,
  });

export const useAskFinancialAssistant = () =>
  useMutation({
    mutationFn: askFinancialAssistant,
  });

export const useBudgetRecommendations = (month: number, year: number) =>
  useQuery({
    queryKey: ["ai", "budget-recommendations", month, year],
    queryFn: () => getBudgetRecommendations(month, year),
    retry: false,
    staleTime: 1000 * 60 * 5,
  });

export const useSavingsPredictions = () =>
  useQuery({
    queryKey: ["ai", "savings-predictions"],
    queryFn: getSavingsPredictions,
    retry: false,
    staleTime: 1000 * 60 * 5,
  });

export const useTransactionCategorySuggestion = () =>
  useMutation({
    mutationFn: suggestTransactionCategory,
  });
