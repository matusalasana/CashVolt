import { Link } from "react-router-dom";
import { Moon, Search, Sun, UserRound } from "lucide-react";
import { useTheme } from "../context/theme";

const Topbar = () => {
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <header className="app-topbar">
      <label className="app-topbar-search">
        <Search size={18} aria-hidden="true" />
        <input type="search" aria-label="Search CashVolt" placeholder="Search" />
      </label>
      <div className="app-topbar-actions">
        <button
          type="button"
          className="cv-icon-button cv-focus-ring"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
          title={`Switch to ${isDark ? "light" : "dark"} theme`}
        >
          {isDark ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
        </button>
        <Link
          to="/profile"
          className="app-topbar-profile cv-focus-ring"
          aria-label="Open profile"
        >
          <UserRound size={18} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
};

export default Topbar;
