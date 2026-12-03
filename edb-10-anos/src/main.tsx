import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/anton/400.css';
import '@fontsource-variable/montserrat/index.css';
import '@fontsource-variable/montserrat/wght-italic.css';
import './styles.css';
import App from './App';

// a experiência sempre começa pelo envelope fechado
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
