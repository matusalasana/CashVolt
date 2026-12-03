const AnalyticsFilter = ({ month, year, setMonth, setYear, months, years }) => {
  return (
    <div className="analytics-filters">
      <div className="analytics-filter-field">
        <label htmlFor="analytics-month">Month</label>
        <select
          id="analytics-month"
          className="analytics-filter-select cv-focus-ring"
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

      <div className="analytics-filter-field">
        <label htmlFor="analytics-year">Year</label>
        <select
          id="analytics-year"
          className="analytics-filter-select cv-focus-ring"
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
    </div>
  );
};

export default AnalyticsFilter;