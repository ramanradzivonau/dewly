import '@fontsource-variable/manrope'
import './styles/index.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { captureOAuthError } from './auth/oauthError'
import { startPwa } from './lib/pwa'
import { App } from './App'

captureOAuthError()
startPwa()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
