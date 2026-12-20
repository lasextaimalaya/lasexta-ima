// Personaliza estos datos en site-data.js antes de publicar.
const data = window.ROJO166_SITE || {};
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');

toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

document.querySelector('#year').textContent = new Date().getFullYear();

if (data.discordInvite) {
  document.querySelector('#discord-link').href = data.discordInvite;
}
if (data.youtubeEmbed) {
  const frame = document.querySelector('#youtube-player');
  if (frame) frame.src = data.youtubeEmbed;
}
if (data.youtubeChannel) {
  const channelLink = document.querySelector('#youtube-channel-link');
  if (channelLink) channelLink.href = data.youtubeChannel;
}
if (Array.isArray(data.news) && data.news.length) {
  const grid = document.querySelector('#news-grid');
  grid.innerHTML = data.news.map((item, i) => `
    <article class="news-card ${i === 0 ? 'featured' : ''}">
      <span class="news-index">NEWS / ${String(i + 1).padStart(3, '0')}</span>
      <span class="news-date">${escapeHTML(item.date || 'ACTUALIZACIÓN')}</span>
      <h3>${escapeHTML(item.title || 'NOVEDADES')}</h3>
      <p>${escapeHTML(item.text || '')}</p>
      <span class="news-category">${escapeHTML(item.category || 'ROJO166')}</span>
    </article>`).join('');
}
if (Array.isArray(data.stats) && data.stats.length) {
  const grid = document.querySelector('#stats-grid');
  grid.innerHTML = data.stats.map(item => `
    <div class="stat-card">
      <span>${escapeHTML(item.label || 'ESTADÍSTICA')}</span>
      <b>${escapeHTML(item.value || '—')}</b>
      <small>${escapeHTML(item.note || '')}</small>
    </div>`).join('');
}
if (Array.isArray(data.gallery) && data.gallery.length) {
  const grid = document.querySelector('#gallery-grid');
  grid.innerHTML = data.gallery.map((item, i) => `
    <a class="gallery-item ${i === 0 ? 'gallery-large' : ''}" href="${safeURL(item.link || '#')}" target="_blank" rel="noopener"
       style="${item.image ? `background-image:linear-gradient(0deg,#080808bb,#08080822),url('${safeCSSURL(item.image)}');background-size:cover;background-position:center` : ''}">
      <span>${escapeHTML(item.label || `IMAGEN ${String(i + 1).padStart(2, '0')}`)}</span>
      <b>${escapeHTML(item.title || 'ROJO166')}</b>
    </a>`).join('');
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function safeURL(value) {
  try { const url = new URL(value, window.location.href); return ['https:','http:'].includes(url.protocol) ? url.href : '#'; }
  catch { return '#'; }
}
function safeCSSURL(value) {
  return String(value).replace(/['"()\\\n\r]/g, '');
}
