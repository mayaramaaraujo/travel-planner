import { BrowserRouter, Route, Routes } from "react-router-dom";
import TripDetailsProvider from "../app/contexts/TripDetailsContext";
import { AuthLayout } from "../view/layouts/AuthLayout";
import { MainLayout } from "../view/layouts/MainLayout";
import { Dashboard } from "../view/pages/Dashboard";
import NewTrip from "../view/pages/NewTrip";
import { SignIn } from "../view/pages/SignIn";
import { SignUp } from "../view/pages/SignUp";
import TripDetails from "../view/pages/TripDetails";
import { AuthGuard } from "./AuthGuard";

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
            <Route
              path="/trips/:id"
              element={
                <TripDetailsProvider>
                  <TripDetails />
                </TripDetailsProvider>
              }
            />
            <Route path="/new-trip" element={<NewTrip />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
