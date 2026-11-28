import { useParams, useSearchParams } from 'react-router';

function UserSearchPage() {
    const [searchParams, setSearchParams] = useSearchParams();

    const page = Number(searchParams.get('page') ?? 1);

    function nextPage() {
        setSearchParams({
            page: String(page + 1),
        });
    }

    return (
        <div>
            <h1>Users</h1>
            <p>Current page: {page}</p>

            <button onClick={nextPage}>Next page</button>
        </div>
    );
}

export default UserSearchPage;
