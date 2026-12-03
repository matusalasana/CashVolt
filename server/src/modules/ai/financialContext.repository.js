import { sql } from "../../config/db.js";

export const getTransactionTotalsRepo = async (userId, startDate, endDate) => {
  const rows = await sql`
    SELECT
      COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0)::float AS income,
      COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0)::float AS expenses,
      COALESCE(SUM(CASE WHEN type = 'savings' THEN amount ELSE 0 END), 0)::float AS savings,
      COUNT(*)::int AS transaction_count
    FROM transactions
    WHERE user_id = ${userId}
      AND transaction_date >= ${startDate}::date
      AND transaction_date < ${endDate}::date;
  `;

  return rows[0];
};

export const getCategorySpendingRepo = async (
  userId,
  currentStart,
  currentEnd,
  previousStart,
  previousEnd,
) => {
  return await sql`
    SELECT
      c.id::int AS category_id,
      c.name AS category_name,
      COALESCE(SUM(CASE
        WHEN t.transaction_date >= ${currentStart}::date
          AND t.transaction_date < ${currentEnd}::date
        THEN t.amount ELSE 0
      END), 0)::float AS current_spent,
      COALESCE(SUM(CASE
        WHEN t.transaction_date >= ${previousStart}::date
          AND t.transaction_date < ${previousEnd}::date
        THEN t.amount ELSE 0
      END), 0)::float AS previous_spent
    FROM categories c
    LEFT JOIN transactions t
      ON t.category_id = c.id
      AND t.user_id = c.user_id
      AND t.type = 'expense'
      AND t.transaction_date >= ${previousStart}::date
      AND t.transaction_date < ${currentEnd}::date
    WHERE c.user_id = ${userId}
      AND c.type = 'expense'
    GROUP BY c.id, c.name
    HAVING COALESCE(SUM(CASE
      WHEN t.transaction_date >= ${currentStart}::date
        AND t.transaction_date < ${currentEnd}::date
      THEN t.amount ELSE 0
    END), 0) > 0
      OR COALESCE(SUM(CASE
        WHEN t.transaction_date >= ${previousStart}::date
          AND t.transaction_date < ${previousEnd}::date
        THEN t.amount ELSE 0
      END), 0) > 0
    ORDER BY current_spent DESC, c.name ASC
    LIMIT 100;
  `;
};

export const getBudgetProgressRepo = async (
  userId,
  month,
  year,
  monthStart,
  nextMonthStart,
) => {
  return await sql`
    SELECT
      b.id::int AS budget_id,
      b.category_id::int AS category_id,
      b.amount::float AS amount,
      c.name AS category_name,
      COALESCE(SUM(t.amount), 0)::float AS spent
    FROM budgets b
    INNER JOIN categories c
      ON c.id = b.category_id
      AND c.user_id = b.user_id
    LEFT JOIN transactions t
      ON t.category_id = b.category_id
      AND t.user_id = b.user_id
      AND t.type = 'expense'
      AND t.transaction_date >= ${monthStart}::date
      AND t.transaction_date < ${nextMonthStart}::date
    WHERE b.user_id = ${userId}
      AND b.month = ${month}
      AND b.year = ${year}
    GROUP BY b.id, b.category_id, b.amount, c.name
    ORDER BY c.name;
  `;
};

export const getCategoryHistoryRepo = async (
  userId,
  historyStart,
  monthOneStart,
  monthTwoStart,
  targetStart,
) => {
  return await sql`
    SELECT
      c.id::int AS category_id,
      c.name AS category_name,
      COALESCE(SUM(CASE
        WHEN t.transaction_date >= ${historyStart}::date
          AND t.transaction_date < ${monthOneStart}::date
        THEN t.amount ELSE 0
      END), 0)::float AS month_one,
      COALESCE(SUM(CASE
        WHEN t.transaction_date >= ${monthOneStart}::date
          AND t.transaction_date < ${monthTwoStart}::date
        THEN t.amount ELSE 0
      END), 0)::float AS month_two,
      COALESCE(SUM(CASE
        WHEN t.transaction_date >= ${monthTwoStart}::date
          AND t.transaction_date < ${targetStart}::date
        THEN t.amount ELSE 0
      END), 0)::float AS month_three
    FROM categories c
    LEFT JOIN transactions t
      ON t.category_id = c.id
      AND t.user_id = c.user_id
      AND t.type = 'expense'
      AND t.transaction_date >= ${historyStart}::date
      AND t.transaction_date < ${targetStart}::date
    WHERE c.user_id = ${userId}
      AND c.type = 'expense'
    GROUP BY c.id, c.name
    ORDER BY COALESCE(SUM(t.amount), 0) DESC, c.name
    LIMIT 100;
  `;
};

export const getSavingsGoalsRepo = async (userId, fromDate, toDate) => {
  return await sql`
    SELECT
      s.id::int AS goal_id,
      s.title,
      s.target_amount::float AS target_amount,
      COALESCE(SUM(CASE
        WHEN t.type = 'savings' THEN t.amount ELSE 0
      END), 0)::float AS saved_amount,
      COALESCE(SUM(CASE
        WHEN t.type = 'savings'
          AND t.transaction_date >= ${fromDate}::date
        THEN t.amount ELSE 0
      END), 0)::float AS contributions_last_90_days,
      COUNT(DISTINCT date_trunc('month', t.transaction_date)) FILTER (
        WHERE t.type = 'savings'
          AND t.transaction_date >= ${fromDate}::date
          AND t.transaction_date < ${toDate}::date
      )::int AS contribution_months_last_90_days
    FROM savings s
    LEFT JOIN transactions t
      ON t.savings_id = s.id
      AND t.user_id = s.user_id
      AND t.type = 'savings'
      AND t.transaction_date < ${toDate}::date
    WHERE s.user_id = ${userId}
    GROUP BY s.id, s.title, s.target_amount
    ORDER BY s.created_at DESC;
  `;
};

export const getCategoriesRepo = async (userId, type) => {
  return await sql`
    SELECT id::int AS id, name
    FROM categories
    WHERE user_id = ${userId}
      AND type = ${type}
    ORDER BY name
    LIMIT 100;
  `;
};
