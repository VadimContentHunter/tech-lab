import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ParentTest from './ParentTest';
import UseCallbackTest from './UseCallbackTest';
import ContextRenderTest from './ContextRenderTest';

function OptimizationPage() {
    return (
        <main>
            {/* <h1>Optimization</h1>
            <ParentTest />
            <hr />
            <UseCallbackTest />
            <hr /> */}
            <h2>ContextRenderTest</h2>
            <br />
            <ContextRenderTest />
        </main>
    );
}

const rootElement = document.getElementById('root');
if (!rootElement) {
    throw new Error('Root element was not found');
}

createRoot(rootElement).render(
    <StrictMode>
        <OptimizationPage />
    </StrictMode>
);
