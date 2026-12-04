import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import config from '../../config.js'
import {
  borrarConfirmacionLocal,
  guardarConfirmacion,
  guardarConfirmacionLocal,
  leerConfirmacionLocal,
} from '../../lib/confirmaciones.js'
import { confetiCelebracion } from '../../lib/confeti.js'
import TituloSeccion from '../ui/TituloSeccion.jsx'
import Revelar from '../ui/Revelar.jsx'
import { EstrellaF, NubeF, SerpentinaF } from '../ui/Decoracion.jsx'
import { IconoCheck, IconoCorazon } from '../ui/Iconos.jsx'
import Estrella from '../decoracion/Estrella.jsx'
import ConfetiFondo from '../decoracion/ConfetiFondo.jsx'

const t = config.textos.confirmacion
const c = config.colores

export default function Confirmacion() {
  const guardada = useMemo(leerConfirmacionLocal, [])
  const [nombre, setNombre] = useState('')
  const [asistira, setAsistira] = useState(null)
  const [estado, setEstado] = useState(guardada ? 'exito' : 'editando')
  const [respuesta, setRespuesta] = useState(guardada)
  const [errores, setErrores] = useState({})
  const [errorEnvio, setErrorEnvio] = useState('')
  const refNombre = useRef(null)
  const refOpciones = useRef(null)

  const elegir = (valor) => {
    setAsistira(valor)
    setErrores((e) => ({ ...e, asistira: undefined }))
  }

  const alTeclearOpcion = (e) => {
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault()
      const siguiente = asistira === true ? false : true
      elegir(siguiente)
      refOpciones.current?.querySelector(`[data-valor="${siguiente}"]`)?.focus()
    }
  }

  const enviar = async (e) => {
    e.preventDefault()
    if (estado === 'enviando') return
    const limpio = nombre.replace(/\s+/g, ' ').trim()
    const nuevos = {}
    if (limpio.length < 2) nuevos.nombre = 'Escribe tu nombre para confirmar.'
    if (asistira === null) nuevos.asistira = 'Elige si podrás asistir.'
    setErrores(nuevos)
    if (nuevos.nombre) return refNombre.current?.focus()
    if (nuevos.asistira) return refOpciones.current?.querySelector('button')?.focus()

    setEstado('enviando')
    setErrorEnvio('')
    try {
      await guardarConfirmacion({ nombre: limpio, asistira })
      const datos = { nombre: limpio, asistira, fecha: new Date().toISOString() }
      guardarConfirmacionLocal(datos)
      setRespuesta(datos)
      setEstado('exito')
      if (asistira) setTimeout(confetiCelebracion, 180)
    } catch (error) {
      console.error('[Invitación] No se guardó la confirmación:', error)
      setEstado('editando')
      setErrorEnvio('No pudimos guardar tu confirmación. Revisa tu conexión e inténtalo otra vez.')
    }
  }

  const otraConfirmacion = () => {
    borrarConfirmacionLocal()
    setNombre('')
    setAsistira(null)
    setErrores({})
    setErrorEnvio('')
    setRespuesta(null)
    setEstado('editando')
    setTimeout(() => refNombre.current?.focus(), 50)
  }

  const enviando = estado === 'enviando'

  return (
    <section id="confirmacion" className="seccion confirmacion" aria-labelledby="confirmacion-titulo">
      <ConfetiFondo semilla={47} cantidad={16} />
      <NubeF s={{ top: 40, left: '-6%' }} ancho={92} retraso={-1} />
      <NubeF s={{ top: 120, right: '-7%' }} ancho={80} retraso={-5} />
      <EstrellaF s={{ top: 36, right: '20%' }} tam={22} />
      <EstrellaF s={{ bottom: 60, left: '7%' }} tam={20} color={c.celeste} retraso={-1.5} />
      <SerpentinaF s={{ bottom: 120, right: '3%' }} tam={22} color={c.naranja} giro={18} />

      <TituloSeccion id="confirmacion-titulo">{t.titulo}</TituloSeccion>
      <Revelar como="p" retraso={0.1} className="texto-cuerpo">
        {t.mensaje}
      </Revelar>

      <Revelar retraso={0.15} className="formulario">
        <span className="formulario__sello" aria-hidden="true">
          <Estrella tam={30} color="#FFFFFF" />
        </span>
        <AnimatePresence mode="wait" initial={false}>
          {estado === 'exito' && respuesta ? (
            <motion.div
              key="gracias"
              className="gracias"
              role="status"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
            >
              <span className={`gracias__icono ${respuesta.asistira ? '' : 'gracias__icono--no'}`}>
                {respuesta.asistira ? <IconoCheck width={38} height={38} /> : <IconoCorazon width={36} height={36} />}
              </span>
              <p className="gracias__texto">{respuesta.asistira ? t.graciasSi : t.graciasNo}</p>
              <button type="button" className="enlace-secundario" onClick={otraConfirmacion}>
                Registrar otra confirmación
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="formulario"
              noValidate
              onSubmit={enviar}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="campo">
                <label className="campo__etiqueta" htmlFor="confirmacion-nombre">
                  {t.campoNombre}
                </label>
                <input
                  ref={refNombre}
                  id="confirmacion-nombre"
                  className="campo__entrada"
                  type="text"
                  name="nombre"
                  autoComplete="name"
                  autoCapitalize="words"
                  enterKeyHint="done"
                  maxLength={80}
                  value={nombre}
                  disabled={enviando}
                  aria-invalid={errores.nombre ? 'true' : undefined}
                  aria-describedby={errores.nombre ? 'error-nombre' : undefined}
                  onChange={(e) => {
                    setNombre(e.target.value)
                    if (errores.nombre) setErrores((er) => ({ ...er, nombre: undefined }))
                  }}
                />
                {errores.nombre && (
                  <p id="error-nombre" className="campo__error">
                    {errores.nombre}
                  </p>
                )}
              </div>

              <div
                ref={refOpciones}
                className="opciones"
                role="radiogroup"
                aria-label="¿Podrás asistir?"
                aria-describedby={errores.asistira ? 'error-asistencia' : undefined}
                onKeyDown={alTeclearOpcion}
              >
                {[
                  { valor: true, texto: t.si, clase: 'opcion--si', Icono: IconoCheck },
                  { valor: false, texto: t.no, clase: 'opcion--no', Icono: IconoCorazon },
                ].map(({ valor, texto, clase, Icono }) => {
                  const marcada = asistira === valor
                  const enfocable = asistira === null ? valor === true : marcada
                  return (
                    <motion.button
                      key={String(valor)}
                      type="button"
                      role="radio"
                      aria-checked={marcada}
                      tabIndex={enfocable ? 0 : -1}
                      data-valor={String(valor)}
                      className={`opcion ${clase}`}
                      onClick={() => elegir(valor)}
                      disabled={enviando}
                      whileTap={{ scale: 0.95 }}
                      animate={marcada ? { scale: [1, 1.06, 1] } : { scale: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="opcion__marca" aria-hidden="true">
                        {marcada && <Icono width={16} height={16} />}
                      </span>
                      {texto}
                    </motion.button>
                  )
                })}
              </div>
              {errores.asistira && (
                <p id="error-asistencia" className="campo__error">
                  {errores.asistira}
                </p>
              )}

              {errorEnvio && (
                <p className="formulario__error" role="alert">
                  {errorEnvio}
                </p>
              )}

              <motion.button
                type="submit"
                className="boton-pildora formulario__enviar"
                disabled={enviando}
                whileTap={enviando ? undefined : { scale: 0.97 }}
              >
                {enviando ? (
                  <>
                    <span className="girador" aria-hidden="true" />
                    Guardando…
                  </>
                ) : (
                  t.boton
                )}
              </motion.button>
            </motion.form>
          )}
        </AnimatePresence>
      </Revelar>
    </section>
  )
}
