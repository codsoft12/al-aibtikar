import { hydrateRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import { BrowserRouter } from 'react-router-dom';

import { App } from '@/app/App';
import { AppProviders } from '@/app/AppProviders';
import '@/styles/globals.css';

const root = document.getElementById('root');

if (!root) {
  throw new Error('Application root element was not found.');
}

hydrateRoot(
  root,
  <HelmetProvider>
    <BrowserRouter>
      <AppProviders>
        <App />
      </AppProviders>
    </BrowserRouter>
  </HelmetProvider>,
);
