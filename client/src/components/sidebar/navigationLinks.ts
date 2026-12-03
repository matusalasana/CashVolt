import {
  ChartColumnBig,
  CreditCard,
  HandCoins,
  LayoutDashboard,
  PieChart,
  Sparkles,
  Settings,
  Tags,
  UserRound,
  Wallet,
} from "lucide-react";

export const navigationLinks = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/transactions", label: "Transactions", icon: CreditCard },
  { to: "/accounts", label: "Accounts", icon: Wallet },
  { to: "/categories", label: "Categories", icon: Tags },
  { to: "/savings", label: "Savings", icon: HandCoins },
  { to: "/budgets", label: "Budgets", icon: PieChart },
  { to: "/analytics", label: "Analytics", icon: ChartColumnBig },
  { to: "/assistant", label: "AI assistant", icon: Sparkles },
  { to: "/settings", label: "Settings", icon: Settings },
  { to: "/profile", label: "Profile", icon: UserRound },
];

export const mobileNavigationLinks = navigationLinks.filter(({ to }) =>
  ["/dashboard", "/transactions", "/budgets"].includes(to),
);
