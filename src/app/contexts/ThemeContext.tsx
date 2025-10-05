import { createContext, useState } from "react";
import { localStorageKeys } from "../config/localStorageKeys";

interface ThemeContextValue {
  isDark: boolean;
  toggle(): void;
}

export const ThemeContext = createContext({} as ThemeContextValue);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const storedTheme = localStorage.getItem(localStorageKeys.THEME);

    return !!storedTheme;
  });

  const toggle = () => {
    setIsDark((prev) => !prev);
  };

  return <ThemeContext.Provider value={{ isDark, toggle }}>{children}</ThemeContext.Provider>;
}
