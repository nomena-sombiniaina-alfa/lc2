import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { BrowserRouter } from 'react-router'
import { PageStateProvider } from './context/page-state-context'
import { queryClient } from './queryclient'
import { QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from './context/auth-context'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AuthProvider>
      <QueryClientProvider client={queryClient}>
        <PageStateProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </PageStateProvider>
      </QueryClientProvider>
    </AuthProvider>
  </React.StrictMode>,
)
