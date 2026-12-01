// Guarda la confirmación de asistencia en una base de datos real.
//  - Publicada en Vercel: POST a api/confirmar (función que escribe en Supabase).
//  - Vista como artifact de Claude: base de datos del artifact.
// Solo se resuelve si el registro quedó guardado; si no, lanza un error.
import config from '../config.js'
import { ahoraEnLima } from './tiempo.js'

let promesaDbArtifact = null

export function enArtifact() {
  return typeof window !== 'undefined' && !!window.claude && typeof window.claude.use === 'function'
}

export function prepararBaseArtifact() {
  if (promesaDbArtifact) return promesaDbArtifact
  promesaDbArtifact = enArtifact()
    ? Promise.resolve(window.claude.use('db')).catch(() => null)
    : Promise.resolve(null)
  return promesaDbArtifact
}

function conLimite(promesa, ms, mensaje) {
  return Promise.race([
    promesa,
    new Promise((_, rechazar) => setTimeout(() => rechazar(new Error(mensaje)), ms)),
  ])
}

async function guardarEnArtifact(registro) {
  const db = await conLimite(prepararBaseArtifact(), 12000, 'Sin conexión con la base de datos')
  if (!db) throw new Error('La base de datos del artifact no está disponible')
  await conLimite(
    db.collection(config.confirmaciones.coleccionArtifact).add({
      nombre: registro.nombre,
      asistira: registro.asistira,
      respuesta: registro.asistira ? 'Sí asistirá' : 'No podrá asistir',
      registradoEn: new Date().toISOString(),
      registradoEnLima: ahoraEnLima(),
    }),
    15000,
    'La base de datos tardó demasiado en responder',
  )
}

async function guardarEnApi(registro) {
  const control = new AbortController()
  const limite = setTimeout(() => control.abort(), 15000)
  try {
    const respuesta = await fetch(config.confirmaciones.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(registro),
      signal: control.signal,
    })
    let datos = null
    try {
      datos = await respuesta.json()
    } catch {
      datos = null
    }
    if (!respuesta.ok || !datos || datos.ok !== true) {
      if (datos && datos.codigo === 'sin_configurar') {
        console.warn('[Invitación] La base de datos de confirmaciones aún no está conectada. Revisa el README.')
      }
      throw new Error((datos && datos.mensaje) || 'No se pudo guardar la confirmación')
    }
  } finally {
    clearTimeout(limite)
  }
}

export async function guardarConfirmacion({ nombre, asistira }) {
  const registro = { nombre: nombre.replace(/\s+/g, ' ').trim(), asistira: Boolean(asistira) }
  if (enArtifact()) return guardarEnArtifact(registro)
  return guardarEnApi(registro)
}

const CLAVE_LOCAL = 'invitacion-confirmacion'

export function leerConfirmacionLocal() {
  if (!config.confirmaciones.recordarEnDispositivo) return null
  try {
    const texto = window.localStorage.getItem(CLAVE_LOCAL)
    return texto ? JSON.parse(texto) : null
  } catch {
    return null
  }
}

export function guardarConfirmacionLocal(datos) {
  if (!config.confirmaciones.recordarEnDispositivo) return
  try {
    window.localStorage.setItem(CLAVE_LOCAL, JSON.stringify(datos))
  } catch {
    /* el navegador puede no permitirlo; no es necesario */
  }
}

export function borrarConfirmacionLocal() {
  try {
    window.localStorage.removeItem(CLAVE_LOCAL)
  } catch {
    /* sin almacenamiento local */
  }
}
