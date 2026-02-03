import { exerciseRegistry } from './BaseExercise.js';
import { PolishCasesExercise } from './PolishCasesExercise.js';

// Register all exercises
export function initializeExercises(): void {
  exerciseRegistry.register('polish-cases', new PolishCasesExercise());
  
  // Future exercises can be registered here:
  // exerciseRegistry.register('verbs', new VerbsExercise());
  // exerciseRegistry.register('adjectives', new AdjectivesExercise());
  // exerciseRegistry.register('vocabulary', new VocabularyExercise());
}

export { exerciseRegistry };
