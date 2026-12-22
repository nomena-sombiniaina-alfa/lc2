import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../context/auth-context'

export const RequireAdmin = () => {
    const { isAuthenticated } = useAuth()

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}