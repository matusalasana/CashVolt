const sortColumnMap = {
  created_at: "b.created_at",
  amount: "b.amount",
  spent: "COALESCE(SUM(t.amount), 0)::float",
};

export const buildBudgetsListQuery = (
  userId,
  month,
  year,
  sortBy,
  order,
) => {
  const sortColumn = sortColumnMap[sortBy] ?? sortColumnMap.created_at;
  const sortDirection = order === "ASC" ? "ASC" : "DESC";

  return {
    text: `
      SELECT
        b.id,
        b.category_id,
        b.amount::float,
        b.month,
        b.year,
        b.created_at,
        b.updated_at,
        c.name AS category_name,
        COALESCE(SUM(t.amount), 0)::float AS spent,
        (b.amount - COALESCE(SUM(t.amount), 0))::float AS remaining
      FROM budgets b
      INNER JOIN categories c
        ON b.category_id = c.id
      LEFT JOIN transactions t
        ON t.category_id = b.category_id
        AND t.user_id = b.user_id
        AND EXTRACT(MONTH FROM t.transaction_date) = b.month
        AND EXTRACT(YEAR FROM t.transaction_date) = b.year
      WHERE b.user_id = $1
        AND ($2::int IS NULL OR b.month = $2)
        AND ($3::int IS NULL OR b.year = $3)
      GROUP BY b.id, c.id, c.name
      ORDER BY ${sortColumn} ${sortDirection};
    `,
    values: [userId, month ?? null, year ?? null],
  };
};
