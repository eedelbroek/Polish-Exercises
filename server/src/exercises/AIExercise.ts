import { BaseExercise } from './BaseExercise.js';
import { ExerciseMetadata, Exercise } from '../types/exercises.js';

// Abstract base class for AI-generated exercises
export abstract class AIExercise extends BaseExercise {
  /**
   * Returns the prompt to send to Claude for generating exercise questions
   * Should include details about the topic, number of questions, and formatting requirements
   */
  abstract getPrompt(): string;

  /**
   * Default implementation returns empty array - will be populated by Claude on demand
   * Override if you need static questions as fallback
   */
  getQuestions(): Exercise[] {
    return [];
  }
}
