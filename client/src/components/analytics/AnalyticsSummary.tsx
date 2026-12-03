import { Wallet, TrendingDown, TrendingUp, AlertTriangle, CheckCircle2 } from "lucide-react";
import EtbAmount from "../EtbAmount";

type AnalyticsSummaryProps = {
  summary: {
    totalBudget: number;
    totalSpent: number;
    totalRemaining: number;
    overBudgetCount: number;
    onTrackCount: number;
  };
};

const AnalyticsSummary = ({ summary }: AnalyticsSummaryProps) => {
  const {
    totalBudget,
    totalSpent,
    totalRemaining,
    overBudgetCount,
    onTrackCount,
  } = summary;
  
  return (
    <section className="analytics-summary" aria-label="Budget summary">
      <article className="analytics-summary-card">
        <div>
          <span>Total budgeted</span>
          <EtbAmount amount={totalBudget} className="analytics-summary-amount" />
        </div>
        <Wallet aria-hidden="true" />
      </article>
      <article className="analytics-summary-card">
        <div>
          <span>Total spent</span>
          <EtbAmount amount={totalSpent} className="analytics-summary-amount analytics-summary-amount--expense" />
        </div>
        <TrendingDown aria-hidden="true" />
      </article>
      <article className="analytics-summary-card analytics-summary-card--remaining">
        <div>
          <span>Left to spend</span>
          <EtbAmount
            amount={Math.abs(totalRemaining)}
            className={`analytics-summary-amount${totalRemaining < 0 ? " analytics-summary-amount--expense" : ""}`}
          />
          {totalRemaining < 0 && <span className="analytics-summary-status">Over budget</span>}
        </div>
        {totalRemaining < 0 ? <AlertTriangle aria-hidden="true" /> : <TrendingUp aria-hidden="true" />}
      </article>
      <article className="analytics-summary-count">
        <AlertTriangle aria-hidden="true" />
        <span><strong>{overBudgetCount}</strong> categories over budget</span>
      </article>
      <article className="analytics-summary-count">
        <CheckCircle2 aria-hidden="true" />
        <span><strong>{onTrackCount}</strong> categories on track</span>
      </article>
    </section>
  );
};

export default AnalyticsSummary;