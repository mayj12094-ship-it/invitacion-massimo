import { motion } from 'framer-motion'
import config from '../../config.js'
import NombreFiesta from '../ui/NombreFiesta.jsx'
import Personaje from '../ui/Personaje.jsx'
import { EstrellaF, GloboF, NubeF, SerpentinaF } from '../ui/Decoracion.jsx'
import { IconoAbajo } from '../ui/Iconos.jsx'
import CarpaBorde from '../decoracion/CarpaBorde.jsx'
import Banderines from '../decoracion/Banderines.jsx'
import Arcoiris from '../decoracion/Arcoiris.jsx'
import Pasto from '../decoracion/Pasto.jsx'
import Nube from '../decoracion/Nube.jsx'
import ConfetiFondo from '../decoracion/ConfetiFondo.jsx'

const t = config.textos.portada
const c = config.colores

export default function Portada({ abierta }) {
  const aparecer = (retraso, y = 26) => ({
    initial: { opacity: 0, y },
    animate: abierta ? { opacity: 1, y: 0 } : { opacity: 0, y },
    transition: { delay: retraso, duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  })

  const bajar = () => document.getElementById('alegria')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section className="seccion portada" aria-labelledby="portada-titulo">
      <ConfetiFondo semilla={3} cantidad={18} />
      <CarpaBorde className="portada__carpa" />
      <div className="portada__banderines decor">
        <Banderines cantidad={9} ancho={400} caida={20} className="anim-mecer-suave" />
      </div>
      <NubeF s={{ top: 170, left: '-6%' }} ancho={92} />
      <NubeF s={{ top: 240, right: '-7%' }} ancho={104} retraso={-4} />
      <EstrellaF s={{ top: 146, left: '12%' }} tam={22} />
      <EstrellaF s={{ top: 196, right: '11%' }} tam={26} retraso={-1.2} />
      <EstrellaF s={{ top: 300, left: '5%' }} tam={18} retraso={-0.6} color={c.celeste} />
      <SerpentinaF s={{ top: 330, right: '4%' }} tam={24} color={c.rojo} giro={16} />
      <SerpentinaF s={{ top: 128, right: '24%' }} tam={20} color={c.azul} giro={-20} />

      <div className="portada__texto">
        <motion.h1 id="portada-titulo" className="portada__titulo" {...aparecer(0.25)}>
          <NombreFiesta prefijo={t.antesDelNombre} tam="grande" />
          <span className="portada__linea1">{t.despuesDelNombre[0]}</span>
          <span className="portada__linea2">{t.despuesDelNombre[1]}</span>
        </motion.h1>
        <motion.p className="cinta-envoltura" {...aparecer(0.5, 14)}>
          <span className="cinta">{t.subtitulo}</span>
        </motion.p>
      </div>

      <div className="portada__escena">
        <motion.div
          className="portada__arcoiris"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={abierta ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.85 }}
          transition={{ delay: 0.45, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Arcoiris />
          <Nube ancho={96} className="portada__nube-arco portada__nube-arco--izq" />
          <Nube ancho={104} className="portada__nube-arco portada__nube-arco--der" />
        </motion.div>
        <GloboF s={{ bottom: '44%', left: '3%' }} ancho={44} color={c.amarillo} retraso={-1} />
        <GloboF s={{ bottom: '52%', right: '4%' }} ancho={50} color={c.rojo} />
        <GloboF s={{ bottom: '40%', right: '15%' }} ancho={38} color={c.azul} retraso={-2.5} />
        <div className="portada__pasto">
          <Pasto />
        </div>
        <div className="portada__amigo">
          <Personaje espacio="portadaAmigo" animacion="mecer" mostrar={abierta} retraso={0.75} />
        </div>
        <div className="portada__plim">
          <Personaje espacio="portada" prioridad animacion="flotar" mostrar={abierta} retraso={0.6} />
        </div>
        <motion.button type="button" className="portada__deslizar" onClick={bajar} {...aparecer(1.1, 10)}>
          {t.deslizar}
          <IconoAbajo className="anim-rebote" width={20} height={20} />
        </motion.button>
      </div>
    </section>
  )
}
