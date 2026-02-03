import React, { useState } from 'react';
import { ExerciseList } from './components/ExerciseList';
import { ExerciseQuiz } from './components/ExerciseQuiz';
import './App.css';

type View = 'list' | 'quiz';

interface AppState {
  currentView: View;
  selectedExerciseType?: string;
  lastScore?: number;
}

function App() {
  const [appState, setAppState] = useState<AppState>({ currentView: 'list' });

  const handleSelectExercise = (exerciseType: string) => {
    setAppState({
      currentView: 'quiz',
      selectedExerciseType: exerciseType
    });
  };

  const handleBackToList = () => {
    setAppState({ currentView: 'list' });
  };

  const handleQuizComplete = (score: number) => {
    setAppState({
      ...appState,
      lastScore: score
    });
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Polish Exercises</h1>
        <p>Master Polish Grammar Cases and More</p>
      </header>

      <main className="app-main">
        {appState.currentView === 'list' && (
          <ExerciseList onSelectExercise={handleSelectExercise} />
        )}

        {appState.currentView === 'quiz' && appState.selectedExerciseType && (
          <ExerciseQuiz
            exerciseType={appState.selectedExerciseType}
            onBack={handleBackToList}
            onComplete={handleQuizComplete}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>Polish Exercises © 2024 - Practice makes perfect!</p>
      </footer>
    </div>
  );
}

export default App;
