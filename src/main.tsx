import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { injectThemeStyles } from './styles/stylesheet';
import App from './App';

injectThemeStyles();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
