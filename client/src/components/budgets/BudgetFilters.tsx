interface Props {
  month: number;
  year: number;
  setMonth?: (value: number) => void;
  setYear?: (value: number) => void;
  months: string[];
  years: number[];
}

const BudgetFilters = ({
  month,
  year,
  setMonth,
  setYear,
  months,
  years,
}: Props) => {
  return (
    <div className="budget-filters">
      <div className="budget-filter-field">
        <label htmlFor="budget-month">Month</label>
        <select
          id="budget-month"
          className="budget-filter-select cv-focus-ring"
          value={month}
          onChange={(e) => setMonth(Number(e.target.value))}
        >
          {months.map((m, i) => (
            <option key={i + 1} value={i + 1}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div className="budget-filter-field">
        <label htmlFor="budget-year">Year</label>
        <select
          id="budget-year"
          className="budget-filter-select cv-focus-ring"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
        >
          {years.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
      </div>
      
      <div className="budget-filter-action">
        <button
          type="button"
          onClick={() => {
            setMonth(new Date().getMonth() + 1);
            setYear(new Date().getFullYear());
          }}
          className="cv-button cv-button--secondary cv-focus-ring"
        >
          This month
        </button>
      </div>
      
      
    </div>
  );
};

export default BudgetFilters;