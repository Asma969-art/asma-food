// main.jsx — CORRIGÉ
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// ❌ Supprimer l'import CartProvider ici

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* ❌ Plus de CartProvider ici */}
    <App />
  </StrictMode>,
)