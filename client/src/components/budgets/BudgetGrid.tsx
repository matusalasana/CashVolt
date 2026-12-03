import BudgetCard from "./BudgetCard";
import BudgetsEmptyState from "./BudgetsEmptyState";
import {type BudgetInput} from "../../types";


type BudgetGridProps = {
  data: BudgetInput[];
  onEdit?: (budget: BudgetInput) => void;
  onDelete?: (budget: BudgetInput) => void;
  onCreate?: () => void;
};

const BudgetGrid = ({ data, onEdit, onDelete, onCreate }: BudgetGridProps) => {
  if (!data?.length) {
    return onCreate ? <BudgetsEmptyState onCreate={onCreate} /> : null;
  }

  return (
    <div className="budgets-grid">
      {data.map((b) => (
        <BudgetCard 
          key={b.id}
          id={b.id}
          amount={b.amount}
          category={b.category_name}
          month={b.month}
          year={b.year}
          onEdit={() => onEdit?.(b)}
          onDelete={() => onDelete?.(b)}
          remaining={b.remaining}
          spent={b.spent}
        />
      ))}
    </div>
  );
};

export default BudgetGrid;