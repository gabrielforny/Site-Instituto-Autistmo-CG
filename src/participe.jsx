import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/noto-sans'
import './index.css'
import './features.css'
import ParticipatePage from './pages/ParticipatePage.jsx'
import { initAnalytics } from './analytics'

initAnalytics()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ParticipatePage kind={document.getElementById('root').dataset.form} />
  </StrictMode>,
)
