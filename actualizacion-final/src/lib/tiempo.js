// Cuenta regresiva real: se calcula siempre contra la fecha objetivo,
// nunca con números fijos ni reiniciando al entrar.
import { useEffect, useMemo, useState } from 'react'

export function calcularRestante(objetivoMs, ahoraMs = Date.now()) {
  const ms = Math.max(0, objetivoMs - ahoraMs)
  const total = Math.floor(ms / 1000)
  return {
    dias: Math.floor(total / 86400),
    horas: Math.floor((total % 86400) / 3600),
    minutos: Math.floor((total % 3600) / 60),
    segundos: total % 60,
    terminado: ms <= 0,
  }
}

export function useCuentaRegresiva(fechaIso) {
  const objetivo = useMemo(() => Date.parse(fechaIso), [fechaIso])
  const [restante, setRestante] = useState(() => calcularRestante(objetivo))

  useEffect(() => {
    let temporizador
    const tic = () => {
      const nuevo = calcularRestante(objetivo)
      setRestante(nuevo)
      // Se alinea con el cambio de segundo del reloj; se detiene al llegar a cero.
      if (!nuevo.terminado) temporizador = setTimeout(tic, 1000 - (Date.now() % 1000) + 8)
    }
    tic()
    const alVolver = () => {
      if (!document.hidden) {
        clearTimeout(temporizador)
        tic()
      }
    }
    document.addEventListener('visibilitychange', alVolver)
    return () => {
      clearTimeout(temporizador)
      document.removeEventListener('visibilitychange', alVolver)
    }
  }, [objetivo])

  return restante
}

// Fecha y hora de Lima en texto, para guardar junto a cada confirmación.
export function ahoraEnLima(fecha = new Date()) {
  try {
    return new Intl.DateTimeFormat('es-PE', {
      timeZone: 'America/Lima',
      dateStyle: 'short',
      timeStyle: 'short',
    }).format(fecha)
  } catch {
    return fecha.toISOString()
  }
}
