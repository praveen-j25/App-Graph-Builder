import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Reapply saved theme before first render to avoid flash of wrong theme
try {
  const saved = localStorage.getItem('app-graph-builder');
  if (saved) {
    const { theme } = JSON.parse(saved).state ?? {};
    if (theme === 'light') {
      document.documentElement.classList.add('light');
    }
  }
} catch {
  // ignore parse errors
}

async function enableMocking() {
  const { worker } = await import('./mocks/browser');
  return worker.start({
    onUnhandledRequest: 'bypass',
  });
}

enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
