import { MagnifyingGlassIcon, MoonIcon, PlusIcon, SunIcon } from "@radix-ui/react-icons";
import { Avatar } from "../../components/Avatar";
import { Button } from "../../components/Button";
import { Logo } from "../../components/Logo";
import { StatsSummary } from "./components/StatsSummary";
import { Input } from "../../components/Input";
import { useTheme } from "../../../app/hooks/useTheme";
import { useAuth } from "../../../app/hooks/useAuth";
import { getInitials } from "../../../app/utils/getInitials";

export function Dashboard() {
  const { isDark, toggle } = useTheme();
  const { user } = useAuth();

  return (
    <div className="flex flex-col lg:gap-4 text-secondary-foreground bg-background h-full">
      <header className="bg-secondary-50">
        <div className="flex flex-col gap-2 justify-center m-3 lg:my-4 lg:mx-14">
          <div className="flex justify-between items-center">
            <Logo className="p-0 text-xl" />
            <div className="flex items-center gap-4">
              {isDark ? (
                <SunIcon
                  className="w-6 h-6 text-secondary-900 cursor-pointer hover:text-secondary-800 transition-all"
                  onClick={toggle}
                />
              ) : (
                <MoonIcon
                  className="w-6 h-6 text-secondary-900 cursor-pointer hover:text-secondary-800 transition-all"
                  onClick={toggle}
                />
              )}
              <Avatar initials={user ? getInitials(user?.fullName) : ""} />
            </div>
          </div>

          <Input
            className="text-sm"
            name={"search"}
            leftIcon={MagnifyingGlassIcon}
            placeholder="Search trips"
          />
        </div>
      </header>

      <main className="text-secondary-900 flex flex-col gap-6 flex-1 m-3 lg:mx-14">
        <div className="flex flex-col items-center gap-2 lg:flex-row ">
          <div className="flex-1 flex flex-col gap-1 lg:gap-2">
            <h1 className="font-bold text-2xl lg:text-4xl">Welcome back, Traveler!</h1>
            <p>Ready to plan your next adventure?</p>
          </div>

          <Button className="h-10 bg-accent">
            <PlusIcon />
            <span className="pl-2">New trip</span>
          </Button>
        </div>

        <StatsSummary />
      </main>
    </div>
  );
}
