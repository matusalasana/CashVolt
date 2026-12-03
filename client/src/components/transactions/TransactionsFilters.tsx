import { X } from "lucide-react";

interface Props {
  selectedType: string;
  setSelectedType: (type: string) => void;
}

const filters = [
  { value: "", label: "All transactions" },
  { value: "income", label: "Income" },
  { value: "expense", label: "Expense" },
  { value: "savings", label: "Savings" },
];

const TransactionsFilters = ({
  selectedType,
  setSelectedType,
}: Props) => (
  <section className="transactions-filter-panel" aria-label="Filter by transaction type">
    <div className="transactions-filter-panel-heading">
      <h2>Transaction type</h2>
    </div>

    <div className="transactions-filter-options" role="group" aria-label="Transaction type">
      {filters.map(({ value, label }) => (
        <button
          key={value || "all"}
          className={`transactions-filter-option cv-focus-ring${selectedType === value ? " is-active" : ""}`}
          type="button"
          aria-pressed={selectedType === value}
          onClick={() => setSelectedType(value)}
        >
          {label}
        </button>
      ))}
    </div>

    {selectedType && (
      <button
        className="transactions-clear-filter cv-focus-ring"
        type="button"
        onClick={() => setSelectedType("")}
      >
        <X size={15} aria-hidden="true" />
        Clear filter
      </button>
    )}
  </section>
);

export default TransactionsFilters;
