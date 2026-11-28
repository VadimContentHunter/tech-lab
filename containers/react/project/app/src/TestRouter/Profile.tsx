import { Navigate } from 'react-router';

function Profile() {
    const isAuthenticated = false;

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <h1>Profile</h1>;
}

export default Profile;
