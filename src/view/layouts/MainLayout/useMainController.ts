import { useAuth } from "../../../app/hooks/useAuth";
import { useTheme } from "../../../app/hooks/useTheme";
import { getInitials } from "../../../app/utils/getInitials";

export function useMainController() {
  const { user } = useAuth();
  const { isDark, themeToggle } = useTheme();

  const userInitials = user ? getInitials(user.fullName) : "";

  return { userInitials, isDark, themeToggle };
}
