import assert from "node:assert/strict";
import test from "node:test";
import { buildBudgetsListQuery } from "./budgets.listQuery.js";

test("budget list query uses supported parameterized filters and allowlisted ordering", async () => {
  const query = buildBudgetsListQuery(42, 12, 2026, "spent", "ASC");

  assert.match(query.text, /b\.user_id = \$1/);
  assert.match(query.text, /\(\$2::int IS NULL OR b\.month = \$2\)/);
  assert.match(query.text, /\(\$3::int IS NULL OR b\.year = \$3\)/);
  assert.match(query.text, /ORDER BY COALESCE\(SUM\(t\.amount\), 0\)::float ASC/);
  assert.deepEqual(query.values, [42, 12, 2026]);
});

test("budget list query defaults unknown sort input to a fixed safe column", async () => {
  const query = buildBudgetsListQuery(
    42,
    undefined,
    undefined,
    "amount; DROP TABLE budgets",
    "ASC",
  );

  assert.match(query.text, /ORDER BY b\.created_at ASC/);
  assert.deepEqual(query.values, [42, null, null]);
});
