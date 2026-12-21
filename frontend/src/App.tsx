import { Navigate, Route, Routes} from "react-router";
import {LoginPage} from "./pages/login-page";
import {Header} from "./components/header";
import { useAuth } from "./context/auth-context";
import { ComputerListPage } from "./pages/computer-list-page";
import { ComputerDetailPage } from "./pages/computer-detail-page";

const App = () => {
    const {isAdmin} = useAuth();
    return <div className="h-screen w-screen overflow-hidden flex flex-col">
        <Header />
        <div className="w-full h-[70px]"></div>
        <Routes>
            {!isAdmin &&
                <Route path="/" element={<LoginPage />}/>
            }
            {isAdmin && <>
                <Route path="/" element={<ComputerListPage />} />
                <Route path="/computer/:id" element={<ComputerDetailPage />} />
            </>}
            <Route path="*" element={<Navigate to="/" replace />}/>
        </Routes>
    </div>
}

export default App