import {
  AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";

import { api } from "./axios";

type RetryableRequest = InternalAxiosRequestConfig & {
  _retry?: boolean;
  _skipAuthTokenOverwrite?: boolean;
};

let getAccessToken: (() => string | null) | null = null;
let refreshAccessToken: (() => Promise<string>) | null = null;

let refreshPromise: Promise<string> | null = null;

export const configureAuthInterceptor = (
  getToken: () => string | null,
  refreshToken: () => Promise<string>
) => {
  getAccessToken = getToken;
  refreshAccessToken = refreshToken;
};

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const retryConfig = config as RetryableRequest;

    if (retryConfig._skipAuthTokenOverwrite) {
      return config;
    }

    const token = getAccessToken?.();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  }
);

api.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    const originalRequest = error.config as
      | RetryableRequest
      | undefined;

    if (
      error.response?.status !== 401 ||
      !originalRequest ||
      originalRequest._retry ||
      originalRequest.url?.includes("/auth/login") ||
      originalRequest.url?.includes("/auth/refresh") ||
      originalRequest.url?.includes("/auth/logout") ||
      !refreshAccessToken
    ) {
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    try {
      if (!refreshPromise) {
        refreshPromise = refreshAccessToken().finally(() => {
          refreshPromise = null;
        });
      }

      const newAccessToken = await refreshPromise;

      originalRequest.headers.Authorization =
        `Bearer ${newAccessToken}`;

      originalRequest._skipAuthTokenOverwrite = true;

      return api(originalRequest);
    } catch (refreshError) {
      return Promise.reject(refreshError);
    }
  }
);
