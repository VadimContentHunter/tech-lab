import { memo, useMemo, useState } from 'react';

interface ChildProps {
    user: { name: string };
}

const Child = memo(function Child({ user }: ChildProps) {
    console.log('Child render');

    return <p>{user.name}</p>;
});

export default function ParentTest() {
    const [count, setCount] = useState(0);

    const user = useMemo(() => {
        return { name: 'Alex' };
    }, []);

    console.log('Parent render');

    return (
        <div>
            <button onClick={() => setCount(count + 1)}>{count}</button>

            <Child user={user} />
        </div>
    );
}
