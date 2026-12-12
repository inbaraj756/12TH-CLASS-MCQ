export type VolumeId = 1 | 2;

export interface QuestionTable {
  headers: string[];
  rows: string[][];
}

export interface Question {
  id: string;
  lessonId: number;
  number: number;
  prompt: string;
  table?: QuestionTable;
  options: [string, string, string, string];
  /** 0-indexed (0 -> Option 1, 1 -> Option 2, 2 -> Option 3, 3 -> Option 4) */
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface Lesson {
  id: number;
  volume: VolumeId;
  title: string;
  shortTitle: string;
  summary: string;
  questionCount: number;
  questions: Question[];
}

export type AppView = 'login' | 'home' | 'volume' | 'test' | 'answers';

export type TestMode = 'practice' | 'exam';

export interface SavedLessonProgress {
  lessonId: number;
  bestScore: number;
  totalQuestions: number;
  lastAttemptDate: string;
  lastAnswers: Record<string, number>;
}

export interface StudentUser {
  name: string;
  mobile: string;
  progress: Record<number, SavedLessonProgress>;
}
