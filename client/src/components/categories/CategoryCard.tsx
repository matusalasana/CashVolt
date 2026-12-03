import { ArrowDown, ArrowUp, Pencil, Trash2 } from "lucide-react";

type CategoryCardProps = {
  name: string;
  type: "income" | "expense";
  onEdit?: () => void;
  onDelete?: () => void;
};

const CategoryCard = ({ name, type, onEdit, onDelete }: CategoryCardProps) => {
  const isIncome = type === "income";

  return (
    <article className={`category-card${isIncome ? " category-card--income" : " category-card--expense"}`}>
      <div className="category-card-icon" aria-hidden="true">
        {isIncome ? <ArrowUp size={19} /> : <ArrowDown size={19} />}
      </div>
      <div className="category-card-copy">
        <h2>{name}</h2>
        <p>{isIncome ? "Income category" : "Expense category"}</p>
        <span className="category-type-indicator">
          {isIncome ? "Income" : "Expense"}
        </span>
      </div>
      <div className="category-card-actions">
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="category-card-action cv-focus-ring"
            aria-label={`Edit ${name} category`}
            title={`Edit ${name}`}
          >
            <Pencil size={17} aria-hidden="true" />
          </button>
        )}
        {onDelete && (
          <button
            type="button"
            onClick={onDelete}
            className="category-card-action category-card-action--delete cv-focus-ring"
            aria-label={`Delete ${name} category`}
            title={`Delete ${name}`}
          >
            <Trash2 size={17} aria-hidden="true" />
          </button>
        )}
      </div>
    </article>
  );
};

export default CategoryCard;