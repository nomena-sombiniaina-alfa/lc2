import { Route, Routes} from "react-router";
import {LoginPage} from "./pages/login-page";
import {Header} from "./components/header";
import { useAuth } from "./context/auth-context";
import { ComputerListPage } from "./pages/computer-list-page";
import { ComputerDetailPage } from "./pages/computer-detail-page";

const App = () => {
    const {isAdmin} = useAuth();
    return <div className="min-h-dvh">
        <Header />
        <Routes>
            {!isAdmin &&
                <Route path="/" element={<LoginPage />}/>
            }
            {isAdmin && <>
                <Route path="/" element={<ComputerListPage />} />
                <Route path="/computer/:id" element={<ComputerDetailPage />} />
            </>}
        </Routes>
    </div>
}

export default App