import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// ─── FUENTES GLOBALES ─────────────────────────────────────────────
import '@fontsource/poppins/300.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';

import '@fontsource/playfair-display/600.css';
import '@fontsource/playfair-display/700.css';
import '@fontsource/playfair-display/800.css';

import '@fontsource/dm-mono/400.css';
import '@fontsource/dm-mono/500.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);