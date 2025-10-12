import { Outlet } from "react-router-dom";
import { Logo } from "../../components/Logo";

export function AuthLayout() {
  return (
    <div className="flex w-full h-full bg-secondary-50">
      <div className="w-full h-full flex justify-center items-center flex-col">
        <p className="text-3xl">✈️ 🌎</p>
        <Logo />

        <div className="w-full max-w-[504px] p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
