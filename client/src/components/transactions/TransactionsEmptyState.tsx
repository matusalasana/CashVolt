import { Plus, ReceiptText } from "lucide-react";

interface Props {
  onAdd: () => void;
}

const TransactionsEmptyState = ({ onAdd }: Props) => (
  <section className="transactions-empty-state" aria-label="No transactions">
    <span className="transactions-empty-icon" aria-hidden="true">
      <ReceiptText size={25} />
    </span>
    <h2>No transactions yet</h2>
    <p>Add your first transaction to start understanding where your money goes.</p>
    <button
      className="cv-button cv-button--primary cv-focus-ring"
      type="button"
      onClick={onAdd}
    >
      <Plus size={18} aria-hidden="true" />
      Add transaction
    </button>
  </section>
);

export default TransactionsEmptyState;
