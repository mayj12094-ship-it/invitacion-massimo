import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import TarjetaInicial from './components/TarjetaInicial.jsx'
import BotonMusica from './components/BotonMusica.jsx'
import Portada from './components/secciones/Portada.jsx'
import UnAnoDeAlegria from './components/secciones/UnAnoDeAlegria.jsx'
import CuentaRegresiva from './components/secciones/CuentaRegresiva.jsx'
import FechaHora from './components/secciones/FechaHora.jsx'
import Calendario from './components/secciones/Calendario.jsx'
import Lugar from './components/secciones/Lugar.jsx'
import Itinerario from './components/secciones/Itinerario.jsx'
import Confirmacion from './components/secciones/Confirmacion.jsx'
import Despedida from './components/secciones/Despedida.jsx'
import { useMusica } from './lib/musica.js'
import Telon from './components/decoracion/Telon.jsx'
import { prepararBaseArtifact } from './lib/confirmaciones.js'

export default function App() {
  const [abierta, setAbierta] = useState(false)
  const musica = useMusica()

  useEffect(() => {
    prepararBaseArtifact()
  }, [])

  // Mientras la tarjeta está cerrada la invitación no se puede ver ni desplazar.
  useEffect(() => {
    document.documentElement.classList.toggle('bloqueado', !abierta)
  }, [abierta])

  const alTocar = useCallback(() => musica.reproducir(), [musica])
  const alAbrir = useCallback(() => {
    window.scrollTo(0, 0)
    setAbierta(true)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="fondo-escritorio">
        <motion.main
          className="invitacion"
          inert={!abierta}
          aria-hidden={!abierta}
          initial={{ opacity: 0 }}
          animate={{ opacity: abierta ? 1 : 0 }}
          transition={{ duration: 0.6 }}
        >
          <Portada abierta={abierta} />
          <UnAnoDeAlegria />
          <CuentaRegresiva />
          <FechaHora />
          <Calendario />
          <Lugar />
          <Itinerario />
          <Confirmacion />
          <Despedida />
        </motion.main>
      </div>

      <AnimatePresence>{!abierta && <TarjetaInicial key="tarjeta" onTocar={alTocar} onAbrir={alAbrir} />}</AnimatePresence>

      {/* En laptop y PC la invitación queda enmarcada por un telón de circo. */}
      <div className="telones" aria-hidden="true">
        <Telon lado="izq" />
        <Telon lado="der" />
      </div>

      {abierta && musica.disponible && <BotonMusica sonando={musica.sonando} onAlternar={musica.alternar} />}
    </MotionConfig>
  )
}
