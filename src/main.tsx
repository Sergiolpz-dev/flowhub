import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { FlowHubApp } from './FlowHubApp.tsx'

import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FlowHubApp />
  </StrictMode>,
)
