import { Routes, Route } from 'react-router';

import Navigation from './components/Navigation';
import Home from './Home';
import About from './About';
import UserPage from './UserPage';
import UserSearchPage from './UserSearchPage';
import CurrentPage from './CurrentPage';
import DashboardLayout from './DashboardLayout';
import Profile from './Profile';
import Settings from './Settings';
import Login from './Login';

function RouterAppContainer() {
    return (
        <>
            <Navigation />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/users/:userId/posts?/:postId?" element={<UserPage />} />
                <Route path="/search" element={<UserSearchPage />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/login" element={<Login />} />
            </Routes>

            {/* <Routes>
                <Route path="/dashboard" element={<DashboardLayout />}>
                    <Route index element={<Profile />} />
                    <Route path="settings" element={<Settings />} />
                </Route>
            </Routes> */}
        </>
    );
}

export default RouterAppContainer;
