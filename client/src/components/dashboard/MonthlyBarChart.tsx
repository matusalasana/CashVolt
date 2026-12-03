import { Bar } from "react-chartjs-2";
import { barOptions, getChartTheme } from "../../utils/chart";
import RectangularLoadingSkeleton from "../RectangularLoadingSkeleton";

interface MonthlyBarChartProps {
  overview: {
    total_income: number;
    total_expense: number;
  };
  isLoading: boolean;
}

const MonthlyBarChart = ({ overview, isLoading }: MonthlyBarChartProps) => {
  const chartTheme = getChartTheme();
  const income = Number(overview?.total_income ?? 0);
  const expense = Number(overview?.total_expense ?? 0);

  if (isLoading) {
    return <RectangularLoadingSkeleton amount={1} height="h-80" />;
  }

  if (!overview || (income === 0 && expense === 0)) {
    return null;
  }

  return (
    <section className="dashboard-panel" aria-label="Monthly income and expenses">
      <header className="dashboard-panel-header">
        <h2 className="dashboard-panel-title">Income and expenses this month</h2>
      </header>
      <div className="dashboard-chart">
        <Bar
          data={{
            labels: ["Income", "Expense"],
            datasets: [
              {
                label: "Amount",
                data: [overview.total_income, overview.total_expense],
                backgroundColor: [chartTheme.income, chartTheme.expense],
                borderRadius: 6,
              },
            ],
          }}
          options={{
            ...barOptions,
            maintainAspectRatio: false,
            plugins: {
              ...barOptions.plugins,
              legend: { display: false },
              tooltip: {
                backgroundColor: chartTheme.surface,
                titleColor: chartTheme.text,
                bodyColor: chartTheme.text,
                borderColor: chartTheme.border,
                borderWidth: 1,
              },
            },
            scales: {
              x: {
                ...barOptions.scales.x,
                ticks: { ...barOptions.scales.x.ticks, color: chartTheme.muted },
              },
              y: {
                ...barOptions.scales.y,
                grid: { color: chartTheme.border },
                ticks: { color: chartTheme.muted },
              },
            },
          }}
        />
      </div>
    </section>
  );
};

export default MonthlyBarChart;
