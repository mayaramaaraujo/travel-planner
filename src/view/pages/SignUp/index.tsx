import { Link } from "react-router-dom";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";

export function SignUp() {
  return (
    <>
      <header className="flex flex-col items-center gap-4">
        <h2 className="text-xl font-bold text-gray-700">
          Every great journey begins with a plan 🌍
        </h2>
        <p className="text-center">
          Turn your travel dreams into reality. Create your account and start organizing
          unforgettable adventures.
        </p>
      </header>
      <form className="flex flex-col gap-2 my-4">
        <Input name="fullName" type="text" placeholder="Full name" />
        <Input name="email" type="email" placeholder="Email" />
        <Input name="password" type="password" placeholder="Password" />
        <Button type="submit">Start my adventure</Button>
      </form>
      <footer className="text-xs text-center">
        Already have an account?{" "}
        <Link
          className="font-bold text-teal-600 hover:text-teal-500 active:text-teal-700"
          to={"/sign-in"}
        >
          Log in here
        </Link>
      </footer>
    </>
  );
}
