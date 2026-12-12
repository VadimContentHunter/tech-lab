import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import ParentTest from './ParentTest';
import UseCallbackTest from './UseCallbackTest';

function OptimizationPage() {
    return (
        <main>
            <h1>Optimization</h1>
            <ParentTest />
            <hr />
            <UseCallbackTest />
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
