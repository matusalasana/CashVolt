import { ArrowRightIcon } from "lucide-react";
import { Link } from "react-router-dom";
import RectangularLoadingSkeleton from "../RectangularLoadingSkeleton";
import { formatEtbAmount } from "../../utils/format";

interface Category {
  id: string | number;
  category_name: string;
  amount: number;
  spent: number;
  remaining: number;
}

interface Props {
  categories: Category[];
  currency?: string;
  isLoading?: boolean;
}

const CategorySpentCard = ({
  categories = [],
  isLoading,
}: Props) => {
  if (isLoading) {
    return <RectangularLoadingSkeleton amount={3} height="h-28" />;
  }

  return (
    <section className="dashboard-panel" aria-label="Budget progress">
      <header className="dashboard-panel-header">
        <h2 className="dashboard-panel-title">Budget progress</h2>
        <Link className="dashboard-panel-link cv-focus-ring" to="/budgets">
          View budgets
          <ArrowRightIcon size={16} aria-hidden="true" />
        </Link>
      </header>

      {categories.length === 0 ? (
        <p className="dashboard-empty-state">
          Create a budget to see category progress here.
        </p>
      ) : (
        <div className="dashboard-budget-list">
          {categories.slice(0, 3).map((category) => {
            const percentage =
              category.amount > 0
                ? Math.min(Math.max((category.spent / category.amount) * 100, 0), 100)
                : 0;

            return (
              <article className="dashboard-budget-item" key={category.id}>
                <div className="dashboard-budget-heading">
                  <h3>{category.category_name}</h3>
                  <span>{percentage.toFixed(0)}% used</span>
                </div>
                <progress
                  className="dashboard-budget-progress"
                  value={percentage}
                  max={100}
                  aria-label={`${category.category_name}: ${percentage.toFixed(0)}% of budget used`}
                />
                <div className="dashboard-budget-amounts">
                  <span>
                    Spent{" "}
                    <strong>
                      ETB {formatEtbAmount(category.spent)}
                    </strong>
                  </span>
                  <span>
                    Remaining{" "}
                    <strong className={category.remaining < 0 ? "dashboard-budget-over" : ""}>
                      ETB {formatEtbAmount(category.remaining)}
                    </strong>
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default CategorySpentCard;
