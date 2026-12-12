import { createContext, memo, useContext, useState } from 'react';

const UserContext = createContext('Alex');

const Child = memo(function Child() {
    const user = useContext(UserContext);

    console.log('Child render');

    return <p>User: {user}</p>;
});

function ContextRenderTest() {
    const [user, setUser] = useState('Alex');

    console.log('Parent render');

    return (
        <UserContext.Provider value={user}>
            <button onClick={() => setUser('John')}>Change user</button>

            <Child />
        </UserContext.Provider>
    );
}

export default ContextRenderTest;
