import React from "react";
import {
  Wallet,
  Calendar,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import EtbAmount from "../EtbAmount";

interface BudgetAnalyticsCardProps {
  name: string;
  spent: number;
  budget: number;
  remaining: number;
  month: number;
  year: number;
}

const BudgetAnalyticsCard: React.FC<BudgetAnalyticsCardProps> = ({
  name,
  spent,
  budget,
  remaining,
  month,
  year,
}) => {
  const percentSpent =
    budget > 0 ? Math.min(Math.round((spent / budget) * 100), 100) : 0;

  const isOverBudget = Number(spent) > Number(budget);
  const isNearLimit = percentSpent >= 85 && !isOverBudget;
  
  const getStatus = () => {
    if (isOverBudget)
      return {
        label: "Over budget",
        color: "analytics-budget-status--over",
        icon: <AlertTriangle size={16} />,
      };

    if (isNearLimit)
      return {
        label: "Near limit",
        color: "analytics-budget-status--warning",
        icon: <AlertTriangle size={16} />,
      };

    return {
      label: "On track",
      color: "analytics-budget-status--normal",
      icon: <CheckCircle2 size={16} />,
    };
  };

  const status = getStatus();

  // Format month number to name
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];
  const monthName = monthNames[month - 1];

  return (
    <article className="analytics-budget-card">
      <header className="analytics-budget-header">
        <div>
          <h2><Wallet size={18} aria-hidden="true" />{name}</h2>
          <p><Calendar size={14} aria-hidden="true" />{monthName} {year}</p>
        </div>
        <div className={`analytics-budget-status ${status.color}`}>
            {status.icon}
            {status.label}
        </div>
      </header>

      <div className="analytics-budget-progress">
        <div className="analytics-budget-progress-labels">
          <span>Budget used</span>
          <strong>{percentSpent}%</strong>
        </div>
        <progress
          className={`analytics-budget-progress-bar ${isOverBudget ? "is-over" : isNearLimit ? "is-warning" : ""}`}
          value={percentSpent}
          max={100}
          aria-label={`${name} budget used`}
        />
        {remaining < 0 && (
          <p className="analytics-budget-over">
            <EtbAmount amount={Math.abs(remaining)} /> over
          </p>
        )}
      </div>

      <div className="analytics-budget-values">
        <div><span>Spent</span><EtbAmount amount={spent} /></div>
        <div><span>Budget</span><EtbAmount amount={budget} /></div>
        <div>
          <span>{remaining < 0 ? "Over" : "Left"}</span>
          <EtbAmount amount={Math.abs(remaining)} className={remaining < 0 ? "analytics-budget-value--over" : ""} />
        </div>
      </div>
    </article>
  );
};

export default BudgetAnalyticsCard;