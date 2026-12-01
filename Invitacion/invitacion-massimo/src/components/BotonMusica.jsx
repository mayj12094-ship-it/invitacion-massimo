import { motion } from 'framer-motion'
import { IconoSilencio } from './ui/Iconos.jsx'

// Botón flotante para activar o pausar la música.
export default function BotonMusica({ sonando, onAlternar }) {
  return (
    <motion.button
      type="button"
      className={`boton-musica ${sonando ? 'is-sonando' : ''}`}
      onClick={onAlternar}
      aria-pressed={sonando}
      aria-label={sonando ? 'Pausar la música' : 'Activar la música'}
      title={sonando ? 'Pausar la música' : 'Activar la música'}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 16 }}
      whileTap={{ scale: 0.88 }}
    >
      {sonando ? (
        <span className="ecualizador" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
      ) : (
        <IconoSilencio width={26} height={26} />
      )}
    </motion.button>
  )
}
