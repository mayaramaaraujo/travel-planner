import { Link } from "react-router-dom";
import { Input } from "../../components/Input";
import { Button } from "../../components/Button";
import { useSignInController } from "./useSignInController";

export function SignIn() {
  const { handleSubmit, register, errors, isPending } = useSignInController();

  return (
    <>
      <header className="flex flex-col items-center gap-4">
        <h2 className="text-xl font-bold text-secondary-foreground">Your journey continues here</h2>
        <p className="text-center text-secondary-900">
          Pick up where you left off, your trips, dreams, and plans are waiting for you.
        </p>
      </header>
      <form onSubmit={handleSubmit} className="flex flex-col gap-2 my-4">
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
          Continue my journey
        </Button>
      </form>
      <footer className="text-xs text-center text-secondary-900">
        <p>
          New here?{" "}
          <Link
            className="font-bold text-primary-600 hover:text-primary-500 active:text-primary-700"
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
