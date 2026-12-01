import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import config from './src/config.js'
import { crearIcs } from './src/lib/ics.js'

const escaparHtml = (texto) =>
  String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

// Dirección pública del sitio para la vista previa de WhatsApp.
function urlDelSitio() {
  if (config.sitio.url) return config.sitio.url.replace(/\/+$/, '')
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL
  return vercel ? `https://${vercel}` : ''
}

// Completa los metadatos desde la configuración y genera /evento.ics.
function invitacion() {
  return {
    name: 'invitacion',
    transformIndexHtml(html) {
      const base = urlDelSitio()
      const imagen = base ? `${base}/${config.sitio.imagenVistaPrevia}` : config.sitio.imagenVistaPrevia
      const valores = {
        '%TITULO%': config.sitio.titulo,
        '%TITULO_COMPARTIR%': config.sitio.tituloCompartir,
        '%DESCRIPCION%': config.sitio.descripcion,
        '%IMAGEN%': imagen,
        '%URL%': base ? `${base}/` : '',
      }
      return Object.entries(valores).reduce((acc, [clave, valor]) => acc.split(clave).join(escaparHtml(valor)), html)
    },
    configureServer(server) {
      server.middlewares.use('/evento.ics', (_req, res) => {
        res.setHeader('Content-Type', 'text/calendar; charset=utf-8')
        res.end(crearIcs(config))
      })
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'evento.ics', source: crearIcs(config) })
    },
  }
}

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), tailwindcss(), invitacion()],
  build:
    mode === 'artifact'
      ? {
          // Versión de un solo archivo para verla como artifact de Claude.
          outDir: 'dist-artifact',
          assetsInlineLimit: 100_000_000,
          cssCodeSplit: false,
          modulePreload: false,
        }
      : { outDir: 'dist' },
}))
