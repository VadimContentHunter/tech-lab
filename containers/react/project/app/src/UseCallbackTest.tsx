import { memo, useCallback, useState } from 'react';

const Child = memo(function Child({ onClick }: { onClick: () => void }) {
    console.log('UseCallbackTest Child render');

    return <button onClick={onClick}>Child button</button>;
});

function UseCallbackTest() {
    const [count, setCount] = useState(0);

    console.log('UseCallbackTest Parent render');

    const handleClick = useCallback(() => {
        console.log('UseCallbackTest Clicked');
    }, []);

    // const handleClick = useCallback(() => {
    //     console.log(count);
    // }, [count]);

    return (
        <>
            <p>{count}</p>

            <button onClick={() => setCount(count + 1)}>Increment</button>

            <Child onClick={handleClick} />
        </>
    );
}

export default UseCallbackTest;
