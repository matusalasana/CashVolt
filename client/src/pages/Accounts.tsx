import { useAccounts, useDeleteAccount } from "../hooks/useAccounts";
import { useAccountModals } from "../components/accounts/useAccountModals";

import AccountsHeader from "../components/accounts/AccountsHeader";
import AccountsGrid from "../components/accounts/AccountsGrid";
import AccountModals from "../components/accounts/AccountModals";
import { formatEtbAmount } from "../utils/format";

const Accounts = () => {
  const { data: accounts, isLoading } = useAccounts();
  const { mutate: deleteAccount, isPending } = useDeleteAccount();

  const modals = useAccountModals();
  const totalBalance =
    accounts?.reduce(
      (total, account) => total + Number(account.available_balance ?? 0),
      0,
    ) ?? 0;

  return (
    <div className="accounts-page">
      <div className="accounts-overview">
        <AccountsHeader
          accountsLength={accounts?.length || 0}
          onAdd={() => modals.setIsAddOpen(true)}
        />
        <section
          className="accounts-total-panel"
          aria-label="Total account balance"
          aria-busy={isLoading}
        >
          <span className="accounts-total-label">Total balance</span>
          {isLoading ? (
            <span
              className="accounts-total-skeleton"
              role="status"
              aria-label="Loading balance"
            />
          ) : (
            <p className="accounts-total-value">
              <span>ETB</span>
              <strong>
                {totalBalance < 0 ? "−" : ""}
                {formatEtbAmount(Math.abs(totalBalance))}
              </strong>
            </p>
          )}
        </section>
      </div>

      <AccountsGrid
        accounts={accounts}
        isLoading={isLoading}
        onEdit={(acnt) => {
          modals.setEditingAccount(acnt);
          modals.setIsEditOpen(true);
        }}
        onDelete={(acnt) => {
          modals.setDeletingAccount(acnt);
          modals.setIsDeleteOpen(true);
        }}
      />

      <AccountModals
        {...modals}
        deleteAccount={deleteAccount}
        isPending={isPending}
      />
    </div>
  );
};

export default Accounts;