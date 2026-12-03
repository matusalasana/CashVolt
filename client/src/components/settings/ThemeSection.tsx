import { useTheme } from "../../context/theme";

const ThemeSection = () => {
  const { theme, setTheme } = useTheme();
  const themes = ["light", "dark", "system"] as const;

  return (
    <section className="settings-section">
      <div className="settings-section-heading">
        <h2>Appearance</h2>
        <p>Choose how CashVolt looks on this device.</p>
      </div>
      <div className="settings-theme-options" role="group" aria-label="Color theme">
        {themes.map((value) => (
          <button
            key={value}
            type="button"
            className={`settings-theme-option cv-focus-ring${theme === value ? " is-selected" : ""}`}
            onClick={() => setTheme(value)}
            aria-pressed={theme === value}
          >
            {value === "system" ? "System" : value === "light" ? "Light" : "Dark"}
          </button>
        ))}
      </div>
    </section>
  );
};

export default ThemeSection;