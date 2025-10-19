import { useAuth } from "../../../app/hooks/useAuth";
import { useTheme } from "../../../app/hooks/useTheme";
import { getInitials } from "../../../app/utils/getInitials";

export function useMainController() {
  const { user, signOut } = useAuth();
  const { isDark, themeToggle } = useTheme();

  const userInitials = user ? getInitials(user.fullName) : "";

  return { userInitials, isDark, themeToggle, signOut };
}
