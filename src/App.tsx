import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { LoginPage } from './pages/login/LoginPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { Upgrade } from './component/dashboard/UpgradeDashboard';
import { CompetitivePlayground } from './component/playground/CompetitivePlayground';
import { HomePage } from './pages/home/HomePage';
import { OverviewPage } from './pages/overview/OverviewPage';
import { SignPage } from './pages/login/SignPage';
import { EditorPage } from './pages/editor/EditorPage';
import { OAuthCallback } from './pages/login/OAuthCallback';
import { ProblemListPage } from './pages/problem/ProblemListPage';
import { ProblemDetailPage } from './pages/problem/ProblemDetailPage';
import './index.css';



function ProtectedRoute({ children }: {children: React.ReactNode}) {
    const { isAuthenticated } = useAuth();
    console.log('ProtectedRoute: isAuthenticated =', isAuthenticated);
    return isAuthenticated ? <> {children} </> : <Navigate to="/login" replace />
}


function Home() {
    
    return(
        <>
        <HomePage />
        </>
        );
}


export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element= {<LoginPage />} />
                    <Route path="/signup" element= {<SignPage />} />
                    <Route path="/upgrade" element= {<Upgrade />} />
                    <Route path="/overview" element= {<OverviewPage />} />
                    <Route path="/editor/:projectId" element={<EditorPage />} />
                    <Route path="/default" element= {<CompetitivePlayground />} />
                    <Route path="/dashboard" element= {<DashboardPage />} />
                    <Route path="/oauth-callback" element={<OAuthCallback />} />
                    <Route path="/problems" element={<ProblemListPage />} />
                    <Route path="/problems/:slug" element={<ProblemDetailPage />} />
                    <Route path="/home" element= { <ProtectedRoute><Home /></ProtectedRoute>} />
                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
        );
}
