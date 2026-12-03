export interface AIInsight {
  id: string;
  title: string;
  message: string;
}

export interface AIInsightsResponse {
  period: {
    month: number;
    year: number;
    monthLabel: string;
    elapsedDays: number;
  };
  insights: AIInsight[];
  message?: string;
}

export interface AssistantAnswer {
  answer: string;
  intent: string;
  period: AIInsightsResponse["period"];
}

export interface BudgetRecommendation {
  categoryId: number;
  category: string;
  activeMonths: number;
  averageMonthlySpending: number;
  currentLimit: number | null;
  existingBudgetId: number | null;
  recommendedLimit: number;
  explanation: string;
  month: number;
  year: number;
}

export interface SavingsPrediction {
  goalId: number;
  title: string;
  targetAmount: number;
  savedAmount: number;
  remainingAmount: number;
  averageMonthlyContribution: number;
  status: "complete" | "estimated" | "insufficient_history";
  estimatedMonthsRemaining: number | null;
  estimatedDate: string | null;
}

export interface CategorySuggestion {
  categoryId: number;
  categoryName: string;
  confidence: "low" | "medium" | "high";
}

export interface CategorySuggestionResponse {
  suggestion: CategorySuggestion | null;
  message: string;
}
