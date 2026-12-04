import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './fuentes.css'
import './index.css'
import config from './config.js'
import App from './App.jsx'

// Los colores del archivo de configuración alimentan los estilos (rojoOscuro -> --color-rojo-oscuro).
const raiz = document.documentElement.style
Object.entries(config.colores).forEach(([clave, valor]) => {
  raiz.setProperty(`--color-${clave.replace(/[A-Z]/g, (l) => '-' + l.toLowerCase())}`, valor)
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
