import { Link } from "react-router-dom";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";

export function SignIn() {
  return (
    <>
      <header className="flex flex-col items-center gap-4">
        <h2 className="text-xl font-bold text-gray-700">Your journey continues here</h2>
        <p className="text-center">
          Pick up where you left off, your trips, dreams, and plans are waiting for you.
        </p>
      </header>
      <form className="flex flex-col gap-2 my-4">
        <Input name="email" type="email" placeholder="Email" />
        <Input name="password" type="password" placeholder="Password" />
        <Button type="submit">Continue my journey</Button>
      </form>
      <footer className="text-xs text-center">
        <p>
          New here?{" "}
          <Link
            className="font-bold text-teal-600 hover:text-teal-500 active:text-teal-700"
            to={"/sign-up"}
          >
            Create your account
          </Link>
        </p>
        <p>Forgot password? Find your way back</p>
      </footer>
    </>
  );
}
