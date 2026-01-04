interface LoginRequest {
    email: string;
    password: string;
}

interface SignupRequest extends LoginRequest {
    name: string;
    confirmPassword: string;
}

export type {LoginRequest, SignupRequest};