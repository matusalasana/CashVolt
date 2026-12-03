import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Title,
  Tooltip,
} from "chart.js";

const getThemeToken = (token: string) => {
  if (typeof document === "undefined") return "currentColor";
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
};

if (typeof document !== "undefined") {
  document.addEventListener("cashvolt:themechange", () => {
    refreshChartTheme();
  });
}

export const getChartTheme = () => ({
  text: getThemeToken("--cv-text"),
  muted: getThemeToken("--cv-muted"),
  surface: getThemeToken("--cv-surface"),
  border: getThemeToken("--cv-border"),
  income: getThemeToken("--cv-income"),
  expense: getThemeToken("--cv-expense"),
  categories: [
    getThemeToken("--cv-chart-food"),
    getThemeToken("--cv-chart-home"),
    getThemeToken("--cv-chart-transport"),
  ],
});

export const refreshChartTheme = () => {
  const theme = getChartTheme();
  ChartJS.defaults.color = theme.muted;
  ChartJS.defaults.font.family = '"Public Sans", "Noto Sans Ethiopic", Nyala, sans-serif';
  ChartJS.defaults.plugins.legend.labels.usePointStyle = true;
  ChartJS.defaults.plugins.legend.position = "bottom";
  ChartJS.defaults.plugins.tooltip.backgroundColor = theme.surface;
  ChartJS.defaults.plugins.tooltip.titleColor = theme.text;
  ChartJS.defaults.plugins.tooltip.bodyColor = theme.text;
  ChartJS.defaults.plugins.tooltip.borderColor = theme.border;
  ChartJS.defaults.plugins.tooltip.borderWidth = 1;
};

export const initChartConfig = () => {
  ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    PointElement,
    LineElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
  );
  ChartJS.defaults.responsive = true;
  ChartJS.defaults.maintainAspectRatio = false;
  refreshChartTheme();
};

export const barOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: "bottom" as const,
    },
    title: {
      display: false,
    },
  },
  scales: {
    x: {
      grid: { display: false },
      ticks: {
        autoSkip: false,
      },
    },
    y: {
      beginAtZero: true,
    },
  },
};

export const pieOptions = {
  plugins: {
    legend: {
      position: "bottom" as const,
    },
  },
};

export default ChartJS;
