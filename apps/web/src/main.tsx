import React from 'react';
import ReactDOM from 'react-dom/client';
import { ApolloProvider } from '@apollo/client';
import { BrowserRouter } from 'react-router-dom';
import '@/i18n';
import { apolloClient } from '@/apollo/client';
import { AuthProvider } from '@/auth/AuthProvider';
import { LocalizedAntdProvider } from '@/providers/LocalizedAntdProvider';
import { App } from '@/App';
import '@/styles/variables.css';
import '@/styles/global.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ApolloProvider client={apolloClient}>
      <LocalizedAntdProvider>
        <BrowserRouter>
          <AuthProvider>
            <App />
          </AuthProvider>
        </BrowserRouter>
      </LocalizedAntdProvider>
    </ApolloProvider>
  </React.StrictMode>,
);
