// Тренажёры для ПолиГри: раздаёт статические страницы и хранит прогресс в /data
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, 'public');
const DATA = process.env.DATA_DIR || '/data';
const TYPES = { '.html': 'text/html; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml' };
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
  if (u.pathname.startsWith('/otvety-data/')) {
    const f = u.pathname.slice(13);
    res.setHeader('Access-Control-Allow-Origin', 'https://poligri.up.railway.app');
    res.setHeader('Cache-Control', 'no-cache');
    if (!ok(f)) { res.statusCode = 404; return res.end(); }
    fs.readFile(path.join(DATA, 'otvety', f + '.json'), (e, b) => { if (e) { res.statusCode = 404; return res.end(); } res.setHeader('Content-Type', 'application/json; charset=utf-8'); res.end(b); });
    return;
  }
  let p = decodeURIComponent(u.pathname);
  if (p === '/') { res.writeHead(302, { Location: '/afiny-sparta/' }); return res.end(); }
  if (p.endsWith('/')) p += 'index.html';
  const f = path.normalize(path.join(ROOT, p));
  if (!f.startsWith(ROOT)) { res.statusCode = 403; return res.end(); }
  fs.readFile(f, (e, b) => {
    if (e) { res.statusCode = 404; return res.end('not found'); }
    res.setHeader('Content-Type', TYPES[path.extname(f)] || 'application/octet-stream');
    res.setHeader('Cache-Control', f.endsWith('.html') || p.startsWith('/otvety/') ? 'no-cache' : 'public, max-age=86400');
    res.end(b);
  });
}).listen(process.env.PORT || 8080, () => {
  console.log('trenazhery up');
  // временно: показать в логах диагностику читалки ответов
  try { const d = path.join(DATA, 'progress'); fs.readdirSync(d).filter(f => f.startsWith('diag__')).forEach(f => console.log('DIAG', f, fs.readFileSync(path.join(d, f), 'utf8').slice(0, 6000))); } catch (e) { console.log('DIAG none', e.message); }
});
