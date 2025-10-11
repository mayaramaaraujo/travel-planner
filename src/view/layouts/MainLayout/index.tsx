import { MoonIcon, SunIcon } from "@radix-ui/react-icons";
import { Avatar } from "../../components/Avatar";
import { Logo } from "../../components/Logo";
import { useMainController } from "./useMainController";
import { Outlet } from "react-router-dom";

export function MainLayout() {
  const { userInitials, isDark, themeToggle } = useMainController();

  return (
    <div className="flex flex-col bg-background">
      <header className="bg-secondary-50">
        <div className="flex flex-col gap-2 justify-center m-3 md:mx-8 lg:my-4 lg:mx-14">
          <div className="flex justify-between items-center">
            <Logo className="p-0 text-xl" />
            <div className="flex items-center gap-4">
              {isDark ? (
                <SunIcon
                  className="w-6 h-6 text-secondary-800 cursor-pointer hover:text-secondary-800 transition-all"
                  onClick={themeToggle}
                />
              ) : (
                <MoonIcon
                  className="w-6 h-6 text-secondary-800 cursor-pointer hover:text-secondary-800 transition-all"
                  onClick={themeToggle}
                />
              )}
              <Avatar userInitials={userInitials} />
            </div>
          </div>

          {/* <Input
            className="text-sm"
            name="search"
            leftIcon={MagnifyingGlassIcon}
            placeholder="Search trips"
          /> */}
        </div>
      </header>
      <div className="flex flex-col flex-1 m-3 md:mx-8 lg:gap-4  lg:mx-14 text-secondary-900">
        <Outlet />
      </div>
    </div>
  );
}
