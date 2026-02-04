// Type definitions for exercise system
export type ExerciseType = 'polish-cases' | 'verbs' | 'adjectives' | 'vocabulary' | 'polish-verbs-ai';

export interface ExerciseMetadata {
  id: string;
  name: string;
  description: string;
  category: ExerciseType;
}

export interface Exercise {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
}

export interface ExerciseSession {
  id: string;
  exerciseType: ExerciseType;
  questions: Exercise[];
  userAnswers: Record<string, string>;
  score: number;
  completedAt?: Date;
}

export interface ExerciseResult {
  sessionId: string;
  exerciseType: ExerciseType;
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  timestamp: Date;
}
