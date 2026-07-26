import {
  createContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type { UserProgress } from "../types/user";
import {
  defaultProgress,
  getProgress,
  saveProgress,
} from "../services/storageService";

import { addXp as xpEngine } from "../utils/xpEngine";

type UserProgressContextType = {
  progress: UserProgress;

  addXp: (amount: number) => void;

  completeLesson: (lessonId: string) => void;

  completeQuiz: (quizId: string) => void;

  resetProgress: () => void;
};

export const UserProgressContext =
  createContext<UserProgressContextType | null>(null);

type Props = {
  children: ReactNode;
};

export function UserProgressProvider({
  children,
}: Props) {
  const [progress, setProgress] =
    useState<UserProgress>(getProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const addXp = (amount: number) => {
    setProgress((prev) => xpEngine(prev, amount));
  };

  const completeLesson = (lessonId: string) => {
    setProgress((prev) => {
      if (prev.completedLessons.includes(lessonId))
        return prev;

      return {
        ...xpEngine(prev, 5),
        completedLessons: [
          ...prev.completedLessons,
          lessonId,
        ],
      };
    });
  };

  const completeQuiz = (quizId: string) => {
    setProgress((prev) => {
      if (prev.completedQuizzes.includes(quizId))
        return prev;

      return {
        ...xpEngine(prev, 10),
        completedQuizzes: [
          ...prev.completedQuizzes,
          quizId,
        ],
      };
    });
  };

  const resetProgress = () => {
    setProgress(defaultProgress);
  };

  return (
    <UserProgressContext.Provider
      value={{
        progress,
        addXp,
        completeLesson,
        completeQuiz,
        resetProgress,
      }}
    >
      {children}
    </UserProgressContext.Provider>
  );
}