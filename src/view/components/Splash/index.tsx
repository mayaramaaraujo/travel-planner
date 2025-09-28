import { Spinner } from "../Spinner";

export function Splash() {
  return (
    <div className="fixed inset-0 bg-white flex items-center justify-center">
      <Spinner className="w-10 h-10" />
    </div>
  );
}
