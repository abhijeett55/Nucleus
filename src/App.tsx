import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { LoginPage } from './pages/login/LoginPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { Upgrade } from './component/dashboard/Upgrade';
import { CompetitivePlayground } from './component/playground/CompetitivePlayground';
import { HomePage } from './pages/home/HomePage';
import { OverviewPage } from './pages/overview/OverviewPage';
import { SignPage } from './pages/login/SignPage';
import { EditorPage } from './pages/editor/EditorPage';
import { OAuthCallback } from './pages/login/OAuthCallback';
import { ProblemListPage } from './pages/problem/ProblemListPage';
import { ProblemDetailPage } from './pages/problem/ProblemDetailPage';
import './index.css';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
    const { isAuthenticated } = useAuth();
    return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
}

function Home() {
    return <HomePage />;
}

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    {/* Auth routes — must stay public */}
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignPage />} />
                    <Route path="/oauth-callback" element={<OAuthCallback />} />

                    <Route path="/dashboard" element={<DashboardPage />} />

                    <Route
                        path="/upgrade"
                        element={
                            <ProtectedRoute>
                                <Upgrade />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/overview"
                        element={
                            <ProtectedRoute>
                                <OverviewPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/editor/:projectId"
                        element={
                            <ProtectedRoute>
                                <EditorPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/default"
                        element={
                            <ProtectedRoute>
                                <CompetitivePlayground />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/problems"
                        element={
                            <ProtectedRoute>
                                <ProblemListPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/problems/:slug"
                        element={
                            <ProtectedRoute>
                                <ProblemDetailPage />
                            </ProtectedRoute>
                        }
                    />
                    <Route
                        path="/home"
                        element={
                            <ProtectedRoute>
                                <Home />
                            </ProtectedRoute>
                        }
                    />

                    <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}