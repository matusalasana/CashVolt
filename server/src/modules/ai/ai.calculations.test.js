import assert from "node:assert/strict";
import test from "node:test";
import {
  buildInsightCandidates,
  calculateBudgetRecommendations,
  calculateSavingsPredictions,
} from "./ai.calculations.js";

test("budget recommendations require activity in at least two months", () => {
  const recommendations = calculateBudgetRecommendations(
    [
      {
        category_id: 1,
        category_name: "Food",
        month_one: 0,
        month_two: 0,
        month_three: 900,
      },
      {
        category_id: 2,
        category_name: "Transport",
        month_one: 900,
        month_two: 1_200,
        month_three: 900,
      },
    ],
    [],
  );

  assert.equal(recommendations.length, 1);
  assert.equal(recommendations[0].category, "Transport");
  assert.equal(recommendations[0].averageMonthlySpending, 1_000);
  assert.equal(recommendations[0].recommendedLimit, 1_100);
});

test("existing budgets close to the suggested limit are not repeated", () => {
  const recommendations = calculateBudgetRecommendations(
    [
      {
        category_id: 2,
        category_name: "Transport",
        month_one: 900,
        month_two: 1_200,
        month_three: 900,
      },
    ],
    [{ category_id: 2, budget_id: 12, amount: 1_000 }],
  );

  assert.deepEqual(recommendations, []);
});

test("savings forecast clamps dates and labels estimates", () => {
  const [prediction] = calculateSavingsPredictions(
    [
      {
        goal_id: 4,
        title: "Emergency fund",
        target_amount: 5_000,
        saved_amount: 3_000,
        contributions_last_90_days: 3_000,
        contribution_months_last_90_days: 3,
      },
    ],
    new Date("2026-01-31T12:00:00.000Z"),
  );

  assert.equal(prediction.status, "estimated");
  assert.equal(prediction.estimatedMonthsRemaining, 2);
  assert.equal(prediction.estimatedDate, "2026-03-31");
  assert.equal(prediction.averageMonthlyContribution, 1_000);
});

test("savings forecast avoids dates when recent contribution history is insufficient", () => {
  const [prediction] = calculateSavingsPredictions(
    [
      {
        goal_id: 4,
        title: "Emergency fund",
        target_amount: 5_000,
        saved_amount: 1_000,
        contributions_last_90_days: 1_000,
        contribution_months_last_90_days: 1,
      },
    ],
    new Date("2026-01-31T12:00:00.000Z"),
  );

  assert.equal(prediction.status, "insufficient_history");
  assert.equal(prediction.estimatedDate, null);
});

test("unusual spending insight requires a material increase over the same period", () => {
  const insights = buildInsightCandidates({
    monthly: {
      current: { income: 0, expenses: 1_000, savings: 0, transactionCount: 1 },
      previous: { income: 0, expenses: 500, savings: 0, transactionCount: 1 },
    },
    categories: [
      {
        categoryId: 7,
        category: "Transport",
        currentSpent: 1_000,
        previousSpent: 500,
      },
    ],
    budgets: [],
    savingsGoals: [],
  });

  assert.equal(
    insights.find((insight) => insight.id === "category_change_7")?.message,
    "Transport expenses are 100% higher than at the same point last month.",
  );
});
