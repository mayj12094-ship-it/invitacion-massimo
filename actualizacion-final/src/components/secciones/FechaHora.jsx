import config from '../../config.js'
import TituloSeccion from '../ui/TituloSeccion.jsx'
import Revelar from '../ui/Revelar.jsx'
import Personaje from '../ui/Personaje.jsx'
import { BanderinesEsquinas, EstrellaF, NubeF, SerpentinaF } from '../ui/Decoracion.jsx'
import { IconoCalendario, IconoReloj } from '../ui/Iconos.jsx'
import CarpaCirco from '../decoracion/CarpaCirco.jsx'
import Pasto from '../decoracion/Pasto.jsx'
import ConfetiFondo from '../decoracion/ConfetiFondo.jsx'

const t = config.textos.fecha
const c = config.colores
const { fechaTexto, horaTexto } = config.evento

// "Domingo 20 de diciembre de 2026" -> partes para darle jerarquía sin cambiar el texto.
function Fecha() {
  const m = fechaTexto.match(/^(\S+)\s+(\d{1,2} de \S+)\s+(de \d{4})$/)
  if (!m) return <span className="boleto__dia">{fechaTexto}</span>
  return (
    <>
      <span className="boleto__semana">{m[1]}</span> <span className="boleto__dia">{m[2]}</span>{' '}
      <span className="boleto__anio">{m[3]}</span>
    </>
  )
}

function Hora() {
  const m = horaTexto.match(/^(\S+)\s+(.+)$/)
  if (!m) return <span className="boleto__hora-num">{horaTexto}</span>
  return (
    <>
      <span className="boleto__hora-num">{m[1]}</span> <span className="boleto__hora-sufijo">{m[2]}</span>
    </>
  )
}

export default function FechaHora() {
  return (
    <section id="fecha" className="seccion fecha" aria-labelledby="fecha-titulo">
      <ConfetiFondo semilla={23} cantidad={16} />
      <BanderinesEsquinas />
      <NubeF s={{ top: 150, left: '-7%' }} ancho={90} retraso={-3} />
      <NubeF s={{ top: 200, right: '-6%' }} ancho={80} />
      <EstrellaF s={{ top: 128, right: '18%' }} tam={22} retraso={-0.8} />
      <EstrellaF s={{ top: 250, left: '10%' }} tam={18} color={c.celeste} />
      <SerpentinaF s={{ top: 96, left: '6%' }} tam={22} color={c.rojo} giro={-8} />

      <TituloSeccion id="fecha-titulo">{t.titulo}</TituloSeccion>

      <div className="fecha__escena">
        <Revelar className="fecha__carpa" y={40}>
          <CarpaCirco />
        </Revelar>
        <div className="fecha__pasto">
          <Pasto pedestales={false} />
        </div>
        <div className="fecha__plim">
          <Personaje espacio="festejar" animacion="flotar" retraso={0.2} />
        </div>
      </div>

      <Revelar className="boleto-envoltura" retraso={0.1}>
        <div className="boleto">
          <div className="boleto__principal">
            <span className="boleto__etiqueta">
              <IconoCalendario width={18} height={18} />
              {t.etiqueta}
            </span>
            <p className="boleto__fecha">
              <Fecha />
            </p>
          </div>
          <div className="boleto__talon">
            <IconoReloj width={24} height={24} />
            <p className="boleto__hora">
              <Hora />
            </p>
          </div>
        </div>
      </Revelar>
    </section>
  )
}
