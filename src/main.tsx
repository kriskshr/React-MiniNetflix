import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Import your main App component
import './index.css'; // Import global styles if needed

// Get the root element from your HTML file
const rootElement = document.getElementById('root');

// Ensure the root element exists before creating the root
if (rootElement) {
  // Create a React root
  const root = ReactDOM.createRoot(rootElement);

  // Render the App component into the root
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
} else {
  console.error("Root element with ID 'root' not found in the document.");
}