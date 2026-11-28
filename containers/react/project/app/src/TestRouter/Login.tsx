import { useNavigate } from 'react-router';

function Login() {
    const navigate = useNavigate();

    function handleLogin() {
        // Авторизация

        navigate('/profile', { replace: true });
    }

    return <button onClick={handleLogin}>Login</button>;
}

export default Login;
