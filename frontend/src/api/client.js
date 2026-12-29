import axios from 'axios';

const defaultBaseURL = import.meta.env.PROD
  ? 'https://sitkva-ge.onrender.com/api'
  : 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || defaultBaseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('sitkva_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('sitkva_token');
    }
    return Promise.reject(error);
  }
);

export default apiClient;
