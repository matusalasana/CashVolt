import {
  getBudgetProgressRepo,
  getCategoriesRepo,
  getCategoryHistoryRepo,
  getCategorySpendingRepo,
  getSavingsGoalsRepo,
  getTransactionTotalsRepo,
} from "./financialContext.repository.js";
import { roundMoney } from "./ai.calculations.js";

const dateOnly = (date) =>
  `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, "0")}-${String(
    date.getUTCDate(),
  ).padStart(2, "0")}`;

const monthStart = (year, month) => new Date(Date.UTC(year, month - 1, 1));

const shiftMonth = (date, offset) =>
  new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + offset, 1));

const addDays = (date, days) =>
  new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate() + days));

const getMonthHistoryRange = (year, month) => {
  const targetStart = monthStart(year, month);
  const monthOneStart = shiftMonth(targetStart, -2);
  const monthTwoStart = shiftMonth(targetStart, -1);
  const historyStart = shiftMonth(targetStart, -3);

  return {
    historyStart: dateOnly(historyStart),
    monthOneStart: dateOnly(monthOneStart),
    monthTwoStart: dateOnly(monthTwoStart),
    targetStart: dateOnly(targetStart),
    monthStartDate: targetStart,
    nextMonthStart: shiftMonth(targetStart, 1),
  };
};

const getCurrentPeriod = (now = new Date()) => {
  const currentStart = monthStart(now.getUTCFullYear(), now.getUTCMonth() + 1);
  const elapsedDays = now.getUTCDate();
  const previousStart = shiftMonth(currentStart, -1);
  const previousDays = new Date(
    Date.UTC(previousStart.getUTCFullYear(), previousStart.getUTCMonth() + 1, 0),
  ).getUTCDate();

  return {
    year: now.getUTCFullYear(),
    month: now.getUTCMonth() + 1,
    monthLabel: new Intl.DateTimeFormat("en", {
      month: "long",
      timeZone: "UTC",
    }).format(currentStart),
    currentStart: dateOnly(currentStart),
    currentEnd: dateOnly(addDays(currentStart, elapsedDays)),
    previousStart: dateOnly(previousStart),
    previousEnd: dateOnly(addDays(previousStart, Math.min(elapsedDays, previousDays))),
    monthStartDate: currentStart,
  };
};

const getHistoryRows = async (userId, year, month) => {
  const range = getMonthHistoryRange(year, month);
  const rows = await getCategoryHistoryRepo(
    userId,
    range.historyStart,
    range.monthOneStart,
    range.monthTwoStart,
    range.targetStart,
  );

  return rows.map((row) => ({
    ...row,
    categoryId: Number(row.category_id),
    monthlySpending: [
      roundMoney(row.month_one),
      roundMoney(row.month_two),
      roundMoney(row.month_three),
    ],
    activeMonths: [
      row.month_one,
      row.month_two,
      row.month_three,
    ].filter((amount) => Number(amount) > 0).length,
  }));
};

export const getFinancialContext = async (userId, now = new Date()) => {
  const period = getCurrentPeriod(now);
  const fromDate = dateOnly(addDays(now, -89));
  const toDate = dateOnly(addDays(now, 1));

  const [
    currentTotals,
    previousTotals,
    categoryRows,
    budgetRows,
    savingsGoals,
    categoryHistory,
  ] = await Promise.all([
    getTransactionTotalsRepo(userId, period.currentStart, period.currentEnd),
    getTransactionTotalsRepo(userId, period.previousStart, period.previousEnd),
    getCategorySpendingRepo(
      userId,
      period.currentStart,
      period.currentEnd,
      period.previousStart,
      period.previousEnd,
    ),
    getBudgetProgressRepo(
      userId,
      period.month,
      period.year,
      period.currentStart,
      period.currentEnd,
    ),
    getSavingsGoalsRepo(userId, fromDate, toDate),
    getHistoryRows(userId, period.year, period.month),
  ]);

  return {
    period: {
      month: period.month,
      year: period.year,
      monthLabel: period.monthLabel,
      elapsedDays: now.getUTCDate(),
    },
    monthly: {
      current: {
        income: roundMoney(currentTotals.income),
        expenses: roundMoney(currentTotals.expenses),
        savings: roundMoney(currentTotals.savings),
        transactionCount: Number(currentTotals.transaction_count),
      },
      previous: {
        income: roundMoney(previousTotals.income),
        expenses: roundMoney(previousTotals.expenses),
        savings: roundMoney(previousTotals.savings),
        transactionCount: Number(previousTotals.transaction_count),
      },
    },
    categories: categoryRows.map((row) => ({
      categoryId: Number(row.category_id),
      category: row.category_name,
      currentSpent: roundMoney(row.current_spent),
      previousSpent: roundMoney(row.previous_spent),
    })),
    budgets: budgetRows.map((row) => ({
      budgetId: Number(row.budget_id),
      categoryId: Number(row.category_id),
      category: row.category_name,
      amount: roundMoney(row.amount),
      spent: roundMoney(row.spent),
      remaining: roundMoney(Number(row.amount) - Number(row.spent)),
    })),
    savingsGoals: savingsGoals.map((goal) => ({
      goalId: Number(goal.goal_id),
      title: goal.title,
      targetAmount: roundMoney(goal.target_amount),
      savedAmount: roundMoney(goal.saved_amount),
      contributionsLast90Days: roundMoney(goal.contributions_last_90_days),
      contributionMonthsLast90Days: Number(
        goal.contribution_months_last_90_days,
      ),
    })),
    categoryHistory,
  };
};

export const getBudgetRecommendationContext = async (userId, month, year) => {
  const range = getMonthHistoryRange(year, month);
  const [historyRows, budgetRows] = await Promise.all([
    getCategoryHistoryRepo(
      userId,
      range.historyStart,
      range.monthOneStart,
      range.monthTwoStart,
      range.targetStart,
    ),
    getBudgetProgressRepo(
      userId,
      month,
      year,
      dateOnly(range.monthStartDate),
      dateOnly(range.nextMonthStart),
    ),
  ]);

  return { historyRows, budgetRows };
};

export const getSavingsPredictionContext = async (userId, now = new Date()) => {
  const fromDate = dateOnly(addDays(now, -89));
  const toDate = dateOnly(addDays(now, 1));
  return getSavingsGoalsRepo(userId, fromDate, toDate);
};

export const getUserCategories = async (userId, type) =>
  getCategoriesRepo(userId, type);
