import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { exerciseService } from '../services/exerciseService';
import '../styles/ExerciseList.css';
export const ExerciseList = ({ onSelectExercise }) => {
    const [exercises, setExercises] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    useEffect(() => {
        const loadExercises = async () => {
            try {
                const data = await exerciseService.getAvailableExercises();
                setExercises(data);
            }
            catch (err) {
                setError('Failed to load exercises');
                console.error(err);
            }
            finally {
                setLoading(false);
            }
        };
        loadExercises();
    }, []);
    if (loading)
        return _jsx("div", { className: "loading", children: "Loading exercises..." });
    if (error)
        return _jsx("div", { className: "error", children: error });
    return (_jsxs("div", { className: "exercise-list", children: [_jsx("h2", { children: "Available Exercises" }), _jsx("div", { className: "exercises-grid", children: exercises.map(exercise => (_jsxs("div", { className: "exercise-card", children: [_jsx("h3", { children: exercise.name }), _jsx("p", { children: exercise.description }), _jsx("button", { onClick: () => onSelectExercise(exercise.id), className: "start-button", children: "Start Exercise" })] }, exercise.id))) })] }));
};
