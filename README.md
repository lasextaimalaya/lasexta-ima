# ROJO166 Website · Cloudflare Pages

## Incluye
- `index.html`: web principal responsive, anime/gaming/IA, directos Kick y Twitch, YouTube y TikTok embed.
- `admin.html`: editor visual de textos, perfiles, videos y novedades.
- `content.json`: contenido inicial editable.
- `site-config.js`: perfiles y URL de TikTok destacado.
- `functions/api/content.js`: API Pages Functions para guardar contenido global en Cloudflare KV.

## Publicar en Cloudflare Pages
Sube todos los archivos y carpetas manteniendo su estructura al proyecto Pages.

## Activar el guardado online del editor
1. En Cloudflare Dashboard → Workers & Pages → tu proyecto → Settings → Functions, crea un binding KV con variable `ROJO_CONTENT` y selecciona/crea un namespace KV.
2. En Settings → Variables and Secrets, crea el secreto `ADMIN_PASSWORD` con una contraseña larga y única.
3. Despliega de nuevo el proyecto.
4. Abre `/admin.html`, escribe la contraseña y pulsa **Conectar y cargar**.
5. Edita y pulsa **Guardar y publicar**. Los cambios quedan guardados en KV y `/api/content` los entrega a la web.

Si no configuras KV, puedes cargar `content.json` en el editor, editar y descargar el nuevo `content.json`; reemplaza el archivo en el proyecto y vuelve a desplegar. La vista previa local solo afecta al navegador actual.

## Reproductores y limitaciones
- Twitch: player oficial; el dominio publicado se pasa como `parent` automáticamente.
- Kick: player embebido `player.kick.com/Rojo166`.
- YouTube: iframe del canal; para un video concreto se puede editar la lista de videos desde el panel.
- TikTok: embed oficial del perfil y soporte de video individual mediante URL. La disponibilidad del embed depende de TikTok y sus permisos.
- Starvios: se intenta mostrar el perfil en iframe y siempre se ofrece enlace directo. Si Starvios bloquea iframes o no ofrece player público, no es posible forzar reproducción dentro de la web; la reproducción debe abrirse en Starvios.

La fecha y el año de la portada se actualizan automáticamente cada día. Los feeds y estadísticas en vivo requieren APIs oficiales y credenciales; no se inventan datos ni se simulan directos.


## Nueva sección: Red de creadores
- La página incluye `#creadores` con tarjetas adaptables para múltiples creadores.
- En `/admin.html`, el propietario puede agregar, editar o quitar perfiles desde el campo **Red de creadores**.
- Formato por línea: `Nombre | Plataforma | Usuario | URL del canal | Descripción | URL de vista previa | URL de reproductor incrustado`.
- Los campos de vista previa y reproductor son opcionales. Usa únicamente URLs HTTPS públicas y reproductores oficiales compatibles con inserción.
- Los creadores se guardan dentro de `creators` en `content.json` o Cloudflare KV mediante el panel privado existente.

## Publicación
Sube el contenido completo del ZIP a Cloudflare Pages, conservando la carpeta `functions/api/content.js`. No se ha publicado automáticamente en tu cuenta: el ZIP es el paquete listo para desplegar.
