// Confeti con los colores de la temática (canvas-confetti, licencia ISC).
import confetti from 'canvas-confetti'
import config from '../config.js'

const c = config.colores
const COLORES = [c.rojo, c.amarillo, c.azul, c.verde, c.naranja, c.celeste, c.rosa, c.morado, '#ffffff']
const BASE = {
  colors: COLORES,
  shapes: ['circle', 'square', 'star'],
  disableForReducedMotion: true,
  zIndex: 80,
  ticks: 220,
}

export function confetiApertura() {
  confetti({ ...BASE, particleCount: 90, spread: 95, startVelocity: 40, scalar: 0.95, origin: { x: 0.5, y: 0.62 } })
}

export function confetiCelebracion() {
  confetti({ ...BASE, particleCount: 70, angle: 60, spread: 70, startVelocity: 52, origin: { x: 0, y: 0.75 } })
  confetti({ ...BASE, particleCount: 70, angle: 120, spread: 70, startVelocity: 52, origin: { x: 1, y: 0.75 } })
  setTimeout(() => {
    confetti({ ...BASE, particleCount: 60, spread: 120, startVelocity: 30, scalar: 0.8, origin: { x: 0.5, y: 0.35 } })
  }, 260)
}
