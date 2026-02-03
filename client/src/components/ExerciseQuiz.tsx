import React, { useEffect, useState } from 'react';
import { Exercise, ExerciseMetadata } from '../types/index';
import { exerciseService } from '../services/exerciseService';
import '../styles/ExerciseQuiz.css';

interface ExerciseQuizProps {
  exerciseType: string;
  onBack: () => void;
  onComplete: (score: number) => void;
}

export const ExerciseQuiz: React.FC<ExerciseQuizProps> = ({
  exerciseType,
  onBack,
  onComplete
}) => {
  const [metadata, setMetadata] = useState<ExerciseMetadata | null>(null);
  const [questions, setQuestions] = useState<Exercise[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [results, setResults] = useState<any>(null);

  useEffect(() => {
    const loadExercise = async () => {
      try {
        const data = await exerciseService.getExercise(exerciseType);
        setMetadata(data.metadata);
        setQuestions(data.questions);
      } catch (err) {
        setError('Failed to load exercise');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadExercise();
  }, [exerciseType]);

  const handleAnswerSelect = (answer: string) => {
    if (submitted) return;
    const currentQuestion = questions[currentQuestionIndex];
    setAnswers({
      ...answers,
      [currentQuestion.id]: answer
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = async () => {
    try {
      const response = await exerciseService.submitAnswers({
        exerciseType: exerciseType as any,
        answers
      });
      setResults(response);
      setSubmitted(true);
      onComplete(response.score);
    } catch (err) {
      setError('Failed to submit answers');
      console.error(err);
    }
  };

  if (loading) return <div className="loading">Loading exercise...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!metadata || questions.length === 0) return <div className="error">Exercise not found</div>;

  const currentQuestion = questions[currentQuestionIndex];
  const isAnswered = answers[currentQuestion.id] !== undefined;
  const allAnswered = Object.keys(answers).length === questions.length;

  if (submitted && results) {
    return (
      <div className="quiz-results">
        <h2>Quiz Complete!</h2>
        <div className="score-display">
          <div className="score">{results.score}%</div>
          <div className="score-details">
            {results.correctAnswers} out of {results.totalQuestions} correct
          </div>
        </div>

        <div className="results-detail">
          <h3>Review Answers</h3>
          {results.results.map((result: any, idx: number) => (
            <div key={idx} className={`result-item ${result.isCorrect ? 'correct' : 'incorrect'}`}>
              <div className="result-question">
                <strong>Question {idx + 1}:</strong> {questions[idx].question}
              </div>
              <div className="result-answer">
                <span className="your-answer">
                  Your answer: <strong>{result.userAnswer}</strong>
                </span>
                {!result.isCorrect && (
                  <span className="correct-answer">
                    Correct answer: <strong>{result.correctAnswer}</strong>
                  </span>
                )}
              </div>
              <div className="result-explanation">{result.explanation}</div>
            </div>
          ))}
        </div>

        <button onClick={onBack} className="back-button">
          Back to Exercises
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-header">
        <h2>{metadata.name}</h2>
        <div className="progress">
          Question {currentQuestionIndex + 1} of {questions.length}
        </div>
      </div>

      <div className="quiz-content">
        <div className="question-text">
          {currentQuestion.question}
        </div>

        <div className="options">
          {currentQuestion.options.map((option, idx) => (
            <label key={idx} className="option">
              <input
                type="radio"
                name="answer"
                value={option}
                checked={answers[currentQuestion.id] === option}
                onChange={() => handleAnswerSelect(option)}
                disabled={submitted}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="quiz-controls">
        <button
          onClick={handlePrevious}
          disabled={currentQuestionIndex === 0}
          className="nav-button"
        >
          Previous
        </button>

        <div className="question-indicators">
          {questions.map((_, idx) => (
            <button
              key={idx}
              className={`indicator ${idx === currentQuestionIndex ? 'active' : ''} ${answers[questions[idx].id] !== undefined ? 'answered' : ''}`}
              onClick={() => setCurrentQuestionIndex(idx)}
              disabled={submitted}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        {currentQuestionIndex === questions.length - 1 ? (
          <button
            onClick={handleSubmit}
            disabled={!allAnswered}
            className="submit-button"
          >
            Submit
          </button>
        ) : (
          <button
            onClick={handleNext}
            disabled={!isAnswered}
            className="nav-button"
          >
            Next
          </button>
        )}
      </div>

      <button onClick={onBack} className="back-button small">
        Back
      </button>
    </div>
  );
};
