import { Doughnut } from "react-chartjs-2";
import { getChartTheme, pieOptions } from "../../utils/chart";
import RectangularLoadingSkeleton from "../RectangularLoadingSkeleton";

interface BudgetCategory {
  category_name: string;
  spent: number;
}

interface Props {
  budgets: BudgetCategory[];
  isLoading: boolean;
}

const CategoryPieChart = ({ budgets, isLoading }: Props) => {
  const chartTheme = getChartTheme();
  const topCategories = budgets?.slice(0, 5).filter((budget) => budget.spent > 0) ?? [];
  const hasData = topCategories.length > 0;

  if (isLoading) {
    return <RectangularLoadingSkeleton amount={1} height="h-80" />;
  }

  if (!hasData) {
    return null;
  }

  return (
    <section className="dashboard-panel" aria-label="Spending by category">
      <header className="dashboard-panel-header">
        <h2 className="dashboard-panel-title">Spending by category</h2>
      </header>
      <div className="dashboard-chart">
        <Doughnut
          data={{
            labels: topCategories.map((budget) => budget.category_name),
            datasets: [
              {
                label: "Expenses",
                data: topCategories.map((budget) => budget.spent),
                backgroundColor: topCategories.map(
                  (_, index) =>
                    chartTheme.categories[index % chartTheme.categories.length],
                ),
                borderColor: chartTheme.surface,
                borderWidth: 3,
              },
            ],
          }}
          options={{
            ...pieOptions,
            maintainAspectRatio: false,
            plugins: {
              ...pieOptions.plugins,
              legend: {
                ...pieOptions.plugins.legend,
                labels: { color: chartTheme.muted, usePointStyle: true },
              },
              tooltip: {
                backgroundColor: chartTheme.surface,
                titleColor: chartTheme.text,
                bodyColor: chartTheme.text,
                borderColor: chartTheme.border,
                borderWidth: 1,
              },
            },
          }}
        />
      </div>
    </section>
  );
};

export default CategoryPieChart;
