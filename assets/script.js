const data = window.ROJO166_SITE || {};
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
}));
document.querySelector('#year').textContent = new Date().getFullYear();
const discord = document.querySelector('#discord-link'); if (discord && data.discordInvite) discord.href = data.discordInvite;
const twitch = document.querySelector('#twitch-player');
if (twitch) twitch.src = `https://player.twitch.tv/?channel=${encodeURIComponent(data.twitch || 'Rojo166')}&parent=${encodeURIComponent(location.hostname)}&muted=true`;
const stats = document.querySelector('#stats-grid');
if (stats && data.stats?.length) stats.innerHTML = data.stats.map(x => `<div class="stat-card"><span>${esc(x.label)}</span><b>${esc(x.value)}</b><small>${esc(x.note)}</small></div>`).join('');
const socialGrid = document.querySelector('.social-grid');
if (socialGrid && data.socials?.length) socialGrid.innerHTML = data.socials.map(x => `<a href="${safeUrl(x.url)}" target="_blank" rel="noopener">${esc(x.name)} <b>↗</b></a>`).join('');
async function loadUploads() {
  const grid = document.querySelector('#uploads-grid'); if (!grid) return;
  try {
    const response = await fetch('/api/youtube');
    if (!response.ok) throw new Error('Feed temporalmente no disponible');
    const result = await response.json();
    if (!result.videos?.length) throw new Error('Todavía no hay publicaciones disponibles.');
    grid.innerHTML = result.videos.map(v => `<a class="upload-card" href="${safeUrl(v.url)}" target="_blank" rel="noopener"><img src="${safeUrl(v.thumbnail)}" alt="Miniatura de ${esc(v.title)}" loading="lazy"><div><small>${esc(v.channel || 'YOUTUBE')} · ${dateLabel(v.published)}</small><h3>${esc(v.title)}</h3><span>VER PUBLICACIÓN ↗</span></div></a>`).join('');
    const d = document.querySelector('#feed-updated'); if (d) d.textContent = `FEED CONSULTADO · ${new Date(result.updatedAt).toLocaleString('es-CL')}`;
  } catch (e) {
    grid.innerHTML = `<div class="feed-error">No se pudo cargar el feed automáticamente en este momento. <a href="https://www.youtube.com/@Rojoamvs" target="_blank" rel="noopener">Ver canal de YouTube ↗</a></div>`;
  }
}
function dateLabel(value) { if (!value) return 'RECIENTE'; const d = new Date(value); return Number.isNaN(+d) ? 'RECIENTE' : d.toLocaleDateString('es-CL'); }
function esc(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function safeUrl(value) { try { const u = new URL(value, location.href); return ['https:','http:'].includes(u.protocol) ? u.href : '#'; } catch { return '#'; } }
loadUploads();
