import { createContext, useState } from "react";
import type { ReactNode } from "react";

type UserProgressContextType = {
  xp: number;
  level: number;
  streak: number;
  addXp: (amount: number) => void;
};

export const UserProgressContext =
  createContext<UserProgressContextType | null>(null);

type UserProgressProviderProps = {
  children: ReactNode;
};

export function UserProgressProvider({
  children,
}: UserProgressProviderProps) {
  const [xp, setXp] = useState(120);
  const [streak] = useState(3);

  const level = Math.floor(xp / 500) + 1;

  const addXp = (amount: number) => {
    setXp((prevXp) => prevXp + amount);
  };

  return (
    <UserProgressContext.Provider
      value={{
        xp,
        level,
        streak,
        addXp,
      }}
    >
      {children}
    </UserProgressContext.Provider>
  );
}