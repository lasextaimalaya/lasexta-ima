# ROJO166 Website — Cloudflare Pages

Sitio estático responsive en español, con estética anime/gaming rojo y negro, secciones de directos, videos, anime/AMV, IA y redes.

## Publicar en Cloudflare Pages
1. Descomprime `ROJO166_Website.zip`.
2. En Cloudflare abre **Workers & Pages → Pages → Create a project → Upload assets** (o abre el proyecto Pages `rojo166` y usa **Create deployment**).
3. Sube el contenido de esta carpeta. `index.html` debe quedar en la raíz del sitio, no dentro de otra carpeta.
4. Cuando tengas un dominio, agrégalo en **Custom domains**. El reproductor de Twitch toma automáticamente el dominio desde el que se abre la web.

## Configuración
Edita `site-config.js`:
- `starviosUrl`: URL exacta de tu perfil Starvios.
- `tiktokVideoUrl`: URL de un video individual de TikTok para mostrar su reproductor dentro de la página.

## Actualización diaria y contenido
- La fecha y el año se actualizan automáticamente cada día.
- El reproductor de YouTube apunta al canal `@Rojoamvs`; las subidas nuevas aparecen según la disponibilidad del reproductor de YouTube.
- Los reproductores de Kick y Twitch muestran el canal en vivo cuando está transmitiendo.
- TikTok solo permite insertar de forma fiable videos individuales; para cambiar el clip destacado, actualiza `tiktokVideoUrl`.
- Starvios se muestra como enlace de perfil; se necesita la URL exacta y que Starvios ofrezca un reproductor público para poder incrustar video en la página.

## Importante
La web no inventa métricas ni estados de directo. Las cifras de seguidores y la importación automática de publicaciones de redes requieren APIs oficiales y credenciales autorizadas; no se simulan en esta versión.
