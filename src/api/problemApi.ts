import axios from 'axios';
import type { 
  TopicDto, 
  ProblemListDto, 
  ProblemDetailDto, 
  SubmitCodeRequest, 
  SubmissionResultDto,
  RunCodeRequest
} from '../types/problem';

const API_BASE_URL = import.meta.env.VITE_PROBLEM_API_BASE_URL as string;
console.log("1. ENV URL:", import.meta.env.VITE_PROBLEM_API_BASE_URL);
console.log("2. FINAL BASE URL:", `${API_BASE_URL}/problems`);

const problemApiClient = axios.create({
  baseURL: `${API_BASE_URL}/problems`,
  headers: { 'Content-Type': 'application/json' },
  timeout: 5000,
});

// Attach JWT Token
problemApiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const ProblemService = {
  getTopics: async (): Promise<TopicDto[]> => {
    const { data } = await problemApiClient.get('/topics');
    return data;
  },

  getAllProblems: async (): Promise<ProblemListDto[]> => {
    const { data } = await problemApiClient.get('');
    return data;
  },

  getProblemBySlug: async (slug: string): Promise<ProblemDetailDto> => {
    const { data } = await problemApiClient.get(`/${slug}`);
    return data;
  },

  submitSolution: async (slug: string, request: SubmitCodeRequest): Promise<SubmissionResultDto> => {
    const { data } = await problemApiClient.post(`/${slug}/submit`, request);
    return data;
  },

  runSolution: async (slug: string, request: RunCodeRequest ): Promise<SubmissionResultDto> => {
    const { data } = await problemApiClient.post(`/${slug}/run`, request);
    return data;
  },
};