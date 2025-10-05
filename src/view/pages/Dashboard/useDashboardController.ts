import { useNavigate } from "react-router-dom";

export function useDashboardController() {
  const navigate = useNavigate();

  function navigateToNewTrip() {
    navigate("/new-trip");
  }

  return { navigateToNewTrip };
}
