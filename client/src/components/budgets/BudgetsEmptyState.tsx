import { LayoutGrid } from "lucide-react";

type Props = {
  onCreate: () => void;
};

const BudgetsEmptyState = ({ onCreate }: Props) => {
  return (
    <section className="budgets-empty-state">
      <span className="budgets-empty-icon" aria-hidden="true">
        <LayoutGrid size={22} />
      </span>
      <div>
        <h2>No budgets for this month</h2>
        <p>Create a budget to set a spending limit for a category.</p>
        <button
          type="button"
          onClick={onCreate}
          className="cv-button cv-button--primary cv-focus-ring budgets-empty-action"
        >
          Create budget
        </button>
      </div>
    </section>
  );
};

export default BudgetsEmptyState;