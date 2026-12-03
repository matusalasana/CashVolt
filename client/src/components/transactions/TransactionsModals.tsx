import TransactionForm from "./TransactionForm";
import DeleteConfirmationCard from "../DeleteConfirmationCard";

const TransactionsModals = ({
  modals,
  deleteTransaction,
  isDeleting,
  isTransactionLoading,
}) => {
  const {
    isAddOpen,
    setIsAddOpen,

    isEditOpen,
    setIsEditOpen,
    editingTransaction,

    isDeleteOpen,
    setIsDeleteOpen,
    deletingTransaction,
    setDeletingTransaction,
  } = modals;

  return (
    <>
      {isAddOpen && (
        <div className="transactions-modal">
          <div className="transactions-modal-panel" role="dialog" aria-modal="true" aria-label="Add transaction">
            <TransactionForm
              mode="add"
              onSuccess={() => setIsAddOpen(false)}
              isTransactionLoading={isTransactionLoading}
            />
          </div>
          <button
            className="transactions-modal-backdrop"
            type="button"
            onClick={() => setIsAddOpen(false)}
            aria-label="Close add transaction form"
          />
        </div>
      )}

      {isEditOpen && editingTransaction && (
        <div className="transactions-modal">
          <div className="transactions-modal-panel" role="dialog" aria-modal="true" aria-label="Edit transaction">
            <TransactionForm
              mode="edit"
              transaction={editingTransaction}
              onSuccess={() => setIsEditOpen(false)}
              isTransactionLoading={isTransactionLoading}
            />
          </div>
          <button
            className="transactions-modal-backdrop"
            type="button"
            onClick={() => setIsEditOpen(false)}
            aria-label="Close edit transaction form"
          />
        </div>
      )}

      {isDeleteOpen && deletingTransaction && (
        <DeleteConfirmationCard
          item_name="Transaction"
          isDeleting={isDeleting}
          onCancel={() => setIsDeleteOpen(false)}
          onDelete={() => {
            deleteTransaction(deletingTransaction.id, {
              onSuccess: () => {
                setIsDeleteOpen(false);
                setDeletingTransaction(null);
              },
            });
          }}
        />
      )}
    </>
  );
};

export default TransactionsModals;