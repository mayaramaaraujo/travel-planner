import { createContext, useEffect, useState } from "react";
import { localStorageKeys } from "../config/localStorageKeys";

interface ThemeContextValue {
  isDark: boolean;
  themeToggle(): void;
}

export const ThemeContext = createContext({} as ThemeContextValue);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const storedTheme = localStorage.getItem(localStorageKeys.THEME);
    if (storedTheme) return storedTheme === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    localStorage.setItem(localStorageKeys.THEME, isDark ? "dark" : "light");
  }, [isDark]);

  const themeToggle = () => {
    setIsDark((prev) => !prev);
  };

  return <ThemeContext.Provider value={{ isDark, themeToggle }}>{children}</ThemeContext.Provider>;
}
