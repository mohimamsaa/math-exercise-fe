import { Problem } from "./problem";
import { Submission } from "./submission";

export type Lesson = {
  id: string;
  title: string;
  lessonAttempts: LessonAttempt[];
  problems: Problem[];
};

export type LessonAttempt = {
  id: string;
  lessonId: string;
  userId: string;
  correctCount: number;
  isCompleted: boolean;
  earnedXp: number;
  startedAt: Date;
  completedAt: Date;
  submissions: Submission[];
  lesson?: Lesson;
};
