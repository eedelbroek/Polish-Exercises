import React, { useEffect, useState } from 'react';
import { exerciseService } from '../services/exerciseService';
import { ExerciseMetadata } from '../types/index';
import '../styles/ExerciseList.css';

interface ExerciseListProps {
  onSelectExercise: (exerciseType: string) => void;
}

export const ExerciseList: React.FC<ExerciseListProps> = ({ onSelectExercise }) => {
  const [exercises, setExercises] = useState<ExerciseMetadata[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadExercises = async () => {
      try {
        const data = await exerciseService.getAvailableExercises();
        setExercises(data);
      } catch (err) {
        setError('Failed to load exercises');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    loadExercises();
  }, []);

  if (loading) return <div className="loading">Loading exercises...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="exercise-list">
      <h2>Available Exercises</h2>
      <div className="exercises-grid">
        {exercises.map(exercise => (
          <div key={exercise.id} className="exercise-card">
            <h3>{exercise.name}</h3>
            <p>{exercise.description}</p>
            <button
              onClick={() => onSelectExercise(exercise.id)}
              className="start-button"
            >
              Start Exercise
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
