import { LayoutGrid } from "lucide-react";

const AnalyticsEmptyState = () => {
  return (
    <section className="analytics-empty">
      <span className="analytics-empty-icon" aria-hidden="true">
        <LayoutGrid size={22} />
      </span>
      <div>
        <h2>No budget activity for this period</h2>
        <p>Choose another month or year to review your budget progress.</p>
      </div>
    </section>
  );
};

export default AnalyticsEmptyState;