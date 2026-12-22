import { http } from "../../../shared/services/http"

export interface LoginRequest {
    username: string
    password: string
}

export interface LoginResponse {
    token: string
    is_superuser: boolean
}

export const authService = {
    login: async (credentials: LoginRequest) => {
        const { data } = await http.post<LoginResponse>(
            '/login',
            credentials
        )

        return data
    },

    logout: async () => {
        await http.post('/logout/', {})
    },
}