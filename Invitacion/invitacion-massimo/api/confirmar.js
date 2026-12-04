// Función de Vercel: guarda cada confirmación de asistencia en Supabase.
//
// Variables de entorno (Vercel → Settings → Environment Variables):
//   SUPABASE_URL          https://xxxx.supabase.co
//   SUPABASE_SECRET_KEY   clave secreta (sb_secret_...) o la antigua service_role
// La integración de Supabase en el Marketplace de Vercel las crea sola.
//
// GET  /api/confirmar  → indica si la base de datos está configurada (no muestra datos).
// POST /api/confirmar  → { nombre, asistira } y responde { ok: true } solo si se guardó.

const TABLA = 'confirmaciones'

// Busca la variable por su nombre exacto o con un prefijo (p. ej. STORAGE_SUPABASE_URL).
function buscar(...nombres) {
  for (const n of nombres) if (process.env[n]) return process.env[n]
  const claves = Object.keys(process.env)
  for (const n of nombres) {
    const k = claves.find((c) => c.endsWith(`_${n}`) && process.env[c])
    if (k) return process.env[k]
  }
  return ''
}

function entorno() {
  const url = buscar('SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_URL', 'VITE_SUPABASE_URL')
  const clave = buscar('SUPABASE_SECRET_KEY', 'SUPABASE_SERVICE_ROLE_KEY', 'SUPABASE_SERVICE_KEY')
  return { url: url.replace(/\/+$/, ''), clave }
}

function leerCuerpo(req) {
  let cuerpo = req.body
  if (typeof cuerpo === 'string') {
    try {
      cuerpo = JSON.parse(cuerpo)
    } catch {
      cuerpo = null
    }
  }
  return cuerpo && typeof cuerpo === 'object' ? cuerpo : null
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')
  const { url, clave } = entorno()

  if (req.method === 'GET') {
    return res.status(200).json({ ok: true, baseDeDatos: url && clave ? 'configurada' : 'sin configurar' })
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST')
    return res.status(405).json({ ok: false, mensaje: 'Método no permitido' })
  }
  if (!url || !clave) {
    return res.status(503).json({
      ok: false,
      codigo: 'sin_configurar',
      mensaje: 'La base de datos de confirmaciones aún no está conectada.',
    })
  }

  const cuerpo = leerCuerpo(req)
  const nombre = typeof cuerpo?.nombre === 'string' ? cuerpo.nombre.replace(/\s+/g, ' ').trim() : ''
  const asistira = cuerpo?.asistira
  if (nombre.length < 2 || nombre.length > 80 || typeof asistira !== 'boolean') {
    return res.status(400).json({ ok: false, codigo: 'datos_invalidos', mensaje: 'Faltan datos para confirmar.' })
  }

  const cabeceras = {
    apikey: clave,
    'Content-Type': 'application/json',
    Prefer: 'return=minimal',
  }
  // Las claves antiguas (JWT) también van como Bearer; las nuevas sb_secret_ solo en apikey.
  if (clave.startsWith('eyJ')) cabeceras.Authorization = `Bearer ${clave}`

  try {
    const respuesta = await fetch(`${url}/rest/v1/${TABLA}`, {
      method: 'POST',
      headers: cabeceras,
      body: JSON.stringify({ nombre, asistira }),
      signal: AbortSignal.timeout(8000),
    })
    if (!respuesta.ok) {
      const detalle = await respuesta.text().catch(() => '')
      console.error('Supabase rechazó la confirmación:', respuesta.status, detalle)
      return res.status(502).json({ ok: false, codigo: 'no_guardado', mensaje: 'No se pudo guardar la confirmación.' })
    }
    return res.status(201).json({ ok: true })
  } catch (error) {
    console.error('Error al conectar con Supabase:', error)
    return res.status(502).json({ ok: false, codigo: 'sin_conexion', mensaje: 'No se pudo guardar la confirmación.' })
  }
}
