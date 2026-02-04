import { AIExercise } from './AIExercise.js';
import { ExerciseMetadata } from '../types/exercises.js';

export class PolishVerbsAIExercise extends AIExercise {
  getMetadata(): ExerciseMetadata {
    return {
      id: 'polish-verbs-ai',
      name: 'Polish Verbs (AI-Generated)',
      description: 'Practice Polish verb conjugation with AI-generated questions covering various tenses and aspects.',
      category: 'verbs'
    };
  }

  getPrompt(): string {
    return `You are a Polish language teacher. Generate exactly 6 multiple-choice questions about Polish verb conjugation and usage.

Requirements:
- Topic: Polish Verbs (conjugation, tenses, aspects, usage)
- Number of questions: 6
- Each question should be in English (asked by learners)
- Include 4 answer options per question
- Only one answer should be correct
- Provide a detailed explanation for why the correct answer is right

Format the response as a JSON array with this exact structure:
[
  {
    "id": "1",
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": "Correct option text",
    "explanation": "Why this is correct..."
  }
]

Make questions progressively harder. Cover topics like:
- Present tense conjugation (być, mieć, jeść, iść, etc.)
- Past tense forms
- Perfective vs imperfective aspects
- Common verb patterns

Ensure questions are educational and help learners understand Polish verb grammar.`;
  }
}
