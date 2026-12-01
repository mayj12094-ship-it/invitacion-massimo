import Revelar from './Revelar.jsx'

// Título de sección en rojo circo con un ligero relieve.
export default function TituloSeccion({ children, id, className = '' }) {
  return (
    <Revelar como="h2" id={id} className={`titulo-seccion ${className}`}>
      {children}
    </Revelar>
  )
}
