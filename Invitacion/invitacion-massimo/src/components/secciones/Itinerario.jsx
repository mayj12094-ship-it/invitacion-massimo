import { motion } from 'framer-motion'
import config from '../../config.js'
import TituloSeccion from '../ui/TituloSeccion.jsx'
import Revelar from '../ui/Revelar.jsx'
import Personaje from '../ui/Personaje.jsx'
import { BanderinesEsquinas, EstrellaF, NubeF, SerpentinaF } from '../ui/Decoracion.jsx'
import { IconoEstrella, IconoKit, IconoPintura, IconoShow, IconoSorpresa } from '../ui/Iconos.jsx'
import Rayos from '../decoracion/Rayos.jsx'
import ConfetiFondo from '../decoracion/ConfetiFondo.jsx'

const t = config.textos.itinerario
const c = config.colores
const ICONOS = { kit: IconoKit, pintura: IconoPintura, show: IconoShow, sorpresa: IconoSorpresa, estrella: IconoEstrella }
const COLORES = [c.rojo, c.azul, c.verde, c.morado, c.naranja, c.rosa]

// "5:30 p. m." -> número grande y sufijo pequeño
function Hora({ texto }) {
  const m = texto.match(/^(\S+)\s+(.+)$/)
  if (!m) return <span className="programa__hora-num">{texto}</span>
  return (
    <>
      <span className="programa__hora-num">{m[1]}</span> <span className="programa__hora-sufijo">{m[2]}</span>
    </>
  )
}

export default function Itinerario() {
  return (
    <section id="itinerario" className="seccion itinerario" aria-labelledby="itinerario-titulo">
      <ConfetiFondo semilla={61} cantidad={16} />
      <BanderinesEsquinas />
      <NubeF s={{ top: 130, left: '-7%' }} ancho={90} retraso={-2} />
      <NubeF s={{ top: 210, right: '-8%' }} ancho={84} />
      <EstrellaF s={{ top: 84, right: '16%' }} tam={22} />
      <EstrellaF s={{ top: 300, left: '6%' }} tam={18} color={c.celeste} retraso={-1.2} />
      <SerpentinaF s={{ top: 120, left: '9%' }} tam={22} color={c.morado} giro={-12} />

      <TituloSeccion id="itinerario-titulo">{t.titulo}</TituloSeccion>

      <div className="itinerario__escena">
        <Rayos className="itinerario__rayos decor anim-girar-lento" />
        <div className="itinerario__grupo">
          <Personaje espacio="itinerario" animacion="flotar-suave" llenar />
        </div>
      </div>

      <Revelar className="hoja-programa" retraso={0.1}>
        <ol className="programa">
          {t.actividades.map((a, i) => {
            const Icono = ICONOS[a.icono] ?? IconoEstrella
            const color = COLORES[i % COLORES.length]
            return (
              <motion.li
                key={`${a.hora}-${i}`}
                className="programa__item"
                style={{ '--c': color }}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.5, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="programa__icono" aria-hidden="true">
                  <Icono width={24} height={24} />
                </span>
                <span className="programa__contenido">
                  <span className="programa__hora">
                    <Hora texto={a.hora} />
                  </span>
                  <span className="programa__texto">{a.texto}</span>
                </span>
              </motion.li>
            )
          })}
        </ol>
      </Revelar>
    </section>
  )
}
