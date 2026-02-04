import { exerciseRegistry } from './BaseExercise.js';
import { PolishCasesExercise } from './PolishCasesExercise.js';
import { PolishVerbsAIExercise } from './PolishVerbsAIExercise.js';

// Register all exercises
export function initializeExercises(): void {
  exerciseRegistry.register('polish-cases', new PolishCasesExercise());
  exerciseRegistry.register('polish-verbs-ai', new PolishVerbsAIExercise());
  
  // Future exercises can be registered here:
  // exerciseRegistry.register('adjectives-ai', new AdjectivesAIExercise());
  // exerciseRegistry.register('vocabulary-ai', new VocabularyAIExercise());
}

export { exerciseRegistry };
