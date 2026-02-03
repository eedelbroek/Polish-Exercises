import { Router, Request, Response } from 'express';
import { exerciseRegistry } from '../exercises/index.js';
import { ExerciseSession } from '../types/exercises.js';

const router = Router();

// Get all available exercises
router.get('/available', (_req: Request, res: Response) => {
  const metadata = exerciseRegistry.getAllMetadata();
  res.json({
    success: true,
    exercises: metadata
  });
});

// Get specific exercise
router.get('/:type', (req: Request, res: Response) => {
  const { type } = req.params;
  const questions = exerciseRegistry.getQuestions(type as any);
  const metadata = exerciseRegistry.getMetadata(type as any);

  if (!questions || !metadata) {
    return res.status(404).json({
      success: false,
      error: 'Exercise type not found'
    });
  }

  res.json({
    success: true,
    metadata,
    questions
  });
});

// Submit exercise answers
router.post('/submit', (req: Request, res: Response) => {
  const { exerciseType, answers } = req.body;

  const questions = exerciseRegistry.getQuestions(exerciseType as any);
  if (!questions) {
    return res.status(404).json({
      success: false,
      error: 'Exercise type not found'
    });
  }

  let correctCount = 0;
  const results = questions.map(question => {
    const userAnswer = answers[question.id];
    const isCorrect = userAnswer === question.correctAnswer;
    if (isCorrect) correctCount++;

    return {
      questionId: question.id,
      userAnswer,
      correctAnswer: question.correctAnswer,
      isCorrect,
      explanation: question.explanation
    };
  });

  const score = Math.round((correctCount / questions.length) * 100);

  res.json({
    success: true,
    score,
    totalQuestions: questions.length,
    correctAnswers: correctCount,
    results
  });
});

export default router;
