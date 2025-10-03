import { Link } from "react-router-dom";
import { Button } from "../../components/Button";
import { Input } from "../../components/Input";
import { useSignUpController } from "./useSignUpController";

export function SignUp() {
  const { register, errors, handleSubmit, isPending } = useSignUpController();

  return (
    <>
      <header className="flex flex-col items-center gap-4">
        <h2 className="text-xl font-bold text-secondary-foreground">
          Every great journey begins with a plan 🌍
        </h2>
        <p className="text-center text-secondary-900">
          Turn your travel dreams into reality. Create your account and start organizing
          unforgettable adventures.
        </p>
      </header>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 my-4">
        <Input
          type="text"
          placeholder="Full name"
          {...register("fullName")}
          error={errors.fullName?.message}
        />

        <Input
          type="email"
          placeholder="Email"
          {...register("email")}
          error={errors.email?.message}
        />

        <Input
          type="password"
          placeholder="Password"
          {...register("password")}
          error={errors.password?.message}
        />

        <Button type="submit" isPending={isPending}>
          Start my adventure
        </Button>
      </form>
      <footer className="text-xs text-center text-secondary-900">
        Already have an account?{" "}
        <Link
          className="font-bold text-primary-600 hover:text-primary-500 active:text-primary-700"
          to={"/sign-in"}
        >
          Log in here
        </Link>
      </footer>
    </>
  );
}
