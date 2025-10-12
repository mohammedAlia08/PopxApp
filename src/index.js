// src/main.jsx

import React from 'react';
import ReactDOM from 'react-dom/client'; // Import the client rendering library
import App from './App.js'; // Import your top-level App component
import './index.css'; // Optional: Import global styles

// 1. Get the root element from index.html
const rootElement = document.getElementById('root');

// 2. Create the root and render the App
ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);