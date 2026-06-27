import axios from 'axios';

let baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

if (import.meta.env.VITE_API_URL) {
  const cleanUrl = import.meta.env.VITE_API_URL.trim().replace(/\/$/, '');
  if (!cleanUrl.endsWith('/api')) {
    baseURL = `${cleanUrl}/api`;
  } else {
    baseURL = cleanUrl;
  }
}

const API = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor to add auth token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('smartnest_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor to handle errors globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('smartnest_token');
      localStorage.removeItem('smartnest_admin');
    }
    return Promise.reject(error);
  }
);

export default API;
