import { useAuth } from "../../../../../app/hooks/useAuth";
import { useTheme } from "../../../../../app/hooks/useTheme";
import { getInitials } from "../../../../../app/utils/getInitials";

export function useHeaderController() {
  const { user } = useAuth();
  const { isDark, toggle } = useTheme();

  const userInitials = user ? getInitials(user.fullName) : "";

  return { userInitials, isDark, toggle };
}
