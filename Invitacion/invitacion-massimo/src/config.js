/* ==========================================================================
   CONFIGURACIÓN DE LA INVITACIÓN
   --------------------------------------------------------------------------
   Este es el único archivo que necesitas editar para cambiar datos:
   nombre, fecha, hora, dirección, mensajes, música, imágenes y colores.
   Los componentes leen todo desde aquí.

   {nombre} dentro de un texto se reemplaza por el nombre del cumpleañero.
   ========================================================================== */

const config = {
  /* ---------- Cumpleañero ---------- */
  cumpleanero: {
    nombre: 'Massimo',
    edad: '1 añito',
  },

  tematica: 'Plim Plim',

  /* ---------- Evento ---------- */
  evento: {
    // Inicio exacto con la zona horaria de Lima (UTC-5).
    // La cuenta regresiva, el calendario y el archivo .ics salen de aquí.
    inicio: '2026-12-20T17:00:00-05:00',
    // Hora de finalización: null mientras no esté confirmada.
    // Si la confirmas, usa el mismo formato, por ejemplo '2026-12-20T21:00:00-05:00'.
    fin: null,
    zonaHoraria: 'America/Lima',
    fechaTexto: 'Domingo 20 de diciembre de 2026',
    horaTexto: '5:00 p. m.',
    // Meses visibles en el calendario (año-mes). Se abre en el mes del evento.
    mesesCalendario: ['2026-11', '2026-12'],
    // Datos del evento que se guarda en el calendario del celular.
    calendario: {
      titulo: 'Primer cumpleaños de Massimo – Plim Plim',
      descripcion:
        '¡Te espero para celebrar mi primer añito!\nCómo llegar: https://maps.app.goo.gl/UsuhWVYTv7N9W33G7',
      nombreArchivo: 'cumple-massimo.ics',
    },
  },

  /* ---------- Lugar ---------- */
  lugar: {
    lineas: ['Av. Separadora Industrial 206', 'Urb. Santa Felicia, La Molina', 'Lima, Perú'],
    direccionCompleta: 'Av. Separadora Industrial 206, Urb. Santa Felicia, La Molina, Lima, Perú',
    googleMaps: 'https://maps.app.goo.gl/UsuhWVYTv7N9W33G7',
  },

  /* ---------- Textos de cada sección ---------- */
  textos: {
    tarjeta: {
      titulo: 'Mi primer añito',
      invitado: '¡Estás invitado!',
      indicacion: 'Toca a Plim Plim para abrir',
    },
    portada: {
      // El nombre se dibuja en grande; el resto va debajo.
      antesDelNombre: '¡',
      despuesDelNombre: ['cumple su', 'primer añito!'],
      subtitulo: '¡Celebra junto a Plim Plim!',
      deslizar: 'Desliza para descubrir mi fiesta',
    },
    alegria: {
      titulo: '¡Un año de alegría!',
      mensaje:
        'Hace un añito llegué para llenar de amor, sonrisas y alegría cada día. ¡Quiero que me acompañes a celebrar mi primer cumpleaños en una fiesta llena de magia y diversión!',
    },
    cuentaRegresiva: {
      titulo: '¡Falta poquito!',
      etiqueta: 'Cuenta regresiva',
      llego: '¡Llegó el gran día!',
      unidades: ['Días', 'Horas', 'Minutos', 'Segundos'],
    },
    fecha: {
      titulo: '¡Es hora de festejar!',
      etiqueta: 'Fecha y hora',
    },
    calendario: {
      boton: 'Agregar al calendario',
    },
    lugar: {
      titulo: 'Lugar de la fiesta',
      boton: 'Ver en Google Maps',
    },
    itinerario: {
      titulo: 'Itinerario',
      // Cada actividad: hora, texto e ícono (kit, pintura, show, sorpresa, estrella).
      actividades: [
        { hora: '5:00 p. m.', texto: 'Entrega de kit de bienvenida y premio por puntualidad', icono: 'kit' },
        { hora: '5:30 p. m.', texto: 'Caritas pintadas', icono: 'pintura' },
        { hora: '6:30 p. m.', texto: 'Show infantil', icono: 'show' },
        { hora: '8:30 p. m.', texto: 'Entrega de sorpresas', icono: 'sorpresa' },
      ],
    },
    confirmacion: {
      titulo: '¿Vienes a mi fiesta?',
      mensaje: '¡Me encantaría compartir este día tan especial contigo!',
      campoNombre: 'Tu nombre',
      si: '¡Sí, asistiré!',
      no: 'No podré asistir',
      boton: 'Confirmar asistencia',
      graciasSi: '¡Gracias por confirmar! Nos vemos en mi fiesta',
      graciasNo: 'Gracias por avisarnos. ¡Te mandamos un abrazo!',
    },
    despedida: {
      // Se lee como una sola frase: «¡Te espero» en grande y el resto debajo.
      destacado: '¡Te espero',
      mensaje: 'para vivir juntos un día lleno de magia, risas y diversión!',
      carino: 'Con mucho cariño,',
    },
  },

  /* ---------- Música ----------
     Coloca la canción en public/musica/ con este nombre (o cambia el nombre aquí).
     Suena al abrir la tarjeta y se puede pausar con el botón flotante. */
  musica: {
    archivo: 'musica/cancion.mp3',
    volumen: 0.6, // de 0 a 1 (en iPhone manda el volumen del teléfono)
    inicioSegundos: 0, // úsalo para saltar la introducción de la canción
  },

  /* ---------- Imágenes de Plim Plim y sus amigos ----------
     Copia tus GIF animados (o PNG / WebP) con fondo transparente en public/imagenes/
     con estos nombres. Si subes la versión .png o .webp con el mismo nombre, también funciona.
     Si un archivo falta, se ve un espacio provisional con su nombre y medidas.
     Para no usar un espacio, cambia su archivo a null.
     Puedes repetir el mismo archivo en varios espacios. */
  imagenes: {
    carpeta: 'imagenes',
    mostrarEspaciosVacios: false,
    espacios: {
      tarjeta: {
        archivo: 'tarjeta-plim-plim.webp',
        ancho: 621,
        alto: 665,
        nombre: 'Plim Plim',
        uso: 'Tarjeta inicial: se toca para abrir',
      },
      portada: {
        archivo: 'portada-plim-plim.webp',
        ancho: 729,
        alto: 1100,
        nombre: 'Plim Plim',
        uso: 'Portada: protagonista',
      },
      portadaAmigo: {
        archivo: 'portada-amigo.webp',
        ancho: 590,
        alto: 700,
        nombre: 'Amigo de Plim Plim',
        uso: 'Portada: acompañante',
      },
      alegria: {
        archivo: 'alegria-grupo.webp',
        ancho: 706,
        alto: 317,
        nombre: 'Plim Plim y sus amigos',
        uso: 'Un año de alegría',
      },
      festejar: {
        archivo: 'festejar-plim-plim.webp',
        ancho: 710,
        alto: 1000,
        nombre: 'Plim Plim',
        uso: 'Es hora de festejar: frente a la carpa',
      },
      lugarAmigo1: {
        archivo: 'lugar-amigo-1.webp',
        ancho: 784,
        alto: 900,
        nombre: 'Amigo de Plim Plim',
        uso: 'Lugar de la fiesta: izquierda',
      },
      lugarAmigo2: {
        archivo: 'lugar-amigo-2.webp',
        ancho: 800,
        alto: 900,
        nombre: 'Amigo de Plim Plim',
        uso: 'Lugar de la fiesta: derecha',
      },
      itinerario: {
        archivo: 'itinerario-grupo.webp',
        ancho: 1100,
        alto: 1030,
        nombre: 'Plim Plim y sus amigos',
        uso: 'Itinerario',
      },
      despedida: {
        archivo: 'despedida-grupo.webp',
        ancho: 1299,
        alto: 1086,
        nombre: 'Plim Plim y sus amigos',
        uso: 'Despedida',
      },
    },
  },

  /* ---------- Colores de la temática (paleta Plim Plim) ---------- */
  colores: {
    crema: '#FFF8D6', // fondo principal
    rojo: '#E62325',
    rojoOscuro: '#B0161A',
    marino: '#0B4677', // texto (azul profundo derivado de #0088CE)
    azul: '#0088CE',
    celeste: '#5BC2E7',
    amarillo: '#FFCD00',
    naranja: '#FF7A00',
    verde: '#4CAF50',
    verdeClaro: '#8BC34A',
    rosa: '#E91E63',
    rosaClaro: '#F48FB1',
    morado: '#8E44AD',
    lila: '#BA68C8',
    cafe: '#8D5524',
    piel: '#FFE0BD',
    fondoCeleste: '#DDF3FC',
    fondoAmarillo: '#FFF8D6',
    fondoRosa: '#FCE4EC',
    fondoVerde: '#E8F5E9',
    fondoLila: '#F3E5F5',
  },

  /* ---------- Confirmaciones de asistencia ----------
     En Vercel se guardan en Supabase a través de api/confirmar.js (ver README). */
  confirmaciones: {
    endpoint: 'api/confirmar',
    // Colección usada cuando la invitación se ve como artifact de Claude.
    coleccionArtifact: 'confirmaciones',
    // Guarda en el celular del invitado que ya respondió (evita envíos repetidos).
    recordarEnDispositivo: true,
  },

  /* ---------- Vista previa al compartir por WhatsApp ---------- */
  sitio: {
    titulo: 'Mi primer añito · Massimo',
    tituloCompartir: '¡Massimo cumple su primer añito!',
    descripcion:
      'Domingo 20 de diciembre de 2026 · 5:00 p. m. · La Molina. ¡Celebra junto a Plim Plim!',
    imagenVistaPrevia: 'og-imagen.jpg',
    // Dirección final del sitio (opcional). En Vercel se detecta automáticamente.
    url: '',
  },
}

export default config
