// Cloudflare Pages Advanced Mode Worker.
// Handles /api/youtube and serves all other files from the Pages ASSETS binding.
export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname !== '/api/youtube') return env.ASSETS.fetch(request);
    const cache = caches.default;
    const cacheKey = new Request(new URL('/api/youtube', url.origin).toString(), request);
    const cached = await cache.match(cacheKey);
    if (cached) return cached;
    try {
      const handles = ['@Rojo166', '@Rojoamvs'];
      const allVideos = [];
      for (const handle of handles) {
        const page = await fetch(`https://www.youtube.com/${handle}`, {
          headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ROJO166Site/1.0)' }
        });
        const html = await page.text();
        const channelId = html.match(/"externalId":"(UC[a-zA-Z0-9_-]{22})"/)?.[1]
          || html.match(/channelId":"(UC[a-zA-Z0-9_-]{22})"/)?.[1];
        if (!channelId) continue;
        const feedResponse = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`, {
          headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ROJO166Site/1.0)' }
        });
        if (!feedResponse.ok) continue;
        const xml = await feedResponse.text();
        const videos = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].slice(0, 12).map(match => {
          const entry = match[1];
          const get = re => entry.match(re)?.[1]?.replace(/&amp;/g, '&').replace(/&quot;/g, '\"') || '';
          const id = get(/<yt:videoId>([^<]+)<\/yt:videoId>/);
          return { id, channel: handle, title: get(/<title>([\s\S]*?)<\/title>/), url: `https://www.youtube.com/watch?v=${id}`, published: get(/<published>([^<]+)<\/published>/), thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` };
        }).filter(video => video.id);
        allVideos.push(...videos);
      }
      const videos = allVideos.sort((a, b) => new Date(b.published) - new Date(a.published)).slice(0, 18);
      const response = Response.json({ channels: ['@Rojo166', '@Rojoamvs'], updatedAt: new Date().toISOString(), videos }, {
        headers: { 'cache-control': 'public, max-age=86400', 'access-control-allow-origin': '*' }
      });
      ctx.waitUntil(cache.put(cacheKey, response.clone()));
      return response;
    } catch (error) {
      return Response.json({ error: error.message, videos: [] }, { status: 502, headers: { 'cache-control': 'no-store' } });
    }
  }
};
