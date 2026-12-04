# Invitación digital · Primer añito de Massimo (Plim Plim)

Página web lista para Vercel: tarjeta que se abre, portada, un año de alegría, cuenta regresiva real, fecha y hora, calendario interactivo con «Agregar al calendario», lugar con Google Maps, confirmación de asistencia guardada en base de datos, despedida y música de fondo.

Tecnologías: React 19, Vite, Tailwind CSS 4, Framer Motion y canvas-confetti.

## 1. Datos editables

Todo está en **`src/config.js`**: nombre, fecha y hora (`2026-12-20T17:00:00-05:00`, America/Lima), dirección, enlace de Google Maps, todos los textos, música, imágenes, colores y la vista previa para WhatsApp. No hace falta tocar los componentes.

## 2. Imágenes de Plim Plim y sus amigos

Las 8 imágenes ya están en **`public/imagenes/`** (formato WebP con fondo transparente, recortadas y aligeradas):

| Archivo | Sección |
|---|---|
| `tarjeta-plim-plim.webp` | Tarjeta inicial (se toca para abrir) |
| `portada-plim-plim.webp` | Portada, Plim Plim protagonista |
| `portada-amigo.webp` | Portada, amigo a la izquierda |
| `alegria-grupo.webp` | ¡Un año de alegría! |
| `festejar-plim-plim.webp` | ¡Es hora de festejar! (frente a la carpa) |
| `lugar-amigo-1.webp` | Lugar de la fiesta, izquierda |
| `lugar-amigo-2.webp` | Lugar de la fiesta, derecha |
| `despedida-grupo.webp` | Despedida |

Para cambiar una imagen, sube otra con el **mismo nombre** a esa carpeta. Si quieres usar un GIF animado, súbelo con el mismo nombre terminado en `.gif` y borra el `.webp` de ese espacio (o cambia el nombre en `src/config.js`). La invitación acepta GIF, PNG y WebP.

## 3. Música

La canción está en **`public/musica/cancion.mp3`** (volumen nivelado). Para cambiarla, sube otro MP3 con ese mismo nombre. Suena al abrir la tarjeta, se repite en bucle y se pausa con el botón flotante. Si una canción tiene una introducción larga, ajusta `musica.inicioSegundos` en `config.js`.

## 4. Base de datos de confirmaciones (Supabase)

Las confirmaciones se envían a la función `api/confirmar.js` de Vercel, que las guarda en Supabase. La página solo muestra el mensaje de agradecimiento cuando el registro se guardó; si falla, muestra un aviso y deja intentar otra vez.

1. Crea una cuenta gratuita en [supabase.com](https://supabase.com) y un proyecto nuevo (región: São Paulo).
2. Abre **SQL Editor**, pega todo el contenido de `supabase/confirmaciones.sql` y pulsa **Run**. Crea la tabla `confirmaciones` (protegida) y las vistas `confirmaciones_lima` y `confirmaciones_resumen`.
3. En **Project Settings → API Keys** copia la **Project URL** y la **secret key** (`sb_secret_…`; en proyectos antiguos, `service_role`).
4. En Vercel → tu proyecto → **Settings → Environment Variables** agrega:
   - `SUPABASE_URL` = la Project URL
   - `SUPABASE_SECRET_KEY` = la clave secreta
5. Vuelve a desplegar (**Deployments → Redeploy**).
6. Comprueba abriendo `https://TU-SITIO.vercel.app/api/confirmar`: debe decir `"baseDeDatos":"configurada"`.

Para ver las respuestas: Supabase → **Table Editor** → vista `confirmaciones_lima` (nombre, respuesta y fecha y hora de Lima). Desde ahí también puedes exportar a CSV. La clave secreta nunca va en el código de la página: solo en Vercel.

## 5. Publicar en Vercel

**Opción A (recomendada, con GitHub):**
1. Sube esta carpeta a un repositorio nuevo en GitHub.
2. En [vercel.com](https://vercel.com) → **Add New → Project** → importa el repositorio. Vercel detecta Vite (`npm run build`, carpeta `dist`).
3. Agrega las variables de Supabase (paso 4.4) y pulsa **Deploy**.

**Opción B (desde la computadora):**
```bash
npm install
npx vercel        # primera vez: inicia sesión y crea el proyecto
npx vercel --prod # publica la versión final
```

El enlace `https://tu-proyecto.vercel.app` se comparte por WhatsApp. La vista previa usa `public/og-imagen.jpg` (1200 × 630). En **Settings → Domains** puedes cambiar el nombre del enlace, por ejemplo `cumple-massimo.vercel.app`.

## 6. Probar en tu computadora

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # genera dist/
```

En `npm run dev` la confirmación mostrará el aviso de error porque la función de Vercel no corre en local; con `npx vercel dev` sí funciona.

## 7. Qué hace cada parte

- **Cuenta regresiva:** calcula en cada segundo la diferencia entre la hora del celular y el 20/12/2026 5:00 p. m. (Lima); al llegar se detiene en cero y muestra «¡Llegó el gran día!».
- **Agregar al calendario:** Google Calendar (Android, computadora o cualquier celular), calendario del iPhone y archivo `.ics` para Outlook, Samsung y otros. El evento no tiene hora de fin porque no está confirmada; si la defines, agrégala en `evento.fin`.
- **Google Maps:** abre exactamente https://maps.app.goo.gl/UsuhWVYTv7N9W33G7.
- **Itinerario:** las actividades y sus horas se editan en `config.js` → `textos.itinerario.actividades`.
- **Confirmación:** solo nombre y una de dos opciones; guarda nombre, respuesta y fecha y hora de registro.

## Estructura

```
src/config.js                 ← datos editables
src/components/secciones/     ← las 10 partes de la invitación (en orden)
src/components/decoracion/    ← ilustraciones propias en SVG (carpa, banderines, globos, nubes, pasto…)
src/components/ui/            ← nombre, espacios de imagen, títulos, íconos
src/lib/                      ← cuenta regresiva, calendario (.ics), música, confirmaciones, confeti
api/confirmar.js              ← función de Vercel que guarda en Supabase
supabase/confirmaciones.sql   ← tabla y vistas
public/imagenes/              ← aquí van tus PNG
public/musica/cancion.mp3     ← aquí va tu canción
```
