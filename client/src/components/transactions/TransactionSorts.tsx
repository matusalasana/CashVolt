import { ArrowDownWideNarrow, ArrowUpWideNarrow, SortAsc } from "lucide-react";

const sorts = [
  { name: "Created at", value: "created_at" },
  { name: "Transaction date", value: "transaction_date" },
  { name: "Amount", value: "amount" },
];

interface Props {
  order: string;
  isLoading: boolean;
  onClickDescending: () => void;
  onSortChange: (value: string) => void;
}

const TransactionSorts = ({
  order,
  isLoading,
  onClickDescending,
  onSortChange,
}: Props) => (
  <div className="transactions-sort-bar">
    <div className="transactions-sort-label">
      <SortAsc size={17} aria-hidden="true" />
      <span>Sort by</span>
    </div>

    <label className="transactions-sort-select">
      <span className="sr-only">Sort transactions by</span>
      <select
        onChange={(event) => onSortChange(event.target.value)}
        disabled={isLoading}
      >
        {sorts.map(({ name, value }) => (
          <option key={value} value={value}>
            {name}
          </option>
        ))}
      </select>
    </label>

    <button
      className="cv-button cv-button--secondary transactions-sort-order cv-focus-ring"
      type="button"
      onClick={onClickDescending}
      disabled={isLoading}
      aria-label={`Sort ${order === "desc" ? "ascending" : "descending"}`}
    >
      {order === "desc" ? (
        <ArrowDownWideNarrow size={17} aria-hidden="true" />
      ) : (
        <ArrowUpWideNarrow size={17} aria-hidden="true" />
      )}
      {order === "desc" ? "Newest first" : "Oldest first"}
    </button>
  </div>
);

export default TransactionSorts;
