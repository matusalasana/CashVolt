import { ArrowDownWideNarrow, ArrowUpWideNarrow, SortAsc } from "lucide-react";

const sorts = [
  { name: "Created date", value: "created_at", default: true },
  { name: "Budget amount", value: "amount" },
  { name: "Amount spent", value: "spent" },
];

const BudgetSorts = ({
  order,
  isLoading,
  onClickDescending,
  onSortChange,
}) => {
  return (
    <div className="budgets-sort">
      <div className="budgets-sort-label">
        <SortAsc size={17} aria-hidden="true" />
        <span>Sort by</span>
      </div>

      <select
        className="budget-filter-select cv-focus-ring budgets-sort-select"
        aria-label="Sort budgets"
        onChange={(e) => onSortChange(e.target.value)}
        disabled={isLoading}
      >
        {sorts.map((sort) => (
          <option key={sort.value} value={sort.value}>
            {sort.name}
          </option>
        ))}
      </select>

      <button
        type="button"
        onClick={onClickDescending}
        disabled={isLoading}
        className="cv-button cv-button--secondary cv-focus-ring budgets-sort-order"
        aria-label={order === "desc" ? "Sort ascending" : "Sort descending"}
      >
        {order === "desc" ? (
          <>
            <ArrowDownWideNarrow size={16} aria-hidden="true" />
            <span>Descending</span>
          </>
        ) : (
          <>
            <ArrowUpWideNarrow size={16} aria-hidden="true" />
            <span>Ascending</span>
          </>
        )}
      </button>
    </div>
  );
};

export default BudgetSorts;