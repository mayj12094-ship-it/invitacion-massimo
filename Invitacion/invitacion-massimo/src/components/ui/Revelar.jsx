import { motion } from 'framer-motion'

// Aparición suave al desplazarse por la página.
export default function Revelar({ children, retraso = 0, y = 26, className = '', como = 'div', ...resto }) {
  const Componente = motion[como] ?? motion.div
  return (
    <Componente
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.65, delay: retraso, ease: [0.22, 1, 0.36, 1] }}
      {...resto}
    >
      {children}
    </Componente>
  )
}
