// Música de fondo: empieza al abrir la tarjeta (gesto del invitado),
// se pausa con el botón flotante y cuando la página queda en segundo plano.
import { useCallback, useEffect, useRef, useState } from 'react'
import config from '../config.js'

export function useMusica() {
  const audioRef = useRef(null)
  const pausaPorOcultarRef = useRef(false)
  const deseadaRef = useRef(false)
  const [disponible, setDisponible] = useState(true)
  const [sonando, setSonando] = useState(false)

  useEffect(() => {
    const audio = new Audio()
    audio.loop = true
    audio.preload = 'auto'
    audio.src = config.musica.archivo
    audioRef.current = audio

    const alSonar = () => setSonando(true)
    const alPausar = () => setSonando(false)
    const alFallar = () => {
      setDisponible(false)
      setSonando(false)
    }
    const alOcultar = () => {
      if (document.hidden && !audio.paused) {
        pausaPorOcultarRef.current = true
        audio.pause()
      } else if (!document.hidden && pausaPorOcultarRef.current && deseadaRef.current) {
        pausaPorOcultarRef.current = false
        audio.play().catch(() => {})
      }
    }
    audio.addEventListener('playing', alSonar)
    audio.addEventListener('pause', alPausar)
    audio.addEventListener('error', alFallar)
    document.addEventListener('visibilitychange', alOcultar)
    return () => {
      audio.pause()
      audio.removeEventListener('playing', alSonar)
      audio.removeEventListener('pause', alPausar)
      audio.removeEventListener('error', alFallar)
      document.removeEventListener('visibilitychange', alOcultar)
      audio.removeAttribute('src')
      audio.load()
    }
  }, [])

  // Debe llamarse dentro del toque del invitado (los navegadores lo exigen).
  const reproducir = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    deseadaRef.current = true
    const inicio = Number(config.musica.inicioSegundos) || 0
    if (inicio > 0 && audio.currentTime < inicio) {
      try {
        audio.currentTime = inicio
      } catch {
        audio.addEventListener('loadedmetadata', () => (audio.currentTime = inicio), { once: true })
      }
    }
    const destino = Math.min(1, Math.max(0, Number(config.musica.volumen) || 0.6))
    audio.volume = 0
    const promesa = audio.play()
    if (promesa && promesa.catch) promesa.catch(() => setSonando(false))
    // Entrada suave del volumen (en iPhone el volumen lo controla el teléfono).
    let paso = 0
    const subir = setInterval(() => {
      paso += 1
      audio.volume = Math.min(destino, (destino * paso) / 12)
      if (paso >= 12) clearInterval(subir)
    }, 90)
  }, [])

  const alternar = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) {
      deseadaRef.current = true
      audio.play().catch(() => setSonando(false))
    } else {
      deseadaRef.current = false
      audio.pause()
    }
  }, [])

  return { disponible, sonando, reproducir, alternar }
}
