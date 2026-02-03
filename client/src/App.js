import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { ExerciseList } from './components/ExerciseList';
import { ExerciseQuiz } from './components/ExerciseQuiz';
import './App.css';
function App() {
    const [appState, setAppState] = useState({ currentView: 'list' });
    const handleSelectExercise = (exerciseType) => {
        setAppState({
            currentView: 'quiz',
            selectedExerciseType: exerciseType
        });
    };
    const handleBackToList = () => {
        setAppState({ currentView: 'list' });
    };
    const handleQuizComplete = (score) => {
        setAppState({
            ...appState,
            lastScore: score
        });
    };
    return (_jsxs("div", { className: "app", children: [_jsxs("header", { className: "app-header", children: [_jsx("h1", { children: "Polish Exercises" }), _jsx("p", { children: "Master Polish Grammar Cases and More" })] }), _jsxs("main", { className: "app-main", children: [appState.currentView === 'list' && (_jsx(ExerciseList, { onSelectExercise: handleSelectExercise })), appState.currentView === 'quiz' && appState.selectedExerciseType && (_jsx(ExerciseQuiz, { exerciseType: appState.selectedExerciseType, onBack: handleBackToList, onComplete: handleQuizComplete }))] }), _jsx("footer", { className: "app-footer", children: _jsx("p", { children: "Polish Exercises \u00A9 2024 - Practice makes perfect!" }) })] }));
}
export default App;
