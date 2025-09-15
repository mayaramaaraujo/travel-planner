import { Outlet, Navigate } from "react-router-dom";

interface AuthGuardProps {
  isPrivate: boolean;
}

export function AuthGuard({ isPrivate }: AuthGuardProps) {
  const signedIn = false;

  if (!signedIn && isPrivate) {
    // redirect to login
    return <Navigate to={"/sign-in"} replace />;
  }

  if (signedIn && !isPrivate) {
    // redirect to dashboard
    return <Navigate to={"/"} replace />;
  }

  return <Outlet />;
}
