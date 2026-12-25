import { useState } from "react";

import { useBudgets } from "../hooks/useBudgets";
import { useAuth } from "../hooks/useAuth";
import { useBudgetModals } from "../components/budgets/useBudgetModals";

import BudgetHeader from "../components/budgets/BudgetHeader";
import BudgetFilters from "../components/budgets/BudgetFilters";
import BudgetGrid from "../components/budgets/BudgetGrid";
import RectangularLoadingSkeleton from "../components/RectangularLoadingSkeleton";
import BudgetModals from "../components/budgets/BudgetModals";
import BudgetSorts from "../components/budgets/BudgetSorts";
import { formatEtbAmount } from "../utils/format";
import BudgetSuggestions from "../components/budgets/BudgetSuggestions";
import {
  useCreateBudget,
  useUpdateBudget,
} from "../hooks/useBudgets";
import { useBudgetRecommendations } from "../hooks/useAI";
import { getErrorMessage } from "../utils/getErrorMessage";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const getYears = () => {
  const currentYear = new Date().getFullYear();
  return Array.from({ length: 11 }, (_, i) => currentYear - 5 + i);
};

const Budget = () => {
  // --- Filters ---
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().getMonth() + 1
  );
  const [selectedYear, setSelectedYear] = useState(
    new Date().getFullYear()
  );
  
  const [selectedOrder, setSelectedOrder] = useState("desc");
  const [sortBy, setSortBy] = useState("created_at");

  // --- Fetch Data ---
  const {
    data: budgets,
    isLoading,
    error,
    isFetching,
    refetch,
  } = useBudgets(selectedMonth, selectedYear, sortBy, selectedOrder);

  const { data: user } = useAuth();
  const {
    data: budgetRecommendations,
    isLoading: recommendationsLoading,
    error: recommendationsError,
  } = useBudgetRecommendations(selectedMonth, selectedYear);
  const { mutate: createBudget, isPending: creatingBudget } = useCreateBudget();
  const { mutate: updateBudget, isPending: updatingBudget } = useUpdateBudget();
  const modals = useBudgetModals();
  const currency = user?.currency ?? "ETB";
  const totalBudgeted =
    budgets?.reduce((total, budget) => total + Number(budget.amount ?? 0), 0) ??
    0;
  const totalSpent =
    budgets?.reduce((total, budget) => total + Number(budget.spent ?? 0), 0) ??
    0;
  const totalRemaining =
    budgets?.reduce(
      (total, budget) =>
        total +
        Number(
          budget.remaining ??
            Number(budget.amount ?? 0) - Number(budget.spent ?? 0),
        ),
      0,
    ) ?? 0;

  // --- Error UI ---
  if (error) {
    return (
      <div className="budgets-error-page">
        <div className="budgets-error" role="alert">
          <p>{getErrorMessage(error)}</p>
          <button
            className="cv-button cv-button--secondary cv-focus-ring"
            type="button"
            disabled={isFetching}
            onClick={() => void refetch()}
          >
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="budgets-page">
      <div className="budgets-toolbar">
        <BudgetHeader onAdd={() => modals.setIsAddOpen(true)} />
        <BudgetFilters
          month={selectedMonth}
          year={selectedYear}
          setMonth={setSelectedMonth}
          setYear={setSelectedYear}
          months={MONTHS}
          years={getYears()}
        />
      </div>

      {!isLoading && Boolean(budgets?.length) && (
        <section className="budgets-summary" aria-label="Budget summary">
          <article className="budgets-summary-card">
            <span>Total budgeted</span>
            <p>
              <span>{currency}</span>
              <strong>{formatEtbAmount(totalBudgeted)}</strong>
            </p>
          </article>
          <article className="budgets-summary-card">
            <span>Total spent</span>
            <p>
              <span>{currency}</span>
              <strong>{formatEtbAmount(totalSpent)}</strong>
            </p>
          </article>
          <article className="budgets-summary-card budgets-summary-card--remaining">
            <span>
              {totalRemaining < 0
                ? "Over budget this month"
                : "Left to spend this month"}
            </span>
            <p className={totalRemaining < 0 ? "is-over" : ""}>
              <span>{currency}</span>
              <strong>{formatEtbAmount(Math.abs(totalRemaining))}</strong>
              <span>{totalRemaining < 0 ? "over" : "left"}</span>
            </p>
          </article>
        </section>
      )}

      {recommendationsLoading && (
        <p className="ai-state" role="status">
          Reviewing recent category spending for budget ideas…
        </p>
      )}
      {recommendationsError && (
        <div className="ai-state ai-state--error" role="alert">
          {getErrorMessage(recommendationsError)}
        </div>
      )}
      {budgetRecommendations && budgetRecommendations.length > 0 && (
        <BudgetSuggestions
          key={`${selectedMonth}-${selectedYear}`}
          suggestions={budgetRecommendations}
          isSaving={creatingBudget || updatingBudget}
          onAccept={(suggestion, amount) => {
            const data = {
              category_id: suggestion.categoryId,
              amount,
              month: suggestion.month,
              year: suggestion.year,
            };

            if (suggestion.existingBudgetId) {
              updateBudget({
                id: suggestion.existingBudgetId,
                data,
              });
              return;
            }

            createBudget(data);
          }}
        />
      )}

      <BudgetSorts
        order={selectedOrder}
        isLoading={isLoading}
        onClickDescending={() => {
          setSelectedOrder(selectedOrder === "asc" ? "desc" : "asc");
        }}
        onSortChange={(val) => setSortBy(val)}
      />

      {isLoading ? (
        <RectangularLoadingSkeleton
          amount={6}
          height="h-52"
          style="budgets-loading-grid"
        />
      ) : (
        <BudgetGrid
          data={budgets}
          onCreate={() => modals.setIsAddOpen(true)}
          onEdit={(budget) => {
            modals.setEditingBudget(budget);
            modals.setIsEditOpen(true);
          }}
          onDelete={(budget) => {
            modals.setDeletingBudget(budget);
            modals.setIsDeleteOpen(true);
          }}
        />
      )}

      <BudgetModals modals={modals} />
    </div>
  );
};

export default Budget;