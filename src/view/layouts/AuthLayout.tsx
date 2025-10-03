import { Outlet } from "react-router-dom";

export function AuthLayout() {
  return (
    <div className="flex w-full h-full bg-secondary-50">
      <div className="w-full h-full flex justify-center items-center flex-col">
        <p className="text-3xl">✈️ 🌎</p>
        <h1 className="w-full text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent p-4 text-center">
          Travel Planner
        </h1>

        <div className="w-full max-w-[504px] p-8">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
