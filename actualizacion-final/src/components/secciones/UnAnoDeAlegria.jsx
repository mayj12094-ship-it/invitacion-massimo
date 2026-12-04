import config from '../../config.js'
import TituloSeccion from '../ui/TituloSeccion.jsx'
import Revelar from '../ui/Revelar.jsx'
import Personaje from '../ui/Personaje.jsx'
import { BanderinesEsquinas, EstrellaF, NubeF, SerpentinaF } from '../ui/Decoracion.jsx'
import ConfetiFondo from '../decoracion/ConfetiFondo.jsx'
import GloboNumero from '../decoracion/GloboNumero.jsx'
import Rayos from '../decoracion/Rayos.jsx'
import Pasto from '../decoracion/Pasto.jsx'

const t = config.textos.alegria
const c = config.colores

export default function UnAnoDeAlegria() {
  return (
    <section id="alegria" className="seccion alegria" aria-labelledby="alegria-titulo">
      <ConfetiFondo semilla={7} cantidad={16} />
      <BanderinesEsquinas />
      <NubeF s={{ top: 120, right: '-8%' }} ancho={96} retraso={-2} />
      <NubeF s={{ top: 300, left: '-8%' }} ancho={84} />
      <EstrellaF s={{ top: 70, left: '44%' }} tam={20} />
      <EstrellaF s={{ top: 230, right: '6%' }} tam={22} retraso={-1.4} />
      <SerpentinaF s={{ top: 160, left: '3%' }} tam={22} color={c.amarillo} giro={-14} />

      <TituloSeccion id="alegria-titulo">{t.titulo}</TituloSeccion>
      <Revelar como="p" retraso={0.1} className="texto-cuerpo">
        {t.mensaje}
      </Revelar>

      <div className="alegria__escena">
        <Rayos className="alegria__rayos decor anim-girar-lento" />
        <div className="alegria__pasto">
          <Pasto />
        </div>
        <div className="alegria__uno decor">
          <GloboNumero ancho={52} className="anim-globo" />
        </div>
        <div className="alegria__grupo">
          <Personaje espacio="alegria" animacion="flotar-suave" llenar />
        </div>
      </div>
    </section>
  )
}
