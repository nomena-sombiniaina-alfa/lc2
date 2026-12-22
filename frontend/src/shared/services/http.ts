import axios from "axios";
import { env } from "../constants/env";
import { session } from "./local-storage";
import { queryClient } from "./queryclient";

export const http = axios.create({
    baseURL: env.BACKEND_URL,
    timeout: 15_000,
    headers: {
        "Content-Type": 'application/json'
    }
})
http.interceptors.request.use(config => {
    const token = session.get('token')
    if (token) config.headers.Authorization = `Token ${token}`
    return config
})

http.interceptors.response.use(
    response => response,

    error => {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
            const isLoginRequest = error.config?.url?.includes('/login')

            if (!isLoginRequest && session.get('token')) {
                session.clear()
                queryClient.clear()
                window.location.replace('/login')
            }
        }

        return Promise.reject(error)
    }
)