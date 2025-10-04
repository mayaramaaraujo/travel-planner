import { createContext, useCallback, useState, useEffect } from "react";
import { localStorageKeys } from "../config/localStorageKeys";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { usersService } from "../services/usersService";
import { Splash } from "../../view/components/Splash";
import type { MeResponse } from "../services/usersService/me";

interface AuthContextValue {
  signedIn: boolean;
  signIn(accessToken: string): void;
  signOut(): void;
  user: MeResponse | undefined;
}

export const AuthContext = createContext({} as AuthContextValue);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [signedIn, setSignedIn] = useState<boolean>(() => {
    const storedAccessToken = localStorage.getItem(localStorageKeys.ACCESS_TOKEN);

    return !!storedAccessToken;
  });

  const { isError, isFetching, isSuccess, data } = useQuery({
    queryKey: ["users", "me"],
    queryFn: () => usersService.me(),
    enabled: signedIn,
    staleTime: Infinity,
  });

  const queryClient = useQueryClient();

  const signIn = useCallback((accessToken: string) => {
    localStorage.setItem(localStorageKeys.ACCESS_TOKEN, accessToken);
    setSignedIn(true);
  }, []);

  const signOut = useCallback(() => {
    localStorage.removeItem(localStorageKeys.ACCESS_TOKEN);
    queryClient.clear();
    setSignedIn(false);
  }, [queryClient]);

  useEffect(() => {
    if (isError) {
      signOut();
    }
  }, [isError, signOut]);

  if (isFetching) {
    return <Splash />;
  }

  return (
    <AuthContext.Provider value={{ signedIn: isSuccess && signedIn, signIn, signOut, user: data }}>
      {children}
    </AuthContext.Provider>
  );
}
