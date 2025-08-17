export type User = {
  id: string;
  userName: string;
  userProgress: UserProgress;
};

export type UserProgress = {
  totalExp: number;
  currentStreak: number;
  longestStreak: number;
};
