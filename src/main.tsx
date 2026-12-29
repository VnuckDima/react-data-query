import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './queryClient';
import App from './App';
import { APP_CONFIG } from './constants';
import './app/styles/index.css';

const rootElement = document.getElementById(APP_CONFIG.rootElementId);
if (!rootElement) {
  throw new Error(APP_CONFIG.rootElementError);
}

createRoot(rootElement).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>
  </StrictMode>,
);
