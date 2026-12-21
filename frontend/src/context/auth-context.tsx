import { createContext, useContext, useState, type ReactNode } from "react";
import { http } from "../services/http";
import { session } from "../services/local-storage";
import { queryClient } from "../queryclient";

interface AuthInterface{
    login: (value: LoginRequest)=> Promise<void>;
    logout: () => void;
    isAdmin: boolean;
}

interface LoginRequest {
    username: string;
    password: string;
}

interface LoginResponse {
    token: string;
    is_superuser: boolean;
}

const AuthContext = createContext<AuthInterface | null>(null)

export const AuthProvider = ({children}: {children: ReactNode}) => {
    const [isAdmin, setIsAdmin] = useState<boolean>(!!session.get('isAdmin'));
    
    const login = async (credentials: LoginRequest): Promise<void> => {
        queryClient.clear();
        const {data} = await http.post<LoginResponse>("/login/", credentials);
        session.set({key: 'token', value: data.token});
        session.set({key: 'isAdmin', value: data.is_superuser?'1': ''});
        setIsAdmin(data.is_superuser);
    }

    const logout = () => {
        void http.post<void>('/logout/', {});
        setIsAdmin(false);
        session.clear();
        queryClient.clear()
    }

    const value: AuthInterface = {
        login,
        logout,
        isAdmin,
    }

    return <AuthContext.Provider value={value}>
        {children}
    </AuthContext.Provider>

}

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context){
        throw new Error("useAuth must be used inside AuthProvider")
    }
    return context;
}