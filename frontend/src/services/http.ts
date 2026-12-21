import axios, { type AxiosInstance } from "axios";
import { env } from "../env";
import { session } from "./local-storage";



class HTTP{
    private client: AxiosInstance;
    public isAdmin: boolean = false;
    constructor(){
        const client = axios.create({
            baseURL: env.BACKEND_URL,
        });
        client.interceptors.response.use(
            (response) => response,

            (error) => {
                const status = error.response?.status;
                if ([401, 403].includes(status)) {
                    session.set({key: 'token', value: ''});
                    session.set({key: "isAdmin", value: ''})
                    window.location.href = "/";
                }
                return Promise.reject(error);
            }
        );
        this.client = client;
    }

    async get<T>(path:string, queryParams?: Record<string, string|number|boolean>): Promise<T>{
        const headers = {
            Authorization: `Token ${session.get('token')}`
        }
        const config = {params:queryParams, headers}
        const response = await this.client.get<T>(path, config);

        return response.data
    }
    post<T>(path:string, payload: unknown){
        const headers = {
            Authorization: `Token ${session.get('token')}`,
            'Content-Type': 'application/json',
        }
        return this.client.post<T>(path, payload, {headers})
    }
    delete<T>(path: string){
        const headers = {
            Authorization: `Token ${session.get('token')}`
        }
        return this.client.delete<T>(path, {headers})
    }

}

export const http = new HTTP()