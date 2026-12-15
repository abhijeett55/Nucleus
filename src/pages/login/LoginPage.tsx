import { LoginForm } from '../../component/login/LoginForm';
import '../../styles/auth.css';

export function LoginPage() {
    return (
        <main className="auth-page">
            <LoginForm />
        </main>
        );
}