import {
  ArrowDownRight,
  ArrowUpRight,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import RectangularLoadingSkeleton from "../RectangularLoadingSkeleton";
import { formatEtbAmount } from "../../utils/format";

interface BalancesOverviewProps {
  total_balance: number;
  total_income: number;
  total_expense: number;
  total_budget: number;
  total_savings: number;
  percentageOfBalance: number;
  percentageOfIncome: number;
  percentageOfExpense: number;
  percentageOfSavings: number;
  percentageOfBudget: number;
  isLoading: boolean;
}

const formatChange = (amount: number) =>
  `${amount > 0 ? "+" : amount < 0 ? "−" : ""}${Math.abs(amount)}%`;

const BalancesOverview = ({
  total_balance,
  total_income,
  total_expense,
  total_budget,
  percentageOfBalance,
  percentageOfIncome,
  percentageOfExpense,
  isLoading,
}: BalancesOverviewProps) => {
  const remainingBudget = total_budget - total_expense;
  const netIsNegative = total_balance < 0;
  const remainingIsNegative = remainingBudget < 0;

  const metrics = [
    {
      label: "Income",
      value: total_income,
      sign: "+",
      change: percentageOfIncome,
      Icon: ArrowUpRight,
      tone: "income",
    },
    {
      label: "Expense",
      value: total_expense,
      sign: "−",
      change: percentageOfExpense,
      Icon: ArrowDownRight,
      tone: "expense",
    },
    {
      label: "Net",
      value: Math.abs(total_balance),
      sign: netIsNegative ? "−" : total_balance > 0 ? "+" : "",
      change: percentageOfBalance,
      Icon: netIsNegative ? TrendingDown : TrendingUp,
      tone: netIsNegative ? "net-negative" : "net-positive",
    },
  ];

  if (isLoading) {
    return (
      <RectangularLoadingSkeleton
        amount={4}
        height="h-40"
        style="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full"
      />
    );
  }

  return (
    <section className="dashboard-balance-overview" aria-label="Monthly balances">
      <div className="dashboard-balance-primary">
        <div>
          <span className="dashboard-eyebrow">Total balance</span>
          <div className="dashboard-balance-value">
            <span>ETB</span>
            <strong>
              {netIsNegative ? "−" : ""}
              {formatEtbAmount(Math.abs(total_balance))}
            </strong>
          </div>
        </div>
        <div className="dashboard-spend-left">
          <span>
            {remainingIsNegative
              ? "Over budget this month"
              : "Left to spend this month"}
          </span>
          <strong>
            ETB {formatEtbAmount(Math.abs(remainingBudget))}
          </strong>
        </div>
      </div>

      <div className="dashboard-balance-metrics">
        {metrics.map(({ label, value, sign, change, Icon, tone }) => (
          <article className="dashboard-metric-card" key={label}>
            <div className="dashboard-metric-heading">
              <span className={`dashboard-metric-icon dashboard-metric-icon--${tone}`}>
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="dashboard-metric-label">{label}</span>
            </div>
            <div>
              <p className={`dashboard-metric-value dashboard-metric-value--${tone}`}>
                {sign && <span>{sign}</span>}
                <span>ETB</span>
                {formatEtbAmount(value)}
              </p>
              <p className="dashboard-metric-change">
                {change >= 0 ? (
                  <TrendingUp size={14} aria-hidden="true" />
                ) : (
                  <TrendingDown size={14} aria-hidden="true" />
                )}
                <span>{formatChange(change)} from last month</span>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default BalancesOverview;
