import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { isEmbedded } from './utils/embed';
import './styles/index.css';
import './styles/driver.css';
import './styles/collage.css';
import './styles/seats.css';
import './styles/trips.css';

if (isEmbedded()) document.documentElement.classList.add('embedded');

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
