// frontend/src/api/config.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000'; // Tu backend en puerto 3000

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Interceptor para agregar token si usas autenticación
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;