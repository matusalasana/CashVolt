import { Line } from "react-chartjs-2";
import { getChartTheme } from "../../utils/chart";
import RectangularLoadingSkeleton from "../RectangularLoadingSkeleton";

interface YearlyRecord {
  month: string | number;
  total_income: number;
  total_expense: number;
}

interface YearlyLineChartProps {
  data: YearlyRecord[];
  months: string[];
  year: number;
  isLoading: boolean;
}

const YearlyLineChart = ({
  data,
  months,
  year,
  isLoading,
}: YearlyLineChartProps) => {
  const chartTheme = getChartTheme();
  const currentMonth = new Date().getMonth() + 1;

  const getYearlyChart = (data: YearlyRecord[] = []) => {
    // Create full 12 months structure with zero values
    const fullYear = Array.from({ length: currentMonth }, (_, i) => ({
      month: i + 1,
      income: 0,
      expense: 0,
    }));

    // Populate with actual data where available
    data.forEach((item) => {
      const index = Number(item.month) - 1;

      if (index >= 0 && index < 12) {
        fullYear[index] = {
          month: index + 1,
          income: Number(item.total_income) || 0,
          expense: Number(item.total_expense) || 0,
        };
      }
    });

    // Extract separate arrays for chart consumption
    return {
      income: fullYear.map((d) => d.income),
      expense: fullYear.map((d) => d.expense),
    };
  };

  const chart = getYearlyChart(data);
  
  // Get months only up to current month
  const monthsUptoNow = months.slice(0, currentMonth).map(m => m);

  // Check if there's any data to display
  const hasData =
    chart.income.some((v) => v > 0) ||
    chart.expense.some((v) => v > 0);

  // Show loading skeleton while data is being fetched
  if (isLoading){
    return (
      <RectangularLoadingSkeleton 
        amount={1} 
        height="h-80"
      />
    );
  }

  // Don't render anything if no data exists
  if (!hasData) return null;

  return (
    <section className="dashboard-panel" aria-label={`${year} overview`}>
      <header className="dashboard-panel-header">
        <h2 className="dashboard-panel-title">{year} overview</h2>
      </header>
      <div className="dashboard-chart">
        <Line
          data={{
            labels: monthsUptoNow,
            datasets: [
              {
                label: "Income",
                data: chart.income,
                borderColor: chartTheme.income,
                backgroundColor: chartTheme.income,
                tension: 0.4,
              },
              {
                label: "Expense",
                data: chart.expense,
                borderColor: chartTheme.expense,
                backgroundColor: chartTheme.expense,
                tension: 0.4,
              },
            ],
          }}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "bottom",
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
            scales: {
              x: {
                grid: { display: false },
                ticks: { color: chartTheme.muted },
              },
              y: {
                beginAtZero: true,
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

export default YearlyLineChart;