const AnalyticsLoader = () => {
  return (
    <div className="analytics-page" role="status" aria-label="Loading analytics">
      <div className="analytics-loader-heading" />
      <div className="analytics-summary">
        {[...Array(3)].map((_, i) => <div key={i} className="analytics-skeleton" />)}
      </div>
      <div className="analytics-grid">
        {[...Array(3)].map((_, i) => <div key={i} className="analytics-skeleton analytics-skeleton--card" />)}
      </div>
    </div>
  );
};

export default AnalyticsLoader;