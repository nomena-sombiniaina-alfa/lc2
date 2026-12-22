import { Navigate, Route, Routes } from 'react-router'

// import { ComputerDetailPage } from './pages/computer-detail-page'

import { GuestOnly } from './features/auth/components/guest-only'
import { RequireAdmin } from './features/auth/components/require-admin'

import { AppLayout } from './shared/components/app-layout'
import { LoginPage } from './features/auth/pages/login-page'
import { ComputerListPage } from './features/computers/pages/computer-list-page'
import { ComputerDetailPage } from './features/computer/pages/computer-page-detail'

const App = () => {
    return (
        <Routes>
            <Route element={<AppLayout />}>
                {/* Guest routes */}
                <Route element={<GuestOnly />}>
                    <Route path="/login" element={<LoginPage />} />
                </Route>

                {/* Admin routes */}
                <Route element={<RequireAdmin />}>
                    <Route path="/" element={<ComputerListPage />} />
                    <Route
                        path="/computer/:id"
                        element={<ComputerDetailPage />}
                    />
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
        </Routes>
    )
}

export default App