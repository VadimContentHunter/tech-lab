import { Link } from 'react-router';

function Navigation() {
    return (
        <nav>
            <Link to="/dashboard">Dashboard</Link>
            {' | '}
            <Link to="/">Home</Link>
            {' | '}
            <Link to="/about">About</Link>
            {' | '}
            <Link to="/users/1">User 1</Link>
            {' | '}
            <Link to="/users/2">User 2</Link>
            {' | '}
            <Link to="/search">Search</Link>
            {' | '}
            <Link to="/current" state={{ page: '12', from: 'home' }}>
                Current Page
            </Link>
            {' | '}
            <Link to="/old/123">Old</Link>
            {' | '}
            <Link to="/new/456">New</Link>
        </nav>
    );
}

export default Navigation;
