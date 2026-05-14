// akih-scraper.js - Volledige Hentai Scraper voor Nuvio (met search)
const PROVIDER_NAME = "Aki-H";

async function searchTitle(title) {
  // Simpele search op aki-h.com (pas aan als nodig)
  const searchUrl = `https://aki-h.com/?s=${encodeURIComponent(title)}`;
  const html = await fetch(searchUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } }).then(r => r.text());
  const match = html.match(/https:\/\/aki-h\.com\/([^"']+?)\//);
  return match ? `https://aki-h.com/${match[1]}/` : null;
}

function getStreams(tmdbId, mediaType, season, episode) {
  return new Promise((resolve) => {
    // Nuvio geeft vaak title mee, anders fallback
    const title = "example-hentai-title"; // In praktijk: gebruik Nuvio's title param of TMDB-naam
    searchTitle(title).then(seriesUrl => {
      if (!seriesUrl) return resolve([]);

      fetch(seriesUrl, {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
      })
      .then(r => r.text())
      .then(html => {
        const streams = [];
        const watchRegex = /https:\/\/aki-h\.com\/watch\/([A-Za-z0-9-]+)\//g;
        let match, count = 0;

        while ((match = watchRegex.exec(html)) !== null) {
          const watchUrl = match[0];
          streams.push({
            name: `${PROVIDER_NAME} - Ep ${count + 1}`,
            title: `Aki-H Hentai Stream ${count + 1}`,
            url: watchUrl,
            quality: "1080p",
            headers: { 'Referer': 'https://aki-h.com/', 'User-Agent': 'Mozilla/5.0' },
            provider: PROVIDER_NAME.toLowerCase()
          });
          count++;
        }
        resolve(streams);
      }).catch(() => resolve([]));
    });
  });
}

if (typeof module !== 'undefined') module.exports = { getStreams };
else global.getStreams = getStreams;
