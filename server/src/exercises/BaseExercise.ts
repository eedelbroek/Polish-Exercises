import { ExerciseType, Exercise, ExerciseMetadata } from '../types/exercises.js';

// Abstract base class for all exercises
export abstract class BaseExercise {
  abstract getMetadata(): ExerciseMetadata;
  abstract getQuestions(): Exercise[];
}

// Exercise registry for extensibility
class ExerciseRegistry {
  private exercises: Map<ExerciseType, BaseExercise> = new Map();

  register(type: ExerciseType, exercise: BaseExercise): void {
    this.exercises.set(type, exercise);
  }

  getExercise(type: ExerciseType): BaseExercise | undefined {
    return this.exercises.get(type);
  }

  getMetadata(type: ExerciseType): ExerciseMetadata | undefined {
    return this.exercises.get(type)?.getMetadata();
  }

  getAllMetadata(): ExerciseMetadata[] {
    return Array.from(this.exercises.values()).map(exercise => exercise.getMetadata());
  }

  getQuestions(type: ExerciseType): Exercise[] | undefined {
    return this.exercises.get(type)?.getQuestions();
  }
}

export const exerciseRegistry = new ExerciseRegistry();
