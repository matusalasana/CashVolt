import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { RefreshCw, SlidersHorizontal, X } from "lucide-react";

import { useTransactions, useDeleteTransaction } from "../hooks/useTransactions";
import TransactionSearch from "../components/transactions/TransactionSearch";
import TransactionPagination from "../components/transactions/TransactionPagination";
import TransactionsHeader from "../components/transactions/TransactionsHeader";
import TransactionsFilters from "../components/transactions/TransactionsFilters";
import TransactionsGrid from "../components/transactions/TransactionsGrid";
import TransactionsEmptyState from "../components/transactions/TransactionsEmptyState";
import TransactionsModals from "../components/transactions/TransactionsModals";
import TransactionSorts from "../components/transactions/TransactionSorts";
import { getErrorMessage } from "../utils/getErrorMessage";

const Transaction = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [selectedType, setSelectedType] = useState("");
  const [pageNumber, setPageNumber] = useState(1);
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  
  // Modal controllers
  const [isAddOpen, setIsAddOpen] = useState(
    Boolean(location.state?.openCreateTransaction),
  );
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [deletingTransaction, setDeletingTransaction] = useState(null);
  
  const [sortBy, setSortBy] = useState("");
  const [order, setOrder] = useState("desc");

  const transactionsLimit = 10;
  const offset = transactionsLimit * (pageNumber - 1);

  const {
    data: transactions,
    isLoading,
    error,
    isFetching,
    refetch,
  } =
    useTransactions(selectedType, sortBy, order, transactionsLimit, offset);

  const { mutate: deleteTransaction, isPending } =
    useDeleteTransaction();
    
  const modals = {
    isAddOpen,
    setIsAddOpen,

    isEditOpen,
    setIsEditOpen,
    editingTransaction,

    isDeleteOpen,
    setIsDeleteOpen,
    deletingTransaction,
    setDeletingTransaction}

    useEffect(() => {
      const handleOpenCreateTransaction = () => setIsAddOpen(true);
      window.addEventListener(
        "cashvolt:open-transaction-create",
        handleOpenCreateTransaction,
      );
      return () =>
        window.removeEventListener(
          "cashvolt:open-transaction-create",
          handleOpenCreateTransaction,
        );
    }, []);

    useEffect(() => {
      if (location.state?.openCreateTransaction) {
        navigate(location.pathname, { replace: true, state: null });
      }
    }, [location.pathname, location.state, navigate]);

  return (
    <div className="transactions-page">
      <TransactionsHeader
        onAdd={() => setIsAddOpen(true)}
        search={<TransactionSearch disabled />}
      />

      <div className="transactions-layout">
        <aside className="transactions-desktop-filters" aria-label="Transaction filters">
          <TransactionsFilters
            selectedType={selectedType}
            setSelectedType={setSelectedType}
          />
        </aside>

        <section className="transactions-content" aria-label="Transaction list">
          <div className="transactions-mobile-tools">
            <button
              className="cv-button cv-button--secondary transactions-mobile-filter-button cv-focus-ring"
              type="button"
              onClick={() => setIsFiltersOpen(true)}
            >
              <SlidersHorizontal size={17} aria-hidden="true" />
              Filters
            </button>
          </div>

          <TransactionSorts
            order={order}
            onClickDescending={() => {
              setOrder(order === "desc" ? "asc" : "desc");
            }}
            onSortChange={(value) => setSortBy(value)}
            isLoading={isLoading}
          />

          {error ? (
            <div className="transactions-fetch-error" role="alert">
              <p>{getErrorMessage(error)}</p>
              <button
                className="cv-button cv-button--secondary cv-focus-ring"
                type="button"
                disabled={isFetching}
                onClick={() => void refetch()}
              >
                <RefreshCw size={16} aria-hidden="true" />
                Try again
              </button>
            </div>
          ) : (
            <>
              <TransactionsGrid
                transactions={transactions}
                isLoading={isLoading}
                onEdit={(tx) => {
                  setEditingTransaction(tx);
                  setIsEditOpen(true);
                }}
                onDelete={(tx) => {
                  setDeletingTransaction(tx);
                  setIsDeleteOpen(true);
                }}
              />

              {!isLoading && !transactions?.length && (
                <TransactionsEmptyState onAdd={() => setIsAddOpen(true)} />
              )}

              <TransactionPagination
                onClickNext={() => setPageNumber((prev) => prev + 1)}
                onClickPrevious={() => setPageNumber((prev) => prev - 1)}
                pageNumber={pageNumber}
                isLastPage={transactions?.length < transactionsLimit}
                isFirstPage={pageNumber === 1}
                transactions={transactions}
              />
            </>
          )}
        </section>
      </div>

      {isFiltersOpen && (
        <div
          className="transactions-filter-sheet"
          onClick={() => setIsFiltersOpen(false)}
        >
          <section
            className="transactions-filter-sheet-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="transactions-filter-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="transactions-filter-sheet-heading">
              <h2 id="transactions-filter-title">Filters</h2>
              <button
                className="cv-icon-button cv-focus-ring"
                type="button"
                onClick={() => setIsFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>
            <TransactionsFilters
              selectedType={selectedType}
              setSelectedType={setSelectedType}
            />
          </section>
        </div>
      )}

      <TransactionsModals
        modals={modals}
        deleteTransaction={deleteTransaction}
        isDeleting={isPending}
        isTransactionLoading={isLoading}
      />
    </div>
  );
};

export default Transaction;