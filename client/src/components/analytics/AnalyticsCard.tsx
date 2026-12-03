import BudgetAnalyticsCard from "./BudgetAnalyticsCard";

type AnalyticsData = {
  category_name: string;
  amount: number;
  spent: number;
  remaining: number;
  month: number;
  year: number;
};

type AnalyticsGridProps = {
  data: AnalyticsData[];
};

const AnalyticsGrid = ({ data }: AnalyticsGridProps) => {
  if (!data?.length) {
    return (
      <section className="analytics-empty">
        <h2>No budget activity for this period</h2>
        <p>Try a different month or year to review your budget progress.</p>
      </section>
    );
  }

  return (
    <div className="analytics-grid">
      {data.map((b, index) => (
        <BudgetAnalyticsCard
          key={index}
          name={b.category_name}
          spent={b.spent}
          budget={b.amount}
          remaining={b.remaining}
          month={b.month}
          year={b.year}
        />
      ))}
    </div>
  );
};

export default AnalyticsGrid;