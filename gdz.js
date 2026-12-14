// Разовый сбор ответов к учебнику с сайта ГДЗ (сервер качает страницы сам, разбирает и кладёт на том /data/otvety/<файл>.json).
// Формат: { "<печатная стр.>": { "<номер>": { q: задание по-русски, a: [строки ответа], g: 1 если ответ в две колонки, s: [абзацы «Почему так»] } }, _src, _at }
const fs = require('fs'), path = require('path');
const SETS = [{ f: 'en5-465124e8aaa5f78e', src: 'https://obrazavr.ru/gdz/anglijskij-yazyk-5-klass-spotlight/str-', from: 10, to: 170, v: 1 }];
const ent = s => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&laquo;/g, '«').replace(/&raquo;/g, '»').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–').replace(/&hellip;/g, '…').replace(/&rsquo;/g, '’').replace(/&lsquo;/g, '‘').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const txt = h => ent(h.replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, '')).replace(/[ \t\r]+/g, ' ').replace(/ *\n */g, '\n').trim();
const ps = h => [...h.matchAll(/<p\b([^>]*)>([\s\S]*?)<\/p>/gi)].filter(m => !/class="[^"]*(rubric|gdz_solution_title)/.test(m[1])).map(m => txt(m[2])).filter(Boolean);
function parse(html) {
  const T = {};
  for (const part of html.split(/<article\b[^>]*class="[^"]*gdz_task\b[^"]*"[^>]*>/i).slice(1)) {
    const a = part.split(/<\/article>/i)[0];
    const n = txt((/<h2[^>]*gdz_task_title[^>]*>([\s\S]*?)<\/h2>/i.exec(a) || [])[1] || '').replace(/^№\s*/, '');
    if (!n) continue;
    const q = txt((/<p[^>]*gdz_task_q[^>]*>([\s\S]*?)<\/p>/i.exec(a) || [])[1] || '');
    const ia = a.search(/gdz_answer_lines/), is = a.search(/class="gdz_solution"/);
    const A = ia < 0 ? '' : a.slice(ia, is > ia ? is : undefined), S = is < 0 ? '' : a.slice(is);
    const x = { q, a: ps(A), s: ps(S.split(/gdz_trainer/)[0]) };
    if (/gdz_answer_lines--grid/.test(a)) x.g = 1;
    T[n] = x;
  }
  return T;
}
async function fetchGdz(DATA) {
  for (const S of SETS) {
    const file = path.join(DATA, 'otvety', S.f + '.json');
    try { if (JSON.parse(fs.readFileSync(file, 'utf8'))._v === S.v) continue; } catch {}
    const out = { _src: S.src, _v: S.v }; let tasks = 0; const fail = [];
    for (let p = S.from; p <= S.to; p++) {
      try {
        const r = await fetch(S.src + p + '/', { headers: { 'User-Agent': 'Mozilla/5.0' } });
        if (r.status === 404) continue;
        if (!r.ok) throw new Error('HTTP ' + r.status);
        const T = parse(await r.text()), k = Object.keys(T).length;
        if (k) { out[p] = T; tasks += k; }
      } catch (e) { fail.push(p + ' ' + e.message); }
      await new Promise(z => setTimeout(z, 700));
    }
    out._at = new Date().toISOString();
    if (!fail.length) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file + '.tmp', JSON.stringify(out)); fs.renameSync(file + '.tmp', file); }
    console.log('gdz ' + S.f + ': pages ' + (Object.keys(out).length - 3) + ', tasks ' + tasks + (fail.length ? ', NOT saved, failed: ' + fail.join('; ') : ', saved'));
  }
}
module.exports = { fetchGdz, parse };
