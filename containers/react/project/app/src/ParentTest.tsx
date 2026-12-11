import { useState } from 'react';

function Child() {
    console.log('Child render');

    return <h2>Child Component</h2>;
}

function ParentTest() {
    const [count, setCount] = useState(0);

    console.log('ParentTest render');

    return (
        <div>
            <h1>Count: {count}</h1>

            <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>

            <Child />
        </div>
    );
}

export default ParentTest;
