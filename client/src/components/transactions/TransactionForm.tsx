import { useEffect } from "react";
import { formatInputDate } from "../../utils/format";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";

import { type TransactionInput, transactionSchema } from "../../types/transaction";

import { useCreateTransaction, useUpdateTransaction } from "../../hooks/useTransactions";
import { useAccounts } from "../../hooks/useAccounts";
import { useCategories } from "../../hooks/useCategories";
import { useSavings } from "../../hooks/useSavings";

import TransactionFormTitle from "./TransactionFormTitle";
import TransactionFormCloseButton from "./TransactionFormCloseButton";

interface Props {
  transaction?: TransactionInput & { id: number };
  mode?: "edit" | "add";
  onSuccess?: () => void;
  isTransactionLoading?: boolean;
}

const TransactionForm = ({
  transaction,
  mode = "add",
  onSuccess,
  isTransactionLoading,
}: Props) => {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<TransactionInput>({
    resolver: zodResolver(transactionSchema),
  });

  const selectedType = watch("type");

  // data
  const { 
    data: accounts, 
    isLoading: accountsLoading } = useAccounts();
  const { 
    data: categories, isLoading: 
    categoriesLoading } = useCategories(selectedType);
  const { 
    data: savings, 
    isLoading: savingsLoading } = useSavings();

  // mutations
  const { 
    mutate: createTransaction, 
    isPending: creating } = useCreateTransaction();
  const { 
    mutate: updateTransaction, 
    isPending: updating } = useUpdateTransaction();

  const isLoading = isTransactionLoading || accountsLoading || categoriesLoading || savingsLoading;
  const isPending = creating || updating;


useEffect(() => {
  if (isLoading) return;
  
  if (mode === "edit" && transaction) {
    reset(transaction);
  } else {
    const today = new Date();
    const localDate = formatInputDate(today);
    reset({
      transaction_date: localDate
    });
  }
}, [mode, transaction, reset, isLoading]);

  const submitHandler = (data: TransactionInput) => {
    if (mode === "edit" && transaction) {
      updateTransaction(
        { id: transaction.id, data },
        { onSuccess: () => onSuccess?.() }
      );
    } else {
      createTransaction(data, {
        onSuccess: () => {
          reset();
          onSuccess?.();
        },
      });
    }
  };

  return (
    <div className="transaction-form-card">
      
      {/* Close */}
      <TransactionFormCloseButton
        onSuccess={onSuccess}
      />

      <div className="transaction-form-body">

        {/* Title */}
        <TransactionFormTitle mode={mode}/>

        <form onSubmit={handleSubmit(submitHandler)} className="transaction-form-fields">

          {/* AMOUNT */}
          <div>
            <input
              type="number"
              placeholder="Amount"
              aria-label="Amount"
              aria-invalid={Boolean(errors.amount)}
              className="transaction-form-field"
              {...register("amount", { valueAsNumber: true })}
            />
          </div>

          {/* TYPE */}
          <select
            disabled={isTransactionLoading}
            className="transaction-form-field"
            aria-label="Transaction type"
            {...register("type")}
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
            <option value="savings">Savings</option>
          </select>

          {/* ACCOUNT */}
          <select
            disabled={accountsLoading}
            className="transaction-form-field"
            aria-label="Account"
            aria-invalid={Boolean(errors.account_id)}
            {...register("account_id", { valueAsNumber: true })}
          >
            <option value="">
              {isLoading ? "Loading..." : "Select account"}
            </option>
            {accounts?.map((acc) => (
              <option key={acc.id} value={acc.id}>
                {acc.name}
              </option>
            ))}
          </select>

          {/* CATEGORY */}
          {selectedType !== "savings" && (
            <select
              disabled={categoriesLoading}
              className="transaction-form-field"
              aria-label="Category"
              aria-invalid={Boolean("category_id" in errors && errors.category_id)}
              {...register("category_id", { valueAsNumber: true })}
            >
              <option value="">
                {categoriesLoading ? "Loading..." : "Select category"}
              </option>
              {categories?.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          )}

          {/* SAVINGS */}
          {selectedType === "savings" && (
            <select
              disabled={savingsLoading}
              className="transaction-form-field"
              aria-label="Savings goal"
              {...register("savings_id", { valueAsNumber: true })}
            >
              <option value="">
                {savingsLoading ? "Loading..." : "Select savings goal"}
              </option>
              {savings?.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.title}
                </option>
              ))}
            </select>
          )}

          {/* DATE */}
          <input
            type="date"
            className="transaction-form-field"
            aria-label="Transaction date"
            aria-invalid={Boolean(errors.transaction_date)}
            {...register("transaction_date")}
          />

          {/* DESCRIPTION */}
          <textarea
            className="transaction-form-field transaction-form-field--textarea"
            placeholder="Description"
            aria-label="Description"
            aria-invalid={Boolean(errors.description)}
            {...register("description")}
          />

          {/* SUBMIT */}
          <button
            type="submit"
            disabled={isPending}
            className="cv-button cv-button--primary transaction-form-submit cv-focus-ring"
          >
            {isPending ? (
              <Loader2 className="animate-spin" size={18} />
            ) : mode === "edit" ? (
              "Update transaction"
            ) : (
              "Create transaction"
            )}
          </button>

        </form>
      </div>
    </div>
  );
};

export default TransactionForm;