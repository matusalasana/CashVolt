
import {
  useEffect,
  useState,
} from "react";
import { ThemeContext, type Theme } from "./theme";

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    const savedTheme = localStorage.getItem("theme");
    return savedTheme === "light" || savedTheme === "dark" || savedTheme === "system"
      ? savedTheme
      : "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      const activeTheme =
        theme === "system" ? (mediaQuery.matches ? "dark" : "light") : theme;
      document.documentElement.setAttribute("data-theme", activeTheme);
      document.documentElement.classList.toggle("dark", activeTheme === "dark");
      const themeColor = document.querySelector('meta[name="theme-color"]');
      const pageColor = getComputedStyle(document.documentElement)
        .getPropertyValue("--cv-page")
        .trim();
      if (pageColor) themeColor?.setAttribute("content", pageColor);
      document.dispatchEvent(new Event("cashvolt:themechange"));
    };

    applyTheme();
    if (theme === "system") {
      mediaQuery.addEventListener("change", applyTheme);
      return () => mediaQuery.removeEventListener("change", applyTheme);
    }

    return undefined;
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};