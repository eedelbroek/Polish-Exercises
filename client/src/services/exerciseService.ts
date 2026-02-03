import axios from 'axios';
import { ExerciseData, ExerciseMetadata, SubmitAnswersRequest, SubmitAnswersResponse } from '../types/index';

const API_BASE_URL = '/api/exercises';

export const exerciseService = {
  async getAvailableExercises(): Promise<ExerciseMetadata[]> {
    const response = await axios.get(`${API_BASE_URL}/available`);
    return response.data.exercises;
  },

  async getExercise(type: string): Promise<ExerciseData> {
    const response = await axios.get(`${API_BASE_URL}/${type}`);
    return {
      metadata: response.data.metadata,
      questions: response.data.questions
    };
  },

  async submitAnswers(data: SubmitAnswersRequest): Promise<SubmitAnswersResponse> {
    const response = await axios.post(`${API_BASE_URL}/submit`, data);
    return response.data;
  }
};
