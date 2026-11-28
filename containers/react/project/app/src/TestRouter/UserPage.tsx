import { useParams } from 'react-router';

function UserPage() {
    const { userId, postId } = useParams();

    return (
        <div>
            <h1>User Profile</h1>
            <p>User ID: {userId ?? '---'}</p>
            <p>Post ID: {postId ?? '---'}</p>
        </div>
    );
}

export default UserPage;
