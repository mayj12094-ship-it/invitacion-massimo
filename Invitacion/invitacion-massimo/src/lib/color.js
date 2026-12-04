// Utilidades pequeñas de color para las ilustraciones SVG.
import config from '../config.js'

function hexARgb(hex) {
  const limpio = hex.replace('#', '')
  const completo = limpio.length === 3 ? limpio.split('').map((c) => c + c).join('') : limpio
  const n = parseInt(completo, 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

export function mezclar(a, b, t) {
  const A = hexARgb(a)
  const B = hexARgb(b)
  return (
    '#' +
    A.map((v, i) => Math.round(v + (B[i] - v) * t))
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('')
  )
}

export const aclarar = (color, t = 0.4) => mezclar(color, '#ffffff', t)
export const oscurecer = (color, t = 0.25) => mezclar(color, '#000000', t)

export const P = config.colores
export const coloresFiesta = [P.rojo, P.amarillo, P.azul, P.verde, P.naranja, P.celeste, P.rosa, P.morado]

// Identificador seguro para usar en ids de SVG a partir de useId().
export const idSvg = (id) => 'i' + id.replace(/[^a-zA-Z0-9_-]/g, '')

// Generador pseudoaleatorio con semilla: mismas posiciones en cada visita.
export function azar(semilla) {
  let a = semilla >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
