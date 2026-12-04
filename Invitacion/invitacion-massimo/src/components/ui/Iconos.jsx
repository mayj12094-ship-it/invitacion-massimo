// Íconos de línea propios (SVG) para botones y etiquetas.
const base = {
  width: 22,
  height: 22,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
}

export const IconoCalendario = (p) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
    <path d="m12 12.6.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" fill="currentColor" strokeWidth="1" />
  </svg>
)

export const IconoPin = (p) => (
  <svg {...base} {...p}>
    <path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.8" r="2.4" />
  </svg>
)

export const IconoReloj = (p) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
)

export const IconoMusica = (p) => (
  <svg {...base} {...p}>
    <path d="M9 18V6l10-2v12" />
    <circle cx="6.5" cy="18" r="2.5" fill="currentColor" />
    <circle cx="16.5" cy="16" r="2.5" fill="currentColor" />
  </svg>
)

export const IconoSilencio = (p) => (
  <svg {...base} {...p}>
    <path d="M9 18V6l10-2v6" />
    <circle cx="6.5" cy="18" r="2.5" fill="currentColor" />
    <path d="m14 14 6 6M20 14l-6 6" />
  </svg>
)

export const IconoFlechaIzq = (p) => (
  <svg {...base} {...p}>
    <path d="m14.5 6-6 6 6 6" />
  </svg>
)

export const IconoFlechaDer = (p) => (
  <svg {...base} {...p}>
    <path d="m9.5 6 6 6-6 6" />
  </svg>
)

export const IconoAbajo = (p) => (
  <svg {...base} {...p}>
    <path d="m6 9.5 6 6 6-6" />
  </svg>
)

export const IconoCerrar = (p) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)

export const IconoCheck = (p) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4.2 4.2L19 7" />
  </svg>
)

export const IconoCorazon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z" />
  </svg>
)

export const IconoCelular = (p) => (
  <svg {...base} {...p}>
    <rect x="6.5" y="2.8" width="11" height="18.4" rx="2.6" />
    <path d="M10.5 18h3" />
  </svg>
)

export const IconoDescarga = (p) => (
  <svg {...base} {...p}>
    <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14" />
  </svg>
)

export const IconoImagen = (p) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="4.5" width="17" height="15" rx="3" />
    <circle cx="9" cy="10" r="1.8" />
    <path d="m20.5 16-4.5-4.5L7 19.5" />
  </svg>
)

export const IconoKit = (p) => (
  <svg {...base} {...p}>
    <path d="M5 8.5h14l-1.2 11a1.6 1.6 0 0 1-1.6 1.5H7.8a1.6 1.6 0 0 1-1.6-1.5z" />
    <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" />
    <path d="m12 11.6.9 1.9 2 .3-1.5 1.4.4 2-1.8-1-1.8 1 .4-2-1.5-1.4 2-.3z" fill="currentColor" strokeWidth="1" />
  </svg>
)

export const IconoPintura = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3.5c-4.9 0-8.5 3.6-8.5 8 0 4.6 3.6 8.5 8.1 8.5 1.1 0 1.7-.7 1.7-1.5 0-.5-.2-.8-.5-1.1-.3-.3-.4-.7-.4-1 0-.9.7-1.5 1.6-1.5h1.8c2.6 0 4.7-2 4.7-4.6 0-3.9-3.8-6.8-8.5-6.8z" />
    <circle cx="8" cy="11" r="1.2" fill="currentColor" />
    <circle cx="11" cy="7.6" r="1.2" fill="currentColor" />
    <circle cx="15.2" cy="8.4" r="1.2" fill="currentColor" />
  </svg>
)

export const IconoShow = (p) => (
  <svg {...base} {...p}>
    <path d="M3.5 20.5h17M5.5 20.5V12L12 4.5l6.5 7.5v8.5" />
    <path d="M12 4.5V2.5l2.5 1-2.5 1" />
    <path d="M10 20.5v-3.2a2 2 0 0 1 4 0v3.2" />
  </svg>
)

export const IconoSorpresa = (p) => (
  <svg {...base} {...p}>
    <rect x="4" y="11" width="16" height="9.5" rx="1.5" />
    <rect x="3" y="7.5" width="18" height="3.5" rx="1" />
    <path d="M12 7.5v13M12 7.5c-1.3-3-4.8-3.3-4.8-1.2 0 1.4 2.6 1.2 4.8 1.2zm0 0c1.3-3 4.8-3.3 4.8-1.2 0 1.4-2.6 1.2-4.8 1.2z" />
  </svg>
)

export const IconoEstrella = (p) => (
  <svg {...base} {...p}>
    <path d="m12 3.5 2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z" />
  </svg>
)
