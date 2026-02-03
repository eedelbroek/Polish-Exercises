import axios from 'axios';
const API_BASE_URL = '/api/exercises';
export const exerciseService = {
    async getAvailableExercises() {
        const response = await axios.get(`${API_BASE_URL}/available`);
        return response.data.exercises;
    },
    async getExercise(type) {
        const response = await axios.get(`${API_BASE_URL}/${type}`);
        return {
            metadata: response.data.metadata,
            questions: response.data.questions
        };
    },
    async submitAnswers(data) {
        const response = await axios.post(`${API_BASE_URL}/submit`, data);
        return response.data;
    }
};
