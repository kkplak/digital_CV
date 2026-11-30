import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import Desktop from './components/Desktop'
import './components/Accessibility.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Desktop />
    {import.meta.env.PROD && <Analytics />}
  </StrictMode>,
)
