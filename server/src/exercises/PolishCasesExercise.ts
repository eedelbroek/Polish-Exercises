import { BaseExercise } from './BaseExercise.js';
import { ExerciseMetadata, Exercise } from '../types/exercises.js';

export class PolishCasesExercise extends BaseExercise {
  getMetadata(): ExerciseMetadata {
    return {
      id: 'polish-cases',
      name: 'Polish Cases (Przypadki)',
      description: 'Practice the six Polish grammatical cases: Nominative, Genitive, Dative, Accusative, Instrumental, and Locative.',
      category: 'polish-cases'
    };
  }

  getQuestions(): Exercise[] {
    return [
      {
        id: '1',
        question: 'Which case is used as the object of many prepositions like "na" (on), "w" (in), "u" (at)?',
        options: [
          'Nominative (Mianownik)',
          'Genitive (Dopełniacz)',
          'Dative (Celownik)',
          'Locative (Miejscownik)'
        ],
        correctAnswer: 'Locative (Miejscownik)',
        explanation: 'The Locative case is used after prepositions that indicate location or position.'
      },
      {
        id: '2',
        question: 'Complete: "Mam książkę" (I have a book). What case is "książkę"?',
        options: [
          'Nominative (Mianownik)',
          'Accusative (Biernik)',
          'Genitive (Dopełniacz)',
          'Dative (Celownik)'
        ],
        correctAnswer: 'Accusative (Biernik)',
        explanation: 'Direct objects of verbs are in the Accusative case in Polish.'
      },
      {
        id: '3',
        question: 'Which case follows the preposition "bez" (without)?',
        options: [
          'Nominative (Mianownik)',
          'Accusative (Biernik)',
          'Genitive (Dopełniacz)',
          'Instrumental (Narzędnik)'
        ],
        correctAnswer: 'Genitive (Dopełniacz)',
        explanation: 'The Genitive case follows prepositions expressing possession and negation.'
      },
      {
        id: '4',
        question: 'In "Idę do szkoły" (I go to school), what case is "szkoły"?',
        options: [
          'Nominative (Mianownik)',
          'Genitive (Dopełniacz)',
          'Dative (Celownik)',
          'Locative (Miejscownik)'
        ],
        correctAnswer: 'Genitive (Dopełniacz)',
        explanation: 'The preposition "do" (to) takes the Genitive case.'
      },
      {
        id: '5',
        question: 'Which case is used after "z" (with) or "przed" (before) for person/object associations?',
        options: [
          'Nominative (Mianownik)',
          'Genitive (Dopełniacz)',
          'Dative (Celownik)',
          'Instrumental (Narzędnik)'
        ],
        correctAnswer: 'Instrumental (Narzędnik)',
        explanation: 'The Instrumental case expresses the means or accompaniment of an action.'
      },
      {
        id: '6',
        question: 'What is the primary function of the Dative case?',
        options: [
          'To show possession or origin',
          'To indicate the recipient or beneficiary of an action',
          'To express the instrument or means of action',
          'To show location or position'
        ],
        correctAnswer: 'To indicate the recipient or beneficiary of an action',
        explanation: 'The Dative case is used for indirect objects and recipients.'
      }
    ];
  }
}
