import { CalendarDays, Pencil, Tags, Trash2 } from "lucide-react";
import { formatEtbAmount } from "../../utils/format";

type Props = {
  id?:number;
  amount: number;
  category: string;
  month: number;
  year: number;
  spent: number; 
  remaining: number;
  onEdit?: () => void;
  onDelete?: () => void;
};


const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const BudgetCard = ({
  amount,
  spent,
  remaining,
  category,
  month,
  year,
  onEdit,
  onDelete,
}: Props) => {
  const percent = Math.min((spent / amount) * 100, 100);
  const isOver = remaining < 0;
  const isNearLimit = percent >= 80 && !isOver;
  const progressTone = isOver
    ? "budget-progress--over"
    : isNearLimit
      ? "budget-progress--warning"
      : "budget-progress--normal";
  return (
    <article className="budget-card" aria-label={`${category} budget`}>
      <div className="budget-card-header">
        <div className="budget-card-category">
          <span className="budget-category-icon" aria-hidden="true">
            <Tags size={18} />
          </span>
          <div className="budget-card-heading">
            <h2>{category}</h2>
            <p>
              <CalendarDays size={14} aria-hidden="true" />
              {MONTHS[month - 1]} {year}
            </p>
          </div>
        </div>

        <div className="budget-card-actions">
          <button
            type="button"
            onClick={onEdit}
            className="budget-card-action cv-focus-ring"
            aria-label={`Edit ${category} budget`}
            title="Edit budget"
          >
            <Pencil size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="budget-card-action budget-card-action--delete cv-focus-ring"
            aria-label={`Delete ${category} budget`}
            title="Delete budget"
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className={`budget-card-remaining${isOver ? " is-over" : ""}`}>
        <span>{isOver ? "Over budget" : "Left to spend"}</span>
        <p>
          <span>ETB</span>
          <strong>{formatEtbAmount(Math.abs(remaining))}</strong>
          <span>{isOver ? "over" : "left"}</span>
        </p>
      </div>

      <div className="budget-card-amounts">
        <div>
          <span>Spent</span>
          <strong>ETB {formatEtbAmount(spent)}</strong>
        </div>
        <div>
          <span>Limit</span>
          <strong>ETB {formatEtbAmount(amount)}</strong>
        </div>
      </div>

      <div className="budget-card-progress">
        <div className="budget-progress-labels">
          <span>{isOver ? "Over limit" : isNearLimit ? "Near limit" : "On track"}</span>
          <strong>{Math.round(percent)}% used</strong>
        </div>
        <progress
          className={`budget-progress ${progressTone}`}
          value={percent}
          max={100}
          aria-label={`${category} budget used`}
        >
          {Math.round(percent)}%
        </progress>
      </div>

    </article>
  );
};

export default BudgetCard;