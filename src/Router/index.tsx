import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthGuard } from "./AuthGuard";
import { SignIn } from "../view/pages/SignIn";
import { SignUp } from "../view/pages/SignUp";
import { Dashboard } from "../view/pages/Dashboard";
import { AuthLayout } from "../view/layouts/AuthLayout";
import { MainLayout } from "../view/layouts/MainLayout";
import NewTrip from "../view/pages/NewTrip";

export function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthGuard isPrivate={false} />}>
          <Route element={<AuthLayout />}>
            <Route path="/sign-in" element={<SignIn />} />
            <Route path="/sign-up" element={<SignUp />} />
          </Route>
        </Route>

        <Route element={<AuthGuard isPrivate />}>
          <Route element={<MainLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/trips" element={<p>All trips</p>} />
            <Route path="/new-trip" element={<NewTrip />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
