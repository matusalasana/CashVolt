import { PiggyBank, Plus } from "lucide-react";

interface Props {
  onAdd: () => void;
  savingsLength: number;
}

const SavingsHeader = ({ savingsLength, onAdd }: Props) => {
  return (
    <header className="savings-page-header">
      <div className="savings-header-intro">
        <span className="savings-header-mark" aria-hidden="true">
          <PiggyBank size={25} />
        </span>
        <div className="savings-header-copy">
          <h1>Savings goals</h1>
          <p>
            Set a target, choose a due date, and track what you set aside.
          </p>
        </div>
      </div>

      <div className="savings-header-actions">
        <div
          className="savings-header-count"
          role="group"
          aria-label={`${savingsLength} savings goals`}
        >
          <span>Goals tracked</span>
          <strong>{savingsLength}</strong>
        </div>
        <button
          onClick={onAdd}
          className="cv-button cv-button--primary cv-focus-ring savings-header-add"
          type="button"
        >
          <Plus size={18} aria-hidden="true" />
          Create savings goal
        </button>
      </div>
    </header>
  );
};

export default SavingsHeader;