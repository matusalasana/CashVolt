const numeric = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0;
};

export const roundMoney = (value) =>
  Math.round((numeric(value) + Number.EPSILON) * 100) / 100;

export const formatEtb = (value) =>
  `ETB ${roundMoney(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

export const calculateBudgetRecommendations = (historyRows, budgetRows) => {
  const budgetsByCategory = new Map(
    budgetRows.map((budget) => [
      Number(budget.category_id),
      {
        id: Number(budget.budget_id),
        amount: roundMoney(budget.amount),
      },
    ]),
  );

  return historyRows.flatMap((row) => {
    const monthlySpending = [
      numeric(row.month_one),
      numeric(row.month_two),
      numeric(row.month_three),
    ];
    const activeMonths = monthlySpending.filter((amount) => amount > 0).length;
    if (activeMonths < 2) return [];

    const averageMonthlySpending = roundMoney(
      monthlySpending.reduce((total, amount) => total + amount, 0) / 3,
    );
    if (averageMonthlySpending <= 0) return [];

    const recommendedLimit = Math.ceil(averageMonthlySpending * 1.1);
    const currentBudget = budgetsByCategory.get(Number(row.category_id));
    if (
      currentBudget &&
      Math.abs(currentBudget.amount - recommendedLimit) <
        Math.max(50, recommendedLimit * 0.1)
    ) {
      return [];
    }

    return [
      {
        categoryId: Number(row.category_id),
        category: row.category_name,
        activeMonths,
        averageMonthlySpending,
        currentLimit: currentBudget?.amount ?? null,
        existingBudgetId: currentBudget?.id ?? null,
        recommendedLimit,
      },
    ];
  }).sort((left, right) => {
    const leftCurrent = left.currentLimit ?? 0;
    const rightCurrent = right.currentLimit ?? 0;
    const leftChange = Math.abs(left.recommendedLimit - leftCurrent);
    const rightChange = Math.abs(right.recommendedLimit - rightCurrent);
    return rightChange - leftChange;
  }).slice(0, 30);
};

const formatDate = (date) => date.toISOString().slice(0, 10);

const addCalendarMonths = (date, months) => {
  const targetMonth = date.getUTCMonth() + months;
  const targetYear = date.getUTCFullYear() + Math.floor(targetMonth / 12);
  const normalizedMonth = ((targetMonth % 12) + 12) % 12;
  const lastDayOfMonth = new Date(
    Date.UTC(targetYear, normalizedMonth + 1, 0),
  ).getUTCDate();
  const day = Math.min(date.getUTCDate(), lastDayOfMonth);

  return new Date(Date.UTC(targetYear, normalizedMonth, day));
};

export const calculateSavingsPredictions = (goals, today = new Date()) =>
  goals.map((goal) => {
    const targetAmount = roundMoney(goal.target_amount);
    const savedAmount = roundMoney(goal.saved_amount);
    const remainingAmount = roundMoney(Math.max(targetAmount - savedAmount, 0));
    const activeMonths = Number(goal.contribution_months_last_90_days) || 0;
    const averageMonthlyContribution = roundMoney(
      numeric(goal.contributions_last_90_days) / 3,
    );

    if (remainingAmount === 0) {
      return {
        goalId: Number(goal.goal_id),
        title: goal.title,
        targetAmount,
        savedAmount,
        remainingAmount,
        averageMonthlyContribution,
        status: "complete",
        estimatedMonthsRemaining: 0,
        estimatedDate: null,
      };
    }

    if (activeMonths < 2 || averageMonthlyContribution <= 0) {
      return {
        goalId: Number(goal.goal_id),
        title: goal.title,
        targetAmount,
        savedAmount,
        remainingAmount,
        averageMonthlyContribution,
        status: "insufficient_history",
        estimatedMonthsRemaining: null,
        estimatedDate: null,
      };
    }

    const estimatedMonthsRemaining = Math.ceil(
      remainingAmount / averageMonthlyContribution,
    );

    return {
      goalId: Number(goal.goal_id),
      title: goal.title,
      targetAmount,
      savedAmount,
      remainingAmount,
      averageMonthlyContribution,
      status: "estimated",
      estimatedMonthsRemaining,
      estimatedDate: formatDate(addCalendarMonths(today, estimatedMonthsRemaining)),
    };
  });

export const buildInsightCandidates = (context) => {
  const candidates = [];
  const { current, previous } = context.monthly;

  if (current.income > 0 || current.expenses > 0) {
    const net = roundMoney(current.income - current.expenses);
    candidates.push({
      id: "cash_flow",
      priority: net < 0 ? 70 : 25,
      title: "Income and spending",
      message: `So far this month, recorded income is ${formatEtb(current.income)} and expenses are ${formatEtb(current.expenses)}.`,
    });
  }

  if (current.expenses > 0 && previous.expenses > 0) {
    const change = roundMoney(
      ((current.expenses - previous.expenses) / previous.expenses) * 100,
    );
    if (Math.abs(change) >= 10) {
      const direction = change > 0 ? "higher" : "lower";
      candidates.push({
        id: "expense_change",
        priority: Math.abs(change) >= 25 ? 75 : 55,
        title: "Spending compared with last month",
        message: `Expenses are ${Math.abs(change)}% ${direction} than at the same point last month.`,
      });
    }
  }

  const unusualCategory = context.categories
    .filter(
      (category) =>
        category.previousSpent > 0 &&
        category.currentSpent >= category.previousSpent * 2 &&
        category.currentSpent - category.previousSpent >= 500,
    )
    .sort(
      (left, right) =>
        right.currentSpent / right.previousSpent -
        left.currentSpent / left.previousSpent,
    )[0];

  if (unusualCategory) {
    const change = Math.round(
      ((unusualCategory.currentSpent - unusualCategory.previousSpent) /
        unusualCategory.previousSpent) *
        100,
    );
    candidates.push({
      id: `category_change_${unusualCategory.categoryId}`,
      priority: 90,
      title: "Unusual category change",
      message: `${unusualCategory.category} expenses are ${change}% higher than at the same point last month.`,
    });
  }

  for (const budget of context.budgets) {
    if (budget.amount <= 0 || budget.spent <= 0) continue;

    const ratio = budget.spent / budget.amount;
    if (ratio >= 0.8) {
      const isOver = ratio > 1;
      const remaining = roundMoney(budget.amount - budget.spent);
      candidates.push({
        id: `budget_${budget.categoryId}`,
        priority: isOver ? 100 : 85,
        title: `${budget.category} budget`,
        message: isOver
          ? `${budget.category} is ${formatEtb(Math.abs(remaining))} over its budget.`
          : `${budget.category} has used ${Math.round(ratio * 100)}% of its budget, with ${formatEtb(remaining)} remaining.`,
      });
    }
  }

  const topCategory = context.categories[0];
  if (topCategory) {
    candidates.push({
      id: "top_category",
      priority: 40,
      title: "Largest spending category",
      message: `${topCategory.category} is your highest expense category so far this month at ${formatEtb(topCategory.currentSpent)}.`,
    });
  }

  if (current.savings > 0) {
    candidates.push({
      id: "savings_progress",
      priority: 35,
      title: "Savings contributions",
      message: `You have recorded ${formatEtb(current.savings)} in savings contributions this month.`,
    });
  }

  return candidates.sort((a, b) => b.priority - a.priority);
};
