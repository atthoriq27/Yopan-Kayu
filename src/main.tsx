import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

// Activate preloaded non-render-blocking Google Fonts stylesheets (CSP-compliant, zero inline JS)
document.querySelectorAll<HTMLLinkElement>('link[data-async-style]').forEach((link) => {
  link.media = 'all';
});

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
