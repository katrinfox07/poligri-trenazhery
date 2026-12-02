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
  let p = decodeURIComponent(u.pathname);
  if (p === '/') { res.writeHead(302, { Location: '/afiny-sparta/' }); return res.end(); }
  if (p.endsWith('/')) p += 'index.html';
  const f = path.normalize(path.join(ROOT, p));
  if (!f.startsWith(ROOT)) { res.statusCode = 403; return res.end(); }
  fs.readFile(f, (e, b) => {
    if (e) { res.statusCode = 404; return res.end('not found'); }
    res.setHeader('Content-Type', TYPES[path.extname(f)] || 'application/octet-stream');
    res.setHeader('Cache-Control', f.endsWith('.html') ? 'no-cache' : 'public, max-age=86400');
    res.end(b);
  });
}).listen(process.env.PORT || 8080, () => console.log('trenazhery up'));
