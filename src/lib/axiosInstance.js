import axios from 'axios';
import { BASE_URL } from './endpoints';

const getCookieToken = () => {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(/(?:^|;\s*)freshcart_token=([^;]*)/);
  return match ? decodeURIComponent(match[1]) : null;
};

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('freshcart_token') || getCookieToken();
      if (token) {
        config.headers.token = token;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
