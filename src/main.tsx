import React, { Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';
import Dashboard from './pages/Dashboard';

console.log("VITE_API_KEY:", import.meta.env.VITE_API_KEY);

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Suspense fallback={<div>Cargando...</div>}>
      <App />
    </Suspense>
  </React.StrictMode>
);
