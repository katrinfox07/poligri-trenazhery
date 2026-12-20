// Тренажёры для ПолиГри: раздаёт статические страницы и хранит прогресс в /data
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, 'public');
const DATA = process.env.DATA_DIR || '/data';
const TYPES = { '.mp3': 'audio/mpeg', '.json': 'application/json; charset=utf-8', '.html': 'text/html; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp' };
const ok = s => /^[a-z0-9_-]{1,32}$/i.test(s || '');
http.createServer((req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/health') return res.end('ok');
  if (u.pathname === '/api/progress') {
    const who = u.searchParams.get('u'), k = u.searchParams.get('k');
    if (!ok(who) || !ok(k)) { res.statusCode = 400; return res.end('bad'); }
    const file = path.join(DATA, 'progress', who + '__' + k + '.json');
    res.setHeader('Cache-Control', 'no-store');
    if (req.method === 'GET') {
      fs.readFile(file, (e, b) => { res.setHeader('Content-Type', 'application/json'); res.end(e ? '' : b); });
      return;
    }
    if (req.method === 'POST') {
      let body = '';
      req.on('data', c => { body += c; if (body.length > 200000) req.destroy(); });
      req.on('end', () => {
        try { JSON.parse(body); } catch { res.statusCode = 400; return res.end('bad json'); }
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file + '.tmp', body); fs.renameSync(file + '.tmp', file);
        res.end('ok');
      });
      return;
    }
  }
  // ответы к учебникам (только для родителей в ПолиГри): загрузка по ключу OTVETY_KEY, раздача с CORS для портала
  if (u.pathname === '/api/otvety-upload' && req.method === 'POST') {
    const f = u.searchParams.get('f');
    if (!process.env.OTVETY_KEY || u.searchParams.get('key') !== process.env.OTVETY_KEY || !ok(f)) { res.statusCode = 403; return res.end('no'); }
    let body = '';
    req.on('data', c => { body += c; if (body.length > 8e6) req.destroy(); });
    req.on('end', () => {
      try { JSON.parse(body); } catch { res.statusCode = 400; return res.end('bad json'); }
      const file = path.join(DATA, 'otvety', f + '.json');
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file + '.tmp', body); fs.renameSync(file + '.tmp', file);
      res.setHeader('Access-Control-Allow-Origin', '*'); res.end('ok ' + body.length);
    });
    return;
  }
  // указатель упражнений в учебниках: номер упражнения -> страница (наполняют браузеры родителей распознаванием страниц)
  const okb = x => /^[a-z0-9_-]{1,40}$/i.test(x || '');
  if (u.pathname === '/api/idx' && req.method === 'POST') {
    const b = u.searchParams.get('b'), pg = +u.searchParams.get('p'), n = +u.searchParams.get('n');
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (!okb(b) || !(pg >= 1 && pg <= 2000)) { res.statusCode = 400; return res.end('bad'); }
    let body = '';
    req.on('data', c => { body += c; if (body.length > 20000) req.destroy(); });
    req.on('end', () => {
      let L; try { L = JSON.parse(body); } catch { res.statusCode = 400; return res.end('bad json'); }
      if (!Array.isArray(L)) { res.statusCode = 400; return res.end('bad'); }
      L = L.filter(e => Array.isArray(e) && e.length === 3 && e.every(v => typeof v === 'number' && isFinite(v))).slice(0, 80).map(e => [Math.round(e[0]), Math.round(e[1] * 1000) / 1000, Math.round(e[2] * 1000) / 1000]);
      const file = path.join(DATA, 'idx', b + '.json');
      let J = {}; try { J = JSON.parse(fs.readFileSync(file, 'utf8')); } catch {}
      J.p = J.p || {}; J.p[pg] = L; if (n >= 1 && n <= 2000) J.n = n;
      fs.mkdirSync(path.dirname(file), { recursive: true });
      fs.writeFileSync(file + '.tmp', JSON.stringify(J)); fs.renameSync(file + '.tmp', file);
      res.end('ok');
    });
    return;
  }
  if (u.pathname.startsWith('/idx/')) {
    const b = u.pathname.slice(5);
    res.setHeader('Access-Control-Allow-Origin', 'https://poligri.up.railway.app');
    res.setHeader('Cache-Control', 'no-cache'); res.setHeader('Content-Type', 'application/json; charset=utf-8');
    if (!okb(b)) { res.statusCode = 404; return res.end('{}'); }
    fs.readFile(path.join(DATA, 'idx', b + '.json'), (e, x) => res.end(e ? '{}' : x));
    return;
  }
  if (u.pathname.startsWith('/otvety-data/')) {
    const f = u.pathname.slice(13);
    res.setHeader('Access-Control-Allow-Origin', 'https://poligri.up.railway.app');
    res.setHeader('Cache-Control', 'no-cache');
    if (!ok(f)) { res.statusCode = 404; return res.end(); }
    fs.readFile(path.join(DATA, 'otvety', f + '.json'), (e, b) => { if (e) { res.statusCode = 404; return res.end(); } res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(b); });
    return;
  }
  // сдвиг страниц PDF относительно печатных номеров для аудио (считают браузеры, первый результат запоминается; force=1 переписывает)
  if (u.pathname === '/api/aoff') {
    res.setHeader('Access-Control-Allow-Origin', '*'); res.setHeader('Cache-Control', 'no-store'); res.setHeader('Content-Type', 'application/json');
    const b = u.searchParams.get('b'), file = path.join(DATA, 'audio', 'off.json');
    if (!/^[a-z0-9_-]{1,40}$/i.test(b || '')) { res.statusCode = 400; return res.end('{}'); }
    let J = {}; try { J = JSON.parse(fs.readFileSync(file, 'utf8')); } catch {}
    if (req.method === 'POST') {
      const o = +u.searchParams.get('off');
      if (Number.isInteger(o) && o >= -10 && o <= 40 && (J[b] == null || u.searchParams.get('force') === '1')) {
        J[b] = o; fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify(J)); console.log('aoff ' + b + ' = ' + o);
      }
    }
    return res.end(JSON.stringify({ off: J[b] == null ? null : J[b] }));
  }
  // где на странице стоят задания с аудио (считают браузеры; первый результат запоминается, force=1 переписывает)
  if (u.pathname === '/api/apos') {
    res.setHeader('Access-Control-Allow-Origin', '*'); res.setHeader('Cache-Control', 'no-store'); res.setHeader('Content-Type', 'application/json');
    const b = u.searchParams.get('b'), pg = +u.searchParams.get('p');
    if (!/^[a-z0-9_-]{1,40}$/i.test(b || '') || !(pg >= 1 && pg <= 2000)) { res.statusCode = 400; return res.end('{}'); }
    const file = path.join(DATA, 'audio', 'pos', b + '.json');
    let J = {}; try { J = JSON.parse(fs.readFileSync(file, 'utf8')); } catch {}
    if (req.method === 'POST') {
      let body = '';
      req.on('data', c => { body += c; if (body.length > 4000) req.destroy(); });
      req.on('end', () => {
        let P; try { P = JSON.parse(body); } catch { res.statusCode = 400; return res.end('{}'); }
        const ok2 = P && typeof P === 'object' && Object.entries(P).every(([k, v]) => /^\d{1,4}$/.test(k) && Array.isArray(v) && v.length === 2 && v.every(x => typeof x === 'number' && x >= 0 && x <= 1));
        if (ok2 && (J[pg] == null || u.searchParams.get('force') === '1')) { J[pg] = P; fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, JSON.stringify(J)); }
        res.end(JSON.stringify({ pos: J[pg] || null }));
      });
      return;
    }
    return res.end(JSON.stringify({ pos: J[pg] || null }));
  }
  // аудио к учебникам: файлы лежат на томе /data/audio/<набор>/<файл>.mp3, отдаются с Range (перемотка) и CORS
  if (u.pathname.startsWith('/audio-data/')) {
    const m = /^\/audio-data\/([a-z0-9_-]{1,20})\/([0-9]{1,4})\.mp3$/.exec(u.pathname);
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (!m) { res.statusCode = 404; return res.end(); }
    const file = path.join(DATA, 'audio', m[1], m[2] + '.mp3');
    fs.stat(file, (e, st) => {
      if (e) { res.statusCode = 404; return res.end(); }
      res.setHeader('Content-Type', 'audio/mpeg'); res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Cache-Control', 'public, max-age=2592000');
      const r = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || '');
      if (r && (r[1] || r[2])) {
        let a = r[1] ? +r[1] : st.size - +r[2], b = r[1] && r[2] ? Math.min(+r[2], st.size - 1) : st.size - 1;
        if (a < 0) a = 0;
        if (a > b || a >= st.size) { res.statusCode = 416; res.setHeader('Content-Range', 'bytes */' + st.size); return res.end(); }
        res.statusCode = 206; res.setHeader('Content-Range', 'bytes ' + a + '-' + b + '/' + st.size); res.setHeader('Content-Length', b - a + 1);
        return fs.createReadStream(file, { start: a, end: b }).pipe(res);
      }
      res.setHeader('Content-Length', st.size);
      fs.createReadStream(file).pipe(res);
    });
    return;
  }
  // картинки из интернета (Викисклад) для тренажёров: список public/<тренажёр>/web.json, файлы в /data/webimg/<id>
  if (u.pathname.startsWith('/webimg/')) {
    const m = /^\/webimg\/([a-z0-9_-]{1,32})$/.exec(u.pathname);
    if (!m) { res.statusCode = 404; return res.end(); }
    let ix = {}; try { ix = JSON.parse(fs.readFileSync(path.join(DATA, 'webimg', 'index.json'), 'utf8')); } catch {}
    const e = ix[m[1]];
    return fs.readFile(path.join(DATA, 'webimg', m[1]), (err, b) => {
      if (err || !e) { res.statusCode = 404; return res.end(); }
      res.setHeader('Content-Type', e.mime || 'image/jpeg'); res.setHeader('Cache-Control', 'public, max-age=86400'); res.end(b);
    });
  }
  let p = decodeURIComponent(u.pathname);
  if (p === '/') { res.writeHead(302, { Location: '/afiny-sparta/' }); return res.end(); }
  if (p.endsWith('/')) p += 'index.html';
  const f = path.normalize(path.join(ROOT, p));
  if (!f.startsWith(ROOT)) { res.statusCode = 403; return res.end(); }
  fs.readFile(f, (e, b) => {
    if (e) { res.statusCode = 404; return res.end('not found'); }
    res.setHeader('Content-Type', TYPES[path.extname(f)] || 'application/octet-stream');
    if (p.startsWith('/otvety/') || p.startsWith('/audio/')) res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', f.endsWith('.html') || p.startsWith('/otvety/') || p.startsWith('/audio/') ? 'no-cache' : 'public, max-age=86400');
    res.end(b);
  });
}).listen(process.env.PORT || 8080, () => {
  console.log('trenazhery up');
  try { decryptPrivate(); } catch (e) { console.log('enc err ' + e.message); }
  setTimeout(() => require('./gdz.js').fetchGdz(DATA).catch(e => console.log('gdz err ' + e.message)), 5000);
  setTimeout(() => fetchAudio().catch(e => console.log('audio err ' + e.message)).then(fetchWebImg).catch(e => console.log('webimg err ' + e.message)), 3000);
});

// разовая докачка аудио к учебникам: список в public/audio/<набор>.json (src + t[].f), качаем только отсутствующие файлы
async function fetchAudio() {
  for (const set of fs.readdirSync(path.join(ROOT, 'audio')).filter(f => /^[a-z0-9_-]+\.json$/.test(f))) {
    const name = set.slice(0, -5);
    let J; try { J = JSON.parse(fs.readFileSync(path.join(ROOT, 'audio', set), 'utf8')); } catch { continue; }
    const dir = path.join(DATA, 'audio', name); fs.mkdirSync(dir, { recursive: true });
    let got = 0, have = 0, bytes = 0, fail = [];
    for (const t of J.t || []) {
      const file = path.join(dir, t.f + '.mp3');
      try { bytes += fs.statSync(file).size; have++; continue; } catch {}
      try {
        const st = fs.statfsSync(DATA); const free = st.bavail * st.bsize;
        if (free < 60e6) { console.log('audio ' + name + ': stop, free ' + Math.round(free / 1e6) + ' MB'); break; }
      } catch {}
      try {
        const r = await fetch(J.src + t.f + '.mp3', { headers: { 'User-Agent': 'Mozilla/5.0' } });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const b = Buffer.from(await r.arrayBuffer());
        if (b.length < 1000) throw new Error('short ' + b.length);
        fs.writeFileSync(file + '.tmp', b); fs.renameSync(file + '.tmp', file);
        got++; bytes += b.length;
      } catch (e) { fail.push(t.f + ' ' + e.message); }
    }
    let free = '?'; try { const st = fs.statfsSync(DATA); free = Math.round(st.bavail * st.bsize / 1e6); } catch {}
    console.log('audio ' + name + ': have ' + have + ', downloaded ' + got + ', total ' + Math.round(bytes / 1e6) + ' MB, free ' + free + ' MB' + (fail.length ? ', failed: ' + fail.join('; ') : ''));
  }
}

// картинки с Викисклада: web.json = [{id, f: точное имя файла или '', q: поисковый запрос}]; качаем, если файла нет или поменялось описание
async function fetchWebImg() {
  const dir = path.join(DATA, 'webimg'); fs.mkdirSync(dir, { recursive: true });
  const ixf = path.join(dir, 'index.json');
  let ix = {}; try { ix = JSON.parse(fs.readFileSync(ixf, 'utf8')); } catch {}
  const UA = { 'User-Agent': 'PoligriTrenazhery/1.0 (family study site; node fetch)' };
  const api = 'https://commons.wikimedia.org/w/api.php?format=json&action=query&prop=imageinfo&iiprop=url|mime|size&iiurlwidth=800&';
  const getJ = async url => { for (let k = 0; ; k++) { const r = await fetch(url, { headers: UA }); const t = await r.text(); try { return JSON.parse(t); } catch { if (k >= 3) throw new Error('api: ' + t.slice(0, 40)); await new Promise(z => setTimeout(z, 30000 * (k + 1))); } } };
  const info = pages => Object.values(pages || {}).filter(p => p.imageinfo && p.imageinfo[0] && /^image\//.test(p.imageinfo[0].mime)).sort((a, b) => (a.index || 0) - (b.index || 0));
  for (const set of fs.readdirSync(ROOT)) {
    let L; try { L = JSON.parse(fs.readFileSync(path.join(ROOT, set, 'web.json'), 'utf8')); } catch { continue; }
    let got = 0, have = 0; const fail = [];
    for (const it of L) {
      if (!ok(it.id)) continue;
      const sig = (it.f || '') + '|' + (it.q || '');
      if (ix[it.id] && ix[it.id].sig === sig && fs.existsSync(path.join(dir, it.id))) { have++; continue; }
      try {
        let cand = [];
        if (it.f) cand = info((await getJ(api + 'titles=' + encodeURIComponent('File:' + it.f))).query?.pages);
        let alts = [];
        if (!cand.length && it.q) {
          cand = info((await getJ(api + 'generator=search&gsrnamespace=6&gsrlimit=6&gsrsearch=' + encodeURIComponent(it.q + ' filetype:bitmap'))).query?.pages); alts = cand.slice(1, 5).map(p => p.title.replace(/^File:/, ''));
        }
        if (!cand.length) throw new Error('nothing found');
        const ii = cand[0].imageinfo[0], url = ii.thumburl || ii.url;
        const r = await fetch(url, { headers: UA });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const b = Buffer.from(await r.arrayBuffer());
        if (b.length < 2000) throw new Error('short ' + b.length);
        fs.writeFileSync(path.join(dir, it.id), b);
        ix[it.id] = { sig, title: cand[0].title, mime: r.headers.get('content-type') || 'image/jpeg', src: ii.descriptionurl || '' };
        fs.writeFileSync(ixf, JSON.stringify(ix));
        got++; console.log('webimg ' + it.id + ' = ' + cand[0].title + ' (' + Math.round(b.length / 1024) + ' KB)' + (alts.length ? ' | other: ' + alts.join(' ; ') : ''));
        
      } catch (e) { fail.push(it.id + ' ' + e.message); }
      await new Promise(z => setTimeout(z, 3000));
    }
    if (fail.length && (fetchWebImg.n = (fetchWebImg.n || 0) + 1) < 6) setTimeout(() => fetchWebImg().catch(() => {}), 600000);
    console.log('webimg ' + set + ': have ' + have + ', downloaded ' + got + (fail.length ? ', failed: ' + fail.join('; ') : ''));
  }
}

// личные медиа (купленная аудиокнига): в репозитории только зашифрованные enc/<набор>-<n>.enc (AES-256-GCM: iv12+tag16+данные),
// ключ в переменной Railway MEDIA_KEY; при старте расшифровываем в /data/audio/<набор>/<n>.mp3, отдаёт /audio-data/
function decryptPrivate() {
  const key = process.env.MEDIA_KEY; if (!key) return console.log('enc: no MEDIA_KEY');
  const dir = path.join(__dirname, 'enc'); if (!fs.existsSync(dir)) return;
  const crypto = require('crypto');
  for (const f of fs.readdirSync(dir)) {
    const m = /^([a-z0-9_-]{1,20})-([0-9]{1,4})\.enc$/.exec(f); if (!m) continue;
    const b = fs.readFileSync(path.join(dir, f)), out = path.join(DATA, 'audio', m[1], m[2] + '.mp3');
    const d = crypto.createDecipheriv('aes-256-gcm', Buffer.from(key, 'hex'), b.subarray(0, 12)); d.setAuthTag(b.subarray(12, 28));
    const mp3 = Buffer.concat([d.update(b.subarray(28)), d.final()]);
    fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, mp3);
    console.log('enc ' + f + ' -> ' + mp3.length);
  }
}
