export interface UserProgress {
  level: number;
  xp: number;
  streak: number;

  completedLessons: string[];
  completedQuizzes: string[];

  achievements: string[];

  lastLogin: string | null;

  dailyGoal: number;
}