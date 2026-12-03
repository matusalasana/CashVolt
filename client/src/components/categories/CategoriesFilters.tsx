const CategoriesFilters = ({ categoryType, setCategoryType }) => {
  return (
    <div className="categories-filters" role="group" aria-label="Filter categories">
      {[
        { label: "All categories", value: "" },
        { label: "Income", value: "income" },
        { label: "Expense", value: "expense" },
      ].map(({ label, value }) => (
        <button
          key={value || "all"}
          type="button"
          className={`categories-filter cv-focus-ring${categoryType === value ? " is-active" : ""}`}
          onClick={() => setCategoryType(value)}
          aria-pressed={categoryType === value}
        >
          {label}
        </button>
      ))}
    </div>
  );
};

export default CategoriesFilters;