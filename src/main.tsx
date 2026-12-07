import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './app.css';
import './preview-policies.css';
import App from './App.tsx';
import { StyleProvider, ToastProvider, ThemeProvider } from './components/providers.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <StyleProvider>
        <ToastProvider>
          <App />
        </ToastProvider>
      </StyleProvider>
    </ThemeProvider>
  </StrictMode>,
);
