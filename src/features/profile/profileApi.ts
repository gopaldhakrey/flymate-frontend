import { api } from "../../lib/api/axios";
import type { UserResponse } from "../auth/types/auth.types";

export interface UpdateProfileRequest {
  fullName: string;
  phone: string | null;
}

export const profileApi = {
  update: async (data: UpdateProfileRequest): Promise<UserResponse> => {
    const response = await api.put<UserResponse>("/users/me", data);
    return response.data;
  },
};
