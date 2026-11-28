import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/geist';
import App from './App';
import { installSegmentedIndicators } from './lib/motion';
import './styles/features.css';
import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/layout.css';
import './styles/pages.css';
import './styles/scenes.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
installSegmentedIndicators();

// Offline: the service worker keeps the app's own files so it opens without a connection (production builds only).
// (The test build only turns it on when a test asks for it, so other tests see no cached files.)
const swOn = import.meta.env.MODE !== 'e2e' || (() => { try { return localStorage.getItem('myfi.sw') === '1'; } catch { return false; } })();
if ('serviceWorker' in navigator && import.meta.env.PROD && swOn) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('/sw.js').catch(() => { /* optional */ }); });
}
