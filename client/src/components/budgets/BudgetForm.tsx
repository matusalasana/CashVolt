import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";

import { type BudgetInput, budgetSchema } from "../../types";
import { useCreateBudget, useUpdateBudget } from "../../hooks/useBudgets";
import { useCategories } from "../../hooks/useCategories";
import { Loader2, X } from "lucide-react";

interface Props {
  budget?: BudgetInput & { id: number };
  mode?: "add" | "edit";
  onSuccess?: () => void;
}

const BudgetForm = ({ budget, mode = "add", onSuccess }: Props) => {
  const currentYear = new Date().getFullYear();
  
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<BudgetInput>({
    resolver: zodResolver(budgetSchema),
    defaultValues: {
      month: new Date().getMonth() + 1,
      year: currentYear,
      amount: undefined, // Add this to match the BudgetInput type
      category_id: undefined, // Add this to match the BudgetInput type
    },
  });
  
  const monthsOfTheYear = [
    { name: "January", value: 1 },
    { name: "February", value: 2 },
    { name: "March", value: 3 },
    { name: "April", value: 4 },
    { name: "May", value: 5 },
    { name: "June", value: 6 },
    { name: "July", value: 7 },
    { name: "August", value: 8 },
    { name: "September", value: 9 },
    { name: "October", value: 10 },
    { name: "November", value: 11 },
    { name: "December", value: 12 }
  ];

  const { mutate: createBudget, isPending: isCreating } = useCreateBudget();
  const { mutate: updateBudget, isPending: isUpdating } = useUpdateBudget();

  const { data: categories, isLoading: categoriesLoading } = useCategories("expense");

  const isPending = isCreating || isUpdating;
  
  const currentMonth = new Date().getMonth()+1

  const onSubmit = (data: BudgetInput) => {
    if (mode === "edit" && budget) {
      updateBudget(
        { id: budget.id, data: data },
        { onSuccess: () => onSuccess?.() }
      );
    } else {
      createBudget(data, {
        onSuccess: () => {
          onSuccess?.();
        },
      });
    }
  };
  
  useEffect (() => {
    if (mode==="edit" && budget){
      setValue("category_id", budget.category_id)
    } else{
      setValue("category_id", undefined)
    }
  
  }, [setValue, categoriesLoading])

  useEffect(() => {
    if (mode === "edit" && budget) {
      reset({
        ...budget,
        year: budget.year ?? currentYear,
        month: budget.month ?? new Date().getMonth() + 1,
      });
    }
  }, [budget, mode, reset, currentYear]);

  return (
    <div className="budget-form">
      <div className="budget-form-card">
        <button
          type="button"
          onClick={onSuccess}
          className="cv-icon-button cv-focus-ring budget-form-close"
          aria-label="Close form"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="budget-form-heading">
          <h2 id="budget-form-title">
            {mode === "edit" ? "Edit budget" : "Create budget"}
          </h2>
          <p>Choose a category and set a monthly spending limit.</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="budget-form-fields">
          <div className="budget-form-field">
            <label htmlFor="budget-amount">Monthly limit</label>
            <input
              id="budget-amount"
              type="number"
              placeholder="Enter an amount"
              className="transaction-form-field cv-focus-ring"
              {...register("amount", { valueAsNumber: true })}
              aria-invalid={errors.amount ? "true" : "false"}
              aria-describedby={errors.amount ? "budget-amount-error" : undefined}
            />
            {errors.amount && (
              <p id="budget-amount-error" className="budget-form-error">
                {errors.amount.message}
              </p>
            )}
          </div>

          <div className="budget-form-field">
            <label htmlFor="budget-category">Category</label>
            <select
              id="budget-category"
              className="transaction-form-field cv-focus-ring"
              {...register("category_id", { valueAsNumber: true })}
              aria-invalid={errors.category_id ? "true" : "false"}
              aria-describedby={errors.category_id ? "budget-category-error" : undefined}
            >
              <option value="">Select a category</option>
              {categories?.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            {errors.category_id && (
              <p id="budget-category-error" className="budget-form-error">
                Category is required.
              </p>
            )}
          </div>

          <div className="budget-form-field">
            <label htmlFor="budget-form-month">Month</label>
            <select
              id="budget-form-month"
              className="transaction-form-field cv-focus-ring"
              {...register("month", { valueAsNumber: true })}
              aria-invalid={errors.month ? "true" : "false"}
              aria-describedby={errors.month ? "budget-month-error" : undefined}
            >
              <option value="">Select a month</option>
              {monthsOfTheYear?.slice(currentMonth-1,12).map((mon) => (
                <option key={mon.value} value={mon.value}>
                  {mon.name}
                </option>
              ))}
            </select>
            {errors.month && (
              <p id="budget-month-error" className="budget-form-error">
                Select a month.
              </p>
            )}
          </div>

          <div className="budget-form-field">
            <label htmlFor="budget-form-year">Year</label>
            <input
              id="budget-form-year"
              type="number"
              readOnly
              className="transaction-form-field budget-form-year"
              {...register("year", { valueAsNumber: true })}
            />
          </div>

          <button
            type="submit"
            className="cv-button cv-button--primary cv-focus-ring budget-form-submit"
            disabled={isPending}
            aria-busy={isPending}
          >
            {isPending ? <Loader2 className="cv-spin" /> : "Save budget"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BudgetForm;