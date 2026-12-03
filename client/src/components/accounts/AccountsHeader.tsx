import { Wallet, Plus } from "lucide-react";

interface Props {
  onAdd: () => void;
  accountsLength: number;
}

const AccountsHeader = ({ accountsLength, onAdd }: Props) => {
  return (
    <header className="accounts-header">
      <div className="accounts-heading">
        <span className="accounts-heading-icon" aria-hidden="true">
          <Wallet size={20} />
        </span>
        <div>
          <h1 className="accounts-title">Accounts</h1>
          <p className="accounts-description">
            Keep cash, bank, and wallet balances separate, then link each
            transaction to the account it belongs to.
          </p>
          <span className="accounts-count">
            {accountsLength} {accountsLength === 1 ? "account" : "accounts"}
          </span>
        </div>
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="cv-button cv-button--primary cv-focus-ring accounts-add-button"
      >
        <Plus size={18} aria-hidden="true" />
        Add account
      </button>
    </header>
  );
};

export default AccountsHeader;