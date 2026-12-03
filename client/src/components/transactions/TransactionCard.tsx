import {
  ArrowDownRight,
  ArrowUpRight,
  Calendar,
  Pencil,
  PiggyBank,
  Tag,
  Trash2,
} from "lucide-react";
import { formatDate, formatEtbAmount } from "../../utils/format";

interface TransactionProps {
  amount: number;
  account: string;
  date: string | Date;
  type: "income" | "expense" | "savings";
  category?: string;
  description?: string;
  title?: string;
  onEdit?: () => void;
  onDelete?: () => void;
  variant?: "card" | "row";
  showSelection?: boolean;
}

const TransactionCard = ({
  amount,
  account,
  date,
  type,
  category,
  description,
  title,
  onEdit,
  onDelete,
  variant = "card",
  showSelection = false,
}: TransactionProps) => {
  const isIncome = type === "income";
  const isExpense = type === "expense";
  const isSavings = type === "savings";
  const isRow = variant === "row";
  const isEditable = Boolean(onEdit || onDelete);
  const TypeIcon = isIncome ? ArrowUpRight : isExpense ? ArrowDownRight : PiggyBank;
  const sign = isIncome ? "+" : isExpense ? "−" : "";
  const primaryText = description || (isSavings ? title : category) || "Transaction";
  const secondaryText = description
    ? [category, account].filter(Boolean).join(" · ")
    : account;

  return (
    <article
      className={`transaction-card${isEditable ? " transaction-card--editable" : ""}${isRow ? " transaction-card--row" : ""}`}
      role={isRow ? "row" : undefined}
    >
      {showSelection && (
        <div className="transaction-selection-cell" role="cell">
          <input
            type="checkbox"
            disabled
            aria-label="Bulk selection is not available yet"
            title="Bulk selection is not available yet"
          />
        </div>
      )}

      <div className="transaction-main" role={isRow ? "cell" : undefined}>
        <span className="transaction-category-icon" aria-hidden="true">
          <Tag size={18} />
        </span>
        <div className="transaction-description">
          <p>{primaryText}</p>
          <span>{secondaryText || (isSavings ? "Savings" : type)}</span>
        </div>
      </div>

      {isRow && (
        <div className="transaction-type-label" role="cell">
          {isSavings ? "Savings" : isIncome ? "Income" : "Expense"}
        </div>
      )}

      <div className="transaction-detail" role={isRow ? "cell" : undefined}>
        <div className="transaction-amount-group">
          <p
            className={`transaction-amount${isIncome ? " transaction-amount--income" : ""}${isExpense ? " transaction-amount--expense" : ""}`}
            aria-label={`${type}: ${sign ? `${sign} ` : ""}ETB ${formatEtbAmount(amount)}`}
          >
            {sign && <span aria-hidden="true">{sign}</span>}
            <span className="transaction-type-mark" aria-hidden="true">
              <TypeIcon size={16} />
            </span>
            <span>ETB {formatEtbAmount(amount)}</span>
          </p>
          {!isRow && (
            <p className="transaction-date">
              <Calendar size={12} aria-hidden="true" />
              {formatDate(date)}
            </p>
          )}
        </div>

        {isEditable && (
          <div className="transaction-actions">
            {onEdit && (
              <button
                className="transaction-action transaction-action--edit cv-focus-ring"
                type="button"
                onClick={onEdit}
                aria-label="Edit transaction"
              >
                <Pencil size={16} aria-hidden="true" />
              </button>
            )}
            {onDelete && (
              <button
                className="transaction-action transaction-action--delete cv-focus-ring"
                type="button"
                onClick={onDelete}
                aria-label="Delete transaction"
              >
                <Trash2 size={16} aria-hidden="true" />
              </button>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default TransactionCard;
