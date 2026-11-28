import { Routes, Route } from 'react-router';

import Navigation from './components/Navigation';
import Home from './Home';
import About from './About';
import UserPage from './UserPage';
import UserSearchPage from './UserSearchPage';
import CurrentPage from './CurrentPage';

function RouterAppContainer() {
    return (
        <>
            <Navigation />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/users/:userId/posts?/:postId?" element={<UserPage />} />
                <Route path="/search" element={<UserSearchPage />} />
                <Route path="/current" element={<CurrentPage />} />
            </Routes>
        </>
    );
}

export default RouterAppContainer;
