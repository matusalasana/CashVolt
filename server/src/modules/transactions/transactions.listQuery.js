const sortColumnMap = {
  created_at: "t.created_at",
  amount: "t.amount",
  transaction_date: "t.transaction_date",
};

export const buildTransactionsListQuery = (
  userId,
  type,
  sortBy,
  order,
  limit,
  offset,
  searchText,
) => {
  const sortColumn = sortColumnMap[sortBy] ?? sortColumnMap.created_at;
  const sortDirection = order === "ASC" ? "ASC" : "DESC";
  const parsedLimit = Number(limit);
  const parsedOffset = Number(offset);

  return {
    text: `
      SELECT
        t.id,
        t.amount::float,
        t.type,
        t.description,
        t.account_id::float,
        t.category_id::float,
        t.transaction_date,
        t.savings_id::float,
        t.created_at,
        t.updated_at,
        a.name AS account_name,
        c.name AS category_name,
        s.title AS savings_title
      FROM transactions t
      LEFT JOIN accounts a ON t.account_id = a.id
      LEFT JOIN categories c ON t.category_id = c.id
      LEFT JOIN savings s ON s.id = t.savings_id
      WHERE t.user_id = $1
        AND ($2::text IS NULL OR t.description_tsv @@ plainto_tsquery('english', $2))
        AND ($3::text IS NULL OR t.type = $3)
      ORDER BY ${sortColumn} ${sortDirection}
      LIMIT $4
      OFFSET $5;
    `,
    values: [
      userId,
      searchText?.trim() || null,
      type || null,
      Number.isInteger(parsedLimit) && parsedLimit > 0 ? parsedLimit : 10,
      Number.isInteger(parsedOffset) && parsedOffset >= 0 ? parsedOffset : 0,
    ],
  };
};
