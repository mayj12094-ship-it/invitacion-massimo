import config from '../../config.js'
import Revelar from '../ui/Revelar.jsx'
import Personaje from '../ui/Personaje.jsx'
import NombreFiesta from '../ui/NombreFiesta.jsx'
import { BanderinesEsquinas, EstrellaF, GloboF, NubeF, SerpentinaF } from '../ui/Decoracion.jsx'
import Rayos from '../decoracion/Rayos.jsx'
import Pasto from '../decoracion/Pasto.jsx'
import ConfetiFondo from '../decoracion/ConfetiFondo.jsx'

const t = config.textos.despedida
const c = config.colores

export default function Despedida() {
  return (
    <section id="despedida" className="seccion despedida" aria-labelledby="despedida-titulo">
      <ConfetiFondo semilla={53} cantidad={20} />
      <BanderinesEsquinas />
      <NubeF s={{ top: 150, left: '-8%' }} ancho={96} retraso={-2} />
      <NubeF s={{ top: 210, right: '-7%' }} ancho={84} />
      <EstrellaF s={{ top: 80, left: '16%' }} tam={22} />
      <EstrellaF s={{ top: 120, right: '14%' }} tam={18} color={c.celeste} retraso={-1} />
      <SerpentinaF s={{ top: 250, left: '4%' }} tam={24} color={c.rojo} giro={-12} />

      <Revelar como="h2" id="despedida-titulo" className="despedida__titulo">
        <span className="despedida__destacado">{t.destacado}</span>{' '}
        <span className="despedida__mensaje">{t.mensaje}</span>
      </Revelar>

      <div className="despedida__escena">
        <Rayos className="despedida__rayos decor anim-girar-lento" />
        <GloboF s={{ bottom: '50%', left: '4%' }} ancho={46} color={c.rojo} retraso={-1} />
        <GloboF s={{ bottom: '58%', left: '15%' }} ancho={36} color={c.amarillo} retraso={-3} />
        <GloboF s={{ bottom: '54%', right: '5%' }} ancho={48} color={c.azul} />
        <GloboF s={{ bottom: '47%', right: '17%' }} ancho={34} color={c.verde} retraso={-2} />
        <div className="despedida__pasto">
          <Pasto />
        </div>
        <div className="despedida__grupo">
          <Personaje espacio="despedida" animacion="flotar-suave" llenar />
        </div>
      </div>

      <Revelar className="despedida__firma" retraso={0.1}>
        <p className="despedida__carino">{t.carino}</p>
        <NombreFiesta tam="mediano" />
      </Revelar>
      <div className="despedida__cierre" aria-hidden="true">
        <EstrellaF s={{ left: '22%', top: 0 }} tam={18} retraso={-0.4} />
        <EstrellaF s={{ right: '22%', top: 10 }} tam={22} retraso={-1.1} />
      </div>
    </section>
  )
}
