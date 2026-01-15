import './index.css'
import App from './App.tsx'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { InvoicePartProvider } from './context/InvoicePartProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <InvoicePartProvider>
      <App />
    </InvoicePartProvider>
  </StrictMode>,
)
