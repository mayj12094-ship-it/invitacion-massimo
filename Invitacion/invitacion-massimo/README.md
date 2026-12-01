# Invitación digital · Primer añito de Massimo (Plim Plim)

Página web lista para Vercel: tarjeta que se abre, portada, un año de alegría, cuenta regresiva real, fecha y hora, calendario interactivo con «Agregar al calendario», lugar con Google Maps, confirmación de asistencia guardada en base de datos, despedida y música de fondo.

Tecnologías: React 19, Vite, Tailwind CSS 4, Framer Motion y canvas-confetti.

## 1. Datos editables

Todo está en **`src/config.js`**: nombre, fecha y hora (`2026-12-20T18:00:00-05:00`, America/Lima), dirección, enlace de Google Maps, todos los textos, música, imágenes, colores y la vista previa para WhatsApp. No hace falta tocar los componentes.

## 2. Imágenes de Plim Plim y sus amigos

Copia tus PNG con fondo transparente en **`public/imagenes/`** con estos nombres exactos. Mientras falte alguno, la página muestra un espacio provisional con su nombre y medidas.

| Archivo | Medida recomendada | Sección | Qué poner |
|---|---|---|---|
| `tarjeta-plim-plim.png` | 900 × 1100 px | Tarjeta inicial | Plim Plim de cuerpo entero, saludando (es el que se toca para abrir) |
| `portada-plim-plim.png` | 1000 × 1250 px | Portada | Plim Plim protagonista, pose alegre, de cuerpo entero |
| `portada-amigo.png` | 600 × 600 px | Portada | Un amigo pequeño que acompaña a Plim Plim (va a la izquierda) |
| `alegria-grupo.png` | 1400 × 1000 px | ¡Un año de alegría! | Plim Plim y sus amigos juntos (horizontal) |
| `festejar-plim-plim.png` | 900 × 1000 px | ¡Es hora de festejar! | Plim Plim junto a la carpa del circo |
| `lugar-amigo-1.png` | 700 × 800 px | Lugar de la fiesta (izquierda) | Un amigo de Plim Plim |
| `lugar-amigo-2.png` | 700 × 800 px | Lugar de la fiesta (derecha) | Otro amigo de Plim Plim |
| `despedida-grupo.png` | 1400 × 1000 px | Despedida | Plim Plim y sus amigos en grupo, celebrando |

Consejos: personajes de cuerpo entero con los pies en el borde inferior de la imagen, sin recortar, y archivos de menos de 400 KB (puedes comprimirlos en tinypng.com). Puedes repetir un mismo archivo en varios espacios cambiando el nombre en `config.js`; para no usar un espacio, pon `archivo: null`. Antes de compartir, cambia `mostrarEspaciosVacios` a `false`.

Usa solo imágenes y música de Plim Plim que tengas permiso de utilizar.

## 3. Música

Reemplaza **`public/musica/cancion.mp3`** por tu canción (mismo nombre, formato MP3). Suena al abrir la tarjeta, se repite en bucle y se pausa con el botón flotante. Si la canción tiene una introducción larga, ajusta `musica.inicioSegundos` en `config.js`. La pista incluida es una melodía provisional original.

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

- **Cuenta regresiva:** calcula en cada segundo la diferencia entre la hora del celular y el 20/12/2026 6:00 p. m. (Lima); al llegar se detiene en cero y muestra «¡Llegó el gran día!».
- **Agregar al calendario:** Google Calendar (Android, computadora o cualquier celular), calendario del iPhone y archivo `.ics` para Outlook, Samsung y otros. El evento no tiene hora de fin porque no está confirmada; si la defines, agrégala en `evento.fin`.
- **Google Maps:** abre exactamente https://maps.app.goo.gl/UsuhWVYTv7N9W33G7.
- **Confirmación:** solo nombre y una de dos opciones; guarda nombre, respuesta y fecha y hora de registro.

## Estructura

```
src/config.js                 ← datos editables
src/components/secciones/     ← las 9 partes de la invitación (en orden)
src/components/decoracion/    ← ilustraciones propias en SVG (carpa, banderines, globos, nubes, pasto…)
src/components/ui/            ← nombre, espacios de imagen, títulos, íconos
src/lib/                      ← cuenta regresiva, calendario (.ics), música, confirmaciones, confeti
api/confirmar.js              ← función de Vercel que guarda en Supabase
supabase/confirmaciones.sql   ← tabla y vistas
public/imagenes/              ← aquí van tus PNG
public/musica/cancion.mp3     ← aquí va tu canción
```
