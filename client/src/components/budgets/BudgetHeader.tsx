
const BudgetHeader = ({ onAdd }) => {
  return (
    <header className="budgets-header">
      <div>
        <h1>Budgets</h1>
        <p>
          Set monthly limits by category, then compare them with recorded
          expenses to see what remains.
        </p>
      </div>
      <button
        type="button"
        onClick={onAdd}
        className="cv-button cv-button--primary cv-focus-ring budgets-create-button"
      >
        Create budget
      </button>
    </header>
  );
};

export default BudgetHeader;