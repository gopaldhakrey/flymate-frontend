import { useMutation } from "@tanstack/react-query";
import { authApi } from "../api/authApi";
import type {
    LoginRequest,
    RegisterRequest,
} from "../types/auth.types";

export const useLogin = () => {
    return useMutation({
        mutationFn: (data: LoginRequest) => authApi.login(data),
    });
};

export const useRegister = () => {
    return useMutation({
        mutationFn: (data: RegisterRequest) => authApi.register(data),
    });
};