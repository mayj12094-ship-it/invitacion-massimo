import { useEffect, useMemo, useRef } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import config from '../config.js'
import { RUTA_ICS, enlaceGoogleCalendar, plataforma } from '../lib/calendario.js'
import { enArtifact } from '../lib/confirmaciones.js'
import { IconoCalendario, IconoCelular, IconoCerrar, IconoDescarga } from './ui/Iconos.jsx'

const c = config.colores

// Hoja inferior con las opciones reales para guardar el evento.
export default function HojaCalendario({ abierta, onCerrar }) {
  const panel = useRef(null)
  const plat = useMemo(plataforma, [])
  const artifact = useMemo(enArtifact, [])
  const ev = config.evento

  const opciones = useMemo(() => {
    const lista = [
      {
        clave: 'google',
        titulo: 'Google Calendar',
        detalle: 'Android, computadora o cualquier celular con cuenta de Google',
        href: enlaceGoogleCalendar(),
        externo: true,
        Icono: IconoCalendario,
        color: c.azul,
      },
      {
        clave: 'apple',
        titulo: 'Calendario del iPhone',
        detalle: 'iPhone, iPad o Mac: se abre el evento para guardarlo',
        href: RUTA_ICS,
        Icono: IconoCelular,
        color: c.marino,
      },
      {
        clave: 'ics',
        titulo: 'Otro calendario (.ics)',
        detalle: 'Outlook, Samsung y otros: descarga el archivo del evento',
        href: RUTA_ICS,
        descarga: config.evento.calendario.nombreArchivo,
        Icono: IconoDescarga,
        color: c.verde,
      },
    ]
    const recomendada = plat === 'ios' || plat === 'mac' ? 'apple' : 'google'
    // Dentro del visor de artifacts de Claude no se pueden servir archivos .ics:
    // ahí solo se ofrece Google Calendar (en Vercel aparecen las tres opciones).
    return lista
      .filter((o) => !artifact || o.clave === 'google')
      .map((o) => ({ ...o, recomendada: !artifact && o.clave === recomendada }))
      .sort((a, b) => Number(b.recomendada) - Number(a.recomendada))
  }, [plat, artifact])

  useEffect(() => {
    if (!abierta) return
    const previo = document.activeElement
    const t = setTimeout(() => panel.current?.querySelector('a')?.focus({ preventScroll: true }), 120)
    const alTeclear = (e) => {
      if (e.key === 'Escape') onCerrar()
      if (e.key === 'Tab' && panel.current) {
        const focos = panel.current.querySelectorAll('a, button')
        const primero = focos[0]
        const ultimo = focos[focos.length - 1]
        if (e.shiftKey && document.activeElement === primero) {
          e.preventDefault()
          ultimo.focus()
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault()
          primero.focus()
        }
      }
    }
    document.addEventListener('keydown', alTeclear)
    return () => {
      clearTimeout(t)
      document.removeEventListener('keydown', alTeclear)
      previo?.focus?.({ preventScroll: true })
    }
  }, [abierta, onCerrar])

  // Se dibuja en <body> para quedar por encima de todas las secciones.
  return createPortal(
    <AnimatePresence>
      {abierta && (
        <>
          <motion.div
            key="fondo"
            className="hoja-fondo"
            onClick={onCerrar}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            key="hoja"
            ref={panel}
            className="hoja"
            role="dialog"
            aria-modal="true"
            aria-labelledby="hoja-titulo"
            style={{ x: '-50%' }}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          >
            <span className="hoja__asa" aria-hidden="true" />
            <div className="hoja__cabecera">
              <div>
                <h3 id="hoja-titulo" className="hoja__titulo">
                  {config.textos.calendario.boton}
                </h3>
                <p className="hoja__evento">
                  {ev.calendario.titulo}
                  <br />
                  {ev.fechaTexto} · {ev.horaTexto}
                </p>
              </div>
              <button type="button" className="hoja__cerrar" onClick={onCerrar} aria-label="Cerrar">
                <IconoCerrar />
              </button>
            </div>
            <ul className="hoja__opciones">
              {opciones.map(({ clave, titulo, detalle, href, externo, descarga, Icono, color, recomendada }) => (
                <li key={clave}>
                  <a
                    className={`hoja__opcion ${recomendada ? 'hoja__opcion--recomendada' : ''}`}
                    href={href}
                    {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    {...(descarga ? { download: descarga } : {})}
                    data-opcion={clave}
                  >
                    <span className="hoja__icono" style={{ background: color }}>
                      <Icono />
                    </span>
                    <span className="hoja__texto">
                      <strong>{titulo}</strong>
                      <span>{detalle}</span>
                    </span>
                    {recomendada && <span className="hoja__sello">Recomendado</span>}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </>
      )}
    </AnimatePresence>,
    document.body,
  )
}
