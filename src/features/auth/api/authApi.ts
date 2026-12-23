import { api } from "../../../lib/api/axios";

import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  UserResponse,
} from "../types/auth.types";

let refreshPromise: Promise<AuthResponse> | null = null;

export const authApi = {
  register: async (data: RegisterRequest): Promise<UserResponse> => {
    const response = await api.post<UserResponse>(
      "/auth/register",
      data
    );
    return response.data;
  },

  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>(
      "/auth/login",
      data
    );
    return response.data;
  },

  refresh: (): Promise<AuthResponse> => {
    if (!refreshPromise) {
      refreshPromise = api
        .post<AuthResponse>("/auth/refresh")
        .then((response) => response.data)
        .finally(() => {
          refreshPromise = null;
        });
    }
    return refreshPromise;
  },

  logout: async (): Promise<void> => {
    await api.post("/auth/logout");
  },
};
