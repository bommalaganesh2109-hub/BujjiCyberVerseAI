import type { UserProgress } from "../types/user";

export function addXp(
  progress: UserProgress,
  amount: number
): UserProgress {
  const newXp = progress.xp + amount;

  const newLevel = Math.floor(newXp / 100) + 1;

  return {
    ...progress,
    xp: newXp,
    level: newLevel,
  };
}