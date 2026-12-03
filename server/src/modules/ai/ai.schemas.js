import { z } from "zod";

export const chatRequestSchema = z
  .object({
    question: z.string().trim().min(1).max(500),
  })
  .strict();

export const categoryRequestSchema = z
  .object({
    description: z.string().trim().min(1).max(500),
    type: z.enum(["income", "expense"]),
  })
  .strict();

export const periodQuerySchema = z
  .object({
    month: z.coerce.number().int().min(1).max(12),
    year: z.coerce.number().int().min(2000).max(2100),
  })
  .strict();

export const insightSelectionSchema = z
  .object({
    insightIds: z.array(z.string().min(1).max(80)).max(3),
  })
  .strict();

export const chatIntentSchema = z
  .object({
    intent: z.enum([
      "monthly_spending",
      "top_category",
      "monthly_savings",
      "budget_status",
      "month_comparison",
      "savings_advice",
      "budget_allocation",
      "affordability",
      "unsupported",
    ]),
  })
  .strict();

export const budgetSelectionSchema = z
  .object({
    categoryIds: z.array(z.number().int().positive()).max(3),
  })
  .strict();

export const categorySuggestionSchema = z
  .object({
    categoryId: z.number().int().positive().nullable(),
    confidence: z.enum(["low", "medium", "high"]),
  })
  .strict();
