import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/ui.css'
import './styles/govt.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
