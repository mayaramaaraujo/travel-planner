import { useAuth } from "../../../app/hooks/useAuth";
import { Button } from "../../components/Button";

export function Dashboard() {
  const { signOut } = useAuth();

  return (
    <div className="text-secondary-foreground">
      <h1>dashboard</h1>
      <Button onClick={signOut}>Sign out</Button>
    </div>
  );
}
