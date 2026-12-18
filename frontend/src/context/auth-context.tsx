import { createContext, useContext, useState, type ReactNode } from "react";
import { http, type LoginRequest } from "../services/http";
import { session } from "../services/local-storage";

interface AuthInterface{
    login: (value: LoginRequest)=> Promise<void>;
    logout: () => void;
    isAdmin: boolean;
    setSession: (value: SessionInterface) => void
}

interface SessionInterface {
    isAdmin: boolean;
    token: string;
}

const AuthContext = createContext<AuthInterface | null>(null)

export const AuthProvider = ({children}: {children: ReactNode}) => {
    const [isAdmin, setIsAdmin] = useState<boolean>(!!session.get('isAdmin'));
    
    const login = async (credentials: LoginRequest): Promise<void> => {
        const response = await http.login(credentials);
        setIsAdmin(response.is_superuser);
        session.set({key: 'token', 'value': response.token});
        session.set({key: 'isAdmin', value: response.is_superuser?'1': ''})
    }
    const logout = () => {
        http.logout();
        setIsAdmin(false);
        session.clear();
    }
    const setSession = (value: SessionInterface ) => {
        http.setToken(value.token);
        setIsAdmin(value.isAdmin)
    }
    const value: AuthInterface = {
        login,
        logout,
        isAdmin,
        setSession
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