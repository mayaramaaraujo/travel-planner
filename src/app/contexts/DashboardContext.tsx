import { createContext } from "react";

interface DashboardContextValue {
  userLocale: string;
}

export const DashboardContext = createContext({} as DashboardContextValue);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  const userLocale = navigator.language;

  return <DashboardContext.Provider value={{ userLocale }}>{children}</DashboardContext.Provider>;
}
