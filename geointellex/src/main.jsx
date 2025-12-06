import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './index.css'; // Import global styles

// 1. Target the root div in the public/index.html
const container = document.getElementById('root');
const root = createRoot(container);

// 2. Render the entire application structure once
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);