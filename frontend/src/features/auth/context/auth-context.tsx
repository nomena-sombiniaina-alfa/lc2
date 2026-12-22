import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from 'react'
import { session } from '../../../shared/services/local-storage'
import { authService, type LoginRequest } from '../services/auth-services'
import { queryClient } from '../../../shared/services/queryclient'



interface AuthInterface {
    isAdmin: boolean
    isAuthenticated: boolean
    login: (credentials: LoginRequest) => Promise<void>
    logout: () => void
}

const AuthContext = createContext<AuthInterface | null>(null)

export const AuthProvider = ({
    children,
}: {
    children: ReactNode
}) => {
    const [isAdmin, setIsAdmin] = useState(
        session.get('isAdmin') === '1' &&
        !!session.get('token')
    )

    const login = async (credentials: LoginRequest) => {
        const data = await authService.login(credentials)

        if (!data.is_superuser) {
            throw new Error('ADMIN_ACCESS_REQUIRED')
        }

        // New authenticated session
        queryClient.clear()

        session.set({
            key: 'token',
            value: data.token,
        })

        session.set({
            key: 'isAdmin',
            value: '1',
        })

        setIsAdmin(true)
    }

    const logout = () => {
        // Best-effort server-side logout.
        // The local session must not depend on network availability.
        void authService.logout().catch(() => {})

        session.clear()
        queryClient.clear()
        setIsAdmin(false)
    }

    const value: AuthInterface = {
        isAdmin,
        isAuthenticated: isAdmin,
        login,
        logout,
    }

    return <AuthContext.Provider value={value}>
        {children}
    </AuthContext.Provider>
}

export const useAuth = () => {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error(
            'useAuth must be used inside AuthProvider'
        )
    }

    return context
}