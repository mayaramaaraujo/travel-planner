import { Outlet } from "react-router-dom";
import illustration from "../../assets/illustration.jpg";

export function AuthLayout() {
  return (
    <div className="flex w-full h-full bg-gray-50">
      <div className="w-full h-full flex justify-center items-center flex-col lg:w-1/2">
        <h1 className="w-full text-2xl p-4 text-center">🗺️ Travel Planner ✈️</h1>

        <div className="w-full max-w-[504px] p-8">
          <Outlet />
        </div>
      </div>
      <div className="w-1/2 h-full lg:block hidden">
        <img className="object-cover h-full w-full rounded-[64px] p-8" src={illustration} />
      </div>
    </div>
  );
}
