# Project Guidelines

## Context Pattern

```typescript
import { createContext, useEffect, useState } from "react";

interface YourContextValue {
  value: string;
  action(): void;
}

export const YourContext = createContext({} as YourContextValue);

export function YourProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState("initial");

  useEffect(() => {
    // Side effects here
  }, [state]);

  return (
    <YourContext.Provider value={{ value: state, action: () => {} }}>
      {children}
    </YourContext.Provider>
  );
}
```

Hook:

```typescript
import { useContext } from "react";
import { YourContext } from "../contexts/YourContext";

export function useYour() {
  return useContext(YourContext);
}
```

## Page Controller Pattern

Always use hooks inside controllers, not directly in view components.

**Controller** (`usePageController.ts`):

```typescript
export function usePageController() {
  const data = useCustomHook();

  return { data };
}
```

**View** (`index.tsx`):

```typescript
export function Page() {
  const { data } = usePageController();

  return <div>{data}</div>;
}
```
