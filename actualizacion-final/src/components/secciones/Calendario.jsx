import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import config from '../../config.js'
import { DIAS_LARGOS, DIAS_SEMANA, MESES, celdasDelMes, fechaEvento } from '../../lib/calendario.js'
import Revelar from '../ui/Revelar.jsx'
import { BanderinesEsquinas, EstrellaF, SerpentinaF } from '../ui/Decoracion.jsx'
import { IconoCalendario, IconoFlechaDer, IconoFlechaIzq } from '../ui/Iconos.jsx'
import Estrella from '../decoracion/Estrella.jsx'
import ConfetiFondo from '../decoracion/ConfetiFondo.jsx'
import HojaCalendario from '../HojaCalendario.jsx'

const c = config.colores
const MESES_VISIBLES = config.evento.mesesCalendario.map((am) => {
  const [anio, mes] = am.split('-').map(Number)
  return { anio, mes }
})

const capital = (s) => s.charAt(0).toUpperCase() + s.slice(1)

export default function Calendario() {
  const fiesta = fechaEvento()
  const inicial = Math.max(
    0,
    MESES_VISIBLES.findIndex((m) => m.anio === fiesta.anio && m.mes === fiesta.mes),
  )
  const [indice, setIndice] = useState(inicial)
  const [direccion, setDireccion] = useState(0)
  const [hojaAbierta, setHojaAbierta] = useState(false)
  const cerrarHoja = useCallback(() => setHojaAbierta(false), [])

  const { anio, mes } = MESES_VISIBLES[indice]
  const celdas = useMemo(() => celdasDelMes(anio, mes), [anio, mes])
  const titulo = `${capital(MESES[mes - 1])} ${anio}`

  const mover = (paso) => {
    const nuevo = indice + paso
    if (nuevo < 0 || nuevo >= MESES_VISIBLES.length) return
    setDireccion(paso)
    setIndice(nuevo)
  }

  return (
    <section id="calendario" className="seccion calendario-seccion" aria-labelledby="calendario-titulo">
      <ConfetiFondo semilla={31} cantidad={14} />
      <BanderinesEsquinas />
      <EstrellaF s={{ top: 70, left: '8%' }} tam={22} retraso={-0.5} />
      <EstrellaF s={{ bottom: 120, right: '5%' }} tam={20} color={c.celeste} />
      <SerpentinaF s={{ bottom: 150, left: '2%' }} tam={22} color={c.verde} giro={10} />
      <h2 id="calendario-titulo" className="sr-only">
        Calendario de la fiesta
      </h2>

      <Revelar className="calendario">
        <div className="calendario__toldo" aria-hidden="true" />
        <div className="calendario__cabecera">
          <button
            type="button"
            className="calendario__flecha"
            onClick={() => mover(-1)}
            disabled={indice === 0}
            aria-label="Mes anterior"
          >
            <IconoFlechaIzq />
          </button>
          <div className="calendario__mes-caja" aria-live="polite">
            <AnimatePresence mode="popLayout" initial={false} custom={direccion}>
              <motion.p
                key={titulo}
                className="calendario__mes"
                custom={direccion}
                initial={{ opacity: 0, x: direccion * 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direccion * -30 }}
                transition={{ duration: 0.28 }}
              >
                {titulo}
              </motion.p>
            </AnimatePresence>
          </div>
          <button
            type="button"
            className="calendario__flecha"
            onClick={() => mover(1)}
            disabled={indice === MESES_VISIBLES.length - 1}
            aria-label="Mes siguiente"
          >
            <IconoFlechaDer />
          </button>
        </div>

        <div className="calendario__semana" aria-hidden="true">
          {DIAS_SEMANA.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${anio}-${mes}`}
            className="calendario__dias"
            role="grid"
            aria-label={titulo}
            initial={{ opacity: 0, x: direccion * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direccion * -40 }}
            transition={{ duration: 0.25 }}
          >
            {celdas.map((dia, i) => {
              if (!dia) return <span key={i} className="dia dia--vacio" aria-hidden="true" />
              const esFiesta = anio === fiesta.anio && mes === fiesta.mes && dia === fiesta.dia
              const columna = i % 7
              const etiqueta = `${DIAS_LARGOS[columna]} ${dia} de ${MESES[mes - 1]} de ${anio}${esFiesta ? ', día de la fiesta' : ''}`
              return (
                <span
                  key={i}
                  role="gridcell"
                  aria-label={etiqueta}
                  aria-current={esFiesta ? 'date' : undefined}
                  className={`dia ${columna === 6 ? 'dia--domingo' : ''} ${esFiesta ? 'dia--fiesta' : ''}`}
                >
                  {esFiesta ? (
                    <>
                      <span className="dia__circulo">{dia}</span>
                      <Estrella tam={20} className="dia__estrella" />
                    </>
                  ) : (
                    dia
                  )}
                </span>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </Revelar>

      <Revelar retraso={0.1} className="calendario__accion">
        <button type="button" className="boton-pildora" onClick={() => setHojaAbierta(true)}>
          <IconoCalendario />
          {config.textos.calendario.boton}
        </button>
      </Revelar>

      <HojaCalendario abierta={hojaAbierta} onCerrar={cerrarHoja} />
    </section>
  )
}
