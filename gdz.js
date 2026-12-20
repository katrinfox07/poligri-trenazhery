// Разовый сбор ответов к учебнику с сайта ГДЗ (сервер качает страницы сам, разбирает и кладёт на том /data/otvety/<файл>.json).
// Формат: { "<печатная стр.>": { "<номер>": { q: задание по-русски, a: [строки ответа], g: 1 если ответ в две колонки, s: [абзацы «Почему так»] } }, _src, _at }
const fs = require('fs'), path = require('path');
const SETS = [{ f: 'en5-465124e8aaa5f78e', src: 'https://obrazavr.ru/gdz/anglijskij-yazyk-5-klass-spotlight/str-', from: 10, to: 170, v: 1 }];
const ent = s => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&laquo;/g, '«').replace(/&raquo;/g, '»').replace(/&mdash;/g, '–').replace(/&ndash;/g, '–').replace(/&hellip;/g, '…').replace(/&rsquo;/g, '’').replace(/&lsquo;/g, '‘').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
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
// gdz.top: контрольные задания Spotlight 5 (Ваулина, 2023). Берём «Решение 1» (ответ + перевод, цветом выделен верный вариант), иначе «Решение 3».
// Формат: { "<печатная стр.>": { "<номер, напр. D (21-30)>": { h: очищенный HTML решения } }, _src, _v, _at }
const KRS = [{ f: 'kr5-8d36830598900fdb', base: 'https://gdz.top', list: '/5-klass/english/vaulina-kontrolnye-zadaniya/', first: ['07', '08', '09'], v: 1, pref: [1, 3] },
  // рабочая тетрадь Spotlight 5: Кей выбрала «Решение 1» (ответ с переводом под каждой строкой)
  { f: 'rt5-32abee797118c0e9', base: 'https://gdz.top', list: '/5-klass/english/vaulina-spotlight-rabochaja-tetrad/', first: [], v: 2, pref: [1, 4, 3] }];
const KEEP = /^(p|strong|em|b|i|u|br|div|span|table|thead|tbody|tr|td|th|ul|ol|li|sup|sub)$/i;
function clean(h) {
  h = h.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style|iframe|noscript|svg|img)\b[\s\S]*?(<\/\1>|\/?>)/gi, '');
  return h.replace(/<(\/?)([a-z0-9]+)([^>]*)>/gi, (m, sl, tag, at) => {
    if (!KEEP.test(tag)) return '';
    if (sl) return '</' + tag.toLowerCase() + '>';
    const st = /\bstyle="([^"]*)"/i.exec(at), keep = st ? st[1].split(';').map(x => x.trim()).filter(x => /^(color|font-weight|font-style|text-decoration|margin(-[a-z]+)?|padding(-[a-z]+)?|text-align|border(-[a-z]+)?|font-size)\s*:\s*[#a-z0-9 .,%()-]+$/i.test(x)).join(';') : '';
    const cs = /\b(colspan|rowspan)="(\d+)"/gi, sp = [...at.matchAll(cs)].map(x => ' ' + x[1].toLowerCase() + '="' + x[2] + '"').join('');
    return '<' + tag.toLowerCase() + sp + (keep ? ' style="' + keep + '"' : '') + '>';
  }).replace(/\s+/g, ' ').trim();
}
// содержимое <div class="exercisetool"> с учётом вложенных div
function inner(h, i) {
  let d = 0; const re = /<(\/?)div\b[^>]*>/gi; re.lastIndex = i; let m, st = -1;
  while ((m = re.exec(h))) { if (!m[1]) { if (d++ === 0) st = re.lastIndex; } else if (--d === 0) return h.slice(st, m.index); }
  return '';
}
function parseKr(html, pref) {
  const out = [];
  for (const part of html.split(/<details\b[^>]*class="solution"[^>]*>/i).slice(1)) {
    const sm = /<summary>([\s\S]*?)<\/summary>/i.exec(part); if (!sm) continue;
    const s = txt(sm[1]).replace(/\s+/g, ' '), m = /^(Решение (\d+))[^.]*\.\s*№?\s*(.+?)\s*\(с\.\s*(\d+)\)/.exec(s); if (!m) continue;
    const i = part.search(/<div\b[^>]*class="exercisetool"/i); if (i < 0) continue;
    const h = clean(inner(part, i)); if (h) out.push({ r: +m[2], n: m[3], p: +m[4], h });
  }
  const rk = x => { const k = (pref || [1, 3]).indexOf(x.r); return k < 0 ? 99 : k; };
  return out.sort((a, b) => rk(a) - rk(b))[0] || null;
}
async function fetchKr(DATA) { for (const S of KRS) await fetchKr1(DATA, S).catch(e => console.log('gdz ' + S.f + ' err ' + e.message)); }
async function fetchKr1(DATA, S) {
  const file = path.join(DATA, 'otvety', S.f + '.json');
  let out = {}; try { out = JSON.parse(fs.readFileSync(file, 'utf8')); } catch {}
  if (out._v === S.v && out._at) return;
  if (out._v !== S.v) out = {};
  const get = async u => { const r = await fetch(S.base + u, { headers: { 'User-Agent': 'Mozilla/5.0' } }); if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); };
  const idx = await get(S.list);
  let ids = [...new Set([...idx.matchAll(new RegExp(S.list.replace(/\//g, '\\/') + '([0-9][0-9a-z-]*)', 'g'))].map(m => m[1]))];
  ids = ids.filter(x => S.first.includes(x.slice(0, 2))).concat(ids.filter(x => !S.first.includes(x.slice(0, 2))));
  out._src = S.base + S.list; out._v = S.v; out._done = out._done || {};
  const save = () => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file + '.tmp', JSON.stringify(out)); fs.renameSync(file + '.tmp', file); };
  let got = 0; const fail = [];
  for (const id of ids) {
    if (out._done[id]) continue;
    try {
      const x = parseKr(await get(S.list + id), S.pref);
      if (x) { (out[x.p] = out[x.p] || {})[x.n] = { h: x.h }; got++; } else fail.push(id + ' no solution');
      out._done[id] = 1;
      if (got % 15 === 0) save();
    } catch (e) { fail.push(id + ' ' + e.message); }
    await new Promise(z => setTimeout(z, 800));
  }
  if (!fail.filter(f => !/no solution/.test(f)).length) out._at = new Date().toISOString();
  save();
  console.log('gdz ' + S.f + ': tasks ' + got + ' new, pages ' + Object.keys(out).filter(k => /^\d+$/.test(k)).length + (fail.length ? ', failed: ' + fail.slice(0, 20).join('; ') + (fail.length > 20 ? ' …' + fail.length : '') : ''));
}
async function fetchGdz(DATA) {
  await fetchKr(DATA).catch(e => console.log('gdz kr err ' + e.message));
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
module.exports = { fetchGdz, parse, parseKr, clean };
