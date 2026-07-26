import type { UserProgress } from "../types/user";

const STORAGE_KEY = "bujji-cyberverse-progress";

export const defaultProgress: UserProgress = {
  level: 1,
  xp: 0,
  streak: 0,

  completedLessons: [],
  completedQuizzes: [],

  achievements: [],

  lastLogin: null,

  dailyGoal: 5,
};

export function getProgress(): UserProgress {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return defaultProgress;
  }

  try {
    return JSON.parse(saved) as UserProgress;
  } catch {
    return defaultProgress;
  }
}

export function saveProgress(progress: UserProgress) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(progress)
  );
}

export function resetProgress() {
  localStorage.removeItem(STORAGE_KEY);
}