import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom'
import { Providers } from './app/providers.tsx'
import { GoogleOAuthProvider } from "@react-oauth/google";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Providers> <BrowserRouter> <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}><App /></GoogleOAuthProvider></BrowserRouter></Providers>
  </StrictMode>,
)
