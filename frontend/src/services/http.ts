import axios, { type AxiosInstance } from "axios";
import { env } from "../env";
import { session } from "./local-storage";


export interface LoginRequest {
    username: string;
    password: string;
}

interface LoginResponse {
    token: string;
    is_superuser: boolean;
}

class HTTP{
    private client: AxiosInstance;
    public isAdmin: boolean = false;
    constructor(){
        this.client = axios.create({
            baseURL: env.BACKEND_URL,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Token ${session.get('token')}`
            }
        })
    }

    async login(payload:LoginRequest): Promise<LoginResponse>{
        const response = await this.client.post<LoginResponse>('/login/', payload);
        this.client.defaults.headers.common['Authorization'] = `Token ${response.data.token}`;
        return response.data
    }

    logout(): void{
        this.client.defaults.headers.common['Authorization'] = null;
    }
    setToken(token: string):void{
        this.client.defaults.headers.common['Authorization'] = `Token ${token}`;
    }

    async get<T>(path:string, queryParams?: Record<string, string|number|boolean>): Promise<T>{
        const response = await this.client.get<T>(path, {params:queryParams}) 
        return response.data
    }
    post<T>(path:string, payload: unknown){
        return this.client.post<T>(path, payload)
    }

}

export const http = new HTTP()