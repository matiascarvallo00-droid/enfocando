# Portfolio de Matias Carvallo — enfo_cando

Este archivo le da a Claude todo el contexto para mantener la web de portfolio de Matias. **Respondé siempre en español**, de forma concisa y concreta. Si podés hacer algo vos mismo, hacelo directamente en lugar de pedírselo a Matias.

---

## 1. Qué es

- Web de portfolio de **Matias Carvallo**, marca **enfo_cando**: fotografía y video de **eventos de todo tipo** (sociales, corporativos, shows, deportes, marcas). No es solo deportivo: él quiere ampliar a todo tipo de eventos.
- Objetivo: mostrar su trabajo y que lo contacten para contratarlo.
- Contacto: **WhatsApp +54 9 11 3815-0932** e **Instagram @enfo_cando**.

## 2. Dónde está todo

| Qué | Dónde |
|---|---|
| Web publicada | https://www.enfo-cando.com (también https://enfocando.vercel.app) |
| Código (fuente de verdad) | GitHub: https://github.com/matiascarvallo00-droid/enfocando, rama `main` |
| Hosting | Vercel, equipo `enfo-cando`, proyecto `enfocando`, conectado a GitHub |
| Dominio | `enfo-cando.com`, comprado en Hostinger |
| Fotos originales | En la compu de Matias: `D:\Matias\Portfolio\` (una carpeta por serie + `Fotos portada`) |

**Publicación automática:** cada push a `main` en GitHub hace que Vercel publique solo en menos de un minuto. No hay que tocar Vercel.

**DNS en Hostinger** (ya configurados, no tocar salvo que se rompa):
- `A  @  216.198.79.1`
- `CNAME  www  ee50bcc76dfebbe9.vercel-dns-017.com`
- En Vercel, `enfo-cando.com` redirige (308) a `www.enfo-cando.com`.

## 3. Cómo trabaja Claude con este proyecto

1. Matias tiene que conectar **GitHub** en Claude (Configuración → Conectores → GitHub) y tener instalada la **app de Claude en GitHub** con acceso al repo `enfocando` (https://github.com/apps/claude/installations/select_target).
2. Claude clona el repo, hace el cambio, verifica y hace `git push` a `main`. Vercel publica solo.
3. Después de publicar, Claude revisa la web en el navegador (escritorio y celular, 375×812) antes de dar el cambio por terminado.
4. Si no hay acceso a GitHub, Claude puede preparar los archivos modificados para que Matias los suba desde github.com (Add file → Upload files) o editarlos ahí mismo.

## 4. Estructura del sitio

Sitio estático, sin build ni dependencias: HTML + CSS + JS puro.

```
index.html     estructura: hero, trabajos, sobre mí, contacto, barra inferior (dock), visor de fotos
styles.css     estilos (tema oscuro, responsive: ≤1024 tablet, ≤640 celular)
app.js         CONFIG (WhatsApp, mensaje, Instagram), lista de series y fotos, RESUMEN, grilla, filtros, visor
vercel.json    caché de /img por 1 año (immutable)
img/
  portada/hero-2.jpg      foto de portada (Matias con la cámara)
  portada/sobre-mi-2.jpg  foto de "Sobre mí" (Matias revisando la cámara)
  portada/contacto.jpg    fondo tenue de la sección Contacto
  <serie>/full/NN.jpg     fotos grandes (lado mayor 2000 px) para el visor
  <serie>/thumb/NN.jpg    miniaturas (lado mayor 800 px) para la grilla
```

Series actuales (`id` → carpeta original):
- `maraton` → Maratón de Buenos Aires 2026 (17 fotos)
- `3bound` → 3Bound Estadio Obras (18)
- `jag` → JAG Torneo Mixto (23)
- `vlack` → Academia Vlack (15)

## 5. Diseño (respetar)

- Fondo `#0c0c0d`, texto `#ededeb`, gris `#8a8a88`. Color de marca: **granate `#7b202c`** (el de Lanús; hover `#93283a`) en botones principales, filtro activo y WhatsApp del dock. Tipografías de Google Fonts: **Newsreader** (serif) y **Geist** (sans).
- **Hero:** "Matias Carvallo" en Newsreader 300, sin cursiva. Debajo, **@enfo_cando** (con arroba, para que se lea como usuario) en Newsreader cursiva, grande, en blanco (nada de crema). Su nombre va con tilde: **Matías**. Después el texto "Fotografía y video de eventos…" y los botones **Contactame** y **Ver trabajos**. Sin indicador de "Deslizá".
- **Celular:** la foto de portada ocupa la parte de arriba (60svh) y el texto va debajo, sin tapar la cara. Sin tarjetas de series: solo filtros en una fila que se desliza de costado.
- **Trabajos:** título "Algunos de mis *trabajos*". Filtro **Resumen** (20 fotos curadas, definidas en `RESUMEN` en `app.js`) y un filtro por serie con todas sus fotos. La idea es que no haya scroll infinito.
- **Barra inferior (dock):** `MC.` | 1 2 3 | WhatsApp. Al pasar el mouse (o tocar en el celular) por un número aparece el nombre de la sección (Trabajos, Sobre mí, Contacto) y baja hasta ella.
- **Sobre mí:** enfocado en eventos en general, no solo deportes.

## 6. Tareas frecuentes

**Agregar una serie nueva de fotos**
1. Pedirle a Matias la carpeta (o que la suba al chat).
2. Para cada foto: corregir la orientación EXIF, pasar a RGB y exportar como JPG progresivo en `img/<id>/full/NN.jpg` (lado mayor 2000 px, calidad 82) y `img/<id>/thumb/NN.jpg` (800 px, calidad 78). NN = 01, 02… en orden natural del nombre original. Con Python/Pillow: `ImageOps.exif_transpose`, `thumbnail`, `save(quality=…, optimize=True, progressive=True)`.
3. Agregar la serie al array `SERIES` en `app.js`: `id`, `title`, `year`, `cover` y `photos` como `[archivo, ancho original, alto original]`.
4. Si corresponde, sumar alguna foto a `RESUMEN` (máximo unas 20 en total).

**Cambiar la foto de portada u otra imagen ya publicada**
Como `/img` tiene caché de 1 año, **usar un nombre de archivo nuevo** (por ejemplo `hero-2.jpg`) y actualizar la referencia en `index.html` (incluido `og:image`). Si se reemplaza un archivo con el mismo nombre, los navegadores pueden seguir mostrando el viejo.

**Cambiar WhatsApp, mensaje o Instagram**
Bloque `CONFIG` al principio de `app.js`.

**Agregar video**
Todavía no hay videos. Lo recomendable es subirlos a YouTube o Vimeo e incrustarlos: una sección "Video" o un reel en el hero. No subir archivos de video pesados al repo.

## 7. Pendientes sugeridos (de la auditoría UX)

- Agregar un reel o sección de video, porque la web dice "foto y video".
- Agregar zona de cobertura, qué se entrega (cantidad de fotos, plazo) y precio orientativo ("desde $X").
- Agregar testimonios o logos de clientes (3Bound, JAG, Academia Vlack).
- Agregar una línea de contexto por serie (cliente, qué se entregó).
- Agregar un favicon (hoy da 404).
- La foto de portada es de 1123 px (versión de Drive, menos comprimida). Si Matias tiene el original de la cámara, reemplazarla con nombre nuevo.
- Hay 9 fotos sueltas de fútbol (`futbol 1–9.jpg` en `D:\Matias\Portfolio\`) que no están en la web. Se pueden sumar como serie "Fútbol".
