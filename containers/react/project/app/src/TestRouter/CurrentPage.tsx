import { useLocation } from 'react-router';

function CurrentPage() {
    const location = useLocation();

    console.log(location);

    return <h1>Current page: {location.pathname}</h1>;
}

export default CurrentPage;
