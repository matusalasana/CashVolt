import { Plus, Tags } from "lucide-react";

const CategoriesHeader = ({ onAdd }) => {
  return (
    <header className="categories-header">
      <div className="categories-heading">
        <span className="categories-heading-icon" aria-hidden="true">
          <Tags size={20} />
        </span>
        <div>
          <h1>Categories</h1>
          <p>
            Organize income and spending with labels that keep budgets and
            monthly summaries easy to understand.
          </p>
        </div>
      </div>
      <button
        type="button"
        className="cv-button cv-button--primary cv-focus-ring"
        onClick={onAdd}
      >
        <Plus size={18} aria-hidden="true" />
        Add category
      </button>
    </header>
  );
};

export default CategoriesHeader;