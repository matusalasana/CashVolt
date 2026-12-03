import { Line } from "react-chartjs-2";
import { formatDate } from "../../utils/format";
import { getChartTheme } from "../../utils/chart";
import RectangularLoadingSkeleton from "../RectangularLoadingSkeleton";

interface WeeklyRecord {
  day: string;
  income?: number;
  expense?: number;
}

interface WeeklyLineChartProps {
  data: WeeklyRecord[];
  isLoading: boolean;
}

const WeeklyLineChart = ({
  data,
  isLoading
}: WeeklyLineChartProps) => {
  const chartTheme = getChartTheme();
  
  if (isLoading) {
    return (
      <RectangularLoadingSkeleton 
        amount={1} 
        height="h-80"
      />
    );
  }
  
  const getWeeklyData = (data: WeeklyRecord[] = []) => {
    const today = new Date();
  
    const expenses: number[] = [];
    const income: number[] = [];
    const formattedDays: string[] = [];
  
    // Normalize backend data
    const dataMap = new Map(
      data?.map(item => [
        item.day?.trim().toLowerCase(),
        {
          income: item.income ?? 0,
          expense: item.expense ?? 0
        }
      ])
    );
  
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
  
      const dayName = formatDate(d, { weekday: "long" }).toLowerCase();
  
      const shortDay = formatDate(d, { weekday: "short" });
  
      const dayData = dataMap.get(dayName);
  
      formattedDays.push(shortDay);
      income.push(dayData?.income ?? 0);
      expenses.push(dayData?.expense ?? 0);
    }
  
    return { days: formattedDays, expenses, income };
  };
  
  const { days, expenses, income } = getWeeklyData(data);
  
  const hasExpense = expenses?.some(d => d > 0) ?? false;
  const hasIncome = income?.some(d => d > 0) ?? false;
  const hasData = hasIncome || hasExpense;
  
  if (!hasData) {
    return null; 
  }
  

  return (
    <section className="dashboard-panel" aria-label="Last seven days">
      <header className="dashboard-panel-header">
        <h2 className="dashboard-panel-title">Last 7 days</h2>
      </header>
      <div className="dashboard-chart">
        <Line
          data={{
            labels: days,
            datasets: [
              {
                label: "Income",
                data: income,
                borderColor: chartTheme.income,
                backgroundColor: chartTheme.income,
                tension: 0.4,
              },
              {
                label: "Expense",
                data: expenses,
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

export default WeeklyLineChart;