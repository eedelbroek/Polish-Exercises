import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { exerciseService } from '../services/exerciseService';
import '../styles/ExerciseQuiz.css';
export const ExerciseQuiz = ({ exerciseType, onBack, onComplete }) => {
    const [metadata, setMetadata] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [submitted, setSubmitted] = useState(false);
    const [results, setResults] = useState(null);
    useEffect(() => {
        const loadExercise = async () => {
            try {
                const data = await exerciseService.getExercise(exerciseType);
                setMetadata(data.metadata);
                setQuestions(data.questions);
            }
            catch (err) {
                setError('Failed to load exercise');
                console.error(err);
            }
            finally {
                setLoading(false);
            }
        };
        loadExercise();
    }, [exerciseType]);
    const handleAnswerSelect = (answer) => {
        if (submitted)
            return;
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
                exerciseType: exerciseType,
                answers
            });
            setResults(response);
            setSubmitted(true);
            onComplete(response.score);
        }
        catch (err) {
            setError('Failed to submit answers');
            console.error(err);
        }
    };
    if (loading)
        return _jsx("div", { className: "loading", children: "Loading exercise..." });
    if (error)
        return _jsx("div", { className: "error", children: error });
    if (!metadata || questions.length === 0)
        return _jsx("div", { className: "error", children: "Exercise not found" });
    const currentQuestion = questions[currentQuestionIndex];
    const isAnswered = answers[currentQuestion.id] !== undefined;
    const allAnswered = Object.keys(answers).length === questions.length;
    if (submitted && results) {
        return (_jsxs("div", { className: "quiz-results", children: [_jsx("h2", { children: "Quiz Complete!" }), _jsxs("div", { className: "score-display", children: [_jsxs("div", { className: "score", children: [results.score, "%"] }), _jsxs("div", { className: "score-details", children: [results.correctAnswers, " out of ", results.totalQuestions, " correct"] })] }), _jsxs("div", { className: "results-detail", children: [_jsx("h3", { children: "Review Answers" }), results.results.map((result, idx) => (_jsxs("div", { className: `result-item ${result.isCorrect ? 'correct' : 'incorrect'}`, children: [_jsxs("div", { className: "result-question", children: [_jsxs("strong", { children: ["Question ", idx + 1, ":"] }), " ", questions[idx].question] }), _jsxs("div", { className: "result-answer", children: [_jsxs("span", { className: "your-answer", children: ["Your answer: ", _jsx("strong", { children: result.userAnswer })] }), !result.isCorrect && (_jsxs("span", { className: "correct-answer", children: ["Correct answer: ", _jsx("strong", { children: result.correctAnswer })] }))] }), _jsx("div", { className: "result-explanation", children: result.explanation })] }, idx)))] }), _jsx("button", { onClick: onBack, className: "back-button", children: "Back to Exercises" })] }));
    }
    return (_jsxs("div", { className: "quiz-container", children: [_jsxs("div", { className: "quiz-header", children: [_jsx("h2", { children: metadata.name }), _jsxs("div", { className: "progress", children: ["Question ", currentQuestionIndex + 1, " of ", questions.length] })] }), _jsxs("div", { className: "quiz-content", children: [_jsx("div", { className: "question-text", children: currentQuestion.question }), _jsx("div", { className: "options", children: currentQuestion.options.map((option, idx) => (_jsxs("label", { className: "option", children: [_jsx("input", { type: "radio", name: "answer", value: option, checked: answers[currentQuestion.id] === option, onChange: () => handleAnswerSelect(option), disabled: submitted }), _jsx("span", { children: option })] }, idx))) })] }), _jsxs("div", { className: "quiz-controls", children: [_jsx("button", { onClick: handlePrevious, disabled: currentQuestionIndex === 0, className: "nav-button", children: "Previous" }), _jsx("div", { className: "question-indicators", children: questions.map((_, idx) => (_jsx("button", { className: `indicator ${idx === currentQuestionIndex ? 'active' : ''} ${answers[questions[idx].id] !== undefined ? 'answered' : ''}`, onClick: () => setCurrentQuestionIndex(idx), disabled: submitted, children: idx + 1 }, idx))) }), currentQuestionIndex === questions.length - 1 ? (_jsx("button", { onClick: handleSubmit, disabled: !allAnswered, className: "submit-button", children: "Submit" })) : (_jsx("button", { onClick: handleNext, disabled: !isAnswered, className: "nav-button", children: "Next" }))] }), _jsx("button", { onClick: onBack, className: "back-button small", children: "Back" })] }));
};
