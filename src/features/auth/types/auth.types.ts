export interface RegisterRequest {
    fullName: string;
    email: string;
    phone?: string;
    password: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface UserResponse {
    id: string;
    fullName: string;
    email: string;
    phone: string | null;
    role: string;
}

export interface AuthResponse {
    accessToken: string;
    tokenType: string;
    user: UserResponse;
}