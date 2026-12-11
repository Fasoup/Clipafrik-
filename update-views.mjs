// Clipafrik : lit les vues publiques des vidéos TikTok validées et met la base à jour.
// Lancé toutes les 2 heures par GitHub Actions. Ne baisse jamais un nombre de vues.
const URL_ = process.env.SUPABASE_URL, KEY = process.env.SUPABASE_ANON_KEY, TOKEN = process.env.VIEWS_TOKEN;
if (!URL_ || !KEY || !TOKEN) { console.error('Réglages manquants (SUPABASE_URL, SUPABASE_ANON_KEY, VIEWS_TOKEN).'); process.exit(1); }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

async function rpc(fn, body) {
  const r = await fetch(`${URL_}/rest/v1/rpc/${fn}`, { method: 'POST', headers: { apikey: KEY, Authorization: `Bearer ${KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!r.ok) throw new Error(`${fn} : ${r.status} ${await r.text()}`);
  const t = await r.text();
  return t ? JSON.parse(t) : null;
}

// Extrait le nombre de vues de la page d'une vidéo TikTok (uniquement si l'identifiant correspond bien à la vidéo demandée).
function parse(html, finalUrl) {
  const wanted = (String(finalUrl).match(/\/video\/(\d+)/) || [])[1];
  let m = html.match(/<script id="__UNIVERSAL_DATA_FOR_REHYDRATION__"[^>]*>([\s\S]*?)<\/script>/);
  if (m) {
    try {
      const it = JSON.parse(m[1])?.__DEFAULT_SCOPE__?.['webapp.video-detail']?.itemInfo?.itemStruct;
      const n = Number(it?.stats?.playCount ?? it?.statsV2?.playCount);
      if (it && Number.isFinite(n) && (!wanted || String(it.id) === wanted)) return n;
    } catch (e) {}
  }
  m = html.match(/<script id="SIGI_STATE"[^>]*>([\s\S]*?)<\/script>/);
  if (m) {
    try {
      const items = JSON.parse(m[1])?.ItemModule || {};
      const it = wanted ? items[wanted] : Object.values(items)[0];
      const n = Number(it?.stats?.playCount);
      if (it && Number.isFinite(n)) return n;
    } catch (e) {}
  }
  return null;
}

async function readViews(url) {
  for (let i = 0; i < 2; i++) {
    try {
      const r = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': UA, 'Accept-Language': 'fr-FR,fr;q=0.9,en;q=0.8', Accept: 'text/html,application/xhtml+xml' } });
      if (r.ok) { const n = parse(await r.text(), r.url); if (n !== null) return n; }
    } catch (e) {}
    await sleep(2000);
  }
  return null;
}

const list = (await rpc('cron_list_videos', { p_token: TOKEN })) || [];
console.log(`${list.length} vidéo(s) TikTok validée(s) à vérifier.`);
let updated = 0, unchanged = 0, failed = 0;
for (const v of list.slice(0, 300)) {
  const n = await readViews(v.url);
  if (n === null) { failed++; console.log('ÉCHEC   ', v.url); }
  else if (n <= Number(v.views)) { unchanged++; console.log('inchangé', v.url, n); }
  else {
    const hist = (Array.isArray(v.hist) ? v.hist : []).concat([{ t: Date.now(), v: n }]).slice(-60);
    await rpc('cron_set_views', { p_token: TOKEN, p_path: v.path, p_views: n, p_hist: hist });
    updated++; console.log('mis à jour', v.url, v.views, '->', n);
  }
  await sleep(1500 + Math.random() * 1500);
}
await rpc('cron_log', { p_token: TOKEN, p_data: { at: Date.now(), total: list.length, updated, unchanged, failed } });
console.log(`Terminé : ${updated} mise(s) à jour, ${unchanged} inchangée(s), ${failed} échec(s).`);
if (list.length > 0 && failed === list.length) { console.error('Toutes les lectures ont échoué : TikTok bloque probablement la lecture depuis GitHub.'); process.exitCode = 1; }
