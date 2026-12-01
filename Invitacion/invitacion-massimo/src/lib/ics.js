// Genera el archivo .ics del evento (iPhone, Android, Outlook y otros).
// Se usa en el navegador y también al compilar (vite.config.js crea /evento.ics).

const encoder = new TextEncoder()

function escapar(texto) {
  return String(texto)
    .replace(/\\/g, '\\\\')
    .replace(/\r?\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')
}

// Las líneas de un .ics no deben pasar de 75 bytes: se continúan con un espacio.
function plegar(linea) {
  if (encoder.encode(linea).length <= 75) return linea
  const partes = []
  let actual = ''
  let bytes = 0
  for (const caracter of linea) {
    const largo = encoder.encode(caracter).length
    if (bytes + largo > 75) {
      partes.push(actual)
      actual = ' ' + caracter
      bytes = 1 + largo
    } else {
      actual += caracter
      bytes += largo
    }
  }
  partes.push(actual)
  return partes.join('\r\n')
}

// '2026-12-20T18:00:00-05:00' -> '20261220T180000' (hora local del evento)
export function horaLocalCompacta(iso) {
  return iso.slice(0, 19).replace(/[-:]/g, '')
}

// '-05:00' -> '-0500'
function desfase(iso) {
  const m = iso.match(/([+-]\d{2}):?(\d{2})$/)
  return m ? `${m[1]}${m[2]}` : '+0000'
}

function sello(fecha) {
  return fecha.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')
}

export function crearIcs(config, ahora = new Date()) {
  const ev = config.evento
  const tz = ev.zonaHoraria
  const offset = desfase(ev.inicio)
  const uid = `primer-cumple-${config.cumpleanero.nombre}-${horaLocalCompacta(ev.inicio)}`
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, '')

  const lineas = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Invitacion digital//Primer cumpleanos//ES',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VTIMEZONE',
    `TZID:${tz}`,
    'BEGIN:STANDARD',
    'DTSTART:19700101T000000',
    `TZOFFSETFROM:${offset}`,
    `TZOFFSETTO:${offset}`,
    `TZNAME:${offset.slice(0, 3)}`,
    'END:STANDARD',
    'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:${uid}@invitacion`,
    `DTSTAMP:${sello(ahora)}`,
    `DTSTART;TZID=${tz}:${horaLocalCompacta(ev.inicio)}`,
    // Sin DTEND: no se inventa una hora de finalización.
    ...(ev.fin ? [`DTEND;TZID=${tz}:${horaLocalCompacta(ev.fin)}`] : []),
    `SUMMARY:${escapar(ev.calendario.titulo)}`,
    `LOCATION:${escapar(config.lugar.direccionCompleta)}`,
    `DESCRIPTION:${escapar(ev.calendario.descripcion)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ]
  return lineas.map(plegar).join('\r\n') + '\r\n'
}
