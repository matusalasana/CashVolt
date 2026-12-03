import {
  ArrowDownLeft,
  ArrowUpRight,
  CreditCard,
  Pencil,
  Trash2,
} from "lucide-react";
import { formatEtbAmount } from "../../utils/format";

interface Props {
  name: string;
  recent_transaction_type: string;
  id: number;
  balance?: number;
  lastTransaction?: number;
  onEdit?: () => void;
  onDelete?: () => void;
}

const AccountCard = ({
  name,
  recent_transaction_type,
  id,
  balance = 0,
  lastTransaction,
  onEdit,
  onDelete,
}: Props) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  
  const transactionType = recent_transaction_type?.toLowerCase();
  const isIncome = transactionType === "income";
  const isExpense = transactionType === "expense";
  const ActivityIcon = isIncome ? ArrowDownLeft : ArrowUpRight;

  return (
    <article className="account-card" aria-label={`${name}, account ${id}`}>
      <div className="account-card-header">
        <div className="account-card-identity">
          <span className="account-card-avatar" aria-hidden="true">
            {initials}
          </span>
          <div className="account-card-heading">
            <h2>{name}</h2>
            <span>Account</span>
          </div>
        </div>

        <div className="account-card-actions">
          <button
            type="button"
            onClick={onEdit}
            className="account-action cv-focus-ring"
            aria-label={`Edit ${name}`}
            title="Edit account"
          >
            <Pencil size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="account-action account-action--delete cv-focus-ring"
            aria-label={`Delete ${name}`}
            title="Delete account"
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="account-card-balance">
        <span className="account-card-balance-label">Available balance</span>
        <p className="account-card-balance-value">
          <span>ETB</span>
          <strong>
            {balance < 0 ? "−" : ""}
            {formatEtbAmount(Math.abs(balance))}
          </strong>
        </p>
      </div>

      <div className="account-card-activity">
        <div className="account-card-activity-heading">
          <CreditCard size={16} aria-hidden="true" />
          <span>Recent activity</span>
        </div>
        {lastTransaction == null ? (
          <span className="account-card-activity-empty">No transactions yet</span>
        ) : (
          <div
            className={`account-card-activity-value${
              isIncome
                ? " account-card-activity-value--income"
                : isExpense
                  ? " account-card-activity-value--expense"
                  : ""
            }`}
          >
            {(isIncome || isExpense) && (
              <ActivityIcon size={16} aria-hidden="true" />
            )}
            <strong>
              {isIncome ? "+ " : isExpense ? "− " : ""}
              ETB {formatEtbAmount(lastTransaction)}
            </strong>
            {transactionType && (
              <span>
                {transactionType.charAt(0).toUpperCase() +
                  transactionType.slice(1)}
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
};

export default AccountCard;