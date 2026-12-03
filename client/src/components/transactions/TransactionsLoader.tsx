const TransactionsLoader = () => (
  <div className="transactions-loading" role="status" aria-label="Loading transactions">
    <div className="transactions-loading-heading" />
    {[...Array(5)].map((_, index) => (
      <div className="transactions-loading-row" key={index}>
        <span />
        <div>
          <span />
          <span />
        </div>
        <span />
      </div>
    ))}
    <span className="sr-only">Loading transactions…</span>
  </div>
);

export default TransactionsLoader;
