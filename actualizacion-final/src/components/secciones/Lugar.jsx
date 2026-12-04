import config from '../../config.js'
import TituloSeccion from '../ui/TituloSeccion.jsx'
import Revelar from '../ui/Revelar.jsx'
import Personaje from '../ui/Personaje.jsx'
import { BanderinesEsquinas, EstrellaF, GloboF, NubeF } from '../ui/Decoracion.jsx'
import { IconoPin } from '../ui/Iconos.jsx'
import MapaIlustrado from '../decoracion/MapaIlustrado.jsx'
import Pasto from '../decoracion/Pasto.jsx'
import ConfetiFondo from '../decoracion/ConfetiFondo.jsx'

const t = config.textos.lugar
const c = config.colores
const { lineas, googleMaps } = config.lugar

export default function Lugar() {
  return (
    <section id="lugar" className="seccion lugar" aria-labelledby="lugar-titulo">
      <ConfetiFondo semilla={41} cantidad={14} />
      <BanderinesEsquinas />
      <NubeF s={{ top: 110, right: '-8%' }} ancho={92} retraso={-2} />
      <EstrellaF s={{ top: 76, left: '10%' }} tam={20} />
      <EstrellaF s={{ top: 300, right: '4%' }} tam={22} retraso={-1.2} color={c.celeste} />

      <TituloSeccion id="lugar-titulo">{t.titulo}</TituloSeccion>

      <Revelar className="lugar__mapa-envoltura">
        <a className="lugar__mapa" href={googleMaps} target="_blank" rel="noopener noreferrer" aria-label="Abrir la ubicación en Google Maps">
          <MapaIlustrado />
        </a>
      </Revelar>

      <Revelar retraso={0.1} className="lugar__direccion">
        <span className="lugar__pin" aria-hidden="true">
          <IconoPin width={24} height={24} />
        </span>
        <address>
          {lineas.map((linea, i) => (
            <span key={i} className={i === 0 ? 'lugar__calle' : 'lugar__linea'}>
              {linea}
            </span>
          ))}
        </address>
      </Revelar>

      <Revelar retraso={0.15}>
        <a className="boton-pildora" href={googleMaps} target="_blank" rel="noopener noreferrer">
          <IconoPin />
          {t.boton}
        </a>
      </Revelar>

      <div className="lugar__escena">
        <GloboF s={{ bottom: '46%', left: '40%' }} ancho={40} color={c.amarillo} retraso={-1.5} />
        <div className="lugar__pasto">
          <Pasto />
        </div>
        <div className="lugar__amigo lugar__amigo--izq">
          <Personaje espacio="lugarAmigo1" animacion="mecer" />
        </div>
        <div className="lugar__amigo lugar__amigo--der">
          <Personaje espacio="lugarAmigo2" animacion="mecer" retraso={0.15} />
        </div>
      </div>
    </section>
  )
}
