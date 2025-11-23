import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';
import {
  getAccessToken,
  setAccessToken,
  getRefreshToken,
  setRefreshToken,
  clearAuthTokens,
} from '../cookies';
import type { ApiError } from './types';
import { Logger } from '../logger';
import { USER_STORAGE_KEY } from '@/constants';
import type { ApiErrorResponse } from '@/types';

const BASE_URL = import.meta.env.VITE_API_BASE_URL;

const PUBLIC_END_POINTS = [
  'auth/login',
  'auth/refresh-token',
  'invitations/verify',
  // Pattern match for dynamic invitation accept endpoint (handles paths with or without leading slash)
  /^\/?invitations\/[^/]+\/accept$/,
  // Also match paths that might include version prefix
  /^\/?v\d+\/invitations\/[^/]+\/accept$/,
];

const isPublicEndpoint = (url: string): boolean => {
  if (!url) return false;
  const endpoint = (BASE_URL ? url.replace(BASE_URL, '') : url).replace(/^\//, '');

  return PUBLIC_END_POINTS.some((pattern) => {
    if (typeof pattern === 'string') {
      return endpoint === pattern || endpoint.startsWith(pattern);
    }
    return pattern.test(endpoint);
  });
};

const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    if (config.url && isPublicEndpoint(config.url)) {
      return config;
    }

    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    if (isPublicEndpoint(originalRequest.url || '')) {
      return Promise.reject(error);
    }

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      const refreshToken = getRefreshToken();
      if (!refreshToken) {
        Logger.info('[AuthEvents] No refresh token found, logging out');
        clearAuthTokens();
        localStorage.removeItem(USER_STORAGE_KEY);
        window.location.href = '/login';
        return Promise.reject(new Error('No refresh token available'));
      }
      Logger.info('[AuthEvents] Token refresh started');
      try {
        const response = await axios.post(`${BASE_URL}/auth/refresh-token`, {
          refresh_token: refreshToken,
        });

        const { access_token, refresh_token } = response.data.data;
        setAccessToken(access_token);
        setRefreshToken(refresh_token);
        Logger.info('[AuthEvents] Token refresh completed');
        originalRequest.headers.Authorization = `Bearer ${access_token}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        Logger.error('[AuthEvents] Token refresh failed', refreshError);
        clearAuthTokens();
        localStorage.removeItem(USER_STORAGE_KEY);
        window.location.href = '/login';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export { apiClient };

// Helper function to extract error message
export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const apiError = error.response?.data as ApiError;
    return apiError?.message || error.message || 'An unexpected error occurred';
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'An unexpected error occurred';
};

export const getApiErrorCode = (error: unknown): string | null => {
  const apiError = error as ApiErrorResponse;
  if (apiError?.error?.code) {
    return apiError.error.code;
  }

  // Handle axios error response format
  const axiosError = error as {
    response?: { data?: ApiErrorResponse };
  };

  if (axiosError?.response?.data?.error?.code) {
    return axiosError.response.data.error.code;
  }

  return null;
};
