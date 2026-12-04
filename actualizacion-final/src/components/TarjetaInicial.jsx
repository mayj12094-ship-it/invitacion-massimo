import { useState } from 'react'
import { motion } from 'framer-motion'
import config from '../config.js'
import NombreFiesta from './ui/NombreFiesta.jsx'
import Personaje from './ui/Personaje.jsx'
import { BanderinesEsquinas, EstrellaF, GloboF, NubeF, SerpentinaF } from './ui/Decoracion.jsx'
import ConfetiFondo from './decoracion/ConfetiFondo.jsx'
import Pasto from './decoracion/Pasto.jsx'
import Estrella from './decoracion/Estrella.jsx'
import GloboNumero from './decoracion/GloboNumero.jsx'
import { confetiApertura } from '../lib/confeti.js'

const t = config.textos.tarjeta
const c = config.colores
const suave = [0.22, 1, 0.36, 1]

// Bolsillo frontal del sobre (solapas laterales e inferior).
function Bolsillo() {
  return (
    <svg viewBox="0 0 300 190" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="sobre-esquinas">
          <rect width="300" height="190" rx="14" />
        </clipPath>
        <linearGradient id="sobre-papel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF4DD" />
          <stop offset="1" stopColor="#FBE2B6" />
        </linearGradient>
      </defs>
      <g clipPath="url(#sobre-esquinas)">
        <path d="M0 0 154 104 0 190z" fill="#FCE9C7" />
        <path d="M300 0 146 104 300 190z" fill="#FCE9C7" />
        <path d="M0 190 150 90 300 190z" fill="url(#sobre-papel)" />
        <path d="M0 190 150 90 300 190" fill="none" stroke="#E8C88E" strokeWidth="2" />
        <path d="M0 2 150 104M300 2 150 104" stroke="#EED3A2" strokeWidth="1.5" fill="none" />
      </g>
    </svg>
  )
}

// Solapa superior con franjas de circo y borde dorado.
function Solapa() {
  return (
    <svg viewBox="0 0 300 112" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="solapa-forma">
          <path d="M0 0H300L150 110Z" />
        </clipPath>
        <linearGradient id="solapa-luz" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.25" />
          <stop offset="1" stopColor="#000" stopOpacity="0.08" />
        </linearGradient>
      </defs>
      <g clipPath="url(#solapa-forma)">
        {Array.from({ length: 12 }, (_, i) => (
          <rect key={i} x={i * 25} y="0" width="25.5" height="112" fill={i % 2 ? '#FFFFFF' : c.rojo} />
        ))}
        <rect width="300" height="112" fill="url(#solapa-luz)" />
      </g>
      <path d="M1 1 150 109 299 1" fill="none" stroke="#F5B800" strokeWidth="4" strokeLinejoin="round" />
    </svg>
  )
}

export default function TarjetaInicial({ onTocar, onAbrir }) {
  const [abriendo, setAbriendo] = useState(false)
  const [solapaAtras, setSolapaAtras] = useState(false)

  const abrir = () => {
    if (abriendo) return
    setAbriendo(true)
    onTocar?.() // la música empieza con este toque
    setTimeout(() => setSolapaAtras(true), 330)
    setTimeout(() => confetiApertura(), 560)
    setTimeout(() => onAbrir?.(), 1300)
  }

  return (
    <motion.div
      className="tarjeta-inicial"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tarjeta-titulo"
      exit={{ opacity: 0, scale: 1.08, transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] } }}
    >
      <div className="tarjeta-inicial__escenario" aria-hidden="true">
      <ConfetiFondo semilla={11} cantidad={22} />
      <BanderinesEsquinas arriba={-8} />
      <NubeF s={{ top: '13%', left: '-4%' }} ancho={96} />
      <NubeF s={{ top: '21%', right: '-5%' }} ancho={110} retraso={-3} />
      <NubeF s={{ top: '47%', left: '-9%' }} ancho={84} retraso={-5} />
      <EstrellaF s={{ top: '9%', left: '30%' }} tam={22} />
      <EstrellaF s={{ top: '31%', right: '9%' }} tam={26} retraso={-1} />
      <EstrellaF s={{ top: '55%', left: '6%' }} tam={20} retraso={-1.6} color={c.celeste} />
      <SerpentinaF s={{ top: '38%', right: '3%' }} tam={26} color={c.rojo} giro={12} />
      <SerpentinaF s={{ top: '62%', left: '2%' }} tam={24} color={c.azul} giro={-18} />
      <GloboF s={{ top: '58%', right: '4%' }} ancho={40} color={c.azul} retraso={-2} />
      <div className="tarjeta-inicial__suelo">
        <Pasto />
      </div>
      </div>

      <div className="tarjeta-inicial__contenido">
        <motion.p
          id="tarjeta-titulo"
          className="tarjeta-inicial__titulo"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6, ease: suave }}
        >
          {t.titulo}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, type: 'spring', stiffness: 210, damping: 13 }}
        >
          <NombreFiesta tam="grande" />
        </motion.div>
        <motion.p
          className="tarjeta-inicial__invitado"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.6, ease: suave }}
        >
          {t.invitado}
        </motion.p>

        <motion.button
          type="button"
          className="tarjeta-inicial__boton"
          onClick={abrir}
          aria-label={`${t.indicacion}. Abrir la invitación`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.7, ease: suave }}
          whileTap={abriendo ? undefined : { scale: 0.97 }}
        >
          <span className="sobre">
            <span className="sobre__interior" />
            <motion.span
              className="sobre__carta"
              initial={false}
              animate={{ y: abriendo ? '-52%' : '0%' }}
              transition={{ delay: 0.38, type: 'spring', stiffness: 120, damping: 14 }}
            >
              <GloboNumero ancho={30} />
              <Estrella tam={18} className="sobre__carta-estrella" />
            </motion.span>
            <span className="sobre__bolsillo">
              <Bolsillo />
            </span>
            <motion.span
              className="sobre__solapa"
              style={{ zIndex: solapaAtras ? 1 : 4 }}
              initial={false}
              animate={{ rotateX: abriendo ? 180 : 0 }}
              transition={{ duration: 0.6, ease: [0.45, 0, 0.2, 1] }}
            >
              <Solapa />
            </motion.span>
            <motion.span
              className="sobre__sello"
              style={{ x: '-50%', y: '-50%' }}
              initial={false}
              animate={abriendo ? { scale: 0, opacity: 0 } : { scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
            >
              <Estrella tam={22} color="#FFFFFF" />
            </motion.span>
          </span>
          <motion.span
            className="tarjeta-inicial__plim"
            initial={false}
            animate={abriendo ? { y: [0, -30, 0], scale: [1, 1.06, 1] } : { y: 0, scale: 1 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
          >
            <Personaje espacio="tarjeta" prioridad animacion="flotar" />
          </motion.span>
        </motion.button>

        <motion.p
          className="tarjeta-inicial__indicacion"
          initial={{ opacity: 0 }}
          animate={{ opacity: abriendo ? 0 : 1 }}
          transition={{ delay: abriendo ? 0 : 1, duration: 0.5 }}
        >
          <span className="toque" aria-hidden="true" />
          {t.indicacion}
        </motion.p>
      </div>

    </motion.div>
  )
}
