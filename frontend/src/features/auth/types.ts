export interface AuthInterface {
    isAdmin: boolean
    isAuthenticated: boolean
    login: (credentials: LoginRequest) => Promise<void>
    logout: () => void
}

export interface LoginRequest {
    username: string
    password: string
}