import { Wallet } from "lucide-react";

const AccountsEmptyState = () => {
  return (
    <section className="accounts-empty-state">
      <span className="accounts-empty-icon" aria-hidden="true">
        <Wallet size={22} />
      </span>
      <div>
        <h2>No accounts yet</h2>
        <p>Add your first account with the button above to see its balance here.</p>
      </div>
    </section>
  );
};

export default AccountsEmptyState;