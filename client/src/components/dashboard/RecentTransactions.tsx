import { ArrowRightIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { useTransactions } from "../../hooks/useTransactions";
import RectangularLoadingSkeleton from "../RectangularLoadingSkeleton";
import TransactionCard from "../transactions/TransactionCard";

const RecentTransactions = () => {
  const { data: transactions, isLoading } =
    useTransactions("", "created_at", "desc", 5, 0);

  if (isLoading) {
    return <RectangularLoadingSkeleton amount={5} height="h-16" />;
  }

  return (
    <section className="dashboard-panel" aria-label="Recent transactions">
      <header className="dashboard-panel-header">
        <h2 className="dashboard-panel-title">Recent transactions</h2>
        <Link className="dashboard-panel-link cv-focus-ring" to="/transactions">
          View all
          <ArrowRightIcon size={16} aria-hidden="true" />
        </Link>
      </header>

      {transactions?.length ? (
        <div>
          {transactions.map((transaction) => (
            <TransactionCard
              key={transaction.id}
              amount={transaction.amount}
              date={transaction.transaction_date}
              type={transaction.type}
              category={transaction.category_name}
              account={transaction.account}
            />
          ))}
        </div>
      ) : (
        <p className="dashboard-empty-state">
          Your recent transactions will appear here.
        </p>
      )}
    </section>
  );
};

export default RecentTransactions;
