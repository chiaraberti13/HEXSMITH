import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './identity.css';
import './ecosystem-layout.css';
import App from './App.tsx';
import { initTheme } from './ds';
import { readLegacyTheme } from './store.ts';

initTheme(readLegacyTheme);

const container = document.getElementById('root');
if (!container) {
  throw new Error('Root element #root not found');
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
