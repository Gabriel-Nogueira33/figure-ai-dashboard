// api/index-stats.js — Vercel Serverless Function (mesmo projeto, sem custo extra).
// Lê os contadores do Index direto da página oficial https://www.figure.ai/index-app
// (a página publica os valores no JSON __NEXT_DATA__) e devolve só os 4 números.
// O dashboard chama esta rota ao abrir e a cada 1 hora.
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=3600');
  try {
    const r = await fetch('https://www.figure.ai/index-app', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36',
        Accept: 'text/html',
      },
    });
    if (!r.ok) throw new Error('figure.ai HTTP ' + r.status);
    const html = await r.text();
    const m = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
    if (!m) throw new Error('NEXT_DATA not found');
    const flat = JSON.stringify(JSON.parse(m[1]));
    const pick = (title) => {
      const mm = flat.match(new RegExp('"stats\\dTitle"\\s*:\\s*"' + title + '"\\s*,\\s*"stats\\dValue"\\s*:\\s*"([^"]+)"'));
      return mm ? mm[1] : null;
    };
    const out = {
      downloads: pick('App Downloads'),
      videos: pick('Video Uploads'),
      countries: pick('Countries'),
      paid: pick('Paid to Contributors'),
      fetchedAt: new Date().toISOString(),
      source: 'https://www.figure.ai/index-app',
    };
    if (!out.videos || !out.countries || !out.paid) throw new Error('counters not found');
    res.status(200).json(out);
  } catch (e) {
    res.status(502).json({ error: String((e && e.message) || e) });
  }
};
