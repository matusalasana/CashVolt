
const BudgetHeader = ({ onAdd }) => {
  return (
    <header className="budgets-header">
      <div>
        <h1>Budgets</h1>
        <p>Set monthly limits and keep spending in view.</p>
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