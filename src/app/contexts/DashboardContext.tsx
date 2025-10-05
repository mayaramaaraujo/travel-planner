import { createContext } from "react";

interface DashboardContextValue {}

export const DashboardContext = createContext({} as DashboardContextValue);

export function DashboardProvider({ children }: { children: React.ReactNode }) {
  return <DashboardContext.Provider value={{}}>{children}</DashboardContext.Provider>;
}
