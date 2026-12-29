import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/noto-sans'
import './index.css'
import './features.css'
import PartnersPage from './pages/PartnersPage.jsx'
import { initAnalytics } from './analytics'

initAnalytics()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <PartnersPage />
  </StrictMode>,
)
