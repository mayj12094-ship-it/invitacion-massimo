// Enlaces y utilidades para el calendario interactivo.
import config from '../config.js'
import { crearIcs, horaLocalCompacta } from './ics.js'

export const MESES = [
  'enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio',
  'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre',
]
export const DIAS_SEMANA = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']
export const DIAS_LARGOS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo']

// Fecha del evento tal como se vive en Lima (año, mes 1-12, día).
export function fechaEvento() {
  const [anio, mes, dia] = config.evento.inicio.slice(0, 10).split('-').map(Number)
  return { anio, mes, dia }
}

// Celdas de un mes con la semana empezando en lunes (null = celda vacía).
export function celdasDelMes(anio, mes) {
  const primero = new Date(Date.UTC(anio, mes - 1, 1))
  const diasEnMes = new Date(Date.UTC(anio, mes, 0)).getUTCDate()
  const inicio = (primero.getUTCDay() + 6) % 7
  const celdas = Array.from({ length: inicio }, () => null)
  for (let d = 1; d <= diasEnMes; d++) celdas.push(d)
  while (celdas.length % 7) celdas.push(null)
  return celdas
}

export function enlaceGoogleCalendar() {
  const ev = config.evento
  const inicio = horaLocalCompacta(ev.inicio)
  // Sin hora de fin confirmada se usa la misma hora de inicio.
  const fin = ev.fin ? horaLocalCompacta(ev.fin) : inicio
  const q = (v) => encodeURIComponent(v)
  return (
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${q(ev.calendario.titulo)}` +
    `&dates=${inicio}/${fin}` +
    `&ctz=${q(ev.zonaHoraria)}` +
    `&location=${q(config.lugar.direccionCompleta)}` +
    `&details=${q(ev.calendario.descripcion)}`
  )
}

// Archivo estático generado al compilar (vite.config.js) y publicado junto a la página.
export const RUTA_ICS = 'evento.ics'

export function textoIcs() {
  return crearIcs(config)
}

export function plataforma() {
  if (typeof navigator === 'undefined') return 'otro'
  const ua = navigator.userAgent || ''
  const ios = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  if (ios) return 'ios'
  if (/Android/i.test(ua)) return 'android'
  if (/Macintosh/.test(ua)) return 'mac'
  return 'otro'
}
