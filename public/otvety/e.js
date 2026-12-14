/* ПолиГри: ответы к учебнику английского 5 класса (Spotlight 5) в читалке на /5g — только мама и папа (грузится из r.js).
   Данные собирает сервер trenazhery (gdz.js) в /otvety-data/en5-465124e8aaa5f78e: { печатная стр.: { номер: {q,a,g,s} } }.
   Сдвиг «стр. PDF − печатная» берём у аудио (/api/aoff, его считает audio/a.js). */
(function(){
if(location.pathname!=='/5g'||window.__pgEn)return;window.__pgEn=1;
var BASE='https://trenazhery-production.up.railway.app',DATA=BASE+'/otvety-data/en5-465124e8aaa5f78e';
var el=document.getElementById('data'),T;try{T=JSON.parse(el.textContent)}catch(e){return}
var IDS={};(T.books||[]).forEach(function(b){if(/англ|english|spotlight/i.test(b.title||'')&&!/тетрад|workbook/i.test(b.title||''))IDS[String(b.id)]=b});if(!Object.keys(IDS).length)return;
var D=null,dp=null,OFF={},offp={};
function data(){return dp||(dp=fetch(DATA,{cache:'no-cache'}).then(function(r){if(!r.ok)throw r.status;return r.json()}).then(function(j){D=j;return j}))}
function off(id){if(OFF[id]!=null)return Promise.resolve(OFF[id]);return offp[id]||(offp[id]=new Promise(function(ok,no){var k=0;(function tr(){fetch(BASE+'/api/aoff?b='+id,{cache:'no-cache'}).then(function(r){return r.json()}).then(function(j){if(typeof j.off=='number'){OFF[id]=j.off;ok(j.off)}else throw 0}).catch(function(){if(++k>20){delete offp[id];no()}else setTimeout(tr,5000)})})()}))}
var css=document.createElement('style');css.textContent=
'.en-p{position:absolute;top:56px;right:8px;bottom:8px;width:min(560px,calc(100% - 16px));z-index:30;background:var(--card,#fff);color:inherit;border-radius:16px;box-shadow:0 12px 40px -10px #0006;display:flex;flex-direction:column;overflow:hidden;font-size:15px}'+
'.en-h{display:flex;gap:6px;align-items:center;padding:10px 12px;border-bottom:1px solid #8883}.en-h b{margin-right:auto}'+
'.en-h button{font:inherit;padding:6px 10px;border-radius:10px;border:1px solid #8885;background:transparent;color:inherit;cursor:pointer}'+
'.en-b{overflow:auto;padding:6px 14px 18px;line-height:1.45}.en-pg{font-size:13px;font-weight:700;opacity:.55;margin:14px 0 2px;text-transform:uppercase;letter-spacing:.04em}'+
'.en-t{border-top:1px solid #8882;padding:12px 0}.en-n{color:#9b59b6;font-size:19px;font-weight:600}.en-q{margin:4px 0 8px}'+
'.en-a{background:#dbeefa;color:#14324a;border-radius:14px;padding:10px 14px}.en-a .r{color:#0ea5e9;font-size:12px;font-weight:700;letter-spacing:.06em;margin-bottom:4px}.en-a p{margin:.25em 0}.en-a.g .l{display:grid;grid-template-columns:1fr 1fr;column-gap:16px}'+
'.en-k{position:absolute;z-index:6;right:6px;bottom:6px;font:600 13px/1 system-ui,sans-serif;padding:7px 11px;border-radius:999px;border:0;cursor:pointer;color:#fff;background:#9b59b6e6;box-shadow:0 1px 4px #0005}'+
'.en-s .r{opacity:.6;font-size:12px;font-weight:700;letter-spacing:.06em;margin:10px 0 2px}.en-s p{margin:.3em 0}.en-t.hl{background:#fef9c3;margin:0 -14px;padding:12px 14px}';
document.head.appendChild(css);
function E(s){return String(s).replace(/[&<>"]/g,function(c){return'&#'+c.charCodeAt(0)+';'})}
function rd(){return document.querySelector('div.reader')}
function shown(r){var L=[];r.querySelectorAll('.fp-page img').forEach(function(im){var m=/\/b\/([^\/]+)\/(\d+)\.jpg/.exec(im.src||'')||(im.dataset.pp&&/^([^\/]+)\/(\d+)$/.exec(im.dataset.pp));if(m&&IDS[m[1]])L.push({id:m[1],n:+m[2],im:im})});return L}
function task(n,x){var h='<div class="en-t" data-n="'+E(n)+'"><div class="en-n">'+(/^\d/.test(n)?'№ ':'')+E(n)+'</div>'+(x.q?'<div class="en-q">'+E(x.q)+'</div>':'');
  h+='<div class="en-a'+(x.g?' g':'')+'"><div class="r">ОТВЕТ</div><div class="l">'+x.a.map(function(s){return'<p>'+E(s).replace(/\n/g,'<br>')+'</p>'}).join('')+'</div></div>';
  if(x.s&&x.s.length)h+='<div class="en-s"><div class="r">ПОЧЕМУ ТАК</div>'+x.s.map(function(s){return'<p>'+E(s).replace(/\n/g,'<br>')+'</p>'}).join('')+'</div>';
  return h+'</div>'}
var P=null,pkey='';
function fill(force,want){if(!P||!P.isConnected)return;var r=rd();if(!r)return;var L=shown(r);if(!L.length)return;
  Promise.all([data()].concat(L.map(function(x){return off(x.id)}))).then(function(){var ps=L.map(function(x){return x.n-OFF[x.id]}),k=ps.join(',');if(k===pkey&&!force)return;pkey=k;
    var b=P.querySelector('.en-b'),h='';ps.forEach(function(p){var S=D[p];h+='<div class="en-pg" data-p="'+p+'">Стр. '+p+'</div>';if(!S){h+='<p style="opacity:.7">На этой странице заданий с ответами нет.</p>';return}
      Object.keys(S).forEach(function(n){h+=task(n,S[n])})});b.innerHTML=h;b.scrollTop=0;var w=want!=null&&b.querySelector('.en-pg[data-p="'+want+'"]');if(w)w.scrollIntoView({block:'start'});
  }).catch(function(){P.querySelector('.en-b').innerHTML='<p>Не получилось загрузить ответы.</p>'})}
function panel(r,p){if(P&&P.isConnected){if(p==null){P.remove();P=null;return}var x=P.querySelector('.en-pg[data-p="'+p+'"]');if(x){x.scrollIntoView({block:'start'});return}P.remove()}P=document.createElement('div');P.className='en-p';
  P.innerHTML='<div class="en-h"><b>🔑 Ответы и перевод заданий</b><button type="button" data-x aria-label="Закрыть">✕</button></div><div class="en-b"><p style="opacity:.7">Загружаю…</p></div>';
  if(getComputedStyle(r).position=='static')r.style.position='relative';r.appendChild(P);P.querySelector('[data-x]').onclick=function(){P.remove();P=null};pkey='';fill(true,p)}
function tick(){var r=rd();if(!r){P=null;return}var L=shown(r);if(!L.length)return;
  var bar=r.querySelector('.rd-bar');if(bar&&!bar.querySelector('.en-btn')){var b=document.createElement('button');b.type='button';b.className='btn small en-btn';b.textContent='🔑 Ответы';b.title='Ответы и перевод заданий (видят только родители)';b.onclick=function(e){e.stopPropagation();panel(r)};var z=bar.querySelector('.rd-zoom');z?bar.insertBefore(b,z):bar.appendChild(b);data()}
  data().then(function(){L.forEach(function(x){var pg=x.im.parentNode,k=x.id+'/'+x.n;if(pg.dataset.en===k)return;pg.dataset.en=k;var o=pg.querySelector('.en-k');if(o)o.remove();
    off(x.id).then(function(of){if(pg.dataset.en!==k)return;var p=x.n-of;if(!D[p])return;if(getComputedStyle(pg).position=='static')pg.style.position='relative';
      var c=document.createElement('button');c.type='button';c.className='en-k';c.textContent='🔑 Ответы стр. '+p;c.onclick=function(e){e.stopPropagation();panel(r,p)};pg.appendChild(c)},function(){})})},function(){});
  fill(false)}
new MutationObserver(tick).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});tick();
})();
