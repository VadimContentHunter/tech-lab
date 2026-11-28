import { Link, Outlet } from 'react-router';

function DashboardLayout() {
    return (
        <div>
            <header>
                <h1>Dashboard</h1>
            </header>

            <nav>
                <Link to="/dashboard">Profile</Link>
                {' | '}
                <Link to="/dashboard/settings">Settings</Link>
            </nav>

            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default DashboardLayout;
