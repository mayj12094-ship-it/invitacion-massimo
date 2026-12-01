// Atajos para colocar decoraciones animadas con posición absoluta.
import Nube from '../decoracion/Nube.jsx'
import Estrella from '../decoracion/Estrella.jsx'
import Globo from '../decoracion/Globo.jsx'
import Serpentina from '../decoracion/Serpentina.jsx'
import Banderines from '../decoracion/Banderines.jsx'
import { P } from '../../lib/color.js'

const pos = (s) => ({ position: 'absolute', ...s })

export const NubeF = ({ s, ancho, retraso = 0 }) => (
  <Nube ancho={ancho} className="decor anim-derivar" style={{ ...pos(s), animationDelay: `${retraso}s` }} />
)

export const EstrellaF = ({ s, tam, retraso = 0, color }) => (
  <Estrella tam={tam} color={color} className="decor anim-titilar" style={{ ...pos(s), animationDelay: `${retraso}s` }} />
)

export const GloboF = ({ s, ancho, color, retraso = 0 }) => (
  <Globo ancho={ancho} color={color} className="decor anim-globo" style={{ ...pos(s), animationDelay: `${retraso}s` }} />
)

export const SerpentinaF = ({ s, tam, color, giro = 0 }) => (
  <Serpentina tam={tam} color={color} className="decor" style={{ ...pos(s), transform: `rotate(${giro}deg)` }} />
)

// Banderines colgando desde las dos esquinas superiores de una sección.
export const BanderinesEsquinas = ({ arriba = -4 }) => (
  <>
    <div className="decor banderin-esquina banderin-esquina--izq" style={{ top: arriba }}>
      <Banderines
        cantidad={4}
        ancho={220}
        alto={96}
        p0={[-8, 0]}
        p1={[80, 92]}
        p2={[224, 12]}
        className="anim-mecer-suave"
      />
    </div>
    <div className="decor banderin-esquina banderin-esquina--der" style={{ top: arriba }}>
      <Banderines
        cantidad={4}
        ancho={220}
        alto={96}
        p0={[228, 0]}
        p1={[140, 92]}
        p2={[-4, 12]}
        colores={[P.azul, P.rojo, P.amarillo]}
        className="anim-mecer-suave anim-mecer-suave--der"
      />
    </div>
  </>
)
