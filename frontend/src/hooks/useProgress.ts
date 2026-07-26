import { useContext } from "react";
import { UserProgressContext } from "../context/UserProgressContext";

export function useProgress() {
  const context = useContext(UserProgressContext);

  if (!context) {
    throw new Error(
      "useProgress must be used inside UserProgressProvider"
    );
  }

  return context;
}