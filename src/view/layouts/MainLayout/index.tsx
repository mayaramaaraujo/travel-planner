import {
  ExitIcon,
  GearIcon,
  MoonIcon,
  PersonIcon,
  RocketIcon,
  SunIcon,
} from "@radix-ui/react-icons";
import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Avatar } from "../../components/Avatar";
import { Logo } from "../../components/Logo";
import { useMainController } from "./useMainController";

export function MainLayout() {
  const { userInitials, isDark, themeToggle, signOut } = useMainController();
  const [userMenuIsOpen, setUserMenuIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="flex flex-col bg-background min-h-full">
      <header className="bg-secondary-50">
        <div className="flex flex-col gap-2 justify-center m-3 md:mx-8 lg:my-4 lg:mx-14">
          <div className="flex justify-between items-center">
            <Logo className="p-0 text-xl" onClick={() => navigate("/")} />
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
              <div className="relative">
                <Avatar
                  userInitials={userInitials}
                  onClick={() => setUserMenuIsOpen(!userMenuIsOpen)}
                />
                {userMenuIsOpen && (
                  <div className="absolute z-10 top-12 right-0 w-52 bg-background border border-secondary-500 rounded-xl text-foreground text-sm shadow-sm">
                    <p className="p-2 font-bold text-sm border-b border-secondary-300 ">
                      My Account
                    </p>
                    <div className="px-1 py-2 flex flex-col gap-1">
                      <div className="flex gap-2 items-center px-2 py-1 cursor-pointer hover:bg-accent hover:text-background transition-all duration-300 rounded-xl">
                        <PersonIcon />
                        <span>View profile</span>
                      </div>
                      <div className="flex gap-2 items-center px-2 py-1 cursor-pointer hover:bg-accent hover:text-background transition-all duration-300 rounded-xl">
                        <GearIcon />
                        <span>Account Settings</span>
                      </div>
                      <div
                        className="flex gap-2 items-center px-2 py-1 cursor-pointer hover:bg-accent hover:text-background transition-all duration-300 rounded-xl"
                        onClick={() => {
                          navigate("/trips");
                          setUserMenuIsOpen(false);
                        }}
                      >
                        <RocketIcon />
                        <span>My trips</span>
                      </div>
                    </div>
                    <div
                      className="flex gap-2 items-center border-t border-secondary-300 p-2 cursor-pointer hover:bg-secondary-200 rounded-b-xl transition-all duration-300 text-destructive"
                      onClick={signOut}
                    >
                      <ExitIcon />
                      <span>Log out</span>
                    </div>
                  </div>
                )}
              </div>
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
      <div className="flex flex-col flex-1 lg:gap-4 text-foreground min-h-full">
        <Outlet />
      </div>
    </div>
  );
}
