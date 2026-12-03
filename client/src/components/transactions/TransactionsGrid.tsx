import TransactionCard from "./TransactionCard";
import TransactionsLoader from "./TransactionsLoader";
import { formatDate, formatEtbAmount } from "../../utils/format";

type Transaction = {
  id: number;
  amount: number;
  type: "income" | "expense" | "savings";
  description?: string;
  transaction_date: string | Date;
  category_name?: string;
  account_name?: string;
  account?: string;
  savings_title?: string;
};

interface Props {
  transactions?: Transaction[] | null;
  isLoading: boolean;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
}

interface DayGroup {
  key: string;
  transactions: Transaction[];
  income: number;
  expense: number;
  savings: number;
}

const getDateKey = (date: string | Date) => {
  if (date instanceof Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  return date.slice(0, 10);
};

const formatDateLabel = (key: string) => {
  const [year, month, day] = key.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  const today = new Date();
  const todayKey = getDateKey(today);
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
  const yesterdayKey = getDateKey(yesterday);

  if (key === todayKey) return "Today";
  if (key === yesterdayKey) return "Yesterday";

  return formatDate(date, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

const getDayGroups = (transactions: Transaction[] = []): DayGroup[] => {
  const groups = new Map<string, DayGroup>();

  transactions.forEach((transaction) => {
    const key = getDateKey(transaction.transaction_date);
    const group = groups.get(key) ?? {
      key,
      transactions: [],
      income: 0,
      expense: 0,
      savings: 0,
    };

    group.transactions.push(transaction);
    group[transaction.type] += Number(transaction.amount);
    groups.set(key, group);
  });

  return Array.from(groups.values());
};

const TransactionsGrid = ({
  transactions,
  isLoading,
  onEdit,
  onDelete,
}: Props) => {
  if (isLoading) return <TransactionsLoader />;
  if (!transactions?.length) return null;

  const groups = getDayGroups(transactions);

  return (
    <div className="transactions-table" role="table" aria-label="Transactions">
      <div className="transactions-table-header" role="row">
        <div className="transactions-selection-cell" role="columnheader">
          <input
            type="checkbox"
            disabled
            aria-label="Bulk selection is not available yet"
            title="Bulk selection is not available yet"
          />
        </div>
        <div role="columnheader">Transaction</div>
        <div className="transactions-type-heading" role="columnheader">Type</div>
        <div className="transactions-amount-heading" role="columnheader">Amount</div>
      </div>

      {groups.map((group) => (
        <div className="transactions-day-group" role="rowgroup" key={group.key}>
          <div className="transactions-day-heading" role="row">
            <div
              className="transactions-day-heading-content"
              role="cell"
              aria-colspan={4}
            >
              <h2>{formatDateLabel(group.key)}</h2>
              <div className="transactions-day-totals" aria-label="Daily totals">
                {group.income > 0 && (
                  <span className="transactions-day-total transactions-day-total--income">
                    Income <strong>+ ETB {formatEtbAmount(group.income)}</strong>
                  </span>
                )}
                {group.expense > 0 && (
                  <span className="transactions-day-total transactions-day-total--expense">
                    Expenses <strong>− ETB {formatEtbAmount(group.expense)}</strong>
                  </span>
                )}
                {group.savings > 0 && (
                  <span className="transactions-day-total">
                    Savings <strong>ETB {formatEtbAmount(group.savings)}</strong>
                  </span>
                )}
              </div>
            </div>
          </div>

          {group.transactions.map((transaction) => (
            <TransactionCard
              key={transaction.id}
              variant="row"
              showSelection
              amount={transaction.amount}
              date={transaction.transaction_date}
              type={transaction.type}
              description={transaction.description}
              category={transaction.category_name}
              onEdit={() => onEdit(transaction)}
              onDelete={() => onDelete(transaction)}
              title={transaction.savings_title}
              account={transaction.account_name || transaction.account || ""}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default TransactionsGrid;
