import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './fuentes.css'
import './index.css'
import config from './config.js'
import App from './App.jsx'

// Los colores del archivo de configuración alimentan los estilos.
const raiz = document.documentElement.style
const mapa = {
  crema: '--color-crema',
  rojo: '--color-rojo',
  rojoOscuro: '--color-rojo-oscuro',
  marino: '--color-marino',
  azul: '--color-azul',
  celeste: '--color-celeste',
  amarillo: '--color-amarillo',
  naranja: '--color-naranja',
  verde: '--color-verde',
}
Object.entries(mapa).forEach(([clave, variable]) => {
  if (config.colores[clave]) raiz.setProperty(variable, config.colores[clave])
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
