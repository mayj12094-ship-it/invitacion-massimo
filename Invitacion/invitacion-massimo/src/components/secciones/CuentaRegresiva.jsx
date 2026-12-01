import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import config from '../../config.js'
import { useCuentaRegresiva } from '../../lib/tiempo.js'
import { confetiCelebracion } from '../../lib/confeti.js'
import TituloSeccion from '../ui/TituloSeccion.jsx'
import Revelar from '../ui/Revelar.jsx'
import { EstrellaF, NubeF } from '../ui/Decoracion.jsx'
import Globo from '../decoracion/Globo.jsx'
import ConfetiFondo from '../decoracion/ConfetiFondo.jsx'

const t = config.textos.cuentaRegresiva
const c = config.colores
const CLAVES = ['dias', 'horas', 'minutos', 'segundos']
const COLORES = [c.rojo, c.azul, c.amarillo, c.verde]

function GloboContador({ valor, etiqueta, color, indice }) {
  const texto = String(valor).padStart(2, '0')
  return (
    <div className={`contador ${color === c.amarillo ? 'contador--claro' : ''}`}>
      <div className="contador__globo anim-mecer" style={{ animationDelay: `${-indice * 0.8}s` }}>
        <Globo color={color} ancho="100%" />
        <span className="contador__numero" data-unidad={CLAVES[indice]} data-valor={texto}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={texto}
              initial={{ y: -16, opacity: 0, scale: 0.7 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 16, opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              {texto}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>
      <span className="contador__etiqueta">{etiqueta}</span>
    </div>
  )
}

export default function CuentaRegresiva() {
  const r = useCuentaRegresiva(config.evento.inicio)
  const antes = useRef(r.terminado)

  useEffect(() => {
    if (r.terminado && !antes.current) confetiCelebracion()
    antes.current = r.terminado
  }, [r.terminado])

  const resumen = r.terminado
    ? t.llego
    : `Faltan ${r.dias} días, ${r.horas} horas, ${r.minutos} minutos y ${r.segundos} segundos`

  return (
    <section id="cuenta" className="seccion cuenta" aria-labelledby="cuenta-titulo">
      <div className="cuenta__cielo" aria-hidden="true" />
      <ConfetiFondo semilla={19} cantidad={12} />
      <NubeF s={{ top: 34, left: '-6%' }} ancho={110} />
      <NubeF s={{ top: 90, right: '-8%' }} ancho={96} retraso={-4} />
      <NubeF s={{ bottom: 36, left: '8%' }} ancho={70} retraso={-2} />
      <EstrellaF s={{ top: 64, right: '24%' }} tam={20} />
      <EstrellaF s={{ bottom: 70, right: '8%' }} tam={24} retraso={-1} />

      <TituloSeccion id="cuenta-titulo">{t.titulo}</TituloSeccion>
      <Revelar className="cuenta__globos" role="timer" aria-label={resumen} retraso={0.1}>
        {CLAVES.map((clave, i) => (
          <GloboContador key={clave} valor={r[clave]} etiqueta={t.unidades[i]} color={COLORES[i]} indice={i} />
        ))}
      </Revelar>
      <Revelar retraso={0.2}>
        <p className={`cuenta__etiqueta ${r.terminado ? 'is-llego' : ''}`} aria-live="polite">
          {r.terminado ? t.llego : t.etiqueta}
        </p>
      </Revelar>
    </section>
  )
}
