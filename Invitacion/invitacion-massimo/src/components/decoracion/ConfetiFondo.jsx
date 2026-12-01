import { useMemo } from 'react'
import { azar, coloresFiesta } from '../../lib/color.js'

// Puntitos de confeti pintados como fondo (un solo elemento, muy liviano).
export default function ConfetiFondo({ semilla = 1, cantidad = 16, className = '' }) {
  const fondo = useMemo(() => {
    const r = azar(semilla)
    const capas = []
    for (let i = 0; i < cantidad; i++) {
      const x = (4 + r() * 92).toFixed(1)
      const y = (3 + r() * 94).toFixed(1)
      const tam = 2.6 + r() * 3.4
      const color = coloresFiesta[Math.floor(r() * coloresFiesta.length)]
      capas.push(
        `radial-gradient(circle at ${x}% ${y}%, ${color} 0 ${tam.toFixed(1)}px, transparent ${(tam + 0.8).toFixed(1)}px)`,
      )
    }
    return capas.join(',')
  }, [semilla, cantidad])
  return (
    <div aria-hidden="true" className={`decor confeti-fondo ${className}`} style={{ backgroundImage: fondo, opacity: 0.8 }} />
  )
}
