import { sql } from "../../config/db.js";
import { buildBudgetsListQuery } from "./budgets.listQuery.js";

// GET ALL budgets
export const getBudgetsRepo = async (
  user_id,
  month,
  year,
  sortBy,
  order
) => {
  const query = buildBudgetsListQuery(user_id, month, year, sortBy, order);
  return await sql.query(query.text, query.values);
};


// CREATE budget
export const createBudgetRepo = async (data, user_id) => {
  const { category_id, amount, month, year } = data;

  const result = await sql`
    INSERT INTO budgets (user_id, category_id, amount, month, year)
    VALUES (${user_id}, ${category_id}, ${amount}, ${month}, ${year})
    RETURNING *;
  `;
  return result[0]
};

// UPDATE budget
export const updateBudgetRepo = async (id, data, user_id) => {
  const { amount, category_id, month } = data;

  const result = await sql`
    UPDATE budgets
    SET amount = ${amount}, 
      category_id=${category_id}, 
      month=${month}, 
      updated_at = CURRENT_TIMESTAMP
    WHERE id = ${id} AND user_id = ${user_id}
    RETURNING *;
  `;
  return result[0]
};

// DELETE budget
export const deleteBudgetRepo = async (id, user_id) => {
  const result = await sql`
    DELETE FROM budgets
    WHERE id = ${id} AND user_id = ${user_id}
    RETURNING *;
  `;
  return result[0]
};

// GET SINGLE
export const getBudgetByIdRepo = async (id, user_id) => {
  const result = await sql`
    SELECT * FROM budgets
    WHERE id = ${id} AND user_id = ${user_id}
  `;
  return result[0];
};


// HELPERS
export const getCategoryByIdRepo = async (category_id, user_id) => {
  const result = await sql`
    SELECT * FROM categories 
    WHERE id = ${category_id} AND user_id = ${user_id}
  `;

  return result[0];
};