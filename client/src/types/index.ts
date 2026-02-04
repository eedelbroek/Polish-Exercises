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

export interface ExerciseData {
  metadata: ExerciseMetadata;
  questions: Exercise[];
}

export interface SubmitAnswersRequest {
  exerciseType: ExerciseType;
  answers: Record<string, string>;
}

export interface SubmitAnswersResponse {
  success: boolean;
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  results: Array<{
    questionId: string;
    userAnswer: string;
    correctAnswer: string;
    isCorrect: boolean;
    explanation: string;
  }>;
}
