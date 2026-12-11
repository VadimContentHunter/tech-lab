import { memo, useState } from 'react';

interface ChildProps {
    name: string;
    user: { name: string };
    onClick: () => void;
}

const Child = memo(function Child({ name, user, onClick }: ChildProps) {
    console.log('Child render');

    return (
        <div>
            <p>Primitive: {name}</p>
            <p>Object: {user.name}</p>
            <button onClick={onClick}>Child button</button>
        </div>
    );
});

const userC: { name: string } = { name: 'Alex' };
const onClickHandler = () => console.log('Clicked');

export default function ParentTest() {
    const [count, setCount] = useState(0);

    console.log('Parent render');

    return (
        <div>
            <p>Count: {count}</p>

            <button onClick={() => setCount(count + 1)}>Increment</button>

            <Child name="Alex" user={userC} onClick={onClickHandler} />
        </div>
    );
}
