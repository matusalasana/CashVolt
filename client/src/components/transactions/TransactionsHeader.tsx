import type { ReactNode } from "react";
import { FileUp, Plus } from "lucide-react";

interface Props {
  onAdd: () => void;
  search: ReactNode;
}

const TransactionsHeader = ({ onAdd, search }: Props) => (
  <header className="transactions-header">
    <div className="transactions-heading">
      <h1>Transactions</h1>
      <p>
        Review your income, expenses, and savings records. Search or filter the
        list to find a transaction and update its details.
      </p>
    </div>

    <div className="transactions-header-controls">
      <div className="transactions-header-search">{search}</div>
      <div className="transactions-header-actions">
        <button
          className="cv-button cv-button--secondary cv-focus-ring"
          type="button"
          disabled
          title="CSV import is not available yet"
        >
          <FileUp size={17} aria-hidden="true" />
          Import CSV
        </button>
        <button
          className="cv-button cv-button--primary cv-focus-ring"
          type="button"
          onClick={onAdd}
        >
          <Plus size={18} aria-hidden="true" />
          Add transaction
        </button>
      </div>
    </div>
  </header>
);

export default TransactionsHeader;
