import assert from "node:assert/strict";
import test from "node:test";
import { buildTransactionsListQuery } from "./transactions.listQuery.js";

test("transaction list query uses supported parameterized filters and allowlisted ordering", async () => {
  const query = buildTransactionsListQuery(
    42,
    "expense",
    "transaction_date",
    "ASC",
    "10",
    "20",
    "  groceries  ",
  );

  assert.match(query.text, /t\.user_id = \$1/);
  assert.match(query.text, /plainto_tsquery\('english', \$2\)/);
  assert.match(query.text, /\(\$3::text IS NULL OR t\.type = \$3\)/);
  assert.match(query.text, /ORDER BY t\.transaction_date ASC/);
  assert.match(query.text, /LIMIT \$4\s+OFFSET \$5/);
  assert.deepEqual(query.values, [42, "groceries", "expense", 10, 20]);
});

test("transaction list query safely defaults sort, type, search, limit, and offset", async () => {
  const query = buildTransactionsListQuery(
    42,
    "",
    "amount; DROP TABLE transactions",
    "SIDEWAYS",
    "invalid",
    "-1",
    "  ",
  );

  assert.match(query.text, /ORDER BY t\.created_at DESC/);
  assert.deepEqual(query.values, [42, null, null, 10, 0]);
});
